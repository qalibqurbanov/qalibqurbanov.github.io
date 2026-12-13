import { ArrowUpRight, Plus } from "lucide-react";
import { useState } from "react";

import { Behind } from "./Behind";
import "./minimal.css";
import { Actions, Figures, useBits } from "./ProjectCardLab";
import type { CardProps, Variant } from "./ProjectCardLab";

/* The minimalist set: the menu card's quiet dark glass (or nothing at all), hairlines, type and lots of air. Every one keeps the whole
   case study on the card. */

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

/** The chosen part's words, all in one cell so the card never jumps. */
function Words({ parts, active, className = "" }: { parts: Part[]; active: number; className?: string }) {
  return (
    <div className={`mn-stack ${className}`}>
      {parts.map((part, i) => (
        <p key={part.key} data-on={i === active} aria-hidden={i !== active} className="text-sm leading-relaxed text-muted">
          {part.text}
        </p>
      ))}
    </div>
  );
}

/** A row of plain words; the chosen one is lit. */
function Choices({ parts, active, choose, className = "" }: { parts: Part[]; active: number; choose: (n: number) => void; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-x-5 gap-y-1 ${className}`}>
      {parts.map((part, n) => (
        <button key={part.key} type="button" aria-pressed={n === active} onClick={() => choose(n)} className={`label cursor-pointer border-b pb-1 transition-colors ${n === active ? "border-accent !text-text" : "border-transparent hover:!text-text"}`}>
          {part.label}
        </button>
      ))}
    </div>
  );
}

const glass = "mn-glass rounded-xl border border-border";

/* ---- 68 Quiet ---- */
function Quiet({ project }: CardProps) {
  const parts = useStory(project);
  const [i, setI] = useState(0);
  return (
    <article className={`${glass} flex h-full flex-col p-6`}>
      <p className="label">{project.kind}</p>
      <h3 className="mt-2 font-display text-xl font-semibold">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed">{project.description}</p>
      <div className="mt-auto pt-6">
        <Actions project={project} info={<Behind label={project.title}>
      <Choices parts={parts} active={i} choose={setI} className="mt-6" />
      <Words parts={parts} active={i} className="mt-3" />
</Behind>} />
      </div>
    </article>
  );
}

/* ---- 69 Hairlines: no box at all ---- */
function Hairlines({ project }: CardProps) {
  const parts = useStory(project);
  return (
    <article className="mb-8 border-t border-border pt-5">
      <div className="grid gap-6 md:grid-cols-[14rem_1fr]">
        <div>
          <h3 className="font-display text-lg font-semibold">{project.title}</h3>
          <p className="label mt-1">{project.kind}</p>
<p className="mt-2 text-sm leading-relaxed">{project.description}</p>
          <div className="mt-4">
            <Actions project={project} info={<Behind label={project.title}>
        <dl>
          {parts.map((part) => (
            <div key={part.key} className="grid gap-1 border-b border-border py-3 first:pt-0 last:border-0 sm:grid-cols-[7rem_1fr]">
              <dt className="label !text-accent">{part.label}</dt>
              <dd className="text-sm leading-relaxed text-muted">{part.text}</dd>
            </div>
          ))}
        </dl>
</Behind>} />
          </div>
        </div>
      </div>
    </article>
  );
}

/* ---- 70 Margin line ---- */
function Margin({ project }: CardProps) {
  const parts = useStory(project);
  const [i, setI] = useState(0);
  return (
    <article className="flex h-full flex-col border-l border-border py-1 pl-6 transition-colors duration-300 hover:border-accent">
      <p className="label">{project.kind}</p>
      <h3 className="mt-1 font-display text-xl font-semibold">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed">{project.description}</p>
      <div className="mt-auto pt-5">
        <Actions project={project} info={<Behind label={project.title}>
      <Choices parts={parts} active={i} choose={setI} className="mt-5" />
      <Words parts={parts} active={i} className="mt-3" />
</Behind>} />
      </div>
    </article>
  );
}

/* ---- 71 Large number ---- */
function Numbered({ project }: CardProps) {
  const parts = useStory(project);
  const [i, setI] = useState(0);
  return (
    <article className={`${glass} flex h-full flex-col p-6`}>
      <h3 className="font-display text-lg font-semibold">{project.title}</h3>
      <p className="label mt-1">{project.kind}</p>
<p className="mt-2 text-sm leading-relaxed">{project.description}</p>
<div className="mt-auto pt-6">
<Actions project={project} info={<Behind label={project.title}>
      <div className="mt-8 flex items-baseline gap-3">
        <span className="font-display text-5xl font-light text-accent">0{i + 1}</span>
        <span className="label">{parts[i]?.label}</span>
      </div>
      <Words parts={parts} active={i} className="mt-3" />
        <div className="flex gap-2">
          {parts.map((part, n) => (
            <button key={part.key} type="button" aria-label={part.label} aria-pressed={n === i} onClick={() => setI(n)} className="grid h-6 w-6 cursor-pointer place-items-center">
              <span className={`h-1.5 rounded-full transition-all ${n === i ? "w-5 bg-accent" : "w-1.5 bg-muted/60"}`} />
            </button>
          ))}
        </div>
</Behind>} />
</div>
    </article>
  );
}

/* ---- 72 Plus rows ---- */
function PlusRows({ project }: CardProps) {
  const parts = useStory(project);
  const [open, setOpen] = useState(-1);
  return (
    <article className={`${glass} flex h-full flex-col p-6`}>
      <h3 className="font-display text-lg font-semibold">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
      <div className="mt-auto pt-5">
        <Actions project={project} info={<Behind label={project.title}>
      <div className="mt-5 divide-y divide-border border-y border-border">
        {parts.map((part, n) => (
          <div key={part.key}>
            <button type="button" aria-expanded={n === open} onClick={() => setOpen(n === open ? -1 : n)} className="flex w-full cursor-pointer items-center justify-between py-3 text-left text-sm">
              {part.label}
              <Plus size={14} aria-hidden="true" className={`transition-transform duration-300 ${n === open ? "rotate-45 text-accent" : "text-muted"}`} />
            </button>
            <div className="mn-open" data-open={n === open}>
              <div>
                <p className="pb-3 text-sm leading-relaxed text-muted">{part.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
</Behind>} />
      </div>
    </article>
  );
}

/* ---- 73 Index ---- */
function Index({ project }: CardProps) {
  const parts = useStory(project);
  const [i, setI] = useState(0);
  return (
    <article className="mb-8 border-t border-border pt-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-xl font-semibold">{project.title}</h3>
        <p className="label">{project.kind}</p>
      </div>
<p className="mt-2 text-sm leading-relaxed">{project.description}</p>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <Actions project={project} info={<Behind label={project.title}>
      <div className="mt-5 grid gap-6 sm:grid-cols-[9rem_1fr]">
        <div className="flex flex-col items-start gap-2">
          {parts.map((part, n) => (
            <button key={part.key} type="button" aria-pressed={n === i} onClick={() => setI(n)} onMouseEnter={() => setI(n)} className={`flex cursor-pointer items-center gap-2 text-sm transition-colors ${n === i ? "text-text" : "text-muted hover:text-text"}`}>
              <span className={`h-px transition-all ${n === i ? "w-5 bg-accent" : "w-2 bg-muted"}`} />
              {part.label}
            </button>
          ))}
        </div>
        <Words parts={parts} active={i} />
      </div>
</Behind>} />
        <Figures project={project} />
      </div>
    </article>
  );
}

/* ---- 74 Segments ---- */
function Segments({ project }: CardProps) {
  const parts = useStory(project);
  const [i, setI] = useState(0);
  return (
    <article className={`${glass} flex h-full flex-col p-6`}>
      <h3 className="text-center font-display text-lg font-semibold">{project.title}</h3>
      <p className="label mt-1 text-center">{project.kind}</p>
      <div className="mt-auto flex justify-center pt-6">
        <Actions project={project} info={<Behind label={project.title}>
      <div className="relative mt-5 flex rounded-full border border-border p-1">
        <span className="absolute inset-y-1 rounded-full bg-text/10 transition-all duration-300" style={{ left: `calc(0.25rem + ${i} * (100% - 0.5rem) / ${parts.length})`, width: `calc((100% - 0.5rem) / ${parts.length})` }} />
        {parts.map((part, n) => (
          <button key={part.key} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`relative flex-1 cursor-pointer truncate px-2 py-1.5 text-xs ${n === i ? "text-text" : "text-muted"}`}>
            {part.label}
          </button>
        ))}
      </div>
      <Words parts={parts} active={i} className="mt-4 text-center" />
</Behind>} />
      </div>
    </article>
  );
}

/* ---- 75 One sentence: the description large, the rest in a step through ---- */
function Sentence({ project }: CardProps) {
  const parts = useStory(project);
  const [i, setI] = useState(0);
  return (
    <article className={`${glass} flex h-full flex-col p-6`}>
      <p className="label">
        {project.title} · {project.kind}
      </p>
      <h3 className="mt-4 font-display text-xl font-medium leading-snug">{project.description}</h3>
      <div className="mt-auto pt-6">
        <Actions project={project} info={<Behind label={project.title}>
      <div className="mt-6 border-t border-border pt-4">
        <button type="button" onClick={() => setI((v) => (v + 1) % parts.length)} className="label flex cursor-pointer items-center gap-2 !text-accent">
          {parts[i]?.label} <ArrowUpRight size={12} aria-hidden="true" className="rotate-45" />
        </button>
        <Words parts={parts} active={i} className="mt-2" />
      </div>
</Behind>} />
      </div>
    </article>
  );
}

/* ---- 76 Columns ---- */
function Columns({ project }: CardProps) {
  const parts = useStory(project);
  return (
    <article className={`${glass} mb-5 p-7`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-semibold">{project.title}</h3>
          <p className="label mt-1">{project.kind}</p>
        </div>
        <Actions project={project} info={<Behind label={project.title}>
      <div className="mt-7 grid gap-6 md:grid-cols-3">
        {parts.map((part) => (
          <div key={part.key} className="border-t border-border pt-3">
            <p className="label !text-text">{part.label}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{part.text}</p>
          </div>
        ))}
      </div>
</Behind>} />
      </div>
<p className="mt-4 text-sm leading-relaxed">{project.description}</p>
    </article>
  );
}

/* ---- 77 Document ---- */
function Document({ project }: CardProps) {
  const parts = useStory(project);
  const { stack } = useBits(project);
  return (
    <article className={`${glass} flex h-full flex-col p-7`}>
      <h3 className="font-mono text-base">
        <span className="text-muted"># </span>
        {project.title}
      </h3>
<p className="mt-2 text-sm leading-relaxed">{project.description}</p>
      <p className="mt-5 font-mono text-xs text-muted">{stack.join(", ")}</p>
      <div className="mt-auto pt-5">
        <Actions project={project} info={<Behind label={project.title}>
      {parts.map((part) => (
        <section key={part.key} className="mt-5">
          <h4 className="font-mono text-xs text-accent">## {part.label}</h4>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{part.text}</p>
        </section>
      ))}
</Behind>} />
      </div>
    </article>
  );
}

export const MINIMAL_VARIANTS: Variant[] = [
  { name: "Quiet", note: "Dark glass, plain words for the parts, a thin line under the chosen one.", Card: Quiet },
  { name: "Hairlines", note: "No box: thin lines and a two-column list.", Card: Hairlines, layout: "list" },
  { name: "Margin line", note: "Only a line on the left, which lights up on hover.", Card: Margin },
  { name: "Large number", note: "A light numeral and three dots.", Card: Numbered },
  { name: "Plus rows", note: "Closed rows that open one at a time.", Card: PlusRows },
  { name: "Side index", note: "A short index on the left; point at a line to read it.", Card: Index, layout: "list" },
  { name: "Segments", note: "Centred, with one pill that slides.", Card: Segments },
  { name: "One sentence", note: "The description large; press the label to step through the story.", Card: Sentence },
  { name: "Three columns", note: "Everything in view, ruled into columns.", Card: Columns, layout: "list" },
  { name: "Document", note: "Set like a plain readme.", Card: Document },
];
