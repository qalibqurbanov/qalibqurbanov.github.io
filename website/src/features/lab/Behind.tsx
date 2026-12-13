import { Info } from "lucide-react";
import type { CSSProperties, ReactNode, SyntheticEvent } from "react";
import { useState } from "react";

import "./behind.css";

/** An (i) that sits beside a card's links and keeps the case study out of sight until it is pointed at, or focused with the keyboard
 * or a tap. The bubble is as wide as the card, opens under the (i), or over it when there is more room there, and can be used. */
export function Behind({ label, text, children }: { label: string; text?: string; children: ReactNode }) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [place, setPlace] = useState<{ box: CSSProperties; height: number }>({ box: {}, height: 440 });

  const measure = (event: SyntheticEvent<HTMLElement>) => {
    const own = event.currentTarget.getBoundingClientRect();
    const card = (event.currentTarget.closest("article") ?? event.currentTarget).getBoundingClientRect();
    const page = document.documentElement;
    const width = Math.min(Math.max(card.width - 16, 288), page.clientWidth - 16);
    const left = Math.min(Math.max(card.left + 8, 8), page.clientWidth - 8 - width);
    const below = page.clientHeight - own.bottom - 8;
    const above = own.top - 8;
    const up = below < 320 && above > below;
    setPlace({ box: { width, left: left - own.left, ...(up ? { bottom: "100%" } : { top: "100%" }) }, height: Math.min(440, Math.max(up ? above : below, 220)) });
  };

  return (
    <span
      data-behind=""
      data-open={hovered || focused || undefined}
      className="relative inline-flex shrink-0 items-center"
      onMouseEnter={(event) => {
        measure(event);
        setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      onFocus={(event) => {
        if (!hovered && !focused) measure(event);
        setFocused(true);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <button type="button" aria-label={label} className={`tap inline-flex h-7 min-w-7 cursor-help items-center justify-center gap-1 rounded-full transition-colors hover:text-accent ${hovered || focused ? "text-accent" : "text-muted"}`}>
        <Info size={16} />
        {text && <span className="label pr-1">{text}</span>}
      </button>
      {(hovered || focused) && (
        <div className="absolute z-40 text-left" style={place.box}>
          <div className="overflow-y-auto rounded-xl border border-border bg-surface p-4 font-sans text-sm font-normal normal-case shadow-2xl [&>*:first-child]:!mt-0" style={{ maxHeight: place.height }}>
            {children}
          </div>
        </div>
      )}
    </span>
  );
}
