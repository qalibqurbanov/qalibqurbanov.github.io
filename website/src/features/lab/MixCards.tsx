import { ArrowDown, ChevronRight, CircleCheck, Quote, TriangleAlert, Wrench } from "lucide-react";
import type { MouseEvent, ReactNode } from "react";

import { formatDate } from "@/lib/time/date";

import { Behind } from "./Behind";
import "./mix.css";
import { Actions, Figures, useBits } from "./ProjectCardLab";
import type { CardProps, Variant } from "./ProjectCardLab";

/* Mixes of the refined cards. The story of each project (the problem, the approach, the outcome) sits behind an (i), the
   stack stays in view, and the only links are the ones that leave the page. */

const date = (iso: string | null | undefined) => (iso ? formatDate(iso, "en") : "—");

const follow = (event: MouseEvent<HTMLElement>) => {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
};

/** The three parts of the case study, with the site's own words for them. */
function useStory(project: CardProps["project"]) {
  const { ui } = useBits(project);
  const d = ui.projectDetail;
  return [
    { key: "problem", label: d.problemLabel, text: project.problem },
    { key: "approach", label: d.approachLabel, text: project.approach },
    { key: "outcome", label: d.outcomeLabel, text: project.outcome },
  ].filter((part): part is { key: string; label: string; text: string } => Boolean(part.text));
}

function Stack({ project, className = "" }: { project: CardProps["project"]; className?: string }) {
  const { stack, ui } = useBits(project);
  return (
    <div className={className}>
      <p className="label">{ui.projectDetail.stackLabel}</p>
      <p className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted">
        {stack.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </p>
    </div>
  );
}

const Heading = ({ children }: { children: ReactNode }) => <p className="label !text-accent">{children}</p>;

/* ---- 25 Case file: hairline + index, the story in three columns ---- */
function CaseFile({ project, index }: CardProps) {
  const { num } = useBits(project);
  const story = useStory(project);
  return (
    <article className="rc-hair group relative py-8">
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-xs text-accent">{num(index)}</span>
        <span className="label !text-accent-2">{project.kind}</span>
      </div>
      <h3 className="mt-4 font-display text-3xl font-semibold">{project.title}</h3>
      <p className="mt-2 max-w-[62ch] text-[0.9375rem] leading-relaxed text-text/90">{project.description}</p>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-border pt-4">
        <Stack project={project} className="max-w-xl" />
        <div className="flex flex-col items-end gap-3">
          <Figures project={project} />
          <Actions project={project} info={<Behind label={project.title}>
      <div className="mt-6 grid gap-x-8 gap-y-5 md:grid-cols-3">
        {story.map((part) => (
          <div key={part.key}>
            <Heading>{part.label}</Heading>
            <p className="mt-2 text-sm leading-relaxed text-muted">{part.text}</p>
          </div>
        ))}
      </div>
</Behind>} />
        </div>
      </div>
    </article>
  );
}

/* ---- 26 Dossier: spec sheet on the left, the story on a line with dots on the right ---- */
function Dossier({ project }: CardProps) {
  const { stats } = useBits(project);
  const story = useStory(project);
  const rows: Array<[string, ReactNode]> = [
    ["Stars", stats?.stars ?? "—"],
    ["Downloads", stats?.downloads ?? "—"],
    ["Updated", date(stats?.commitDate)],
    ["Branch", stats?.branch ?? "—"],
  ];
  return (
    <article className="group grid gap-8 border-b border-border py-8 lg:grid-cols-[17rem_1fr]">
      <div>
        <p className="label !text-accent-2">{project.kind}</p>
        <h3 className="mt-2 font-display text-2xl font-semibold">{project.title}</h3>
        <dl className="mt-5 font-mono text-xs">
          {rows.map(([name, value]) => (
            <div key={name} className="flex items-baseline gap-2 py-1">
              <dt className="text-muted">{name}</dt>
              <span className="flex-1 -translate-y-0.5 border-b border-dotted border-border" />
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5">
          <Actions project={project} info={<Behind label={project.title}>
        <ol className="mx-line mt-6 space-y-6 [&>li]:pl-6">
          {story.map((part) => (
            <li key={part.key}>
              <Heading>{part.label}</Heading>
              <p className="mt-1.5 max-w-[66ch] text-sm leading-relaxed text-muted">{part.text}</p>
            </li>
          ))}
        </ol>
</Behind>} />
        </div>
      </div>
      <div>
        <p className="max-w-[62ch] text-[0.9375rem] leading-relaxed">{project.description}</p>
        <Stack project={project} className="mt-6" />
      </div>
    </article>
  );
}

/* ---- 27 Stepper: problem, approach and outcome as three steps on one line ---- */
function Stepper({ project }: CardProps) {
  const story = useStory(project);
  return (
    <article className="group border-b border-border py-8">
      <p className="label !text-accent-2">{project.kind}</p>
      <h3 className="rc-gradient-text mt-2 font-display text-3xl font-bold">{project.title}</h3>
      <p className="mt-2 max-w-[62ch] text-[0.9375rem] leading-relaxed text-muted">{project.description}</p>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <Stack project={project} />
        <Actions project={project} info={<Behind label={project.title}>
      <div className="relative mt-8">
        <span className="absolute left-4 right-4 top-4 hidden h-px bg-border md:block" />
        <ol className="grid gap-6 md:grid-cols-3 md:gap-8">
          {story.map((part, i) => (
            <li key={part.key} className="relative">
              <span className="relative z-10 grid h-8 w-8 place-items-center rounded-full border border-accent bg-bg font-mono text-xs text-accent transition-colors group-hover:bg-accent group-hover:text-on-accent">{i + 1}</span>
              <p className="label mt-3 !text-text">{part.label}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{part.text}</p>
            </li>
          ))}
        </ol>
      </div>
</Behind>} />
      </div>
    </article>
  );
}

/* ---- 28 Poster case: a rail with the number, big figures, the story below ---- */
function PosterCase({ project, index }: CardProps) {
  const { num, stats } = useBits(project);
  const story = useStory(project);
  return (
    <article className="group flex overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent/50">
      <div className="flex w-14 shrink-0 items-end justify-center border-r border-border bg-surface-2/50 pb-4 transition-colors group-hover:bg-accent/10">
        <span className="rc-vertical font-display text-2xl font-bold tracking-wider text-muted transition-colors group-hover:text-accent">
          {num(index)} · {project.kind}
        </span>
      </div>
      <div className="min-w-0 flex-1 p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <h3 className="font-display text-3xl font-bold leading-tight">{project.title}</h3>
          <div className="flex gap-6">
            <div>
              <p className="font-display text-4xl font-bold leading-none text-accent">{stats?.stars ?? 0}</p>
              <p className="label mt-1">stars</p>
            </div>
            <div>
              <p className="font-display text-4xl font-bold leading-none">{stats?.downloads ?? 0}</p>
              <p className="label mt-1">downloads</p>
            </div>
          </div>
        </div>
        <p className="mt-3 max-w-[62ch] text-[0.9375rem] leading-relaxed">{project.description}</p>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <Stack project={project} />
          <Actions project={project} info={<Behind label={project.title}>
        <div className="mt-6 space-y-5 border-t border-border pt-6">
          {story.map((part) => (
            <div key={part.key} className="grid gap-1 md:grid-cols-[8rem_1fr] md:gap-6">
              <Heading>{part.label}</Heading>
              <p className="max-w-[70ch] text-sm leading-relaxed text-muted">{part.text}</p>
            </div>
          ))}
        </div>
</Behind>} />
        </div>
      </div>
    </article>
  );
}

/* ---- 29 Bento: tiles for the name, the figures, each part of the story and the stack ---- */
function BentoCase({ project }: CardProps) {
  const story = useStory(project);
  const [problem, approach, outcome] = story;
  return (
    <article className="group mb-5 grid gap-3 md:grid-cols-6">
      <div className="rounded-xl border border-border bg-surface p-6 md:col-span-4">
        <p className="label !text-accent-2">{project.kind}</p>
        <h3 className="mt-2 font-display text-3xl font-semibold">{project.title}</h3>
        <p className="mt-3 max-w-[56ch] text-[0.9375rem] leading-relaxed text-muted">{project.description}</p>
      </div>
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface p-6 md:col-span-2">
        <Figures project={project} className="flex-col !items-start gap-2" />
        <Actions project={project} info={<Behind label={project.title}>
<div className="grid gap-3 md:grid-cols-6">
      {problem && (
        <div className="rounded-xl border border-border bg-surface-2/50 p-5 md:col-span-3">
          <Heading>{problem.label}</Heading>
          <p className="mt-2 text-sm leading-relaxed text-muted">{problem.text}</p>
        </div>
      )}
      {approach && (
        <div className="rounded-xl border border-border bg-surface-2/50 p-5 md:col-span-3">
          <Heading>{approach.label}</Heading>
          <p className="mt-2 text-sm leading-relaxed text-muted">{approach.text}</p>
        </div>
      )}
      {outcome && (
        <div className="mx-win rounded-xl border p-5 md:col-span-4">
          <Heading>{outcome.label}</Heading>
          <p className="mt-2 text-sm leading-relaxed">{outcome.text}</p>
        </div>
      )}
</div>
</Behind>} />
      </div>
      <Stack project={project} className="rounded-xl border border-border bg-surface p-5 md:col-span-2" />
    </article>
  );
}

/* ---- 30 Editorial: a magazine spread, the story set in running columns ---- */
function EditorialCase({ project, index }: CardProps) {
  const { num } = useBits(project);
  const story = useStory(project);
  return (
    <article className="group border-b border-border py-10">
      <div className="flex items-center gap-3">
        <span className="rc-outline select-none font-display text-5xl font-bold leading-none">{num(index)}</span>
        <span className="h-px flex-1 bg-border" />
        <span className="label !text-accent-2">{project.kind}</span>
      </div>
      <h3 className="rc-gradient-text mt-6 font-display text-4xl font-bold leading-tight">{project.title}</h3>
      <p className="mt-3 max-w-[56ch] font-display text-lg leading-snug text-text/90">{project.description}</p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
        <Stack project={project} />
        <Actions project={project} compact info={<Behind label={project.title}>
      <div className="mt-7 gap-8 text-sm leading-relaxed text-muted md:columns-3 [&>p]:mb-4 [&>p]:break-inside-avoid">
        {story.map((part) => (
          <p key={part.key}>
            <span className="label !text-accent">{part.label}. </span>
            {part.text}
          </p>
        ))}
      </div>
</Behind>} />
      </div>
    </article>
  );
}

/* ---- 31 Open row: the Experience-style row, permanently open ---- */
function OpenRow({ project, index }: CardProps) {
  const { num, stats } = useBits(project);
  const story = useStory(project);
  return (
    <article className="group grid gap-x-8 gap-y-4 border-b border-border py-7 md:grid-cols-[7rem_1fr_auto]">
      <div className="font-mono text-xs text-muted">
        <p className="text-accent">{num(index)}</p>
        <p className="mt-1">{date(stats?.commitDate)}</p>
      </div>
      <div>
        <h3 className="font-display text-xl font-semibold transition-colors group-hover:text-accent">
          {project.title} <span className="font-sans text-xs font-normal text-muted">· {project.kind}</span>
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed">{project.description}</p>
        <Stack project={project} className="mt-4" />
      </div>
      <div className="md:text-right">
        <Actions project={project} info={<Behind label={project.title}>
        <div className="mx-cols mt-4 grid gap-x-6 gap-y-3 md:grid-cols-3">
          {story.map((part) => (
            <div key={part.key}>
              <Heading>{part.label}</Heading>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{part.text}</p>
            </div>
          ))}
        </div>
</Behind>} />
      </div>
    </article>
  );
}

/* ---- 32 Flow: three small cards joined by arrows ---- */
function FlowCase({ project }: CardProps) {
  const story = useStory(project);
  return (
    <article className="group border-b border-border py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-display text-2xl font-semibold">{project.title}</h3>
        <span className="label !text-accent-2">{project.kind}</span>
      </div>
      <p className="mt-2 max-w-[62ch] text-[0.9375rem] leading-relaxed text-muted">{project.description}</p>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <Stack project={project} />
        <Actions project={project} info={<Behind label={project.title}>
      <div className="mt-6 grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        {story.map((part, i) => (
          <div key={part.key} className="contents">
            {i > 0 && <ChevronRight size={20} className="hidden self-center text-accent md:block" />}
            <div className={`rounded-xl border p-5 ${i === story.length - 1 ? "mx-win" : "border-border bg-surface"}`}>
              <Heading>{part.label}</Heading>
              <p className="mt-2 text-sm leading-relaxed text-muted">{part.text}</p>
            </div>
          </div>
        ))}
      </div>
</Behind>} />
      </div>
    </article>
  );
}

/* ---- 33 Docs: a sticky side panel and a long page of prose, like a documentation page ---- */
function DocsCase({ project }: CardProps) {
  const story = useStory(project);
  const { stats } = useBits(project);
  return (
    <article className="group grid gap-10 border-b border-border py-10 lg:grid-cols-[16rem_1fr]">
      <aside className="self-start rounded-xl border border-border bg-surface p-5 lg:sticky lg:top-6">
        <p className="label !text-accent-2">{project.kind}</p>
        <h3 className="mt-2 font-display text-xl font-semibold">{project.title}</h3>
        <p className="mt-3 font-mono text-xs text-muted">updated {date(stats?.commitDate)}</p>
        <Figures project={project} className="mt-2" />
        <Stack project={project} className="mt-5" />
        <div className="mt-5">
          <Actions project={project} info={<Behind label={project.title}>
        {story.map((part) => (
          <section key={part.key} className="mt-7">
            <h4 className="border-b border-border pb-1.5 font-display text-base font-semibold text-accent">{part.label}</h4>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{part.text}</p>
          </section>
        ))}
</Behind>} />
        </div>
      </aside>
      <div className="max-w-[70ch]">
        <p className="font-display text-xl leading-snug">{project.description}</p>
      </div>
    </article>
  );
}

/* ---- 34 Pull quote: the outcome set large, the rest quietly beside it ---- */
function QuoteCase({ project }: CardProps) {
  const [problem, approach, outcome] = useStory(project);
  return (
    <article className="group border-b border-border py-8">
      <p className="label !text-accent-2">{project.kind}</p>
      <h3 className="mt-2 font-display text-3xl font-semibold">{project.title}</h3>
      <p className="mt-2 max-w-[62ch] text-[0.9375rem] leading-relaxed text-muted">{project.description}</p>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <Stack project={project} />
        <Actions project={project} info={<Behind label={project.title}>
      <div className="mt-6 grid gap-x-8 gap-y-5 md:grid-cols-2">
        {[problem, approach].map(
          (part) =>
            part && (
              <div key={part.key}>
                <Heading>{part.label}</Heading>
                <p className="mt-2 text-sm leading-relaxed text-muted">{part.text}</p>
              </div>
            ),
        )}
      </div>
      {outcome && (
        <blockquote className="mx-quote relative mt-7 py-1 pl-6">
          <Quote size={22} className="absolute -left-0.5 -top-3 rotate-180 fill-accent/20 text-accent" />
          <Heading>{outcome.label}</Heading>
          <p className="mt-2 max-w-[64ch] font-display text-lg leading-snug">{outcome.text}</p>
        </blockquote>
      )}
</Behind>} />
      </div>
    </article>
  );
}

/* ---- 35 Before and after: the problem and the outcome face to face, the approach under them ---- */
function BeforeAfter({ project }: CardProps) {
  const [problem, approach, outcome] = useStory(project);
  return (
    <article className="group border-b border-border py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-display text-2xl font-semibold">{project.title}</h3>
        <span className="label !text-accent-2">{project.kind}</span>
      </div>
      <p className="mt-2 max-w-[62ch] text-[0.9375rem] leading-relaxed text-muted">{project.description}</p>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <Stack project={project} />
        <Actions project={project} info={<Behind label={project.title}>
      <div className="mt-6 grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr]">
        {problem && (
          <div className="rounded-xl border border-dashed border-border p-5">
            <p className="label !text-accent-2">{problem.label}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{problem.text}</p>
          </div>
        )}
        <ArrowDown size={20} className="self-center justify-self-center text-accent md:-rotate-90" />
        {outcome && (
          <div className="mx-win rounded-xl border p-5">
            <Heading>{outcome.label}</Heading>
            <p className="mt-2 text-sm leading-relaxed">{outcome.text}</p>
          </div>
        )}
      </div>
      {approach && (
        <div className="mt-3 rounded-xl border border-border bg-surface p-5">
          <Heading>{approach.label}</Heading>
          <p className="mt-2 text-sm leading-relaxed text-muted">{approach.text}</p>
        </div>
      )}
</Behind>} />
      </div>
    </article>
  );
}

/* ---- 36 Icon rows: glass card with the pointer light, each part of the story led by an icon ---- */
const ICONS = { problem: TriangleAlert, approach: Wrench, outcome: CircleCheck } as const;
function IconRows({ project }: CardProps) {
  const story = useStory(project);
  return (
    <article onMouseMove={follow} className="rc-glow group relative mb-5 overflow-hidden rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur transition-colors hover:border-accent/40 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="label !text-accent-2">{project.kind}</p>
          <h3 className="mt-2 font-display text-3xl font-semibold">{project.title}</h3>
        </div>
        <Figures project={project} />
      </div>
      <p className="mt-3 max-w-[62ch] text-[0.9375rem] leading-relaxed">{project.description}</p>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
        <Stack project={project} />
        <Actions project={project} info={<Behind label={project.title}>
      <ul className="mt-6 space-y-5">
        {story.map((part) => {
          const Icon = ICONS[part.key as keyof typeof ICONS];
          return (
            <li key={part.key} className="flex gap-4">
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-border text-accent transition-colors group-hover:border-accent/50">
                <Icon size={16} />
              </span>
              <div>
                <Heading>{part.label}</Heading>
                <p className="mt-1 max-w-[70ch] text-sm leading-relaxed text-muted">{part.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
</Behind>} />
      </div>
    </article>
  );
}

/* ---- 37 Tall columns: three full-height columns next to a name block, pointer dims the others ---- */
function ColumnsCase({ project, index }: CardProps) {
  const { num } = useBits(project);
  const story = useStory(project);
  return (
    <article className="group mb-5 overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent/50">
      <div className="flex flex-wrap items-center gap-4 border-b border-border bg-surface-2/50 px-6 py-4">
        <span className="font-mono text-xs text-accent">{num(index)}</span>
        <h3 className="font-display text-xl font-semibold">{project.title}</h3>
        <span className="label !text-accent-2">{project.kind}</span>
        <div className="ml-auto">
          <Actions project={project} compact info={<Behind label={project.title}>
      <div className="mx-cols grid divide-border md:grid-cols-3 md:divide-x">
        {story.map((part) => (
          <div key={part.key} className="p-6">
            <Heading>{part.label}</Heading>
            <p className="mt-2 text-sm leading-relaxed text-muted">{part.text}</p>
          </div>
        ))}
      </div>
</Behind>} />
        </div>
      </div>
      <p className="px-6 pt-5 text-[0.9375rem] leading-relaxed">{project.description}</p>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border bg-surface-2/50 px-6 py-3">
        <Stack project={project} />
        <Figures project={project} />
      </div>
    </article>
  );
}

export const MIX_VARIANTS: Variant[] = [
  { name: "Case file", note: "Hairline and index mixed: the story in three columns, the stack and figures along the bottom.", Card: CaseFile, layout: "list" },
  { name: "Dossier", note: "A datasheet on the left; the story on a line with dots on the right.", Card: Dossier, layout: "list" },
  { name: "Stepper", note: "Gradient title and three numbered steps on one line.", Card: Stepper, layout: "list" },
  { name: "Poster case", note: "A side rail with the number, big figures, the story as labelled rows.", Card: PosterCase, layout: "list" },
  { name: "Bento case", note: "Tiles for the name, figures, each part of the story, the stack; the outcome glows.", Card: BentoCase, layout: "list" },
  { name: "Editorial", note: "A magazine spread: outlined number, gradient title, the story in running columns.", Card: EditorialCase, layout: "list" },
  { name: "Open row", note: "The Experience-style row, always open; the pointer brightens one column.", Card: OpenRow, layout: "list" },
  { name: "Flow", note: "Problem, approach and outcome as three cards joined by arrows.", Card: FlowCase, layout: "list" },
  { name: "Docs page", note: "A sticky side panel with the facts; the story as a page of prose.", Card: DocsCase, layout: "list" },
  { name: "Pull quote", note: "The outcome set large as a quote, the problem and approach quiet beside it.", Card: QuoteCase, layout: "list" },
  { name: "Before and after", note: "The problem faces the outcome, the approach sits under both.", Card: BeforeAfter, layout: "list" },
  { name: "Icon rows", note: "A glass card with a pointer light; every part of the story led by an icon.", Card: IconRows, layout: "list" },
  { name: "Tall columns", note: "A header bar, then three columns for the story; the pointer dims the others.", Card: ColumnsCase, layout: "list" },
];
