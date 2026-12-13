import { ChevronLeft, ChevronRight, CircleCheck, Info, Plus, TriangleAlert, Wrench } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

import { formatDate } from "@/lib/time/date";

import { Behind } from "./Behind";
import "./compact.css";
import { Actions, Figures, useBits } from "./ProjectCardLab";
import type { CardProps, Variant } from "./ProjectCardLab";

/* The compact set: the same story as the mixes (the problem, the approach, the outcome, the stack), but grouped, so a card stays
   small. Every group is a real part of the page, never a modal: the panels sit in one cell on top of each other, so the card is as
   tall as the tallest one and nothing jumps when the tab changes. */

type Project = CardProps["project"];
type Part = { key: "overview" | "problem" | "approach" | "outcome"; label: string; short: string; body: ReactNode };

const date = (iso: string | null | undefined) => (iso ? formatDate(iso, "en") : "—");
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Overview (the description and the stack), then the three parts of the case study. */
function useParts(project: Project): Part[] {
  const { ui, stack } = useBits(project);
  const d = ui.projectDetail;
  const text = (value: string | undefined) => <p className="text-sm leading-relaxed text-muted">{value}</p>;
  const parts: Part[] = [
    {
      key: "overview",
      label: d.overviewTab,
      short: "Info",
      body: (
        <div>
          <p className="text-sm leading-relaxed">{project.description}</p>
          <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted">
            {stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </p>
        </div>
      ),
    },
  ];
  if (project.problem) parts.push({ key: "problem", label: d.problemLabel, short: "Problem", body: text(project.problem) });
  if (project.approach) parts.push({ key: "approach", label: d.approachLabel, short: "Approach", body: text(project.approach) });
  if (project.outcome) parts.push({ key: "outcome", label: d.outcomeLabel, short: "Outcome", body: text(project.outcome) });
  return parts;
}

/** The panels in one cell; the one that is on is visible. */
function Panels({ parts, active }: { parts: Part[]; active: number }) {
  return (
    <div className="cp-stack">
      {parts.map((part, i) => (
        <div key={part.key} data-on={i === active} id={`panel-${part.key}`} role="tabpanel" aria-hidden={i !== active}>
          {part.body}
        </div>
      ))}
    </div>
  );
}

function Head({ project, right }: { project: Project; right?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="label !text-accent-2">{project.kind}</p>
        <h3 className="mt-1 font-display text-lg font-semibold leading-snug">{project.title}</h3>
      </div>
      {right}
    </div>
  );
}

function Foot({ project, info }: { project: Project; info?: ReactNode }) {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
      <Actions project={project} info={info} />
    </div>
  );
}

const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <article className={`rounded-xl border border-border bg-surface transition-colors hover:border-accent/40 ${className}`}>{children}</article>
);

/* ---- 38 Underline tabs ---- */
function UnderlineTabs({ project }: CardProps) {
  const parts = useParts(project).slice(1);
  const [i, setI] = useState(0);
  return (
    <Card className="p-5">
      <Head project={project} right={<Figures project={project} />} />
<p className="mt-2 text-sm leading-relaxed">{project.description}</p>
      <Foot project={project} info={<Behind label={project.title}>
      <div role="tablist" className="mt-4 flex gap-1 border-b border-border font-mono text-xs">
        {parts.map((part, n) => (
          <button key={part.key} role="tab" aria-selected={n === i} aria-controls={`panel-${part.key}`} type="button" onClick={() => setI(n)} className={`-mb-px border-b-2 px-2.5 py-2 transition-colors ${n === i ? "border-accent text-accent" : "border-transparent text-muted hover:text-text"}`}>
            {part.short}
          </button>
        ))}
      </div>
      <div className="pt-4">
        <Panels parts={parts} active={i} />
      </div>
</Behind>} />
    </Card>
  );
}

/* ---- 39 Pill tabs ---- */
function PillTabs({ project }: CardProps) {
  const parts = useParts(project).slice(1);
  const [i, setI] = useState(0);
  return (
    <Card className="p-5">
      <Head project={project} />
<p className="mt-2 text-sm leading-relaxed">{project.description}</p>
      <Foot project={project} info={<Behind label={project.title}>
      <div role="tablist" style={{ "--n": parts.length, "--i": i } as React.CSSProperties} className="relative mt-4 grid rounded-full bg-surface-2 p-1 font-mono text-xs" >
        <div className="relative col-span-full row-start-1 grid" style={{ gridTemplateColumns: `repeat(${parts.length}, 1fr)` }}>
          <span className="cp-slide rounded-full bg-accent" />
          {parts.map((part, n) => (
            <button key={part.key} role="tab" aria-selected={n === i} type="button" onClick={() => setI(n)} className={`relative z-10 rounded-full px-2 py-1.5 transition-colors ${n === i ? "text-on-accent" : "text-muted hover:text-text"}`}>
              {part.short}
            </button>
          ))}
        </div>
      </div>
      <div className="pt-4">
        <Panels parts={parts} active={i} />
      </div>
</Behind>} />
    </Card>
  );
}

/* ---- 40 Rail tabs ---- */
function RailTabs({ project }: CardProps) {
  const parts = useParts(project).slice(1);
  const [i, setI] = useState(0);
  return (
<Card className="p-5">
<Head project={project} />
<p className="mt-2 text-sm leading-relaxed">{project.description}</p>
<Foot project={project} info={<Behind label={project.title}>
<div className="grid grid-cols-[6.5rem_1fr]">
      <div role="tablist" aria-orientation="vertical" className="flex flex-col border-r border-border bg-surface-2/40 py-3 font-mono text-xs">
        {parts.map((part, n) => (
          <button key={part.key} role="tab" aria-selected={n === i} type="button" onClick={() => setI(n)} className={`relative px-4 py-2.5 text-left transition-colors ${n === i ? "bg-surface text-accent" : "text-muted hover:text-text"}`}>
            {n === i && <span className="absolute inset-y-1 left-0 w-0.5 rounded bg-accent" />}
            {part.short}
          </button>
        ))}
      </div>
<div className="pl-4">
<Panels parts={parts} active={i} />
</div>
</div>
</Behind>} />
</Card>
  );
}

/* ---- 41 Steps ---- */
function Steps({ project }: CardProps) {
  const parts = useParts(project).slice(1);
  const [i, setI] = useState(0);
  return (
    <Card className="p-5">
      <Head project={project} />
      <p className="mt-2 text-sm leading-relaxed">{project.description}</p>
<div className="mt-5">
<Actions project={project} info={<Behind label={project.title}>
      <div className="mt-5 flex items-center">
        {parts.map((part, n) => (
          <div key={part.key} className="flex flex-1 items-center last:flex-none">
            <button type="button" onClick={() => setI(n)} aria-label={part.label} aria-current={n === i} className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border font-mono text-xs transition-colors ${n === i ? "border-accent bg-accent text-on-accent" : n < i ? "border-accent text-accent" : "border-border text-muted hover:text-text"}`}>
              {n + 1}
            </button>
            {n < parts.length - 1 && <span className={`mx-2 h-px flex-1 transition-colors ${n < i ? "bg-accent" : "bg-border"}`} />}
          </div>
        ))}
      </div>
      <p className="label mt-4 !text-accent">{parts[i]?.label}</p>
      <div className="mt-1.5">
        <Panels parts={parts} active={i} />
      </div>
<div className="mt-3 flex justify-end">
        <div className="flex gap-1">
          <button type="button" aria-label="Previous" disabled={i === 0} onClick={() => setI(i - 1)} className="grid h-8 w-8 place-items-center rounded-md border border-border text-muted transition-colors hover:border-accent hover:text-accent disabled:opacity-30">
            <ChevronLeft size={15} />
          </button>
          <button type="button" aria-label="Next" disabled={i === parts.length - 1} onClick={() => setI(i + 1)} className="grid h-8 w-8 place-items-center rounded-md border border-border text-muted transition-colors hover:border-accent hover:text-accent disabled:opacity-30">
            <ChevronRight size={15} />
          </button>
        </div>
</div>
</Behind>} />
</div>
    </Card>
  );
}

/* ---- 42 Auto tabs: they turn by themselves, with a bar that fills; pointing at the card pauses them ---- */
const STAY = 6000;
function AutoTabs({ project }: CardProps) {
  const parts = useParts(project).slice(1);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || reduced()) return;
    const timer = window.setTimeout(() => setI((value) => (value + 1) % parts.length), STAY);
    return () => window.clearTimeout(timer);
  }, [i, paused, parts.length]);
  return (
    <Card className="p-5">
      <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
        <Head project={project} right={<span className="font-mono text-[11px] text-muted">{paused ? "paused" : "auto"}</span>} />
<p className="mt-2 text-sm leading-relaxed">{project.description}</p>
      </div>
      <Foot project={project} info={<Behind label={project.title}>
        <div role="tablist" className="mt-4 flex gap-1 border-b border-border font-mono text-xs">
          {parts.map((part, n) => (
            <button key={part.key} role="tab" aria-selected={n === i} type="button" onClick={() => setI(n)} className={`relative px-2.5 py-2 transition-colors ${n === i ? "text-accent" : "text-muted hover:text-text"}`}>
              {part.short}
              {n === i && !paused && !reduced() && <span key={i} className="cp-fill" style={{ "--ms": `${STAY}ms` } as React.CSSProperties} />}
              {n === i && (paused || reduced()) && <span className="absolute inset-x-0 -bottom-px h-0.5 bg-accent" />}
            </button>
          ))}
        </div>
        <div className="pt-4">
          <Panels parts={parts} active={i} />
        </div>
</Behind>} />
    </Card>
  );
}

/* ---- 43 Strips: three narrow strips, the one you point at opens ---- */
function Strips({ project }: CardProps) {
  const parts = useParts(project).slice(1);
  const [open, setOpen] = useState(0);
  return (
    <Card className="overflow-hidden">
      <div className="p-5 pb-3">
        <Head project={project} />
        <p className="mt-2 text-sm leading-relaxed">{project.description}</p>
      </div>
      <div className="border-t border-border px-5 py-3">
        <Actions project={project} info={<Behind label={project.title}>
      <div className="flex h-72 border-t border-border">
        {parts.map((part, n) => (
          <button key={part.key} type="button" data-open={n === open} onMouseEnter={() => setOpen(n)} onFocus={() => setOpen(n)} onClick={() => setOpen(n)} className={`cp-strip relative overflow-hidden px-4 py-4 text-left ${n > 0 ? "border-l border-border" : ""} ${n === open ? "bg-surface-2/40" : "hover:bg-surface-2/30"}`}>
            <p className={`label ${n === open ? "!text-accent" : ""}`}>{n === open ? part.label : <span className="rc-vertical inline-block">{part.label}</span>}</p>
            <div className={`mt-2 transition-opacity duration-300 ${n === open ? "opacity-100" : "pointer-events-none opacity-0"}`}>{part.body}</div>
          </button>
        ))}
      </div>
</Behind>} />
      </div>
    </Card>
  );
}

/* ---- 44 Swipe: panels side by side, swiped or stepped with the dots ---- */
function Swipe({ project }: CardProps) {
  const parts = useParts(project).slice(1);
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const go = (n: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: (el.scrollWidth / parts.length) * n, behavior: "smooth" });
  };
  return (
    <Card className="p-5">
      <Head project={project} />
<p className="mt-2 text-sm leading-relaxed">{project.description}</p>
<div className="mt-4">
<Actions project={project} info={<Behind label={project.title}>
      <div
        ref={track}
        onScroll={(event) => {
          const el = event.currentTarget;
          setI(Math.round(el.scrollLeft / (el.scrollWidth / parts.length)));
        }}
        className="cp-snap -mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5"
      >
        {parts.map((part) => (
          <div key={part.key} className="w-[88%] shrink-0 snap-start rounded-lg border border-border bg-surface-2/40 p-4">
            <p className="label mb-2 !text-accent">{part.label}</p>
            {part.body}
          </div>
        ))}
      </div>
<div className="mt-3 flex justify-center">
        <div className="flex gap-1.5">
          {parts.map((part, n) => (
            <button key={part.key} type="button" aria-label={part.label} onClick={() => go(n)} className={`h-1.5 rounded-full transition-all ${n === i ? "w-5 bg-accent" : "w-1.5 bg-border hover:bg-muted"}`} />
          ))}
        </div>
</div>
</Behind>} />
</div>
    </Card>
  );
}

/* ---- 45 Accordion card: three rows, one open at a time ---- */
function AccordionCard({ project }: CardProps) {
  const parts = useParts(project).slice(1);
  const [open, setOpen] = useState(0);
  return (
    <Card>
      <div className="p-5 pb-4">
        <Head project={project} />
        <p className="mt-2 text-sm leading-relaxed">{project.description}</p>
      </div>
      <div className="border-t border-border px-5 py-3">
        <Actions project={project} info={<Behind label={project.title}>
      {parts.map((part, n) => (
        <div key={part.key} className="border-t border-border">
          <button type="button" aria-expanded={n === open} onClick={() => setOpen(n === open ? -1 : n)} className="flex w-full items-center gap-3 px-5 py-3 text-left">
            <span className="font-mono text-xs text-accent">{String(n + 1).padStart(2, "0")}</span>
            <span className="label flex-1 !text-text">{part.label}</span>
            <Plus size={15} className={`text-muted transition-transform duration-300 ${n === open ? "rotate-45 text-accent" : ""}`} />
          </button>
          <div className="cp-open" data-open={n === open}>
            <div>
              <div className="px-5 pb-4 pl-12">{part.body}</div>
            </div>
          </div>
        </div>
      ))}
</Behind>} />
      </div>
    </Card>
  );
}

/* ---- 46 Icon tabs: four small icon buttons ---- */
const ICON = { overview: Info, problem: TriangleAlert, approach: Wrench, outcome: CircleCheck } as const;
function IconTabs({ project }: CardProps) {
  const parts = useParts(project).slice(1);
  const [i, setI] = useState(0);
  return (
    <Card className="p-5">
<Head project={project} />
<p className="mt-2 text-sm leading-relaxed">{project.description}</p>
      <Foot project={project} info={<Behind label={project.title}>
          <div role="tablist" className="flex shrink-0 gap-1">
            {parts.map((part, n) => {
              const Icon = ICON[part.key];
              return (
                <button key={part.key} role="tab" aria-selected={n === i} aria-label={part.label} title={part.label} type="button" onClick={() => setI(n)} className={`grid h-8 w-8 place-items-center rounded-lg border transition-colors ${n === i ? "border-accent bg-accent/10 text-accent" : "border-border text-muted hover:text-text"}`}>
                  <Icon size={15} />
                </button>
              );
            })}
          </div>
      <p className="mt-4 border-t border-border pt-3 font-mono text-xs text-accent">{parts[i]?.label}</p>
      <div className="pt-2">
        <Panels parts={parts} active={i} />
      </div>
</Behind>} />
    </Card>
  );
}

/* ---- 47 File tabs: tabs that poke out above the card and join it ---- */
function FileTabs({ project }: CardProps) {
  const parts = useParts(project).slice(1);
  const [i, setI] = useState(0);
  return (
<Card className="p-5">
<Head project={project} right={<Figures project={project} />} />
<p className="mt-2 text-sm leading-relaxed">{project.description}</p>
<Foot project={project} info={<Behind label={project.title}>
      <div role="tablist" className="flex gap-1 pl-3 font-mono text-xs">
        {parts.map((part, n) => (
          <button key={part.key} role="tab" aria-selected={n === i} type="button" onClick={() => setI(n)} className={`relative -mb-px rounded-t-lg border px-3 py-1.5 transition-colors ${n === i ? "z-10 border-border border-b-surface bg-surface text-accent" : "border-transparent bg-surface-2/50 text-muted hover:text-text"}`}>
            {part.short}
          </button>
        ))}
      </div>
<div className="rounded-lg border border-border bg-surface p-3">
          <Panels parts={parts} active={i} />
</div>
</Behind>} />
</Card>
  );
}

/* ---- 48 Editor tabs: file names in a tab bar, a status bar with the branch and the commit ---- */
function EditorTabs({ project }: CardProps) {
  const parts = useParts(project).slice(1);
  const { stats } = useBits(project);
  const [i, setI] = useState(0);
  return (
    <Card className="overflow-hidden">
<div className="px-5 pt-5">
<Head project={project} />
<p className="mt-2 text-sm leading-relaxed">{project.description}</p>
</div>
<div className="px-5 pb-5">
        <Foot project={project} info={<Behind label={project.title}>
      <div role="tablist" className="flex overflow-x-auto border-b border-border bg-surface-2/60 font-mono text-xs">
        {parts.map((part, n) => (
          <button key={part.key} role="tab" aria-selected={n === i} type="button" onClick={() => setI(n)} className={`relative shrink-0 border-r border-border px-4 py-2 transition-colors ${n === i ? "bg-surface text-text" : "text-muted hover:text-text"}`}>
            {n === i && <span className="absolute inset-x-0 top-0 h-0.5 bg-accent" />}
            {part.key}.md
          </button>
        ))}
      </div>
        <div className="pt-3">
          <Panels parts={parts} active={i} />
        </div>
</Behind>} />
      </div>
      <div className="flex items-center gap-4 bg-accent px-4 py-1 font-mono text-[11px] text-on-accent">
        <span>⎇ {stats?.branch ?? "main"}</span>
        <span>{stats?.commitSha?.slice(0, 7) ?? "—"}</span>
        <span className="ml-auto">{date(stats?.commitDate)}</span>
      </div>
    </Card>
  );
}

/* ---- 49 Clamp tiles: four tiles with the first lines of each part; the one you point at unrolls ---- */
function ClampTiles({ project }: CardProps) {
  const parts = useParts(project).slice(1);
  return (
    <Card className="p-5">
      <Head project={project} right={<Figures project={project} />} />
<p className="mt-2 text-sm leading-relaxed">{project.description}</p>
      <Foot project={project} info={<Behind label={project.title}>
      <div className="mt-4 grid items-start gap-2 sm:grid-cols-2">
        {parts.map((part) => (
          <div key={part.key} className="group rounded-lg border border-border bg-surface-2/40 p-3 transition-colors hover:border-accent/50">
            <p className="label !text-accent">{part.label}</p>
            <div className="mt-1.5 line-clamp-4 text-xs group-hover:line-clamp-none [&_p]:text-xs">{part.body}</div>
          </div>
        ))}
      </div>
</Behind>} />
    </Card>
  );
}

/* ---- 50 Chip toggles: switch the parts on and off; any number can be open ---- */
function ChipToggles({ project }: CardProps) {
  const parts = useParts(project);
  const [on, setOn] = useState<string[]>(["outcome"]);
  const toggle = (key: string) => setOn((current) => (current.includes(key) ? current.filter((item) => item !== key) : [...current, key]));
  return (
    <Card className="p-5">
      <Head project={project} />
      <p className="mt-2 text-sm leading-relaxed">{project.description}</p>
      <Foot project={project} info={<Behind label={project.title}>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {parts.slice(1).map((part) => {
          const active = on.includes(part.key);
          return (
            <button key={part.key} type="button" aria-pressed={active} onClick={() => toggle(part.key)} className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${active ? "border-accent bg-accent/10 text-accent" : "border-border text-muted hover:text-text"}`}>
              {part.short}
            </button>
          );
        })}
      </div>
      <div className="mt-3 space-y-3">
        {parts.slice(1).map((part) => (
          <div key={part.key} className="cp-open" data-open={on.includes(part.key)}>
            <div>{part.body}</div>
          </div>
        ))}
      </div>
</Behind>} />
    </Card>
  );
}

/* ---- 51 Dashboard tabs: the figures stay on top, the story is in tabs below ---- */
function DashboardTabs({ project }: CardProps) {
  const parts = useParts(project).slice(1);
  const { stats } = useBits(project);
  const [i, setI] = useState(0);
  return (
    <Card className="overflow-hidden">
      <div className="grid grid-cols-3 divide-x divide-border border-b border-border bg-surface-2/40 text-center">
        {[
          ["stars", stats?.stars ?? 0],
          ["downloads", stats?.downloads ?? 0],
          ["updated", date(stats?.commitDate)],
        ].map(([name, value]) => (
          <div key={name} className="px-2 py-3">
            <p className="font-display text-lg font-bold leading-none text-accent">{value}</p>
            <p className="label mt-1">{name}</p>
          </div>
        ))}
      </div>
      <div className="p-5">
        <Head project={project} />
<p className="mt-2 text-sm leading-relaxed">{project.description}</p>
        <Foot project={project} info={<Behind label={project.title}>
        <div role="tablist" className="mt-4 flex gap-1 font-mono text-xs">
          {parts.map((part, n) => (
            <button key={part.key} role="tab" aria-selected={n === i} type="button" onClick={() => setI(n)} className={`rounded-md px-2.5 py-1 transition-colors ${n === i ? "bg-surface-2 text-text" : "text-muted hover:text-text"}`}>
              {part.short}
            </button>
          ))}
        </div>
        <div className="pt-3">
          <Panels parts={parts} active={i} />
        </div>
</Behind>} />
      </div>
    </Card>
  );
}

export const COMPACT_VARIANTS: Variant[] = [
  { name: "Underline tabs", note: "Info, problem, approach, outcome under a line; the card keeps one height.", Card: UnderlineTabs },
  { name: "Pill tabs", note: "A rounded switch with a sliding highlight.", Card: PillTabs },
  { name: "Rail tabs", note: "A narrow rail of tabs on the left, the text on the right.", Card: RailTabs },
  { name: "Steps", note: "Three numbered steps with a line between; arrows step through them.", Card: Steps },
  { name: "Auto tabs", note: "The tabs turn by themselves with a filling bar; pointing at the card pauses them.", Card: AutoTabs },
  { name: "Strips", note: "Three narrow strips; the one you point at opens, the others fold to their names.", Card: Strips },
  { name: "Swipe", note: "Panels side by side to swipe, with dots (works with the finger and the pad).", Card: Swipe },
  { name: "Accordion card", note: "Three rows, one open at a time, inside the card.", Card: AccordionCard },
  { name: "Icon tabs", note: "Four small icon buttons in the corner of the card.", Card: IconTabs },
  { name: "File tabs", note: "Tabs that poke out above the card, like folder tabs.", Card: FileTabs },
  { name: "Editor tabs", note: "File names in a tab bar and a status bar with the branch and commit.", Card: EditorTabs },
  { name: "Clamp tiles", note: "Four tiles with the first lines of each part; the one you point at unrolls.", Card: ClampTiles },
  { name: "Chip toggles", note: "Switch the parts on and off; any number can be open at once.", Card: ChipToggles },
  { name: "Dashboard tabs", note: "Figures stay on top, the story is in tabs under them.", Card: DashboardTabs },
];
