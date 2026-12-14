import { Download, ExternalLink, Info } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";

import { GithubIcon } from "@/components/icons/BrandIcons";
import { renderEmphasis } from "@/components/ui/emphasis";
import { Reveal } from "@/components/ui/Reveal";
import { useContent } from "@/i18n/context";
import { format } from "@/lib/format";
import { isDownloadUrl } from "@/lib/github/projectLinks";
import type { Project } from "@/types/content";

import "./project-card.css";

interface ProjectCardProps {
  project: Project;
}

/* the links and the (i) are outlined squares of one size, each with only its icon, and they light up the same way; their names
   are read out from aria-label */
const ACTION = "tap pc-button grid size-7 place-items-center";

/** Puts the (i)'s tag right beside it, its arrow on it: on the right, else on the left, whichever has room for it. A phone has
 * room on neither side, so there it goes under the (i), or over it. It always stays inside the window (the top bar of small
 * screens counts as outside) and scrolls only when the window is shorter than the text. */
function place(button: HTMLElement, tag: HTMLElement) {
  // the same distance the site's other hover tags keep from what they are about
  const GAP = 10;
  const bar = document.querySelector<HTMLElement>("header.fixed");
  // the page's own column, so the tag does not lie over the side menu
  const column = button.closest("section")?.getBoundingClientRect().left ?? 0;
  const view = { left: Math.max(8, column - 8), right: document.documentElement.clientWidth - 8, top: (bar?.offsetHeight ?? 0) + 8, bottom: window.innerHeight - 8 };
  const [body, arrow] = tag.children as unknown as HTMLElement[];
  const at = button.getBoundingClientRect();
  const middle = { x: at.left + at.width / 2, y: at.top + at.height / 2 };
  const room = { right: view.right - at.right - GAP, left: at.left - view.left - GAP };
  const wider = room.right >= room.left ? "right" : "left";
  let side: "right" | "left" | "top" | "bottom" = room.right >= 320 ? "right" : room.left >= 320 ? "left" : wider;
  const beside = room[wider] >= 240;
  // the padding and border round the text are not part of what scrolls
  const frame = () => tag.offsetHeight - body.offsetHeight;

  tag.style.width = `min(24rem, ${beside ? room[side as "right" | "left"] : view.right - view.left}px)`;
  body.style.maxHeight = "";
  if (beside) {
    body.style.maxHeight = `${view.bottom - view.top - frame()}px`;
  } else {
    const height = tag.offsetHeight;
    const below = view.bottom - at.bottom - GAP;
    const above = at.top - view.top - GAP;
    side = below >= height || below >= above ? "bottom" : "top";
    body.style.maxHeight = `${Math.max(side === "bottom" ? below : above, 160) - frame()}px`;
  }
  tag.dataset.side = side;

  const { offsetWidth: width, offsetHeight: height } = tag;
  const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));
  const beyond = side === "right" ? at.right + GAP : side === "left" ? at.left - GAP - width : middle.x - width / 2;
  const past = side === "bottom" ? at.bottom + GAP : side === "top" ? at.top - GAP - height : middle.y - height / 2;
  // held inside the window on every side, also when the (i) is half scrolled away
  const x = clamp(beyond, view.left, view.right - width);
  const y = clamp(past, view.top, view.bottom - height);

  const anchor = (tag.offsetParent as HTMLElement).getBoundingClientRect();
  tag.style.left = `${x - anchor.left}px`;
  tag.style.top = `${y - anchor.top}px`;
  const upright = side === "right" || side === "left";
  arrow.style.top = upright ? `${clamp(middle.y - y, 14, height - 14) - 1}px` : "";
  arrow.style.left = upright ? "" : `${clamp(middle.x - x, 14, width - 14) - 1}px`;
}

/** The (i) beside the links. Pointing at it, or focusing it with the keyboard or a tap, shows the case study (problem, approach,
 * outcome) in the site's hover tag beside it. */
function CaseInfo({ project }: ProjectCardProps) {
  const { ui } = useContent();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLSpanElement>(null);
  const bubble = useRef<HTMLDivElement>(null);

  const parts = [
    { key: "problem", label: ui.projectDetail.problemLabel, text: project.problem },
    { key: "approach", label: ui.projectDetail.approachLabel, text: project.approach },
    { key: "outcome", label: ui.projectDetail.outcomeLabel, text: project.outcome },
  ].filter((part) => part.text);

  // placed before it is painted, and again while the page moves under it
  useLayoutEffect(() => {
    if (!open) return;
    const settle = () => {
      if (trigger.current && bubble.current) place(trigger.current, bubble.current);
    };
    settle();
    window.addEventListener("scroll", settle, { passive: true });
    window.addEventListener("resize", settle);
    return () => {
      window.removeEventListener("scroll", settle);
      window.removeEventListener("resize", settle);
    };
  }, [open]);

  const show = () => setOpen(true);

  return (
    <span
      ref={trigger}
      data-open={open || undefined}
      className="inline-flex self-stretch"
      onMouseEnter={show}
      onMouseLeave={() => setOpen(false)}
      onFocus={show}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <button type="button" aria-label={parts.map((part) => part.label).join(", ")} aria-expanded={open} onClick={show} className={`${ACTION} cursor-help`}>
        <Info size={14} />
      </button>
      {/* The same tag as the site's other hover tags (tooltip.css), but placed beside the (i) and able to take the pointer. */}
      <div ref={bubble} role="tooltip" className={`tip-balloon tip-balloon-rich pc-tip is-shown ${open ? "" : "hidden"}`}>
        <div tabIndex={-1} className="overflow-y-auto text-left font-sans tracking-normal outline-none">
          {parts.map((part) => (
            <div key={part.key} className="mt-3 border-t border-[var(--line)] pt-3 first:mt-0 first:border-t-0 first:pt-0">
              <p className="label flex items-center gap-2 !text-accent">
                {/* the star from the Contact page, over the short line */}
                <span className="w-4 shrink-0 text-center text-sm leading-none text-accent-2" aria-hidden="true">
                  ✦
                </span>
                {part.label}
              </p>
              <p className="pc-dash mt-1 text-[0.75rem] leading-normal text-muted">
                <span>{renderEmphasis(part.text ?? "")}</span>
              </p>
            </div>
          ))}
        </div>
        <span className="tip-arrow" aria-hidden="true" />
      </div>
    </span>
  );
}

/** One project, set straight on the page with no box round it: the kind with the links and the (i) across from it, then the name
 * and the overview. */
export function ProjectCard({ project }: ProjectCardProps) {
  const { ui } = useContent();
  const download = project.liveUrl ? isDownloadUrl(project.liveUrl) : false;

  return (
    // the project with its (i) open rises above its neighbours, so the bubble is never painted under one
    <Reveal className="relative has-[[data-open]]:z-20">
      <article data-project-slug={project.slug} className="pc-project flex h-full flex-col">
        {/* the kind on the left, the links and the (i) in the right corner; they take a line of their own when both do not fit */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
          <p className="pc-kind rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] text-muted">{project.kind}</p>
          <div className="ml-auto flex items-center gap-1.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={format(download ? ui.labels.download : ui.labels.liveDemo, { title: project.title })}
                className={ACTION}
              >
                {download ? <Download size={14} /> : <ExternalLink size={14} />}
              </a>
            )}
            <a href={project.repoUrl} target="_blank" rel="noreferrer" aria-label={format(ui.labels.repository, { title: project.title })} className={ACTION}>
              <GithubIcon size={14} />
            </a>
            <CaseInfo project={project} />
          </div>
        </div>
        {/* the star and the short line of the Contact page's rows, moving the same way */}
        <h3 className="pc-name mt-3 font-display text-2xl font-bold leading-tight">
          <span className="pc-star font-normal text-accent-2" aria-hidden="true">
            ✦
          </span>
          {project.title}
        </h3>
        <p className="pc-about mt-2 max-w-[68ch] text-[0.8125rem] leading-normal text-muted">
          <span className="pc-line" aria-hidden="true" />
          <span className="pc-about-text">{project.description}</span>
        </p>
      </article>
    </Reveal>
  );
}
