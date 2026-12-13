import { Info } from "lucide-react";
import type { ReactNode } from "react";

import { Behind } from "./Behind";
import "./minimal.css";
import { Actions, Figures, useBits } from "./ProjectCardLab";
import type { CardProps, Variant } from "./ProjectCardLab";

/* The (i) set: the card keeps only the name, the overview and the links, and the problem, the approach and the outcome wait behind an
   (i). Pointing at it, or focusing it with the keyboard or a tap, shows them; the pointer can move into the text to scroll it. */

type Part = { key: string; label: string; text: string };

function useStory(project: CardProps["project"]): Part[] {
  const { ui } = useBits(project);
  const d = ui.projectDetail;
  const all = [
    { key: "problem", label: d.problemLabel, text: project.problem },
    { key: "approach", label: d.approachLabel, text: project.approach },
    { key: "outcome", label: d.outcomeLabel, text: project.outcome },
  ];
  return all.filter((part): part is Part => Boolean(part.text));
}

function Story({ parts }: { parts: Part[] }) {
  return (
    <>
      {parts.map((part) => (
        <span key={part.key} className="mt-3 block first:mt-0">
          <span className="label block !text-accent">{part.label}</span>
          <span className="mt-1 block text-[0.8125rem] leading-normal text-muted">{part.text}</span>
        </span>
      ))}
    </>
  );
}

const HIDDEN = "invisible opacity-0 transition-all duration-200";
const SHOWN = "group-hover/info:visible group-hover/info:opacity-100 group-focus-within/info:visible group-focus-within/info:opacity-100";

const glass = "mn-glass relative rounded-xl border border-border p-4 hover:z-20 focus-within:z-20";
const Kind = ({ children }: { children: ReactNode }) => <p className="label !text-accent-2">{children}</p>;
const Name = ({ children }: { children: ReactNode }) => <h3 className="mt-0.5 font-display text-base font-semibold leading-snug">{children}</h3>;
const Overview = ({ children }: { children: ReactNode }) => <p className="mt-2 text-[0.8125rem] leading-normal">{children}</p>;

/* ---- Corner ---- */
function Corner({ project }: CardProps) {
  const parts = useStory(project);
  return (
    <article className={`${glass} flex h-full flex-col`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <Kind>{project.kind}</Kind>
          <Name>{project.title}</Name>
        </div>
      </div>
      <Overview>{project.description}</Overview>
      <div className="mt-auto pt-3.5">
        <Actions project={project} info={
<Behind label={project.title}>
<Story parts={parts} />
</Behind>
} />
      </div>
    </article>
  );
}

/* ---- Beside the links, opening upward ---- */
function Footer({ project }: CardProps) {
  const parts = useStory(project);
  return (
    <article className={`${glass} flex h-full flex-col`}>
      <Kind>{project.kind}</Kind>
      <Name>{project.title}</Name>
      <Overview>{project.description}</Overview>
      <div className="mt-auto pt-3.5">
        <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
          <Actions project={project} info={
<Behind label={project.title}>
<Story parts={parts} />
</Behind>
} />
        </div>
      </div>
    </article>
  );
}

/* ---- One (i) for each part ---- */
function Each({ project }: CardProps) {
  const parts = useStory(project);
  return (
    <article className={`${glass} flex h-full flex-col`}>
      <Kind>{project.kind}</Kind>
      <Name>{project.title}</Name>
      <Overview>{project.description}</Overview>
      <div className="mt-auto pt-3.5">
        <Actions
          project={project}
          info={parts.map((part) => (
            <Behind key={part.key} label={part.label} text={part.label}>
              <Story parts={[part]} />
            </Behind>
          ))}
        />
      </div>
    </article>
  );
}

/* ---- The whole card turns into the story ---- */
function Cover({ project }: CardProps) {
  const parts = useStory(project);
  return (
    <article className={`${glass} flex min-h-64 flex-col`}>
      <Kind>{project.kind}</Kind>
      <Name>{project.title}</Name>
      <Overview>{project.description}</Overview>
      <div className="mt-auto pt-3.5">
        <Actions
          project={project}
          info={
      <span className="group/info">
        <button type="button" aria-label={project.title} className="tap relative z-40 grid h-7 w-7 cursor-help place-items-center rounded-full text-muted group-hover/info:text-accent group-focus-within/info:text-accent">
          <Info size={15} />
        </button>
        <span role="tooltip" className={`absolute inset-0 z-30 block overflow-y-auto rounded-xl bg-surface p-4 pb-12 ${HIDDEN} ${SHOWN}`}>
          <Story parts={parts} />
        </span>
      </span>
          }
        />
      </div>
    </article>
  );
}

/* ---- No box, the (i) right after the name ---- */
function Bare({ project }: CardProps) {
  const parts = useStory(project);
  return (
    <article className="relative flex h-full flex-col border-t border-border pt-3 hover:z-20 focus-within:z-20">
      <Kind>{project.kind}</Kind>
      <div className="flex items-center gap-1">
        <Name>{project.title}</Name>
      </div>
      <Overview>{project.description}</Overview>
      <div className="mt-auto pt-3.5">
        <Actions project={project} info={
<Behind label={project.title}>
<Story parts={parts} />
</Behind>
} />
      </div>
    </article>
  );
}

/* ---- One project to a row ---- */
function Row({ project }: CardProps) {
  const parts = useStory(project);
  return (
    <article className="relative flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-border py-4 hover:z-20 focus-within:z-20">
      <div className="min-w-0 flex-1 basis-72">
        <div className="flex items-center gap-1">
          <h3 className="font-display text-base font-semibold">{project.title}</h3>
        </div>
        <Overview>{project.description}</Overview>
        <Figures project={project} className="mt-2" />
      </div>
      <Actions project={project} info={
<Behind label={project.title}>
<Story parts={parts} />
</Behind>
} />
    </article>
  );
}

export const INFO_VARIANTS: Variant[] = [
  { name: "Info plain", note: "A small card, the name and kind on top.", Card: Corner },
  { name: "Info footer", note: "A line above the links.", Card: Footer },
  { name: "Info for each", note: "One (i) each for the problem, the approach and the outcome, beside the links.", Card: Each },
  { name: "Info cover", note: "The story covers the whole card while you point at the (i).", Card: Cover },
  { name: "Info bare", note: "No box, only a line on top.", Card: Bare },
  { name: "Info rows", note: "One project to a row.", Card: Row, layout: "list" },
];
