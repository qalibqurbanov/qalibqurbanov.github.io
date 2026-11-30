import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

interface Tip {
  text: string;
  /** Set for a rich tag: the markup of the element's hidden `[data-tip-content]` child, shown instead of plain text. */
  html?: string;
  left: number;
  top: number;
  side: "top" | "bottom";
  /** Where the arrow sits along the balloon (px from its left edge): under the middle of the thing it is about. */
  arrow: number;
}

const GAP = 10;
const MARGIN = 8;
const SHOW_DELAY_MS = 250;

/** Replaces the browser's own `title` tooltip with the site's tag: any element carrying a `title` gets one on hover
 * or keyboard focus. The title is moved to `data-tip` while the element is pointed at, so the native bubble never
 * shows, and put back afterwards. An element marked `data-tip-rich` gets a bigger tag instead, filled with the
 * markup of its hidden `[data-tip-content]` child (titled sections, lists). */
export function TooltipLayer() {
  const [tip, setTip] = useState<Tip | null>(null);
  const [shown, setShown] = useState(false);
  const [pending, setPending] = useState<{ target: HTMLElement } | null>(null);
  const balloon = useRef<HTMLDivElement>(null);
  const active = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let timer = 0;

    const restore = () => {
      const el = active.current;
      if (el?.dataset.tip !== undefined) {
        el.setAttribute("title", el.dataset.tip);
        delete el.dataset.tip;
      }
      active.current = null;
    };
    const hide = () => {
      window.clearTimeout(timer);
      restore();
      setPending(null);
      setShown(false);
      setTip(null);
    };
    const show = (event: Event, instant: boolean) => {
      const target = (event.target as Element | null)?.closest?.<HTMLElement>("[title], [data-tip-rich]");
      // An embedded video's title is its name for screen readers, not a hover tag.
      if (!target || target === active.current || target.tagName === "IFRAME") return;
      const html = target.hasAttribute("data-tip-rich") ? target.querySelector("[data-tip-content]")?.innerHTML.trim() : undefined;
      const text = html ? "" : target.getAttribute("title")?.trim();
      if (!html && !text) return;
      hide();
      if (text) {
        target.dataset.tip = text;
        target.removeAttribute("title");
      }
      active.current = target;
      timer = window.setTimeout(
        () => {
          if (!target.isConnected) return;
          setPending({ target });
          setTip({ text: text ?? "", html, left: 0, top: 0, side: "top", arrow: 0 });
        },
        instant ? 0 : SHOW_DELAY_MS,
      );
    };
    const onOver = (e: Event) => show(e, false);
    // Only keyboard focus shows the tag. A dialog that opens from a click moves focus to its first button, and that
    // must not pop up its tooltip on its own.
    const onFocus = (e: Event) => {
      const el = e.target as Element | null;
      if (el?.matches?.(":focus-visible")) show(e, true);
    };
    const onOut = (e: Event) => {
      const el = active.current;
      const next = (e as MouseEvent).relatedTarget as Node | null;
      if (el && !(next && el.contains(next))) hide();
    };

    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("focusout", hide);
    document.addEventListener("mousedown", hide);
    document.addEventListener("keydown", hide);
    window.addEventListener("scroll", hide, true);
    window.addEventListener("resize", hide);
    return () => {
      hide();
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("focusout", hide);
      document.removeEventListener("mousedown", hide);
      document.removeEventListener("keydown", hide);
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("resize", hide);
    };
  }, []);

  // Place the tag once its text is rendered and measurable.
  useEffect(() => {
    if (!tip || shown || !pending || !balloon.current) return;
    const el = balloon.current;
    const rect = pending.target.getBoundingClientRect();
    const roomAbove = rect.top - GAP - MARGIN;
    const roomBelow = window.innerHeight - rect.bottom - GAP - MARGIN;
    const fits = () => el.getBoundingClientRect().height <= Math.max(roomAbove, roomBelow);
    // Too tall for the space above or below: widen it step by step, up to the width of the screen, so the text
    // wraps into fewer lines. If even that is not enough, it scrolls inside a box that fits the bigger side.
    el.style.maxWidth = "";
    el.style.maxHeight = "";
    el.style.overflowY = "";
    const widest = window.innerWidth - MARGIN * 2;
    for (let w = el.getBoundingClientRect().width + 80; !fits() && w < widest + 80; w += 80) {
      el.style.maxWidth = `${Math.min(w, widest)}px`;
    }
    if (!fits()) {
      el.style.maxHeight = `${Math.max(roomAbove, roomBelow)}px`;
      el.style.overflowY = "auto";
    }
    const { width, height } = el.getBoundingClientRect();
    const left = Math.min(Math.max(rect.left + rect.width / 2 - width / 2, MARGIN), window.innerWidth - width - MARGIN);
    const above = height <= roomAbove || (height > roomBelow && roomAbove > roomBelow);
    const arrow = Math.min(Math.max(rect.left + rect.width / 2 - left, 14), width - 14);
    setTip({ ...tip, left, top: above ? rect.top - GAP - height : rect.bottom + GAP, side: above ? "top" : "bottom", arrow });
    setShown(true);
  }, [tip, shown, pending]);

  if (!tip) return null;
  return createPortal(
    <div
      ref={balloon}
      role="tooltip"
      data-side={tip.side}
      className={`tip-balloon ${tip.html ? "tip-balloon-rich" : ""} ${shown ? "is-shown" : ""}`}
      style={{ left: tip.left, top: tip.top }}
    >
      {tip.html ? <div className="tip-rich" dangerouslySetInnerHTML={{ __html: tip.html }} /> : tip.text}
      <span className="tip-arrow" style={{ left: tip.arrow }} aria-hidden="true" />
    </div>,
    document.body,
  );
}
