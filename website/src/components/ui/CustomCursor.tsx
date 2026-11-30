import { useEffect, useRef } from "react";

import { prefersReducedMotion } from "@/lib/motion";

type CursorState = "default" | "link" | "field" | "code" | "grab" | "no" | "help" | "download";

const FIELD =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="file"]):not([type="button"]):not([type="submit"]), textarea, [contenteditable="true"]';
const LINK =
  'a[href], button:not(:disabled), summary, select, label[for], [role="button"], [role="tab"], [role="option"], [role="menuitem"], [role="radio"], [role="checkbox"], .cursor-pointer';
const GRAB = ".cursor-grab, .cursor-grabbing";
const CODE = 'pre, code, .selectable, [data-cursor="code"]';
const DISABLED = ':disabled, [aria-disabled="true"]';
const HELP = '.cursor-help, [data-cursor="help"]';
const DOWNLOAD = "a[download]";

/** The small line glyph each state turns the dot into (a single thin stroke, no panels). */
const GLYPHS: { id: string; box: string; d: string; stretch?: boolean }[] = [
  { id: "link", box: "0 0 20 20", d: "M5.5 14.5 14.5 5.5M7 5.5h7.5V13" },
  { id: "text", box: "0 0 8 20", d: "M4 2v16M1.5 2h5M1.5 18h5", stretch: true },
  { id: "grab", box: "0 0 20 20", d: "M10 2.5v15M2.5 10h15M10 2.5 7.7 4.8M10 2.5l2.3 2.3M10 17.5l-2.3-2.3M10 17.5l2.3-2.3M2.5 10l2.3-2.3M2.5 10l2.3 2.3M17.5 10l-2.3-2.3M17.5 10l-2.3 2.3" },
  { id: "no", box: "0 0 20 20", d: "M5.5 5.5l9 9M14.5 5.5l-9 9" },
  { id: "help", box: "0 0 20 20", d: "M7.4 7.8a2.8 2.8 0 1 1 4.1 2.5c-.9.5-1.5 1-1.5 2.2M10 15.4v.1" },
  { id: "download", box: "0 0 20 20", d: "M10 3.5v9M6.4 9 10 12.6 13.6 9M4 16.5h12" },
];

type Rgb = [number, number, number];
type Token = "accent" | "accent2" | "text" | "danger";

/** How the ribbon behaves in each state: how long it lingers, how wide it is, and its two colours. */
const LOOK: Record<CursorState, { life: number; width: number; a: Token; b: Token }> = {
  default: { life: 1, width: 1, a: "accent", b: "accent2" },
  link: { life: 0.8, width: 1.05, a: "accent2", b: "text" },
  field: { life: 0.2, width: 0.4, a: "accent", b: "accent" },
  code: { life: 0.2, width: 0.4, a: "accent2", b: "accent2" },
  grab: { life: 0.9, width: 1.1, a: "accent", b: "accent2" },
  no: { life: 0.35, width: 0.8, a: "danger", b: "danger" },
  help: { life: 0.8, width: 1, a: "accent", b: "accent2" },
  download: { life: 0.8, width: 1, a: "accent2", b: "accent" },
};

/** The most points the ribbon keeps, whatever the pointer rate. */
const MAX_POINTS = 120;

function stateOf(target: EventTarget | null): CursorState {
  if (!(target instanceof Element)) return "default";
  if (target.closest(DISABLED)) return "no";
  if (target.closest(FIELD)) return "field";
  if (target.closest(HELP)) return "help";
  if (target.closest(DOWNLOAD)) return "download";
  if (target.closest(LINK)) return "link";
  if (target.closest(GRAB)) return "grab";
  if (target.closest(CODE)) return "code";
  return "default";
}

function readRgb(name: string, fallback: Rgb): Rgb {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(raw);
  if (hex) {
    const h = hex[1].length === 3 ? hex[1].replace(/./g, "$&$&") : hex[1];
    const n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const rgb = /^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/.exec(raw);
  return rgb ? [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])] : fallback;
}

/** Replaces the system cursor on mouse-like pointers: a bright dot with a silk ribbon of light trailing behind it,
 * in the site's cyan and magenta. Over things the dot turns into a thin line glyph that says what the thing does
 * (an arrow over links, an I-beam in text, a move cross on what can be dragged, a cross when disabled, a question
 * mark for help, a tray arrow for downloads). Position goes straight to transforms (no React state). The system
 * cursor is only hidden once a real mouse has moved, so touch and keyboard users never lose it. */
export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const ribbonRef = useRef<HTMLCanvasElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const top = topRef.current;
    const dot = dotRef.current;
    const canvas = ribbonRef.current;
    // "desynchronized" lets the trail reach the screen without waiting on the page's own frame, so it keeps up with the pointer.
    const g = canvas?.getContext("2d", { desynchronized: true });
    if (!root || !top || !dot || !canvas || !g) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (prefersReducedMotion()) return;

    let x = 0;
    let y = 0;
    let scrollFrame = 0;
    let seen = false;
    let state: CursorState = "default";

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    // The drawing is sized from the canvas as it is displayed (the fixed layer stops at the scrollbar, so it is
    // narrower than the window), and scaled to fill it exactly; otherwise the ribbon would drift from the dot.
    let W = 1;
    let H = 1;
    let scaleX = dpr;
    let scaleY = dpr;
    const resizeCanvas = () => {
      const box = canvas.getBoundingClientRect();
      W = Math.max(1, box.width);
      H = Math.max(1, box.height);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      scaleX = canvas.width / W;
      scaleY = canvas.height / H;
    };
    resizeCanvas();
    const sizeWatcher = new ResizeObserver(resizeCanvas);
    sizeWatcher.observe(canvas);

    const pts: { x: number; y: number; t: number }[] = [];
    const colors: Record<Token, Rgb> = { accent: [0, 199, 222], accent2: [222, 40, 132], text: [233, 233, 245], danger: [224, 68, 95] };
    let light = false;
    const readColors = () => {
      colors.accent = readRgb("--color-accent", colors.accent);
      colors.accent2 = readRgb("--color-accent-2", colors.accent2);
      colors.text = readRgb("--color-text", colors.text);
      colors.danger = readRgb("--color-danger", colors.danger);
      const bg = readRgb("--color-bg", [10, 10, 18]);
      light = (bg[0] * 299 + bg[1] * 587 + bg[2] * 114) / 1000 > 140;
    };
    readColors();
    const look = { life: 1, width: 1, a: [...colors.accent] as Rgb, b: [...colors.accent2] as Rgb };
    let speed = 0;
    let ribbonFrame = 0;
    let lastR = 0;
    let rFrames = 0;
    const rgba = (c: Rgb, a: number) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${Math.max(0, a)})`;

    const ribbonTick = (now: number) => {
      const dt = Math.min(0.05, (now - lastR) / 1000);
      lastR = now;
      if (++rFrames % 60 === 0) readColors();
      // Ease toward what the current state wants, quickly but softly.
      const k = 1 - Math.exp(-14 * dt);
      const tgt = LOOK[state];
      look.life += (tgt.life - look.life) * k;
      look.width += (tgt.width - look.width) * k;
      for (let i = 0; i < 3; i++) {
        look.a[i] += (colors[tgt.a][i] - look.a[i]) * k;
        look.b[i] += (colors[tgt.b][i] - look.b[i]) * k;
      }
      // A short, tight tail that stays close behind the dot, so the cursor feels direct rather than floating.
      const life = (90 + Math.min(110, speed * 0.12)) * look.life;
      while (pts.length && now - pts[0].t > life) pts.shift();

      g.setTransform(scaleX, 0, 0, scaleY, 0, 0);
      g.clearRect(0, 0, W, H);
      const n = pts.length;
      if (n > 2) {
        const nr: [number, number][] = [];
        for (let i = 0; i < n; i++) {
          const a = pts[Math.max(0, i - 1)];
          const b = pts[Math.min(n - 1, i + 1)];
          const nx = -(b.y - a.y);
          const ny = b.x - a.x;
          const l = Math.hypot(nx, ny) || 1;
          nr.push([nx / l, ny / l]);
        }
        const w = 8 * look.width * (root.classList.contains("is-down") ? 1.5 : 1);
        const polygon = (widthAt: (i: number) => number) => {
          g.beginPath();
          for (let i = 0; i < n; i++) {
            const half = widthAt(i) * 0.5;
            const px = pts[i].x + nr[i][0] * half;
            const py = pts[i].y + nr[i][1] * half;
            if (i === 0) g.moveTo(px, py);
            else g.lineTo(px, py);
          }
          for (let i = n - 1; i >= 0; i--) {
            const half = widthAt(i) * 0.5;
            g.lineTo(pts[i].x - nr[i][0] * half, pts[i].y - nr[i][1] * half);
          }
          g.closePath();
        };
        const grad = (a0: number, a1: number) => {
          const gr = g.createLinearGradient(pts[0].x, pts[0].y, pts[n - 1].x, pts[n - 1].y);
          gr.addColorStop(0, rgba(look.a, 0));
          gr.addColorStop(0.55, rgba(look.a, a0));
          gr.addColorStop(1, rgba(look.b, a1));
          return gr;
        };
        // A soft glow under the band. Adding light only reads on a dark page.
        if (!light) {
          g.globalCompositeOperation = "lighter";
          polygon((i) => Math.pow(i / (n - 1), 1.3) * w * 2.4);
          g.fillStyle = grad(0.12, 0.2);
          g.fill();
          g.globalCompositeOperation = "source-over";
        }
        polygon((i) => Math.pow(i / (n - 1), 1.3) * w);
        g.fillStyle = grad(0.55, 0.95);
        g.fill();
      }
      ribbonFrame = pts.length ? requestAnimationFrame(ribbonTick) : 0;
    };
    const startRibbon = () => {
      if (ribbonFrame) return;
      lastR = performance.now();
      ribbonFrame = requestAnimationFrame(ribbonTick);
    };

    /** The I-beam is as tall as the line of text it is over. */
    const syncCaret = (target: EventTarget | null) => {
      if (!(target instanceof Element) || (state !== "field" && state !== "code")) return;
      const size = parseFloat(getComputedStyle(target).fontSize);
      root.style.setProperty("--caret-h", `${Math.min(30, Math.max(12, (size || 16) * 1.15)).toFixed(1)}px`);
    };

    /** One colour for the whole cursor. It is chosen against everything the cursor covers, not just the point of its
     * tip: at the tip and at points around it, as far out as it is drawn (the dot, or the larger glyph), it reads the
     * surface (the translucent backgrounds and gradients going up from the element, stacked until something is opaque,
     * laid over the page colour) and whatever is painted on it there (a letter, an icon), and for a picture every
     * colour in the square the cursor covers. The candidate that stands out best from the closest of those wins; a
     * colour stands out from another by brightness or by hue (see `apart`). */
    type Rgb3 = [number, number, number];
    const lumOf = (c: ArrayLike<number>) => (c[0] * 299 + c[1] * 587 + c[2] * 114) / 1000;
    /** How far apart two colours look: their difference in brightness, or their distance as colours (scaled to the same
     * range), whichever is larger. Pink against grey of the same brightness still stands out by hue. */
    const apart = (a: ArrayLike<number>, b: ArrayLike<number>) =>
      Math.max(Math.abs(lumOf(a) - lumOf(b)), Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) * 0.3);
    /** Any CSS colour as [r, g, b, alpha], with r, g, b from 0 to 255 and alpha from 0 to 1. The browser reports colours
     * in several forms (rgb(), color(srgb ...) from color-mix(), oklab() and others), so instead of reading the text it
     * paints the colour on a 1x1 canvas and reads the pixel back. */
    const swatch = document.createElement("canvas");
    swatch.width = 1;
    swatch.height = 1;
    const swatchCtx = swatch.getContext("2d", { willReadFrequently: true });
    const parsed = new Map<string, [number, number, number, number] | null>();
    const parse = (value: string): [number, number, number, number] | null => {
      if (!value || value === "none" || value === "transparent") return null;
      const known = parsed.get(value);
      if (known !== undefined) return known;
      let out: [number, number, number, number] | null = null;
      if (swatchCtx) {
        swatchCtx.clearRect(0, 0, 1, 1);
        swatchCtx.fillStyle = "#000";
        swatchCtx.fillStyle = value;
        swatchCtx.fillRect(0, 0, 1, 1);
        const [r, g2, b, a] = swatchCtx.getImageData(0, 0, 1, 1).data;
        out = [r, g2, b, a / 255];
      }
      if (parsed.size > 500) parsed.clear();
      parsed.set(value, out);
      return out;
    };
    /** Every colour named in a background-image (the stops of a gradient). */
    const stopsOf = (image: string) =>
      image && image !== "none"
        ? (image.match(/(?:rgba?|color|oklab|oklch|lab|lch|hsla?)\([^()]*\)|#[0-9a-f]{3,8}\b/gi) ?? [])
            .map(parse)
            .filter((c): c is [number, number, number, number] => !!c && c[3] > 0.05)
        : [];
    /** The surface under an element: its translucent backgrounds and background gradients going up the page, stacked
     * until something is opaque, laid over the page colour. Remembered per element for one check. */
    const bgCache = new Map<Element, Rgb3>();
    const surfaceOf = (target: Element): Rgb3 => {
      const known = bgCache.get(target);
      if (known) return known;
      const layers: [number, number, number, number][] = [];
      for (let el: Element | null = target; el && el !== document.documentElement; el = el.parentElement) {
        const style = getComputedStyle(el);
        const clip = style.backgroundClip || style.getPropertyValue("-webkit-background-clip");
        const stops = clip.includes("text") ? [] : stopsOf(style.backgroundImage);
        if (stops.length) {
          const avg = [0, 1, 2].map((i) => stops.reduce((sum, c) => sum + c[i], 0) / stops.length);
          layers.push([avg[0], avg[1], avg[2], stops.reduce((sum, c) => sum + c[3], 0) / stops.length]);
        }
        const c = parse(style.backgroundColor);
        if (c && c[3] > 0) {
          layers.push(c);
          if (c[3] > 0.95) break;
        }
      }
      const acc: Rgb3 = [...readRgb("--color-bg", [10, 10, 18])];
      for (let i = layers.length - 1; i >= 0; i--) {
        const [r, g2, b, a] = layers[i];
        acc[0] = acc[0] * (1 - a) + r * a;
        acc[1] = acc[1] * (1 - a) + g2 * a;
        acc[2] = acc[2] * (1 - a) + b * a;
      }
      bgCache.set(target, acc);
      return acc;
    };
    const rgbOf = (c: [number, number, number, number]): Rgb3 => [c[0], c[1], c[2]];
    /** The colours of text that is painted with a gradient (its own colour is transparent and the letters show the
     * background through them): every colour named in the gradient of the element that clips it to the text. */
    const gradientColors = (el: Element): Rgb3[] => {
      for (let at: Element | null = el; at && at !== document.body; at = at.parentElement) {
        const style = getComputedStyle(at);
        const clip = style.backgroundClip || style.getPropertyValue("-webkit-background-clip");
        if (!clip.includes("text")) continue;
        return stopsOf(style.backgroundImage).filter((c) => c[3] > 0.2).map(rgbOf);
      }
      return [];
    };
    /** An icon's paint (its fills, and its lines). A small icon is no bigger than the cursor's own glyph, which covers
     * it whole even when the pointer's tip is in one of its gaps, so every shape of it counts. On a large drawing only
     * the shape right under the point does. */
    const paintColors = (shape: Element): Rgb3[] => {
      const style = getComputedStyle(shape);
      const out: Rgb3[] = [];
      for (const paint of [style.fill, style.stroke]) {
        const c = parse(paint);
        if (c && c[3] * Number(style.opacity || 1) > 0.2) out.push(rgbOf(c));
      }
      return out;
    };
    const iconColors = (target: Element): Rgb3[] => {
      const svg = target.closest("svg");
      if (!svg) return [];
      const box = svg.getBoundingClientRect();
      if (box.width <= 40 && box.height <= 40) {
        return [...svg.querySelectorAll("path, line, polyline, polygon, circle, rect, ellipse")].flatMap(paintColors);
      }
      return target instanceof SVGGeometryElement ? paintColors(target) : [];
    };
    /** The colours of a picture under the whole cursor (a square as wide as it is drawn), read from a small drawing of
     * that part of it: an image, or a drawing on a canvas (the résumé's pages). Every pixel is read, so thin lines and
     * letter strokes count, and the distinct colours among them are kept (grouped into steps of 24). Works for the
     * site's own pictures; one from another site cannot be read. */
    const sample = document.createElement("canvas");
    const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
    const pictureColors = (target: Element, px: number, py: number, reach: number): Rgb3[] => {
      const picture = target instanceof HTMLImageElement ? (target.complete ? target : null) : target instanceof HTMLCanvasElement && !target.closest(".custom-cursor") ? target : null;
      if (!picture || !sampleCtx) return [];
      const nw = picture instanceof HTMLImageElement ? picture.naturalWidth : picture.width;
      const nh = picture instanceof HTMLImageElement ? picture.naturalHeight : picture.height;
      if (!nw || !nh) return [];
      const box = target.getBoundingClientRect();
      // Where the picture is drawn inside its box, for the ways the site fits images (fill, contain, cover).
      const fit = getComputedStyle(target).objectFit;
      let dw = box.width;
      let dh = box.height;
      if (fit === "contain" || fit === "cover") {
        const scale = fit === "contain" ? Math.min(box.width / nw, box.height / nh) : Math.max(box.width / nw, box.height / nh);
        dw = nw * scale;
        dh = nh * scale;
      }
      // The square under the cursor, in the picture's own pixels, drawn one screen pixel per sample.
      const side = reach * 2 + 1;
      const toSrcX = nw / dw;
      const toSrcY = nh / dh;
      const sx = (px - reach - (box.left + (box.width - dw) / 2)) * toSrcX;
      const sy = (py - reach - (box.top + (box.height - dh) / 2)) * toSrcY;
      if (sx + side * toSrcX < 0 || sy + side * toSrcY < 0 || sx >= nw || sy >= nh) return [];
      try {
        if (sample.width !== side) {
          sample.width = side;
          sample.height = side;
        }
        sampleCtx.clearRect(0, 0, side, side);
        sampleCtx.drawImage(picture, sx, sy, side * toSrcX, side * toSrcY, 0, 0, side, side);
        const data = sampleCtx.getImageData(0, 0, side, side).data;
        const seen = new Map<number, Rgb3>();
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] <= 50) continue;
          const key = ((data[i] / 24) | 0) * 4096 + ((data[i + 1] / 24) | 0) * 64 + ((data[i + 2] / 24) | 0);
          if (!seen.has(key)) seen.set(key, [data[i], data[i + 1], data[i + 2]]);
        }
        return [...seen.values()];
      } catch {
        // A picture from another site cannot be read.
        return [];
      }
    };
    /** The colour of the letter at one point, if there is one. Gradient text gives the colours of its gradient. */
    const textColors = (px: number, py: number): Rgb3[] => {
      const doc = document as Document & { caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node; offset: number } | null };
      let node: Node | null = null;
      let offset = 0;
      if (doc.caretPositionFromPoint) {
        const pos = doc.caretPositionFromPoint(px, py);
        node = pos?.offsetNode ?? null;
        offset = pos?.offset ?? 0;
      } else if (document.caretRangeFromPoint) {
        const range = document.caretRangeFromPoint(px, py);
        node = range?.startContainer ?? null;
        offset = range?.startOffset ?? 0;
      }
      if (!node || node.nodeType !== Node.TEXT_NODE || !node.parentElement || !node.textContent) return [];
      const range = document.createRange();
      for (const at of [offset - 1, offset]) {
        if (at < 0 || at >= node.textContent.length || !node.textContent[at].trim()) continue;
        range.setStart(node, at);
        range.setEnd(node, at + 1);
        for (const r of range.getClientRects()) {
          if (px >= r.left - 1 && px <= r.right + 1 && py >= r.top && py <= r.bottom) {
            const c = parse(getComputedStyle(node.parentElement).color);
            if (!c) return [];
            return c[3] < 0.2 ? gradientColors(node.parentElement) : [rgbOf(c)];
          }
        }
      }
      return [];
    };
    /** Everything the cursor covers: at the tip and eight points around it, as far out as it is drawn, the surface and
     * the letter or icon there; and for a picture, every colour in the square the cursor covers (read once). */
    const coveredColors = (target: Element): Rgb3[] => {
      bgCache.clear();
      const reach = state === "default" ? 4 : 8;
      const out: Rgb3[] = [];
      const pictures = new Set<Element>();
      for (const [ox, oy] of [[0, 0], [-reach, 0], [reach, 0], [0, -reach], [0, reach], [-reach, -reach], [reach, -reach], [-reach, reach], [reach, reach]]) {
        const px = x + ox;
        const py = y + oy;
        const el = ox === 0 && oy === 0 ? target : document.elementFromPoint(px, py);
        if (!el) continue;
        out.push(surfaceOf(el));
        if (el instanceof HTMLImageElement || el instanceof HTMLCanvasElement) {
          if (!pictures.has(el)) {
            pictures.add(el);
            out.push(...pictureColors(el, x, y, reach));
          }
        } else if (el instanceof SVGElement) out.push(...iconColors(el));
        else if (!el.closest("video")) out.push(...textColors(px, py));
      }
      return out;
    };
    const WHITE: Rgb = [255, 255, 255];
    const INK: Rgb = [20, 16, 40];
    let curKey = "";
    const syncColor = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return;
      const refs = coveredColors(target);
      const contrast = (c: Rgb) => Math.min(...refs.map((r) => apart(c, r)));
      // The cursor keeps its own look (white dot, cyan or magenta glyphs) and is only recoloured, as a whole, when
      // that look would be hard to see against what is under it.
      const own: Rgb = state === "default" ? WHITE : state === "no" ? colors.danger : state === "help" || state === "download" ? colors.accent2 : colors.accent;
      let key = "";
      if (contrast(own) < 85) {
        const options: Rgb[] = [WHITE, INK, colors.accent, colors.accent2];
        const scores = options.map(contrast);
        const best = Math.max(...scores);
        // An earlier candidate wins when it is nearly as good, but "nearly" shrinks when every candidate is weak (over
        // dark letters on a white page, say), and it never reaches below the point where a colour stops standing out
        // (45, see `apart`) while a better one is above it: a colour that would vanish never wins over one that shows.
        const enough = Math.max(best - Math.min(30, best * 0.2), Math.min(best, 45));
        key = options[scores.findIndex((v) => v >= enough)].join(",");
      }
      if (key === curKey) return;
      curKey = key;
      if (key) top.style.setProperty("--cur", `rgb(${key})`);
      else top.style.removeProperty("--cur");
    };

    const setState = (next: CursorState) => {
      if (next === state) return;
      state = next;
      root.dataset.state = next;
    };

    // The dot moves the instant the pointer does (raw events arrive before the frame is built). Everything that
    // needs style or layout reads (what is under the pointer, colour contrast) waits for the next frame, once.
    let pendingTarget: EventTarget | null = null;
    let lastTarget: Element | null = null;
    let detailFrame = 0;
    const detailTick = () => {
      detailFrame = 0;
      setState(stateOf(pendingTarget));
      syncCaret(pendingTarget);
      syncColor(pendingTarget);
      lastTarget = pendingTarget instanceof Element ? pendingTarget : null;
    };

    // Pointing at something often starts a colour change (a link turning cyan, a button filling in) that ends only
    // after the first check. When such a change ends on what the pointer is over, or around or inside it, the colour
    // is chosen again against how it finally looks.
    let settleFrame = 0;
    const handleTransitionEnd = (event: TransitionEvent) => {
      const changed = event.target;
      if (!lastTarget || !(changed instanceof Element) || settleFrame) return;
      if (!changed.contains(lastTarget) && !lastTarget.contains(changed)) return;
      settleFrame = requestAnimationFrame(() => {
        settleFrame = 0;
        if (!lastTarget) return;
        syncColor(lastTarget);
      });
    };
    const handleRaw = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      dot.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      if (!seen) {
        seen = true;
        document.documentElement.classList.add("has-cursor");
      }
      root.classList.add("is-on");
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      pendingTarget = event.target;
      if (!detailFrame) detailFrame = requestAnimationFrame(detailTick);
      const now = performance.now();
      const last = pts[pts.length - 1];
      if (last) speed += ((Math.hypot(x - last.x, y - last.y) / Math.max(1, now - last.t)) * 1000 - speed) * 0.3;
      pts.push({ x, y, t: now });
      if (pts.length > MAX_POINTS) pts.shift();
      startRibbon();
    };

    // Scrolling moves content under a still pointer; re-check what is there.
    const handleScroll = () => {
      if (!seen || scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        const under = document.elementFromPoint(x, y);
        setState(stateOf(under));
        syncCaret(under);
        syncColor(under);
      });
    };

    const handleDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse") root.classList.add("is-down");
    };
    const handleUp = () => root.classList.remove("is-down");
    const handleLeave = () => {
      root.classList.remove("is-on", "is-down");
      pts.length = 0;
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    if ("onpointerrawupdate" in window) window.addEventListener("pointerrawupdate", handleRaw as EventListener, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("transitionend", handleTransitionEnd, { passive: true });
    window.addEventListener("blur", handleLeave);
    document.documentElement.addEventListener("pointerleave", handleLeave);
    return () => {
      cancelAnimationFrame(scrollFrame);
      cancelAnimationFrame(detailFrame);
      cancelAnimationFrame(ribbonFrame);
      window.removeEventListener("pointerrawupdate", handleRaw as EventListener);
      sizeWatcher.disconnect();
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("transitionend", handleTransitionEnd);
      cancelAnimationFrame(settleFrame);
      window.removeEventListener("blur", handleLeave);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={rootRef} className="custom-cursor" data-state="default" aria-hidden="true">
      {/* Two separate fixed layers: the tail, and on top of it the cursor itself, drawn in one colour that is chosen against what is under it. */}
      <div className="custom-cursor-layer">
        <canvas ref={ribbonRef} className="custom-cursor-ribbon" />
      </div>
      <div ref={topRef} className="custom-cursor-layer custom-cursor-top">
      <span ref={dotRef} className="custom-cursor-pos">
        <span className="custom-cursor-dot" />
        {GLYPHS.map((glyph) => (
          <span key={glyph.id} className="custom-cursor-glyph" data-g={glyph.id}>
            <svg viewBox={glyph.box} preserveAspectRatio={glyph.stretch ? "none" : undefined} focusable="false">
              <path d={glyph.d} />
            </svg>
          </span>
        ))}
      </span>
      </div>
    </div>
  );
}
