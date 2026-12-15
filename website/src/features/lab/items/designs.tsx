import type { CSSProperties, PointerEvent } from "react";
import { useRef, useState } from "react";

import { useMenu } from "../menus/useMenu";

type Menu = ReturnType<typeof useMenu>;

/** The place of a highlight: on the page that is pointed at (or focused), and back on the open one when that ends. */
function useGlide(m: Menu) {
  const [pointed, setPointed] = useState<number | null>(null);
  const open = m.pages.findIndex((p) => p.active);
  return {
    at: pointed ?? Math.max(open, 0),
    hidden: pointed === null && open < 0,
    on: (index: number) => ({ onMouseEnter: () => setPointed(index), onFocus: () => setPointed(index) }),
    off: { onMouseLeave: () => setPointed(null), onBlur: () => setPointed(null) },
  };
}

/** Where the pointer is on the list, in rows (the middle of row 0 is 0.5), and in pixels from its corner. Keyboard focus counts as the middle of a row. */
function usePointer(count: number) {
  const ref = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState<{ row: number; x: number; y: number } | null>(null);
  const move = (event: PointerEvent) => {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    const y = event.clientY - box.top;
    setAt({ row: y / (box.height / count), x: event.clientX - box.left, y });
  };
  const focusRow = (index: number) => {
    const box = ref.current?.getBoundingClientRect();
    if (box) setAt({ row: index + 0.5, x: box.width / 2, y: (index + 0.5) * (box.height / count) });
  };
  return { ref, at, onPointerMove: move, onPointerLeave: () => setAt(null), onBlur: () => setAt(null), focusRow };
}

/** How near a row is to a point: 1 on it, falling smoothly to 0 `reach` rows away. */
const near = (row: number | undefined, index: number, reach: number) => {
  if (row === undefined) return 0;
  const k = Math.max(0, 1 - Math.abs(row - (index + 0.5)) / reach);
  return k * k;
};

/** Wave: plain words that lean toward the pointer, the nearest the most, the way a ripple passes through a line of type. */
export function Wave() {
  const m = useMenu();
  const { ref, at, focusRow, ...events } = usePointer(m.pages.length);
  return (
    <ul className="it it-wave" ref={ref} {...events}>
      {m.pages.map((page) => (
        <li key={page.href} style={{ "--k": near(at?.row, page.index, 2.1).toFixed(3) } as CSSProperties}>
          <a href={page.href} aria-current={page.active || undefined} onFocus={() => focusRow(page.index)}>
            <span>
              <i aria-hidden="true">✦</i>
              {page.label}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Torch: a soft light that follows the pointer through the list, and the words it passes over come alive. */
export function Torch() {
  const m = useMenu();
  const { ref, at, focusRow, ...events } = usePointer(m.pages.length);
  return (
    <ul className="it it-torch" ref={ref} data-on={at ? "" : undefined} style={{ "--mx": `${at?.x ?? 0}px`, "--my": `${at?.y ?? 0}px` } as CSSProperties} {...events}>
      {m.pages.map((page) => (
        <li key={page.href} style={{ "--k": near(at?.row, page.index, 1.8).toFixed(3) } as CSSProperties}>
          <a href={page.href} aria-current={page.active || undefined} onFocus={() => focusRow(page.index)}>
            <span>
              {page.label}
              <i aria-hidden="true" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Roll: pointed at, a word rolls up and its twin in the site's gradient rolls in; the open page rests on the twin. */
export function Roll() {
  const m = useMenu();
  return (
    <ul className="it it-roll">
      {m.pages.map((p) => (
        <li key={p.href}>
          <a href={p.href} aria-current={p.active || undefined}>
            <span className="w">
              <b>{p.number}</b>
              <span className="r">
                <em>{p.label}</em>
                <em aria-hidden="true">{p.label}</em>
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Arc: the pages stand centred along a gentle curve, and the open one carries a glowing bead. */
export function Arc() {
  const m = useMenu();
  const count = m.pages.length;
  return (
    <ul className="it it-arc">
      {m.pages.map((p) => {
        const bend = Math.sin((Math.PI * (p.index + 0.5)) / count) - 0.64;
        return (
          <li key={p.href} style={{ "--bend": bend.toFixed(3) } as CSSProperties}>
            <a href={p.href} aria-current={p.active || undefined}>
              <span>
                <i aria-hidden="true" />
                {p.label}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** Viewfinder: four fine corners frame whichever page is pointed at, and glide to the next one, like the frame of a camera. */
export function Viewfinder() {
  const m = useMenu();
  const g = useGlide(m);
  return (
    <ul className="it it-finder" {...g.off} style={{ "--at": g.at } as CSSProperties}>
      <i className="frame" data-hidden={g.hidden || undefined} />
      {m.pages.map((p) => (
        <li key={p.href}>
          <a href={p.href} aria-current={p.active || undefined} {...g.on(p.index)}>
            {p.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Counter: one large number tells where you are, and rolls to the number of the page you point at, before you go there. */
export function Counter() {
  const m = useMenu();
  const g = useGlide(m);
  return (
    <div className="it it-counter" style={{ "--at": g.at } as CSSProperties}>
      <div className="num" aria-hidden="true">
        <ol>
          {m.pages.map((p) => (
            <li key={p.href}>{p.number}</li>
          ))}
        </ol>
        <small>/ {String(m.pages.length).padStart(2, "0")}</small>
      </div>
      <ul {...g.off}>
        {m.pages.map((p) => (
          <li key={p.href}>
            <a href={p.href} aria-current={p.active || undefined} {...g.on(p.index)}>
              <span>{p.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
