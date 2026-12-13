import { ArrowRight, ArrowUpRight, Circle, Download, ExternalLink, FileCode2, GitBranch, GitCommitHorizontal, Star } from "lucide-react";
import type { CSSProperties, MouseEvent, ReactNode } from "react";

import { GithubIcon } from "@/components/icons/BrandIcons";
import { useContent } from "@/i18n/context";
import { formatDate } from "@/lib/time/date";
import { isDownloadUrl } from "@/lib/github/projectLinks";
import { repoStatsFor } from "@/lib/github/repoStats";
import { viewPath } from "@/lib/routing/viewPath";
import type { Project } from "@/types/content";

import "./lab.css";
import { MORE_VARIANTS } from "./MoreCardStyles";

/* Dev-only design lab (/test123): the same three projects drawn as many different cards, to pick a direction for the
   Projects page. Everything here reads the real content and the real repository figures. */

export type CardProps = { project: Project; index: number };

export function useBits(project: Project) {
  const { ui } = useContent();
  const stats = repoStatsFor(project.repoUrl);
  const download = project.liveUrl ? isDownloadUrl(project.liveUrl) : false;
  return {
    ui,
    stats,
    download,
    href: viewPath("projects", project.slug, "en"),
    liveLabel: download ? ui.labels.downloadButton : ui.labels.liveDemoButton,
    stack: project.stack ?? project.tags,
    num: (n: number) => String(n + 1).padStart(2, "0"),
  };
}

/** The two actions every card needs: the live link (when there is one) and the repository. */
export function Actions({ project, compact = false, info }: { project: Project; compact?: boolean; info?: ReactNode }) {
  const { ui, download, liveLabel } = useBits(project);
  const btn = `relative z-10 inline-flex items-center gap-1.5 text-xs font-medium ${compact ? "" : "px-3 py-1.5"}`;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer" className={`${btn} ${compact ? "text-accent hover:underline" : "btn-solid"}`}>
          {download ? <Download size={13} /> : <ExternalLink size={13} />}
          {liveLabel}
        </a>
      )}
      <a href={project.repoUrl} target="_blank" rel="noreferrer" className={`${btn} ${compact ? "text-muted hover:text-text" : project.liveUrl ? "btn-line" : "btn-solid"}`}>
        <GithubIcon size={13} />
        {ui.projectDetail.viewRepo}
      </a>
      {info}
    </div>
  );
}

/** Stars, downloads and the newest commit, in a row. */
export function Figures({ project, className = "" }: { project: Project; className?: string }) {
  const { stats } = useBits(project);
  if (!stats) return null;
  return (
    <span className={`inline-flex flex-wrap items-center gap-3 font-mono text-xs text-muted ${className}`}>
      <span className="inline-flex items-center gap-1">
        <Star size={11} /> {stats.stars}
      </span>
      {stats.downloads > 0 && (
        <span className="inline-flex items-center gap-1">
          <Download size={11} /> {stats.downloads}
        </span>
      )}
      <span className="inline-flex items-center gap-1">
        <GitBranch size={11} /> {stats.branch}
      </span>
    </span>
  );
}

/** The whole card opens the case study, except where the links sit on top. */
export function Cover({ href, label }: { href: string; label: string }) {
  return <a href={href} aria-label={label} className="absolute inset-0 z-0 rounded-[inherit]" />;
}

/* ---- 01 Terminal ---- */
function TerminalCard({ project }: CardProps) {
  const { href, stack, stats } = useBits(project);
  return (
    <article className="group relative overflow-hidden rounded-xl border border-border bg-[#0b0b14] font-mono text-xs shadow-lg transition-colors hover:border-accent/50">
      <Cover href={href} label={project.title} />
      <div className="flex items-center gap-1.5 border-b border-border bg-surface-2/60 px-3 py-2">
        <Circle size={9} className="fill-[#ff5f57] text-[#ff5f57]" />
        <Circle size={9} className="fill-[#febc2e] text-[#febc2e]" />
        <Circle size={9} className="fill-[#28c840] text-[#28c840]" />
        <span className="ml-2 text-muted">~/projects/{project.slug}</span>
      </div>
      <div className="space-y-1.5 p-4 leading-relaxed">
        <p className="text-muted">
          <span className="text-accent-2">$</span> cat README.md
        </p>
        <p className="font-display text-base font-semibold text-text">{project.title}</p>
        <p className="font-sans text-sm text-muted">{project.description}</p>
        <p className="pt-1 text-muted">
          <span className="text-accent-2">$</span> ls stack/
        </p>
        <p className="text-accent">{stack.slice(0, 5).join("  ")}</p>
        {stats && (
          <p className="text-muted">
            <span className="text-accent-2">$</span> git log -1 → <span className="text-text">{stats.commitSha?.slice(0, 7) ?? "—"}</span> ★ {stats.stars}
            <span className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 animate-pulse bg-accent" />
          </p>
        )}
        <div className="pt-3">
          <Actions project={project} />
        </div>
      </div>
    </article>
  );
}

/* ---- 02 Spotlight ---- */
function SpotlightCard({ project }: CardProps) {
  const { href } = useBits(project);
  const follow = (event: MouseEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
  };
  return (
    <article onMouseMove={follow} className="lab-spot group relative flex h-full flex-col rounded-2xl border border-border bg-surface/80 p-6">
      <Cover href={href} label={project.title} />
      <p className="label !text-accent-2">{project.kind}</p>
      <h3 className="mt-2 font-display text-xl font-semibold">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
      <div className="mt-auto flex items-center justify-between gap-3 pt-6">
        <Figures project={project} />
        <ArrowUpRight size={18} className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
      </div>
    </article>
  );
}

/* ---- 03 Neon border ---- */
function NeonCard({ project }: CardProps) {
  const { href, stack } = useBits(project);
  return (
    <div className="lab-conic h-full">
      <article className="relative flex h-full flex-col bg-bg p-6">
        <Cover href={href} label={project.title} />
        <h3 className="font-display text-lg font-semibold">{project.title}</h3>
        <p className="text-xs text-accent-2">{project.kind}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {stack.slice(0, 4).map((s) => (
            <span key={s} className="rounded-full border border-accent/30 px-2.5 py-0.5 text-[11px] text-accent">
              {s}
            </span>
          ))}
        </div>
        <div className="mt-auto pt-5">
          <Actions project={project} />
        </div>
      </article>
    </div>
  );
}

/* ---- 04 Ticket ---- */
function TicketCard({ project, index }: CardProps) {
  const { href, stats, num } = useBits(project);
  return (
    <article className="lab-ticket group relative flex h-full overflow-hidden rounded-xl bg-surface-2">
      <Cover href={href} label={project.title} />
      <div className="flex-1 p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Project pass</p>
        <h3 className="mt-2 font-display text-lg font-semibold">{project.title}</h3>
        <p className="mt-1 text-sm text-muted">{project.kind}</p>
        <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-muted">{project.description}</p>
        <div className="mt-4">
          <Actions project={project} compact />
        </div>
      </div>
      <div className="lab-perf w-px" />
      <div className="flex w-[7.5rem] shrink-0 flex-col items-center justify-center gap-3 p-4 text-center">
        <span className="font-display text-4xl font-bold text-accent">{num(index)}</span>
        {stats && (
          <span className="font-mono text-[11px] leading-relaxed text-muted">
            ★ {stats.stars}
            {stats.downloads > 0 && (
              <>
                <br />↓ {stats.downloads}
              </>
            )}
          </span>
        )}
      </div>
    </article>
  );
}

/* ---- 05 Editorial number ---- */
function EditorialCard({ project, index }: CardProps) {
  const { href, num } = useBits(project);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden border-t-2 border-text/80 pt-4">
      <Cover href={href} label={project.title} />
      <span
        className="pointer-events-none absolute -right-2 -top-6 font-display text-[8rem] font-bold leading-none text-transparent transition-colors duration-500 group-hover:text-accent/10"
        style={{ WebkitTextStroke: "1px var(--color-border)" }}
      >
        {num(index)}
      </span>
      <p className="font-mono text-xs text-accent">{num(index)} — {project.kind}</p>
      <h3 className="mt-3 max-w-[80%] font-display text-2xl font-semibold leading-tight">{project.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium">
        Read the case study
        <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
      </span>
    </article>
  );
}

/* ---- 06 Code file ---- */
function CodeFileCard({ project }: CardProps) {
  const { href, stack, stats } = useBits(project);
  const lines: ReactNode[] = [
    <><span className="text-accent-2">export const</span> <span className="text-text">{project.slug.replace(/-(.)/g, (_, c: string) => c.toUpperCase())}</span> = {"{"}</>,
    <>  title: <span className="text-accent">"{project.title}"</span>,</>,
    <>  kind: <span className="text-accent">"{project.kind}"</span>,</>,
    <>  stack: [{stack.slice(0, 3).map((s, i) => <span key={s}>{i > 0 && ", "}<span className="text-accent">"{s}"</span></span>)}],</>,
    <>  stars: <span className="text-[#ffb86c]">{stats?.stars ?? 0}</span>,</>,
    <>{"}"};</>,
  ];
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-[#0b0b14]">
      <Cover href={href} label={project.title} />
      <div className="flex items-center gap-2 border-b border-border bg-surface-2/50 px-3 text-xs">
        <span className="flex items-center gap-1.5 border-b-2 border-accent py-2 text-text">
          <FileCode2 size={13} className="text-accent" />
          {project.slug}.ts
        </span>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-6 text-muted">
        {lines.map((line, i) => (
          <div key={i} className="flex">
            <span className="mr-4 w-4 select-none text-right text-border">{i + 1}</span>
            <span>{line}</span>
          </div>
        ))}
      </pre>
      <p className="px-4 text-sm text-muted">{project.description}</p>
      <div className="mt-auto p-4">
        <Actions project={project} />
      </div>
    </article>
  );
}

/* ---- 07 Git graph ---- */
function GitCard({ project }: CardProps) {
  const { href, stats, ui } = useBits(project);
  return (
    <article className="group relative flex h-full gap-4 rounded-xl border border-border bg-surface/70 p-5 transition-colors hover:border-accent/40">
      <Cover href={href} label={project.title} />
      <div className="flex flex-col items-center pt-1">
        <GitCommitHorizontal size={18} className="rotate-90 text-accent" />
        <span className="w-px flex-1 bg-gradient-to-b from-accent to-transparent" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-mono text-xs text-muted">
          {stats?.commitSha ? <span className="text-accent-2">{stats.commitSha.slice(0, 7)}</span> : "HEAD"} · {stats?.branch ?? "main"}
          {stats?.commitDate && ` · ${formatDate(stats.commitDate, "en-US")}`}
        </p>
        <h3 className="mt-1 font-display text-lg font-semibold">{project.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.description}</p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <Actions project={project} compact />
          <span className="sr-only">{ui.labels.stars}</span>
          <Figures project={project} />
        </div>
      </div>
    </article>
  );
}

/* ---- 08 Bento ---- */
function BentoCard({ project, index }: CardProps) {
  const { href, stats, stack, num } = useBits(project);
  const tile = "rounded-xl border border-border bg-surface/70 p-4";
  return (
    <article className="group relative grid h-full grid-cols-3 grid-rows-[auto_auto] gap-2">
      <Cover href={href} label={project.title} />
      <div className={`${tile} col-span-2 transition-colors group-hover:border-accent/40`}>
        <p className="label !text-accent-2">{project.kind}</p>
        <h3 className="mt-1 font-display text-lg font-semibold">{project.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm text-muted">{project.description}</p>
      </div>
      <div className={`${tile} flex flex-col items-center justify-center bg-accent/10 text-center`}>
        <span className="font-display text-3xl font-bold text-accent">{stats?.stars ?? 0}</span>
        <span className="text-xs text-muted">stars</span>
      </div>
      <div className={`${tile} flex flex-col items-center justify-center text-center`}>
        <span className="font-display text-3xl font-bold">{num(index)}</span>
        <span className="text-xs text-muted">{stats && stats.downloads > 0 ? `${stats.downloads} downloads` : "project"}</span>
      </div>
      <div className={`${tile} relative z-10 col-span-2 flex flex-col justify-between gap-3`}>
        <p className="flex flex-wrap gap-x-2 font-mono text-xs text-accent">{stack.slice(0, 4).join(" · ")}</p>
        <Actions project={project} compact />
      </div>
    </article>
  );
}

/* ---- 09 Blueprint ---- */
function BlueprintCard({ project, index }: CardProps) {
  const { href, stack, num } = useBits(project);
  return (
    <article className="lab-blueprint group relative h-full rounded-lg border border-dashed border-accent/40 p-5 font-mono">
      <Cover href={href} label={project.title} />
      <div className="flex items-start justify-between text-[10px] uppercase tracking-widest text-accent/80">
        <span>Fig. {num(index)}</span>
        <span>{project.kind}</span>
      </div>
      <h3 className="mt-4 font-display text-xl font-semibold">{project.title}</h3>
      <div className="my-3 flex items-center gap-2 text-[10px] text-accent/70">
        <span className="h-px flex-1 bg-accent/40" />
        spec
        <span className="h-px flex-1 bg-accent/40" />
      </div>
      <p className="font-sans text-sm leading-relaxed text-muted">{project.description}</p>
      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-muted">
        {stack.slice(0, 4).map((s) => (
          <li key={s} className="before:mr-1.5 before:text-accent before:content-['+']">
            {s}
          </li>
        ))}
      </ul>
      <div className="mt-5">
        <Actions project={project} compact />
      </div>
    </article>
  );
}

/* ---- 10 CRT ---- */
function CrtCard({ project }: CardProps) {
  const { href, stats } = useBits(project);
  return (
    <article className="lab-crt group relative h-full overflow-hidden rounded-2xl border border-accent/30 bg-[#06070d] p-5 font-mono text-accent">
      <Cover href={href} label={project.title} />
      <p className="text-[11px] opacity-70">&gt; LOAD "{project.slug.toUpperCase()}"</p>
      <h3 className="mt-3 text-lg font-bold uppercase tracking-wide">{project.title}</h3>
      <p className="mt-1 text-xs opacity-80">{project.kind}</p>
      <p className="mt-3 text-xs leading-relaxed text-text/80">{project.description}</p>
      {stats && (
        <p className="mt-4 text-[11px] opacity-80">
          STARS={stats.stars} {stats.downloads > 0 && `DL=${stats.downloads}`} READY.
          <span className="ml-1 inline-block h-3 w-2 animate-pulse bg-accent align-middle" />
        </p>
      )}
      <div className="relative z-10 mt-4">
        <Actions project={project} compact />
      </div>
    </article>
  );
}

/* ---- 11 Flip ---- */
function FlipCard({ project, index }: CardProps) {
  const { href, stack, num } = useBits(project);
  return (
    <div className="lab-flip h-full">
      <div className="lab-flip-inner">
        <div className="lab-flip-face flex flex-col justify-between rounded-2xl border border-border bg-gradient-to-br from-accent/15 via-surface to-accent-2/15 p-6">
          <span className="font-mono text-xs text-muted">{num(index)}</span>
          <div>
            <p className="text-sm text-accent-2">{project.kind}</p>
            <h3 className="mt-1 font-display text-2xl font-semibold">{project.title}</h3>
          </div>
          <span className="text-xs text-muted">Hover to turn over</span>
        </div>
        <div className="lab-flip-face lab-flip-back flex flex-col rounded-2xl border border-accent/40 bg-surface p-5">
          <a href={href} className="font-display text-base font-semibold hover:text-accent">
            {project.title}
          </a>
          <p className="mt-2 line-clamp-4 text-sm text-muted">{project.description}</p>
          <p className="mt-3 font-mono text-xs text-accent">{stack.slice(0, 4).join(" · ")}</p>
          <div className="mt-auto pt-3">
            <Actions project={project} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- 12 Tilt ---- */
function TiltCard({ project }: CardProps) {
  const { href } = useBits(project);
  const lean = (event: MouseEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    event.currentTarget.style.setProperty("--ry", `${x * 10}deg`);
    event.currentTarget.style.setProperty("--rx", `${-y * 10}deg`);
  };
  const rest = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--ry", "0deg");
    event.currentTarget.style.setProperty("--rx", "0deg");
  };
  return (
    <article onMouseMove={lean} onMouseLeave={rest} className="lab-tilt glass-panel relative flex h-full flex-col rounded-2xl p-6">
      <Cover href={href} label={project.title} />
      <p className="lab-tilt-pop label !text-accent-2">{project.kind}</p>
      <h3 className="lab-tilt-pop mt-2 font-display text-xl font-semibold">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
      <div className="lab-tilt-pop mt-auto pt-5">
        <Actions project={project} />
      </div>
    </article>
  );
}

/* ---- 13 Row ---- */
function RowCard({ project, index }: CardProps) {
  const { href, num } = useBits(project);
  return (
    <article className="group relative flex items-center gap-5 border-b border-border py-5 transition-colors hover:bg-surface-2/40">
      <Cover href={href} label={project.title} />
      <span className="w-8 font-mono text-sm text-muted group-hover:text-accent">{num(index)}</span>
      <div className="min-w-0 flex-1">
        <h3 className="font-display text-lg font-semibold transition-transform group-hover:translate-x-1">{project.title}</h3>
        <p className="truncate text-sm text-muted">{project.description}</p>
      </div>
      <span className="hidden text-xs text-accent-2 sm:block">{project.kind}</span>
      <Figures project={project} className="hidden md:inline-flex" />
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
        <ArrowUpRight size={16} />
      </span>
    </article>
  );
}

/* ---- 14 Sticker ---- */
function StickerCard({ project, index }: CardProps) {
  const { href } = useBits(project);
  const turn = [-2, 1.5, -1][index % 3];
  return (
    <article
      style={{ "--turn": `${turn}deg` } as CSSProperties}
      className="group relative mt-3 flex h-full flex-col rounded-md bg-text p-5 text-bg shadow-xl transition-transform duration-300 [transform:rotate(var(--turn))] hover:[transform:rotate(0deg)_scale(1.02)]"
    >
      <span className="lab-tape" />
      <Cover href={href} label={project.title} />
      <p className="font-mono text-[11px] uppercase tracking-widest opacity-60">{project.kind}</p>
      <h3 className="mt-2 font-display text-xl font-bold">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed opacity-75">{project.description}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold">
        Open <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
      </span>
    </article>
  );
}

/* ---- 15 Dashboard ---- */
function DashboardCard({ project }: CardProps) {
  const { href, stats, stack } = useBits(project);
  const stars = stats?.stars ?? 0;
  const downloads = stats?.downloads ?? 0;
  const max = Math.max(stars, downloads, 1);
  const bars = [
    { label: "Stars", value: stars },
    { label: "Downloads", value: downloads },
    { label: "Stack", value: stack.length },
  ];
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-border bg-surface/70 p-5">
      <Cover href={href} label={project.title} />
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold">{project.title}</h3>
          <p className="text-xs text-accent-2">{project.kind}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 px-2 py-0.5 text-[11px] text-accent">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" /> live
        </span>
      </div>
      <div className="mt-5 space-y-3">
        {bars.map((bar) => (
          <div key={bar.label}>
            <div className="flex justify-between font-mono text-[11px] text-muted">
              <span>{bar.label}</span>
              <span className="text-text">{bar.value}</span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2">
              <div className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2" style={{ width: `${Math.max(6, (bar.value / (bar.label === "Stack" ? 10 : max)) * 100)}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-5">
        <Actions project={project} compact />
      </div>
    </article>
  );
}

/* ---- 16 Aurora ---- */
function AuroraCard({ project }: CardProps) {
  const { href } = useBits(project);
  return (
    <article className="lab-aurora group relative flex h-full min-h-60 flex-col justify-end rounded-3xl border border-border p-6">
      <Cover href={href} label={project.title} />
      <p className="text-xs uppercase tracking-[0.25em] text-text/70">{project.kind}</p>
      <h3 className="mt-2 font-display text-3xl font-bold leading-tight">{project.title}</h3>
      <p className="mt-2 line-clamp-2 text-sm text-text/75">{project.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <Figures project={project} className="!text-text/70" />
        <ArrowUpRight size={20} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
      </div>
    </article>
  );
}

export type Variant = { name: string; note: string; Card: (props: CardProps) => ReactNode; layout?: "list" };

const FIRST_VARIANTS: Variant[] = [
  { name: "Terminal", note: "A shell window: README, stack and the newest commit as commands.", Card: TerminalCard },
  { name: "Spotlight", note: "A soft light and a lit edge follow the pointer.", Card: SpotlightCard },
  { name: "Neon border", note: "A light runs around the edge of the card.", Card: NeonCard },
  { name: "Ticket", note: "A project pass with a perforated stub for the number and figures.", Card: TicketCard },
  { name: "Editorial", note: "Magazine style: a heavy rule, a big outlined number, a read-more line.", Card: EditorialCard },
  { name: "Code file", note: "The project as a TypeScript object in an editor tab.", Card: CodeFileCard },
  { name: "Git graph", note: "A commit node on a branch line, with hash, branch and date.", Card: GitCard },
  { name: "Bento", note: "Small tiles: story, stars, number and stack.", Card: BentoCard },
  { name: "Blueprint", note: "A technical drawing on a grid, with a dashed outline.", Card: BlueprintCard },
  { name: "CRT", note: "An old monitor: scanlines, glow and a blinking cursor.", Card: CrtCard },
  { name: "Flip", note: "The front shows the name; hover turns it over to the details.", Card: FlipCard },
  { name: "Tilt", note: "The glass card leans toward the pointer, with the title lifted out.", Card: TiltCard },
  { name: "List rows", note: "Quiet rows with a number and an arrow that fills on hover.", Card: RowCard, layout: "list" },
  { name: "Sticker", note: "Light paper cards, slightly turned, taped on.", Card: StickerCard },
  { name: "Dashboard", note: "Bars for stars, downloads and stack size, with a live badge.", Card: DashboardCard },
  { name: "Aurora", note: "A slow colour wash behind big type.", Card: AuroraCard },
];

/** /test123: every card style, one after another, each with all the projects. */
export function ProjectCardLab() {
  const { projects } = useContent();
  // The first set, then the newer ones from MoreCardStyles.tsx. Built here, not at the top of the file: the two files
  // import each other, and a hot reload of the second one would otherwise read its list before it exists.
  const VARIANTS: Variant[] = [...FIRST_VARIANTS, ...MORE_VARIANTS];
  return (
    <div className="lab-page px-5 py-12 sm:px-10">
      <div className="mx-auto max-w-5xl">
        <p className="label !text-accent-2">Design lab · dev only</p>
        <h1 className="mt-2 font-display text-4xl font-semibold">Project card alternatives</h1>
        <p className="mt-3 max-w-2xl text-muted">
          {VARIANTS.length} directions for the cards on the Projects page, all with the real projects and repository figures. Hover and click them: each one behaves the way it would on the site.
        </p>
        <nav className="mt-6 flex flex-wrap gap-2">
          {VARIANTS.map((v, i) => (
            <a key={v.name} href={`#v${i + 1}`} className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted hover:border-accent hover:text-accent">
              {String(i + 1).padStart(2, "0")} {v.name}
            </a>
          ))}
        </nav>

        {VARIANTS.map(({ name, note, Card, layout }, i) => (
          <section key={name} id={`v${i + 1}`} className="mt-16 scroll-mt-6">
            <div className="mb-6 flex items-baseline gap-3 border-b border-border pb-3">
              <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="font-display text-2xl font-semibold">{name}</h2>
              <p className="hidden text-sm text-muted md:block">{note}</p>
            </div>
            <div className={layout === "list" ? "border-t border-border" : "grid gap-5 sm:grid-cols-2"}>
              {projects.map((project, index) => (
                <Card key={project.slug} project={project} index={index} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
