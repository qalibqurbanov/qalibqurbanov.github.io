import { Check, ChevronLeft, ChevronRight, Pause, Play, SkipBack, SkipForward, Star } from "lucide-react";
import type { CSSProperties, MouseEvent, ReactNode } from "react";
import { useEffect, useState } from "react";

import { Behind } from "./Behind";
import "./creative.css";
import { Actions, Figures, useBits } from "./ProjectCardLab";
import type { CardProps, Variant } from "./ProjectCardLab";

/* The creative set. Each is its own idea with its own way of showing the story: a star map, a radar, a build pipeline, a metro line,
   a chat, a code diff, an API page, a heads-up display, a flashlight, a slider, a turning cube, a pile of sheets, a board, a mind map,
   a music player and a dial. Site colours only. */

type Project = CardProps["project"];
type Part = { key: "problem" | "approach" | "outcome"; label: string; text: string };

function useStory(project: Project): Part[] {
  const { ui } = useBits(project);
  const d = ui.projectDetail;
  const all = [
    { key: "problem", label: d.problemLabel, text: project.problem },
    { key: "approach", label: d.approachLabel, text: project.approach },
    { key: "outcome", label: d.outcomeLabel, text: project.outcome },
  ];
  return all.filter((part): part is Part => Boolean(part.text));
}

const follow = (event: MouseEvent<HTMLElement>) => {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
};

const initials = (title: string) =>
  title
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const Title = ({ project, className = "" }: { project: Project; className?: string }) => (
  <div className={className}>
    <p className="label !text-accent-2">{project.kind}</p>
    <h3 className="mt-1 font-display text-xl font-semibold leading-snug">{project.title}</h3>
  </div>
);

/** The chosen part's words, all in one cell so the card never jumps. */
function Words({ parts, active, className = "" }: { parts: Part[]; active: number; className?: string }) {
  return (
    <div className={`cr-stack ${className}`}>
      {parts.map((part, i) => (
        <div key={part.key} data-on={i === active} aria-hidden={i !== active}>
          <p className="label !text-accent">{part.label}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{part.text}</p>
        </div>
      ))}
    </div>
  );
}

const card = "rounded-2xl border border-border bg-surface";

/* ---- 52 Constellation ---- */
const STARS = [
  [14, 68],
  [50, 28],
  [86, 62],
];
const DUST = [
  [8, 20],
  [26, 40],
  [38, 82],
  [62, 76],
  [74, 18],
  [92, 30],
  [33, 14],
  [58, 52],
];
function Constellation({ project }: CardProps) {
  const parts = useStory(project);
  const [i, setI] = useState(0);
  return (
    <article className={`${card} overflow-hidden`}>
<div className="p-5">
<Title project={project} />
<p className="mt-2 text-sm leading-relaxed">{project.description}</p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <Actions project={project} info={<Behind label={project.title}>
      <div className="relative h-44 bg-surface-2/40">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <polyline points={STARS.slice(0, parts.length).map((p) => p.join(",")).join(" ")} fill="none" stroke="var(--color-accent)" strokeOpacity="0.45" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeDasharray="4 4" />
        </svg>
        {DUST.map(([x, y], n) => (
          <span key={n} className="cr-twinkle absolute h-1 w-1 rounded-full bg-text/70" style={{ left: `${x}%`, top: `${y}%`, "--d": `${n * 0.4}s` } as CSSProperties} />
        ))}
        {parts.map((part, n) => (
          <button key={part.key} type="button" aria-pressed={n === i} aria-label={part.label} onClick={() => setI(n)} className="cr-node absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border-2 border-accent bg-surface transition-shadow" style={{ left: `${STARS[n][0]}%`, top: `${STARS[n][1]}%` }}>
            <span className={`label absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap ${n === i ? "!text-accent" : ""}`}>{part.label}</span>
          </button>
        ))}
      </div>
<div className="pt-3">
        <Words parts={parts} active={i} />
</div>
</Behind>} />
          <Figures project={project} />
        </div>
      </div>
    </article>
  );
}

/* ---- 53 Radar ---- */
const BLIPS = [
  [30, 30],
  [70, 38],
  [46, 74],
];
function Radar({ project }: CardProps) {
  const parts = useStory(project);
  const [i, setI] = useState(0);
  return (
<article className={`${card} mb-5 p-6`}>
<div className="flex min-w-0 flex-col">
        <Title project={project} />
        <p className="mt-2 text-sm leading-relaxed">{project.description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <Actions project={project} info={<Behind label={project.title}>
      <div className="relative mx-auto h-56 w-56 overflow-hidden rounded-full border border-accent/40 bg-bg">
        <span className="absolute inset-[16%] rounded-full border border-border" />
        <span className="absolute inset-[33%] rounded-full border border-border" />
        <span className="absolute inset-y-0 left-1/2 w-px bg-border" />
        <span className="absolute inset-x-0 top-1/2 h-px bg-border" />
        <span className="cr-beam absolute inset-0 rounded-full" />
        {parts.map((part, n) => (
          <button key={part.key} type="button" aria-pressed={n === i} aria-label={part.label} onClick={() => setI(n)} className="cr-node absolute grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-accent bg-surface font-mono text-[11px] text-accent transition-shadow" style={{ left: `${BLIPS[n][0]}%`, top: `${BLIPS[n][1]}%` }}>
            {n + 1}
          </button>
        ))}
      </div>
        <Words parts={parts} active={i} className="mt-5 border-l-2 border-accent pl-4" />
</Behind>} />
          <Figures project={project} />
        </div>
      </div>
    </article>
  );
}

/* ---- 54 Pipeline ---- */
function Pipeline({ project }: CardProps) {
  const parts = useStory(project);
  const { stats } = useBits(project);
  const [i, setI] = useState(0);
  return (
    <article className={`${card} mb-5 p-6`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Title project={project} />
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/50 px-3 py-1 font-mono text-xs text-accent">
          <Check size={12} /> passed · {stats?.commitSha?.slice(0, 7) ?? "main"}
        </span>
      </div>
      <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-muted">{project.description}</p>
      <div className="mt-5">
        <Actions project={project} info={<Behind label={project.title}>
      <div className="mt-6 flex items-center">
        {parts.map((part, n) => (
          <div key={part.key} className="flex flex-1 items-center last:flex-none">
            <button type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 font-mono text-xs transition-colors ${n === i ? "border-accent bg-accent/10 text-accent" : "border-border text-muted hover:text-text"}`}>
              <span className="grid h-5 w-5 place-items-center rounded-full bg-accent text-on-accent">
                <Check size={12} strokeWidth={3} />
              </span>
              {part.label}
            </button>
            {n < parts.length - 1 && <span className="cr-flow mx-2 h-0.5 flex-1" />}
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl border border-border bg-bg p-4">
        <p className="mb-2 font-mono text-xs text-muted">
          <span className="text-accent-2">$</span> run {parts[i]?.key} --project {project.slug}
        </p>
        <Words parts={parts} active={i} />
        <p className="mt-2 font-mono text-xs text-accent">✓ done</p>
      </div>
</Behind>} />
      </div>
    </article>
  );
}

/* ---- 55 Metro line ---- */
function Metro({ project }: CardProps) {
  const parts = useStory(project);
  const [i, setI] = useState(0);
  const at = (n: number) => (parts.length > 1 ? (n / (parts.length - 1)) * 100 : 0);
  return (
    <article className={`${card} mb-5 p-6 sm:px-8`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Title project={project} />
        <Figures project={project} />
      </div>
      <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-muted">{project.description}</p>
      <div className="mt-5">
        <Actions project={project} info={<Behind label={project.title}>
      <div className="relative mx-4 mb-10 mt-8 h-1.5 rounded-full bg-gradient-to-r from-accent to-accent-2">
        {parts.map((part, n) => (
          <button key={part.key} type="button" aria-pressed={n === i} onClick={() => setI(n)} className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border-4 border-text bg-surface" style={{ left: `${at(n)}%` }}>
            <span className={`label absolute left-1/2 top-6 -translate-x-1/2 whitespace-nowrap ${n === i ? "!text-accent" : ""}`}>{part.label}</span>
          </button>
        ))}
        <span aria-hidden="true" className="pointer-events-none absolute -top-7 -translate-x-1/2 text-xs text-accent transition-all duration-700 ease-out" style={{ left: `${at(i)}%` }}>
          ▼
        </span>
      </div>
      <Words parts={parts} active={i} />
</Behind>} />
      </div>
    </article>
  );
}

/* ---- 56 Chat ---- */
const Bubble = ({ part, mine }: { part?: Part; mine?: boolean }) =>
  part ? (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[88%] rounded-2xl px-4 py-2.5 ${mine ? "rounded-br-sm border border-accent/40 bg-accent/10" : "rounded-bl-sm bg-surface-2"}`}>
        <p className={`label ${mine ? "!text-accent" : "!text-accent-2"}`}>{part.label}</p>
        <p className="mt-1 text-sm leading-relaxed">{part.text}</p>
      </div>
    </div>
  ) : null;

function Chat({ project }: CardProps) {
  const [problem, approach, outcome] = useStory(project);
  return (
    <article className={`${card} overflow-hidden`}>
      <header className="flex items-center gap-3 border-b border-border bg-surface-2/50 px-4 py-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-2 font-display text-sm font-bold text-on-accent">{initials(project.title)}</span>
        <div className="min-w-0">
          <h3 className="truncate font-display text-base font-semibold">{project.title}</h3>
          <p className="flex items-center gap-1.5 font-mono text-[11px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {project.kind}
          </p>
        </div>
      </header>
<p className="px-4 pt-3 text-sm leading-relaxed">{project.description}</p>
      <div className="border-t border-border px-4 py-3">
        <Actions project={project} info={<Behind label={project.title}>
      <div className="space-y-3 p-4">
        <Bubble part={problem} />
        <Bubble part={approach} mine />
        <Bubble part={outcome} />
      </div>
</Behind>} />
      </div>
    </article>
  );
}

/* ---- 57 Diff ---- */
const Line = ({ mark, tone, part }: { mark: string; tone: string; part?: Part }) =>
  part ? (
    <div className={`grid grid-cols-[2.5rem_1fr] ${tone}`}>
      <span className="select-none py-3 text-center font-mono text-sm font-bold">{mark}</span>
      <div className="py-3 pr-5">
        <p className="font-mono text-[11px] uppercase tracking-widest opacity-80">{part.label}</p>
        <p className="mt-1 text-sm leading-relaxed text-text">{part.text}</p>
      </div>
    </div>
  ) : null;

function Diff({ project }: CardProps) {
  const [problem, approach, outcome] = useStory(project);
  const { stats } = useBits(project);
  return (
    <article className={`${card} mb-5 overflow-hidden`}>
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-2/60 px-5 py-3">
        <div>
          <h3 className="font-display text-base font-semibold">{project.title}</h3>
          <p className="font-mono text-[11px] text-muted">
            diff --git a/problem b/outcome · {stats?.commitSha?.slice(0, 7) ?? "main"}
          </p>
        </div>
        <span className="font-mono text-xs">
          <span className="text-danger">−1</span> <span className="text-accent">+1</span>
        </span>
      </header>
<p className="px-5 py-3 text-sm leading-relaxed">{project.description}</p>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3">
        <Actions project={project} info={<Behind label={project.title}>
      <Line mark="−" tone="bg-danger/10 text-danger" part={problem} />
      <div className="border-y border-border bg-bg px-5 py-2 font-mono text-xs text-muted">@@ {approach?.label} @@</div>
      {approach && <p className="px-5 py-3 pl-10 font-mono text-[13px] leading-relaxed text-muted">{approach.text}</p>}
      <Line mark="+" tone="bg-accent/10 text-accent" part={outcome} />
</Behind>} />
        <Figures project={project} />
      </div>
    </article>
  );
}

/* ---- 58 API docs ---- */
const METHODS = { problem: ["GET", "text-accent-2 border-accent-2/60"], approach: ["POST", "text-accent border-accent/60"], outcome: ["200", "text-accent border-accent bg-accent/15"] } as const;
function ApiDocs({ project }: CardProps) {
  const parts = useStory(project);
  const { stack } = useBits(project);
  return (
    <article className={`${card} mb-5 overflow-hidden`}>
      <div className="border-b border-border bg-bg px-5 py-3 font-mono text-xs text-muted">
        <span className="text-accent">https://</span>portfolio/api/projects/<span className="text-text">{project.slug}</span>
      </div>
      <div className="grid gap-6 p-5 lg:grid-cols-[15rem_1fr]">
        <div>
          <Title project={project} />
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
          <div className="mt-4">
            <Actions project={project} info={<Behind label={project.title}>
          {parts.map((part) => (
            <div key={part.key} className="grid gap-2 border-b border-border py-3 first:pt-0 last:border-0 sm:grid-cols-[3.5rem_1fr]">
              <span className={`self-start rounded border px-1.5 py-0.5 text-center font-mono text-[11px] font-bold ${METHODS[part.key][1]}`}>{METHODS[part.key][0]}</span>
              <div>
                <p className="font-mono text-xs text-text">
                  /{part.key} <span className="text-muted">— {part.label}</span>
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{part.text}</p>
              </div>
            </div>
          ))}
</Behind>} />
          </div>
        </div>
        <div className="min-w-0">
          <p className="mt-3 font-mono text-xs text-muted">
            {"{ "}
            <span className="text-accent-2">"stack"</span>: [{stack.map((s) => `"${s}"`).join(", ")}]{" }"}
          </p>
        </div>
      </div>
    </article>
  );
}

/* ---- 59 Heads-up display ---- */
function Hud({ project }: CardProps) {
  const parts = useStory(project);
  const { stats } = useBits(project);
  const [i, setI] = useState(0);
  return (
    <article className="group relative bg-surface p-7">
      <span className="cr-corner cr-tl left-0 top-0 border-l-2 border-t-2" />
      <span className="cr-corner cr-tr right-0 top-0 border-r-2 border-t-2" />
      <span className="cr-corner cr-bl bottom-0 left-0 border-b-2 border-l-2" />
      <span className="cr-corner cr-br bottom-0 right-0 border-b-2 border-r-2" />
      <span className="cr-scan pointer-events-none" />
      <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent-2">▸ {project.kind}</p>
      <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-wide">{project.title}</h3>
      <div className="mt-3 flex gap-6 font-mono text-xs text-muted">
        <span>
          STARS <span className="text-accent">{String(stats?.stars ?? 0).padStart(3, "0")}</span>
        </span>
        <span>
          DL <span className="text-accent">{String(stats?.downloads ?? 0).padStart(3, "0")}</span>
        </span>
        <span>
          REV <span className="text-accent">{stats?.commitSha?.slice(0, 5) ?? "-----"}</span>
        </span>
      </div>
<p className="mt-2 text-sm leading-relaxed">{project.description}</p>
      <div className="mt-5">
        <Actions project={project} info={<Behind label={project.title}>
      <div className="mt-5 flex gap-2">
        {parts.map((part, n) => (
          <button key={part.key} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`cursor-pointer border px-3 py-1.5 font-mono text-[11px] uppercase transition-colors ${n === i ? "border-accent bg-accent text-on-accent" : "border-border text-muted hover:border-accent/60"}`}>
            obj-0{n + 1}
          </button>
        ))}
      </div>
      <Words parts={parts} active={i} className="mt-4" />
</Behind>} />
      </div>
    </article>
  );
}

/* ---- 60 Flashlight ---- */
function FlashBody({ parts, lit }: { parts: Part[]; lit?: boolean }) {
  return (
    <div className={lit ? "" : "opacity-35"}>
      {parts.map((part) => (
        <div key={part.key} className="mt-3">
          <p className={`label ${lit ? "!text-accent" : ""}`}>{part.label}</p>
          <p className="mt-1 text-sm leading-relaxed text-text">{part.text}</p>
        </div>
      ))}
    </div>
  );
}
function Flashlight({ project }: CardProps) {
  const parts = useStory(project);
  return (
<article className="relative rounded-2xl border border-border bg-bg p-6">
<Title project={project} />
<p className="mt-2 text-sm leading-relaxed">{project.description}</p>
<div className="relative z-10 mt-5">
        <Actions project={project} info={<Behind label={project.title}>
<div onMouseMove={follow} className="group relative">
      <FlashBody parts={parts} />
      <div className="cr-lit pointer-events-none absolute inset-0" aria-hidden="true">
        <FlashBody parts={parts} lit />
      </div>
</div>
</Behind>} />
      </div>
    </article>
  );
}

/* ---- 61 Scrubber ---- */
function Scrubber({ project }: CardProps) {
  const parts = useStory(project);
  const [i, setI] = useState(0);
  return (
    <article className={`${card} p-6`}>
      <Title project={project} />
      <p className="mt-2 text-sm leading-relaxed">{project.description}</p>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <Actions project={project} info={<Behind label={project.title}>
      <div className="mt-6">
        <input type="range" min={0} max={Math.max(parts.length - 1, 0)} step={1} value={i} onChange={(e) => setI(Number(e.target.value))} aria-label={project.title} className="cr-range" />
        <div className="mt-2 flex justify-between">
          {parts.map((part, n) => (
            <button key={part.key} type="button" onClick={() => setI(n)} className={`label cursor-pointer ${n === i ? "!text-accent" : ""}`}>
              {part.label}
            </button>
          ))}
        </div>
      </div>
      <Words parts={parts} active={i} className="mt-4" />
</Behind>} />
        <Figures project={project} />
      </div>
    </article>
  );
}

/* ---- 62 Cube ---- */
function Cube({ project }: CardProps) {
  const parts = useStory(project);
  const { stack, ui } = useBits(project);
  const [i, setI] = useState(0);
  const faces: Array<{ key: string; body: ReactNode }> = [
    {
      key: "front",
      body: (
        <>
          <p className="label !text-accent">{ui.projectDetail.stackLabel}</p>
          <p className="mt-2 font-mono text-xs leading-relaxed text-muted">{stack.join(" · ")}</p>
        </>
      ),
    },
    ...parts.map((part) => ({
      key: part.key,
      body: (
        <>
          <p className="label !text-accent">{part.label}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{part.text}</p>
        </>
      ),
    })),
  ];
  const n = faces.length;
  return (
<article className={`${card} p-5`}>
<Title project={project} />
<p className="mt-2 text-sm leading-relaxed">{project.description}</p>
<div className="mt-4">
<Actions project={project} info={<Behind label={project.title}>
      <div className="cr-scene h-72">
        <div className="cr-cube" style={{ transform: `translateZ(-50cqw) rotateY(${i * -90}deg)` }}>
          {faces.map((face, f) => (
            <div key={face.key} aria-hidden={f !== i % 4} className={`cr-face ${card} p-6`} style={{ transform: `rotateY(${f * 90}deg) translateZ(50cqw)` }}>
              {face.body}
            </div>
          ))}
        </div>
      </div>
<div className="mt-3 flex justify-end">
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Previous" onClick={() => setI((v) => (v + n - 1) % n)} className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-border hover:border-accent hover:text-accent">
            <ChevronLeft size={15} />
          </button>
          <span className="font-mono text-xs text-muted">
            {i + 1}/{n}
          </span>
          <button type="button" aria-label="Next" onClick={() => setI((v) => (v + 1) % n)} className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-border hover:border-accent hover:text-accent">
            <ChevronRight size={15} />
          </button>
        </div>
</div>
</Behind>} />
</div>
    </article>
  );
}

/* ---- 63 Sheets ---- */
function Sheets({ project }: CardProps) {
  const parts = useStory(project);
  const [top, setTop] = useState(0);
  return (
    <article>
      <Title project={project} className="mb-3" />
<p className="mb-2 text-sm leading-relaxed">{project.description}</p>
      <Actions project={project} info={<Behind label={project.title}>
      <div className="relative mb-8 mr-6 h-64">
        {parts.map((part, n) => {
          const position = (n - top + parts.length) % parts.length;
          return (
            <button key={part.key} type="button" onClick={() => setTop((v) => (v + 1) % parts.length)} aria-label={part.label} tabIndex={position === 0 ? 0 : -1} className={`cr-sheet cursor-pointer overflow-hidden rounded-2xl border p-5 text-left ${position === 0 ? "border-accent/60 bg-surface" : "border-border bg-surface-2"}`} style={{ "--p": position } as CSSProperties}>
              <p className="flex items-center justify-between">
                <span className="label !text-accent">{part.label}</span>
                <span className="font-mono text-xs text-muted">
                  {n + 1}/{parts.length}
                </span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{part.text}</p>
              <p className="absolute bottom-3 right-4 font-mono text-[11px] text-muted">click for the next sheet →</p>
            </button>
          );
        })}
      </div>
</Behind>} />
    </article>
  );
}

/* ---- 64 Board ---- */
function Board({ project }: CardProps) {
  const parts = useStory(project);
  const { stack } = useBits(project);
  const DOT = ["bg-accent-2", "bg-accent/60", "bg-accent"];
  return (
    <article className={`${card} mb-5 p-5`}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <Title project={project} />
        <Actions project={project} info={<Behind label={project.title}>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {parts.map((part, n) => (
          <section key={part.key} className="rounded-xl bg-bg p-2.5">
            <p className="flex items-center gap-2 px-1 pb-2">
              <span className={`h-2 w-2 rounded-full ${DOT[n]}`} />
              <span className="label !text-text">{part.label}</span>
              <span className="ml-auto font-mono text-[11px] text-muted">1</span>
            </p>
            <div className="cr-ticket rounded-lg border border-border bg-surface p-3">
              <p className="font-mono text-[10px] text-muted">
                {project.slug.slice(0, 3).toUpperCase()}-{n + 1}
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed">{part.text}</p>
              <p className="mt-2 flex flex-wrap gap-1">
                <span className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-accent">{stack[n % stack.length]}</span>
              </p>
            </div>
          </section>
        ))}
      </div>
</Behind>} />
      </div>
      <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-muted">{project.description}</p>
    </article>
  );
}

/* ---- 65 Mind map ---- */
function MindMap({ project }: CardProps) {
  const parts = useStory(project);
  const { stack } = useBits(project);
  return (
    <article className={`${card} mb-5 p-6`}>
<p className="mb-4 text-sm leading-relaxed">{project.description}</p>
      <div className="grid items-center gap-y-4 md:grid-cols-[13rem_3rem_1fr]">
        <div className="rounded-2xl border border-accent bg-accent/10 p-4 text-center">
          <p className="label !text-accent-2">{project.kind}</p>
          <h3 className="mt-1 font-display text-lg font-semibold">{project.title}</h3>
        </div>
        <span className="hidden h-px bg-accent md:block" />
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <p className="flex flex-wrap gap-1.5">
          {stack.map((item) => (
            <span key={item} className="rounded-full border border-dashed border-border px-2.5 py-0.5 font-mono text-[11px] text-muted">
              {item}
            </span>
          ))}
        </p>
        <Actions project={project} info={<Behind label={project.title}>
        <ul className="space-y-3 border-accent/50 md:border-l">
          {parts.map((part) => (
            <li key={part.key} className="group/leaf relative md:pl-8">
              <span className="absolute left-0 top-1/2 hidden h-px w-8 bg-accent/50 md:block" />
              <div className="rounded-xl border border-border bg-surface-2/50 p-3 transition-colors group-hover/leaf:border-accent">
                <p className="label !text-accent">{part.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{part.text}</p>
              </div>
            </li>
          ))}
        </ul>
</Behind>} />
      </div>
    </article>
  );
}

/* ---- 66 Player: the case study plays like a track ---- */
function Player({ project }: CardProps) {
  const parts = useStory(project);
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setI((v) => (v + 1) % parts.length), 6000);
    return () => window.clearTimeout(timer);
  }, [playing, i, parts.length]);
  const step = (by: number) => setI((v) => (v + by + parts.length) % parts.length);
  return (
    <article className={`${card} p-5`}>
<Title project={project} />
<p className="mt-2 text-sm leading-relaxed">{project.description}</p>
<div className="mt-4">
<Actions project={project} compact info={<Behind label={project.title}>
          <div className="cr-wave flex h-6 items-end gap-0.5" data-playing={playing}>
            {Array.from({ length: 36 }, (_, n) => (
              <span key={n} style={{ height: `${30 + ((n * 37) % 70)}%`, "--d": `${(n % 7) * 0.12}s` } as CSSProperties} />
            ))}
          </div>
      <div className="mt-4 flex gap-1">
        {parts.map((part, n) => (
          <button key={part.key} type="button" aria-label={part.label} onClick={() => setI(n)} className={`h-1 flex-1 cursor-pointer rounded-full transition-colors ${n <= i ? "bg-accent" : "bg-border"}`} />
        ))}
      </div>
      <Words parts={parts} active={i} className="mt-4" />
<div className="mt-3 flex justify-center">
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Previous" onClick={() => step(-1)} className="cursor-pointer text-muted hover:text-accent">
            <SkipBack size={16} />
          </button>
          <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying((v) => !v)} className="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-accent text-on-accent transition-transform hover:scale-105">
            {playing ? <Pause size={16} /> : <Play size={16} className="translate-x-px" />}
          </button>
          <button type="button" aria-label="Next" onClick={() => step(1)} className="cursor-pointer text-muted hover:text-accent">
            <SkipForward size={16} />
          </button>
        </div>
</div>
</Behind>} />
</div>
    </article>
  );
}

/* ---- 67 Dial: a ring of three arcs around the figure ---- */
const ARC = (from: number, to: number) => {
  const point = (deg: number) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return `${50 + 40 * Math.cos(rad)} ${50 + 40 * Math.sin(rad)}`;
  };
  return `M ${point(from)} A 40 40 0 0 1 ${point(to)}`;
};
function Dial({ project }: CardProps) {
  const parts = useStory(project);
  const { stats } = useBits(project);
  const [i, setI] = useState(0);
  const size = 360 / parts.length;
  return (
<article className={`${card} mb-5 p-6`}>
<div>
        <Title project={project} />
        <p className="mt-2 text-sm leading-relaxed">{project.description}</p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <Actions project={project} info={<Behind label={project.title}>
      <div className="relative mx-auto h-56 w-56">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          {parts.map((part, n) => (
            <path key={part.key} d={ARC(n * size + 4, (n + 1) * size - 4)} fill="none" strokeLinecap="round" strokeWidth={n === i ? 12 : 7} stroke={n === i ? "var(--color-accent)" : "var(--color-border)"} role="button" tabIndex={0} aria-label={part.label} onClick={() => setI(n)} onMouseEnter={() => setI(n)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setI(n)} className="cursor-pointer transition-all duration-300" />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
          <Star size={16} className="mx-auto text-accent-2" />
          <p className="font-display text-3xl font-bold">{stats?.stars ?? 0}</p>
          <p className="label">{parts[i]?.label}</p>
        </div>
      </div>
        <Words parts={parts} active={i} className="mt-4" />
</Behind>} />
          <Figures project={project} />
        </div>
      </div>
    </article>
  );
}

export const CREATIVE_VARIANTS: Variant[] = [
  { name: "Constellation", note: "A star map: the parts of the story are stars joined by a line; click a star.", Card: Constellation },
  { name: "Radar", note: "A sweeping radar with a blip for each part of the story.", Card: Radar, layout: "list" },
  { name: "Pipeline", note: "The story as a passed build: stages joined by a flowing line, with its log.", Card: Pipeline, layout: "list" },
  { name: "Metro line", note: "Three stations on a line; a marker rides to the one you choose.", Card: Metro, layout: "list" },
  { name: "Chat", note: "The case study as a conversation.", Card: Chat },
  { name: "Code diff", note: "The problem removed in red, the outcome added in the accent.", Card: Diff, layout: "list" },
  { name: "API reference", note: "Like a page of API docs: each part is an endpoint.", Card: ApiDocs, layout: "list" },
  { name: "Heads-up display", note: "Corner brackets close in and a scan line runs on hover.", Card: Hud },
  { name: "Flashlight", note: "The text sits dim; a light under the pointer brings it up.", Card: Flashlight },
  { name: "Slider", note: "Drag from the problem to the outcome.", Card: Scrubber },
  { name: "Turning cube", note: "A real 3D turn from face to face.", Card: Cube },
  { name: "Sheets", note: "A pile of sheets; click the top one to send it to the back.", Card: Sheets },
  { name: "Board", note: "A task board with a ticket for each part.", Card: Board, layout: "list" },
  { name: "Mind map", note: "The project in the middle, branches to each part.", Card: MindMap, layout: "list" },
  { name: "Player", note: "The case study plays like a track, with chapters and a waveform.", Card: Player },
  { name: "Dial", note: "Three arcs around the stars; point at one to read it.", Card: Dial, layout: "list" },
];
