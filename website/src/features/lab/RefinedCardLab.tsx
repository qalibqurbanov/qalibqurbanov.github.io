import { ArrowRight, ArrowUpRight, Boxes, Clock, Download, ExternalLink, GitBranch, GitCommitHorizontal, Plus, Star } from "lucide-react";
import type { CSSProperties, MouseEvent, ReactNode } from "react";
import { useState } from "react";

import { GithubIcon } from "@/components/icons/BrandIcons";
import { useContent } from "@/i18n/context";
import { formatDate } from "@/lib/time/date";
import type { Project } from "@/types/content";

import { Behind } from "./Behind";
import "./lab.css";
import "./refined.css";
import { Actions, Cover, Figures, useBits } from "./ProjectCardLab";
import type { CardProps, Variant } from "./ProjectCardLab";
import { COMPACT_VARIANTS } from "./CompactCards";
import { CREATIVE_VARIANTS } from "./CreativeCards";
import { INFO_VARIANTS } from "./InfoCards";
import { MINIMAL_VARIANTS } from "./MinimalCards";
import { MIX_VARIANTS } from "./MixCards";

/* Dev-only design lab 2 (/test12345): refined project cards, built from the site's own parts (the hairline rules, the mono
   labels, the cyan-to-magenta edge, flat surfaces). The real projects and repository figures are used. */

const initials = (title: string) =>
  title
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** Moves the light to the pointer (--mx, --my are read by the CSS). */
const follow = (event: MouseEvent<HTMLElement>) => {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
};

const date = (iso: string | null | undefined) => (iso ? formatDate(iso, "en") : "—");

/** The (i) with the problem, approach and outcome, for the cards that show none of them. */
function CaseInfo({ project }: { project: Project }) {
  const { ui } = useBits(project);
  const d = ui.projectDetail;
  const parts = [
    [d.problemLabel, project.problem],
    [d.approachLabel, project.approach],
    [d.outcomeLabel, project.outcome],
  ].filter(([, text]) => text);
  return (
    <Behind label={project.title}>
      {parts.map(([label, text]) => (
        <div key={label} className="mt-3">
          <p className="label !text-accent">{label}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
        </div>
      ))}
    </Behind>
  );
}

/* ---- 01 Hairline ---- */
function HairlineCard({ project, index }: CardProps) {
  const { href, stack, num } = useBits(project);
  return (
    <article className="rc-hair group relative py-6">
      <Cover href={href} label={project.title} />
      <div className="flex items-baseline justify-between">
        <span className="label">{num(index)}</span>
        <span className="label !text-accent-2">{project.kind}</span>
      </div>
      <h3 className="mt-5 font-display text-2xl font-semibold transition-colors group-hover:text-accent">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
      <p className="mt-4 font-mono text-xs text-muted">{stack.slice(0, 4).join(" / ")}</p>
      <div className="relative z-10 mt-5 flex items-center justify-between">
        <Actions project={project} compact info={<CaseInfo project={project} />} />
        <ArrowUpRight size={18} className="text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
      </div>
    </article>
  );
}

/* ---- 02 Index ---- */
function IndexCard({ project, index }: CardProps) {
  const { href, stack, num } = useBits(project);
  return (
    <article className="group relative overflow-hidden border border-border bg-surface p-6 pl-8">
      <span className="rc-bar" />
      <Cover href={href} label={project.title} />
      <span className="rc-outline pointer-events-none absolute -right-1 -top-4 select-none font-display text-8xl font-bold leading-none">{num(index)}</span>
      <p className="label !text-accent-2">{project.kind}</p>
      <h3 className="relative mt-2 font-display text-xl font-semibold">{project.title}</h3>
      <p className="relative mt-3 max-w-[34ch] text-sm leading-relaxed text-muted">{project.description}</p>
      <p className="relative mt-5 font-mono text-xs text-muted">{stack.slice(0, 3).join(" · ")}</p>
      <div className="relative z-10 mt-6">
        <Actions project={project} info={<CaseInfo project={project} />} />
      </div>
    </article>
  );
}

/* ---- 03 Glass ---- */
function GlassCard({ project }: CardProps) {
  const { href, stack } = useBits(project);
  return (
    <article onMouseMove={follow} className="rc-glow group relative overflow-hidden rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur transition-colors hover:border-accent/40">
      <Cover href={href} label={project.title} />
      <div className="flex items-center justify-between">
        <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] text-muted">{project.kind}</span>
        <Figures project={project} />
      </div>
      <h3 className="mt-6 font-display text-2xl font-semibold">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {stack.slice(0, 4).map((item) => (
          <span key={item} className="rounded-md bg-surface-2/80 px-2 py-0.5 font-mono text-[11px] text-muted">
            {item}
          </span>
        ))}
      </div>
      <div className="relative z-10 mt-6">
        <Actions project={project} info={<CaseInfo project={project} />} />
      </div>
    </article>
  );
}

/* ---- 04 Spec sheet ---- */
function SpecCard({ project }: CardProps) {
  const { href, stack, stats } = useBits(project);
  const rows: Array<[string, ReactNode]> = [
    ["Kind", project.kind],
    ["Stack", stack.slice(0, 3).join(", ")],
    ["Stars", stats?.stars ?? "—"],
    ["Downloads", stats?.downloads ?? "—"],
    ["Updated", date(stats?.commitDate)],
  ];
  return (
    <article className="group relative border border-border bg-surface p-6 transition-colors hover:border-accent/50">
      <Cover href={href} label={project.title} />
      <h3 className="font-display text-xl font-semibold">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
      <dl className="mt-5 font-mono text-xs">
        {rows.map(([name, value]) => (
          <div key={name} className="flex items-baseline gap-2 py-1">
            <dt className="text-muted">{name}</dt>
            <span className="flex-1 translate-y-[-3px] border-b border-dotted border-border" />
            <dd className="text-text">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="relative z-10 mt-5">
        <Actions project={project} info={<CaseInfo project={project} />} />
      </div>
    </article>
  );
}

/* ---- 05 Cut corner ---- */
function CutCard({ project, index }: CardProps) {
  const { href, num } = useBits(project);
  return (
    <article className="group relative">
      <div className="rc-cut-edge">
        <div className="rc-cut relative bg-surface p-6">
          <Cover href={href} label={project.title} />
          <span className="absolute right-3 top-2 font-mono text-xs text-accent">{num(index)}</span>
          <p className="label !text-accent-2">{project.kind}</p>
          <h3 className="mt-2 font-display text-xl font-semibold">{project.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
          <div className="relative z-10 mt-6 flex items-center justify-between">
            <Actions project={project} info={<CaseInfo project={project} />} />
            <Figures project={project} />
          </div>
        </div>
      </div>
    </article>
  );
}

/* ---- 06 Gradient title ---- */
function GradientCard({ project }: CardProps) {
  const { href, stack } = useBits(project);
  return (
    <article className="group relative px-1 py-6">
      <Cover href={href} label={project.title} />
      <p className="label">{project.kind}</p>
      <h3 className="rc-gradient-text mt-3 font-display text-3xl font-bold leading-tight">{project.title}</h3>
      <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-muted">{project.description}</p>
      <p className="mt-4 font-mono text-xs text-muted/80">{stack.slice(0, 4).join("  ·  ")}</p>
      <div className="relative z-10 mt-5 flex items-center gap-4">
        <Actions project={project} compact info={<CaseInfo project={project} />} />
      </div>
    </article>
  );
}

/* ---- 07 Stat first ---- */
function StatCard({ project }: CardProps) {
  const { href, stats } = useBits(project);
  return (
    <article className="group relative overflow-hidden rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/50">
      <Cover href={href} label={project.title} />
      <div className="flex items-end gap-8">
        <div>
          <p className="font-display text-5xl font-bold leading-none text-accent">{stats?.stars ?? 0}</p>
          <p className="label mt-2">stars</p>
        </div>
        <div>
          <p className="font-display text-5xl font-bold leading-none">{stats?.downloads ?? 0}</p>
          <p className="label mt-2">downloads</p>
        </div>
      </div>
      <div className="mt-6 border-t border-border pt-4">
        <h3 className="font-display text-lg font-semibold">{project.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted">{project.description}</p>
      </div>
      <div className="relative z-10 mt-5">
        <Actions project={project} info={<CaseInfo project={project} />} />
      </div>
    </article>
  );
}

/* ---- 08 Timeline row (a row; the description opens on hover) ---- */
function TimelineRow({ project }: CardProps) {
  const { href, stack, stats } = useBits(project);
  return (
    <article className="group relative grid grid-cols-[7rem_1fr_auto] items-start gap-x-6 border-b border-border py-5">
      <Cover href={href} label={project.title} />
      <p className="pt-1 font-mono text-xs text-muted">{date(stats?.commitDate)}</p>
      <div>
        <h3 className="font-display text-lg font-semibold transition-colors group-hover:text-accent">{project.title}</h3>
        <div className="rc-open">
          <div>
            <p className="pt-2 text-sm leading-relaxed text-muted">{project.description}</p>
            <div className="relative z-10 pt-3">
              <Actions project={project} compact info={<CaseInfo project={project} />} />
            </div>
          </div>
        </div>
      </div>
      <p className="hidden pt-1 text-right font-mono text-xs text-muted sm:block">{stack.slice(0, 3).join(" · ")}</p>
    </article>
  );
}

/* ---- 09 Accordion row (opens on click, like the Experience page) ---- */
function AccordionRow({ project, index }: CardProps) {
  const { num, stack } = useBits(project);
  const [open, setOpen] = useState(index === 0);
  return (
    <article className="border-b border-border">
      <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)} className="flex w-full items-center gap-4 py-5 text-left">
        <span className="font-mono text-xs text-accent">{num(index)}</span>
        <span className="flex-1">
          <span className="block font-display text-lg font-semibold">{project.title}</span>
          <span className="label">{project.kind}</span>
        </span>
        <Plus size={18} className={`text-muted transition-transform duration-300 ${open ? "rotate-45 text-accent" : ""}`} />
      </button>
      <div className="rc-open" data-open={open}>
        <div>
          <div className="pb-6 pl-9">
            <p className="max-w-[60ch] text-sm leading-relaxed text-muted">{project.description}</p>
            <p className="mt-3 font-mono text-xs text-muted">{stack.slice(0, 5).join(" · ")}</p>
            <div className="mt-4">
              <Actions project={project} info={<CaseInfo project={project} />} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ---- 10 Reveal up ---- */
function RevealCard({ project, index }: CardProps) {
  const { href, num, stack } = useBits(project);
  return (
    <article className="group relative h-72 overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent/50">
      <Cover href={href} label={project.title} />
      <div className="absolute inset-0 flex flex-col justify-between p-5">
        <span className="font-mono text-xs text-accent">{num(index)}</span>
        <span className="font-display text-5xl font-bold leading-none text-muted/25">{initials(project.title)}</span>
      </div>
      <div className="rc-slide absolute inset-x-0 bottom-0 h-full">
        <div className="flex h-full flex-col border-t border-border bg-surface-2/95 p-5 backdrop-blur">
          <h3 className="font-display text-lg font-semibold">{project.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
          <p className="mt-3 font-mono text-xs text-muted">{stack.slice(0, 3).join(" · ")}</p>
          <div className="relative z-10 mt-auto">
            <Actions project={project} info={<CaseInfo project={project} />} />
          </div>
        </div>
      </div>
    </article>
  );
}

/* ---- 11 Monogram split ---- */
function MonogramCard({ project }: CardProps) {
  const { href, stack } = useBits(project);
  return (
    <article className="group relative grid grid-cols-[6.5rem_1fr] overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent/50">
      <Cover href={href} label={project.title} />
      <div className="flex items-center justify-center bg-gradient-to-br from-accent/25 to-accent-2/25 transition-all duration-500 group-hover:from-accent/40 group-hover:to-accent-2/40">
        <span className="font-display text-3xl font-bold tracking-tight">{initials(project.title)}</span>
      </div>
      <div className="p-5">
        <p className="label !text-accent-2">{project.kind}</p>
        <h3 className="mt-1 font-display text-lg font-semibold">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
        <p className="mt-3 font-mono text-xs text-muted">{stack.slice(0, 3).join(" · ")}</p>
        <div className="relative z-10 mt-4">
          <Actions project={project} compact info={<CaseInfo project={project} />} />
        </div>
      </div>
    </article>
  );
}

/* ---- 12 Tabs ---- */
function TabsCard({ project }: CardProps) {
  const { href, stack, stats, ui } = useBits(project);
  const [tab, setTab] = useState<"about" | "stack" | "links">("about");
  return (
    <article className="group relative rounded-xl border border-border bg-surface">
      <div className="relative z-10 flex gap-1 border-b border-border px-3 pt-2 font-mono text-xs">
        {(["about", "stack", "links"] as const).map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setTab(name)}
            className={`-mb-px border-b-2 px-3 py-2 transition-colors ${tab === name ? "border-accent text-accent" : "border-transparent text-muted hover:text-text"}`}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="relative min-h-44 p-5">
        <a href={href} className="font-display text-lg font-semibold hover:text-accent">
          {project.title}
        </a>
        {tab === "about" && <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>}
        {tab === "stack" && (
          <ul className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
            {stack.map((item) => (
              <li key={item} className="rounded border border-border px-2 py-0.5 text-muted">
                {item}
              </li>
            ))}
          </ul>
        )}
        {tab === "links" && (
          <div className="mt-4 space-y-3">
            <Actions project={project} info={<CaseInfo project={project} />} />
            <p className="font-mono text-xs text-muted">
              {ui.labels.stars}: {stats?.stars ?? 0} · {ui.labels.downloads}: {stats?.downloads ?? 0}
            </p>
          </div>
        )}
      </div>
    </article>
  );
}

/* ---- 13 Underline ---- */
function UnderlineCard({ project, index }: CardProps) {
  const { href, num, stack } = useBits(project);
  return (
    <article className="group relative border-l border-border py-1 pl-6 transition-colors hover:border-accent">
      <Cover href={href} label={project.title} />
      <p className="font-mono text-xs text-accent">
        {num(index)} <span className="text-muted">/ {project.kind}</span>
      </p>
      <h3 className="mt-2 font-display text-2xl font-semibold">
        <span className="rc-underline">{project.title}</span>
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
      <p className="mt-3 font-mono text-xs text-muted">{stack.slice(0, 3).join(" · ")}</p>
      <div className="relative z-10 mt-4">
        <Actions project={project} compact info={<CaseInfo project={project} />} />
      </div>
    </article>
  );
}

/* ---- 14 Chips and status ---- */
function ChipsCard({ project }: CardProps) {
  const { href, stack, stats } = useBits(project);
  return (
    <article className="group relative rounded-2xl border border-border bg-surface p-5 shadow-[0_8px_30px_-18px_rgb(0_0_0/0.6)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40">
      <Cover href={href} label={project.title} />
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]" />
          updated {date(stats?.commitDate)}
        </span>
        <span className="font-mono text-[11px] text-accent-2">{project.kind}</span>
      </div>
      <h3 className="mt-4 font-display text-xl font-semibold">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {stack.slice(0, 5).map((item, i) => (
          <span key={item} className={`inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] ${i === 0 ? "text-accent" : "text-muted"}`}>
            <span className={`h-1 w-1 rounded-full ${i === 0 ? "bg-accent" : "bg-muted"}`} />
            {item}
          </span>
        ))}
      </div>
      <div className="relative z-10 mt-5">
        <Actions project={project} info={<CaseInfo project={project} />} />
      </div>
    </article>
  );
}

/* ---- 15 Changelog ---- */
function ChangelogCard({ project }: CardProps) {
  const { href, stats } = useBits(project);
  return (
    <article className="group relative rounded-xl border border-border bg-surface transition-colors hover:border-accent/50">
      <Cover href={href} label={project.title} />
      <div className="p-5">
        <h3 className="font-display text-xl font-semibold">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
      </div>
      <div className="mx-5 mb-5 flex items-center gap-3 rounded-lg bg-surface-2/70 px-3 py-2 font-mono text-xs">
        <GitCommitHorizontal size={16} className="shrink-0 text-accent" />
        <span className="text-text">{stats?.commitSha?.slice(0, 7) ?? "—"}</span>
        <span className="text-muted">on {stats?.branch ?? "main"}</span>
        <span className="ml-auto inline-flex items-center gap-1 text-muted">
          <Clock size={12} />
          {date(stats?.commitDate)}
        </span>
      </div>
      <div className="relative z-10 border-t border-border px-5 py-4">
        <Actions project={project} info={<CaseInfo project={project} />} />
      </div>
    </article>
  );
}

/* ---- 16 Grid ---- */
function GridCard({ project, index }: CardProps) {
  const { href, num, stack } = useBits(project);
  return (
    <article onMouseMove={follow} className="group relative isolate overflow-hidden rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/50">
      <span className="rc-grid" />
      <Cover href={href} label={project.title} />
      <p className="font-mono text-xs text-muted">
        <span className="text-accent">{num(index)}</span> — {project.kind}
      </p>
      <h3 className="mt-8 font-display text-2xl font-semibold">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
      <p className="mt-4 font-mono text-xs text-muted">{stack.slice(0, 3).join(" · ")}</p>
      <div className="relative z-10 mt-5">
        <Actions project={project} compact info={<CaseInfo project={project} />} />
      </div>
    </article>
  );
}

/* ---- 17 Watermark ---- */
function WatermarkCard({ project }: CardProps) {
  const { href, download, stack } = useBits(project);
  const Mark = project.liveUrl ? (download ? Download : ExternalLink) : GithubIcon;
  return (
    <article className="group relative overflow-hidden rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/50">
      <Cover href={href} label={project.title} />
      <Mark size={150} strokeWidth={1} className="pointer-events-none absolute -bottom-6 -right-6 text-accent/10 transition-all duration-500 group-hover:-bottom-3 group-hover:-right-3 group-hover:text-accent/20" />
      <p className="label !text-accent-2">{project.kind}</p>
      <h3 className="mt-2 font-display text-xl font-semibold">{project.title}</h3>
      <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-muted">{project.description}</p>
      <p className="mt-4 font-mono text-xs text-muted">{stack.slice(0, 3).join(" · ")}</p>
      <div className="relative z-10 mt-6">
        <Actions project={project} info={<CaseInfo project={project} />} />
      </div>
    </article>
  );
}

/* ---- 18 Offset layers ---- */
function LayersCard({ project }: CardProps) {
  const { href, stack } = useBits(project);
  return (
    <div className="group relative mb-6 mr-6">
      <span className="rc-layer rc-layer-b" />
      <span className="rc-layer rc-layer-a" />
      <article className="relative z-10 rounded-xl border border-border bg-surface p-6">
        <Cover href={href} label={project.title} />
        <p className="label !text-accent-2">{project.kind}</p>
        <h3 className="mt-2 font-display text-xl font-semibold">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
        <p className="mt-3 font-mono text-xs text-muted">{stack.slice(0, 3).join(" · ")}</p>
        <div className="relative z-10 mt-5">
          <Actions project={project} info={<CaseInfo project={project} />} />
        </div>
      </article>
    </div>
  );
}

/* ---- 19 Stack bar (like the language bar on GitHub) ---- */
const SHADES = ["var(--color-accent)", "var(--color-accent-2)", "color-mix(in srgb, var(--color-accent) 55%, var(--color-accent-2))", "var(--color-muted)", "var(--color-border)"];
function StackBarCard({ project }: CardProps) {
  const { href, stack } = useBits(project);
  const items = stack.slice(0, 5);
  return (
    <article className="group relative rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/50">
      <Cover href={href} label={project.title} />
      <h3 className="font-display text-xl font-semibold">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
      <div className="mt-5 flex h-1.5 gap-0.5 overflow-hidden rounded-full">
        {items.map((item, i) => (
          <span key={item} style={{ background: SHADES[i], flex: items.length - i }} className="transition-[flex] duration-500 group-hover:[flex:1]" />
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted">
        {items.map((item, i) => (
          <li key={item} className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: SHADES[i] }} />
            {item}
          </li>
        ))}
      </ul>
      <div className="relative z-10 mt-5">
        <Actions project={project} info={<CaseInfo project={project} />} />
      </div>
    </article>
  );
}

/* ---- 20 Poster ---- */
function PosterCard({ project, index }: CardProps) {
  const { href, num, stack } = useBits(project);
  return (
    <article className="group relative flex min-h-72 overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent/50">
      <Cover href={href} label={project.title} />
      <div className="flex w-14 shrink-0 items-end justify-center border-r border-border bg-surface-2/50 pb-4 transition-colors group-hover:bg-accent/10">
        <span className="rc-vertical font-display text-3xl font-bold tracking-wider text-muted transition-colors group-hover:text-accent">
          {num(index)} · {project.kind}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-3xl font-bold leading-tight">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
        <p className="mt-auto pt-4 font-mono text-xs text-muted">{stack.slice(0, 3).join(" · ")}</p>
        <div className="relative z-10 mt-4">
          <Actions project={project} compact info={<CaseInfo project={project} />} />
        </div>
      </div>
    </article>
  );
}

/* ---- 21 Arrow circle ---- */
function ArrowCard({ project }: CardProps) {
  const { href, stack } = useBits(project);
  return (
    <article className="group relative flex min-h-60 flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40">
      <Cover href={href} label={project.title} />
      <p className="label">{project.kind}</p>
      <h3 className="mt-2 font-display text-2xl font-semibold">{project.title}</h3>
      <p className="mt-2 max-w-[32ch] text-sm leading-relaxed text-muted">{project.description}</p>
<div className="relative z-10 mt-3">
<Actions project={project} compact info={<CaseInfo project={project} />} />
</div>
      <div className="mt-auto flex items-end justify-between pt-6">
        <p className="font-mono text-xs text-muted">{stack.slice(0, 2).join(" · ")}</p>
        <span className="rc-round grid h-11 w-11 place-items-center rounded-full border border-border text-text">
          <ArrowRight size={18} />
        </span>
      </div>
    </article>
  );
}

/* ---- 22 Sweep ---- */
function SweepCard({ project }: CardProps) {
  const { href, stack } = useBits(project);
  return (
    <article className="rc-sweep group relative p-6">
      <Cover href={href} label={project.title} />
      <div className="flex items-center justify-between">
        <p className="label !text-accent-2">{project.kind}</p>
        <Figures project={project} />
      </div>
      <h3 className="mt-4 font-display text-xl font-semibold">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
      <p className="mt-3 font-mono text-xs text-muted">{stack.slice(0, 3).join(" · ")}</p>
      <div className="relative z-10 mt-5">
        <Actions project={project} info={<CaseInfo project={project} />} />
      </div>
    </article>
  );
}

/* ---- 23 Dots ---- */
function DotsCard({ project }: CardProps) {
  const { href, stack } = useBits(project);
  return (
    <article className="group relative overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent/50">
      <Cover href={href} label={project.title} />
      <div className="relative h-20 border-b border-border">
        <div className="rc-dots absolute inset-0" />
        <span className="absolute bottom-3 left-5 rounded bg-surface px-2 py-0.5 font-mono text-[11px] text-accent-2">{project.kind}</span>
        <Boxes size={20} className="absolute right-5 top-4 text-muted transition-colors group-hover:text-accent" />
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-semibold">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
        <p className="mt-3 font-mono text-xs text-muted">{stack.slice(0, 3).join(" · ")}</p>
        <div className="relative z-10 mt-4">
          <Actions project={project} info={<CaseInfo project={project} />} />
        </div>
      </div>
    </article>
  );
}

/* ---- 24 Command row (a row, like a result in a command palette) ---- */
function CommandRow({ project, index }: CardProps) {
  const { href, num, stats, stack } = useBits(project);
  return (
    <article className="rc-cmd group relative flex items-center gap-4 border-b border-border px-3 py-4">
      <Cover href={href} label={project.title} />
      <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-border font-mono text-xs text-accent">{num(index)}</span>
      <div className="relative min-w-0 flex-1">
        <h3 className="truncate font-display text-base font-semibold">
          {project.title} <span className="font-sans text-xs font-normal text-muted">· {project.kind}</span>
        </h3>
        <p className="truncate text-sm text-muted">{project.description}</p>
<div className="relative z-10 mt-3">
<Actions project={project} compact info={<CaseInfo project={project} />} />
</div>
      </div>
      <span className="relative hidden items-center gap-3 font-mono text-xs text-muted md:inline-flex">
        {stack[0]}
        <span className="inline-flex items-center gap-1">
          <Star size={11} /> {stats?.stars ?? 0}
        </span>
        <GitBranch size={11} />
      </span>
      <kbd className="relative hidden rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">↵</kbd>
    </article>
  );
}

const VARIANTS: Variant[] = [
  { name: "Hairline", note: "No box at all: a grey rule on top that fills with the accent from the left.", Card: HairlineCard },
  { name: "Index", note: "A big outlined number, and a bar on the left that grows.", Card: IndexCard },
  { name: "Glass", note: "Frosted surface; a soft light follows the pointer.", Card: GlassCard },
  { name: "Spec sheet", note: "Facts as a list with dotted leaders, like a datasheet.", Card: SpecCard },
  { name: "Cut corner", note: "A sliced corner and a gradient edge on hover.", Card: CutCard },
  { name: "Gradient title", note: "Quiet and typographic; the gradient in the name slides on hover.", Card: GradientCard },
  { name: "Stat first", note: "Stars and downloads lead, the story follows.", Card: StatCard },
  { name: "Timeline row", note: "A list row with the date; the description opens under the name on hover.", Card: TimelineRow, layout: "list" },
  { name: "Accordion row", note: "Rows that open on click, like the Experience page.", Card: AccordionRow, layout: "list" },
  { name: "Reveal up", note: "A square tile with initials; the details slide up on hover.", Card: RevealCard },
  { name: "Monogram split", note: "A gradient block with initials beside the text.", Card: MonogramCard },
  { name: "Tabs", note: "About, stack and links inside one small card.", Card: TabsCard },
  { name: "Underline", note: "A line on the left, and a gradient underline drawn under the name.", Card: UnderlineCard },
  { name: "Chips and status", note: "A lit status dot and the stack as soft chips; the card lifts.", Card: ChipsCard },
  { name: "Changelog", note: "The newest commit is shown like a release line.", Card: ChangelogCard },
  { name: "Grid", note: "A faint grid shows only around the pointer.", Card: GridCard },
  { name: "Watermark", note: "A huge pale icon in the corner that drifts on hover.", Card: WatermarkCard },
  { name: "Offset layers", note: "Two outlines behind the card slide in and light up.", Card: LayersCard },
  { name: "Stack bar", note: "The stack as a colour bar with a legend, like languages on GitHub.", Card: StackBarCard },
  { name: "Poster", note: "A tall card with the number and kind running up the side.", Card: PosterCard },
  { name: "Arrow circle", note: "Minimal: a round button fills and turns on hover.", Card: ArrowCard },
  { name: "Sweep", note: "A gradient border circles the card on hover.", Card: SweepCard },
  { name: "Dots", note: "A dotted band at the head of the card.", Card: DotsCard },
  { name: "Command row", note: "A result row like in a command palette.", Card: CommandRow, layout: "list" },
];

/** /test12345: refined card styles, one after another, each with all the projects. */
export function RefinedCardLab() {
  const { projects } = useContent();
  // The refined cards, then the mixes (MixCards.tsx).
  const ALL: Variant[] = [...VARIANTS, ...MIX_VARIANTS, ...COMPACT_VARIANTS, ...CREATIVE_VARIANTS, ...MINIMAL_VARIANTS, ...INFO_VARIANTS];
  return (
    <div className="lab-page px-5 py-12 sm:px-10" style={{ "--lab": 1 } as CSSProperties}>
      <div className="mx-auto max-w-5xl">
        <p className="label !text-accent-2">Design lab 2 · dev only</p>
        <h1 className="mt-2 font-display text-4xl font-semibold">Project cards, a fresh start</h1>
        <p className="mt-3 max-w-2xl text-muted">
          {ALL.length} new directions (the first {VARIANTS.length} refined, then {MIX_VARIANTS.length} mixes, then {COMPACT_VARIANTS.length} compact ones with tabs and other groupings, then {CREATIVE_VARIANTS.length} creative ones, then {MINIMAL_VARIANTS.length} minimalist ones, then {INFO_VARIANTS.length} made around an (i); the problem, approach and outcome sit behind an (i) in all of them, never a modal), from near-invisible to bold, built from the site's own parts and showing the real projects and repository figures. Point at them and click: each behaves as it would on the site.
        </p>
        <nav className="mt-6 flex flex-wrap gap-2">
          {ALL.map((v, i) => (
            <a key={v.name} href={`#r${i + 1}`} className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted hover:border-accent hover:text-accent">
              {String(i + 1).padStart(2, "0")} {v.name}
            </a>
          ))}
        </nav>

        {ALL.map(({ name, note, Card, layout }, i) => (
          <section key={name} id={`r${i + 1}`} className="mt-16 scroll-mt-6">
            {i === ALL.length - INFO_VARIANTS.length && (
              <p className="mb-10 border-t-2 border-accent-2 pt-3 font-mono text-xs uppercase tracking-widest text-accent-2">Info · the problem, approach and outcome wait behind an (i)</p>
            )}
            {i === ALL.length - INFO_VARIANTS.length - MINIMAL_VARIANTS.length && (
              <p className="mb-10 border-t-2 border-accent pt-3 font-mono text-xs uppercase tracking-widest text-accent">Minimalist · quiet glass, hairlines and type</p>
            )}
            {i === VARIANTS.length + MIX_VARIANTS.length + COMPACT_VARIANTS.length && (
              <p className="mb-10 border-t-2 border-accent pt-3 font-mono text-xs uppercase tracking-widest text-accent">Creative · new ideas, each with its own way of showing the story</p>
            )}
            {i === VARIANTS.length + MIX_VARIANTS.length && (
              <p className="mb-10 border-t-2 border-accent-2 pt-3 font-mono text-xs uppercase tracking-widest text-accent-2">Compact · tabs and other groupings, the card keeps one height</p>
            )}
            {i === VARIANTS.length && (
              <p className="mb-10 border-t-2 border-accent pt-3 font-mono text-xs uppercase tracking-widest text-accent">Mixes · the problem, approach and outcome are behind the (i)</p>
            )}
            <div className="mb-6 flex items-baseline gap-3 border-b border-border pb-3">
              <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="font-display text-2xl font-semibold">{name}</h2>
              <p className="hidden text-sm text-muted md:block">{note}</p>
            </div>
            <div className={layout === "list" ? "border-t border-border" : "grid gap-5 sm:grid-cols-2"}>
              {projects.map((project: Project, index: number) => (
                <Card key={project.slug} project={project} index={index} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
