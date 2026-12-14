import { Check, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { useContent } from "@/i18n/context";

/** How long the card stays; the line along its bottom counts this down. */
const LIFE_MS = 6000;
/** How long it takes to slide away; keep it equal to the toast-out animation in contact.css. */
const OUT_MS = 450;

/** The card that says a message is on its way. It slides in from the right edge of the screen and back out when its time is up. The line
 * along the bottom is the clock itself: pointing at the card pauses it, and it goes on from where it stopped. */
export function SentToast({ title, body, onClose }: { title: string; body: string; onClose: () => void }) {
  const { ui } = useContent();
  const [leaving, setLeaving] = useState(false);
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => {
    if (!leaving) return;
    const id = window.setTimeout(() => closeRef.current(), OUT_MS);
    return () => window.clearTimeout(id);
  }, [leaving]);

  return createPortal(
    <div role="status" className="sent-toast glass-panel" data-leaving={leaving || undefined}>
      <div className="min-w-0 flex-1">
        <p className="sent-toast-title">
          <span aria-hidden="true">✦</span>
          {title}
        </p>
        <p className="sent-toast-note">
          <i aria-hidden="true" />
          {body}
        </p>
      </div>
      {/* A tick in the round outline of the Contact page's icons; pointed at, it becomes the close button. */}
      <button type="button" className="sent-toast-close" aria-label={ui.labels.close} onClick={() => setLeaving(true)}>
        <Check size={17} className="sent-toast-tick" aria-hidden="true" />
        <X size={17} className="sent-toast-x" aria-hidden="true" />
      </button>
      <i className="sent-toast-time notice-bar" style={{ animationDuration: `${LIFE_MS}ms` }} onAnimationEnd={() => setLeaving(true)} aria-hidden="true" />
    </div>,
    document.body,
  );
}
