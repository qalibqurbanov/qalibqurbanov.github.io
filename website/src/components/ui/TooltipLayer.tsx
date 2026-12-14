import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

interface Tip {
  /** The element the tag is about. */
  target: HTMLElement;
  text: string;
  /** Set for a rich tag: the markup of the element's hidden `[data-tip-content]` child, shown instead of plain text. */
  html?: string;
}

const GAP = 10;
const MARGIN = 8;
const SHOW_DELAY_MS = 250;

/** Puts the tag above the thing it is about, else below it, and always wholly on the screen. */
function place(el: HTMLElement, target: HTMLElement) {
  const rect = target.getBoundingClientRect();
  // The screen the tag has to stay in, without the scrollbar.
  const viewWidth = document.documentElement.clientWidth;
  const viewHeight = document.documentElement.clientHeight;
  const roomAbove = rect.top - GAP - MARGIN;
  const roomBelow = viewHeight - rect.bottom - GAP - MARGIN;
  // The layout size, which the small entrance movement does not change.
  const fits = () => el.offsetHeight <= Math.max(roomAbove, roomBelow);
  // Too tall for the space above or below: widen it step by step, up to the width of the screen, so the text
  // wraps into fewer lines. If even that is not enough, it scrolls inside a box that fits the bigger side.
  el.style.maxWidth = "";
  el.style.maxHeight = "";
  el.style.overflowY = "";
  const widest = viewWidth - MARGIN * 2;
  for (let w = el.offsetWidth + 80; !fits() && w < widest + 80; w += 80) {
    el.style.maxWidth = `${Math.min(w, widest)}px`;
  }
  if (!fits()) {
    el.style.maxHeight = `${Math.max(roomAbove, roomBelow, 80)}px`;
    el.style.overflowY = "auto";
  }
  const { offsetWidth: width, offsetHeight: height } = el;
  const middle = rect.left + rect.width / 2;
  const left = Math.max(MARGIN, Math.min(middle - width / 2, viewWidth - width - MARGIN));
  const above = height <= roomAbove || (height > roomBelow && roomAbove > roomBelow);
  // Held on the screen whatever the thing it is about does: half scrolled away, taller than the window, or still sliding in.
  const top = Math.max(MARGIN, Math.min(above ? rect.top - GAP - height : rect.bottom + GAP, viewHeight - height - MARGIN));
  el.style.left = `${left}px`;
  el.style.top = `${top}px`;
  el.dataset.side = above ? "top" : "bottom";
  const arrow = el.querySelector<HTMLElement>(":scope > .tip-arrow");
  if (arrow) arrow.style.left = `${Math.min(Math.max(middle - left, 14), width - 14)}px`;
}

/** Replaces the browser's own `title` tooltip with the site's tag: any element carrying a `title` gets one on hover
 * or keyboard focus. The title is moved to `data-tip` while the element is pointed at, so the native bubble never
 * shows, and put back afterwards. An element marked `data-tip-rich` gets a bigger tag instead, filled with the
 * markup of its hidden `[data-tip-content]` child (titled sections, lists). One marked `data-tip-click` also shows its tag when
 * clicked or tapped, for a button whose only job is to show it. */
export function TooltipLayer() {
  const [tip, setTip] = useState<Tip | null>(null);
  const [shown, setShown] = useState(false);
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
          setTip({ target, text: text ?? "", html });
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
    // After the press has hidden any tag, a button that exists to show one brings it back.
    const onClick = (e: Event) => {
      if ((e.target as Element | null)?.closest?.("[data-tip-click]")) show(e, true);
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
    document.addEventListener("click", onClick);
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
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", hide);
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("resize", hide);
    };
  }, []);

  // Placed once its text is rendered and measurable, and again whenever its size changes (a font that arrives late, say),
  // so a tag that grows does not run off the screen.
  useLayoutEffect(() => {
    const el = balloon.current;
    if (!tip || !el) return;
    place(el, tip.target);
    setShown(true);
    const watch = new ResizeObserver(() => place(el, tip.target));
    watch.observe(el);
    return () => watch.disconnect();
  }, [tip]);

  if (!tip) return null;
  return createPortal(
    <div
      ref={balloon}
      role="tooltip"
      className={`tip-balloon ${tip.html ? "tip-balloon-rich" : ""} ${shown ? "is-shown" : ""}`}
    >
      {tip.html ? <div className="tip-rich" dangerouslySetInnerHTML={{ __html: tip.html }} /> : tip.text}
      <span className="tip-arrow" aria-hidden="true" />
    </div>,
    document.body,
  );
}
