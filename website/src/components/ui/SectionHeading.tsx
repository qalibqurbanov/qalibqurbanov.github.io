import type { ReactNode } from "react";

import { renderEmphasis } from "@/components/ui/emphasis";
import { IntroGlow } from "@/components/ui/IntroGlow";
import { Reveal } from "@/components/ui/Reveal";

interface SectionProps {
  /** Id of the section; the menu links to it. */
  id: string;
  /** The name of the section. It is not drawn on the page (the menu already says where you are), but screen readers get it as the heading. */
  title: string;
  /** The page's opening line, drawn big in the gradient (see `PageIntro`). */
  headline?: string;
  /** A short lead under the headline; `**words**` are lit. */
  intro?: string;
  children: ReactNode;
}

/** The size of the opening line on every page, the same as the Home and Contact headlines. */
export const INTRO_HEADLINE_SIZE = "clamp(1.5rem, 3.4vw, 2.5rem)";

/** How every page opens: one big line in the display face and the cyan-to-magenta gradient, then a short lead with its key words lit,
 * with room under them before the content.
 * Each page draws it in the same place and the same size, so moving between pages, the opening stays put. */
export function PageIntro({ headline, intro }: { headline: string; intro?: string }) {
  return (
    <Reveal className="relative isolate mb-8">
      <IntroGlow />
      <p className="contact-grad w-fit max-w-full pb-[0.14em] font-display font-semibold leading-[1.18] tracking-tight" style={{ fontSize: INTRO_HEADLINE_SIZE }}>
        {headline}
      </p>
      {intro && <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{renderEmphasis(intro)}</p>}
    </Reveal>
  );
}

/** The frame every page after the first shares: the content in the page's column, under a heading only
 * a screen reader sees, opened by the page's intro when it has one. */
export function Section({ id, title, headline, intro, children }: SectionProps) {
  return (
    <section id={id} className="px-5 pt-8 sm:px-6 lg:px-10 lg:pt-14 xl:px-14">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <h2 className="sr-only">{title}</h2>
        </Reveal>
        {headline && <PageIntro headline={headline} intro={intro} />}
        {children}
      </div>
    </section>
  );
}
