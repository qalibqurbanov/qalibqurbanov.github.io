import type { ReactNode } from "react";

import { blogHref } from "@/hooks/useProjectRoute";

/** Inline markup: `**text**` is set heavier, `==text==` as a technical term in mono, `[text](https://…)` as a link that opens in a new tab,
 * and `[text](blog:slug)` as a link to an article on this site, which opens in place. A link can sit inside a term or a heavier
 * phrase: `==[GoldSrc](https://…)==` is a mono term that you can click. */
export function renderEmphasis(text: string): ReactNode {
  return text
    .split(/(\*\*[^*]+\*\*|==.+?==)/g)
    .filter(Boolean)
    .map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={index} className="font-semibold text-text">
            {renderLinks(part.slice(2, -2))}
          </strong>
        );
      }
      if (part.startsWith("==") && part.endsWith("==")) {
        return (
          <code key={index} className="font-mono text-[0.85em] text-accent">
            {renderLinks(part.slice(2, -2))}
          </code>
        );
      }
      return <span key={index}>{renderLinks(part)}</span>;
    });
}

const LINK_SPLIT = /(\[[^\]]+\]\((?:https?:\/\/(?:[^()\s]|\([^()\s]*\))+|blog:[a-z0-9-]+)\))/g;
const LINK_PARTS = /^\[([^\]]+)\]\((https?:\/\/(?:[^()\s]|\([^()\s]*\))+|blog:[a-z0-9-]+)\)$/;
const LINK_CLASS =
  "underline decoration-current/40 underline-offset-4 transition-[text-decoration-color,color] duration-200 hover:text-accent-2 hover:decoration-current";

/** `[text](url)` becomes a link to another site (the address may itself hold a pair of brackets, as in `…/Half-Life_(video_game)`), in a new
 * tab; `[text](blog:slug)` becomes a link to that article here, in the same tab, in the cyan of the clickable terms around it (even
 * inside a heavier phrase, which is otherwise white). Both are underlined softly and lit when pointed at. */
function renderLinks(text: string): ReactNode {
  return text.split(LINK_SPLIT).map((part, index) => {
    const link = LINK_PARTS.exec(part);
    if (!link) return part;
    const [, label, target] = link;
    if (target.startsWith("blog:")) {
      return (
        <a key={index} href={blogHref(target.slice(5))} className={`${LINK_CLASS} text-accent`}>
          {label}
        </a>
      );
    }
    return (
      <a key={index} href={target} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
        {label}
      </a>
    );
  });
}
