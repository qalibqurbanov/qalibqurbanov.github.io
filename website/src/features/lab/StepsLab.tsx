import { ChevronLeft, ChevronRight, Download, ExternalLink } from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import { useState } from "react";

import { GithubIcon } from "@/components/icons/BrandIcons";
import { ProjectCard } from "@/features/projects/ProjectCard";
import { useContent } from "@/i18n/context";
import { format } from "@/lib/format";
import { isDownloadUrl } from "@/lib/github/projectLinks";
import type { Project } from "@/types/content";

import "@/features/projects/project-card.css";

/* Dev-only design lab (/teststeps): other takes on the Steps card. Each one keeps the same three groups apart and in the same order,
   who the project is (kind, name, overview), its case study (the steps and the chosen text) and what you can do (the links). */

type CardProps = { project: Project };
type Step = { key: string; label: string; text: string };
type Steps = { steps: Step[]; active: number; choose: (n: number) => void };

const pad = (n: number) => String(n + 1).padStart(2, "0");
const SHELL = "panel pc-card flex h-full flex-col overflow-hidden border border-border";

function useSteps(project: Project): Steps {
  const { ui } = useContent();
  const [active, choose] = useState(0);
  const d = ui.projectDetail;
  const all = [
    { key: "problem", label: d.problemLabel, text: project.problem },
    { key: "approach", label: d.approachLabel, text: project.approach },
    { key: "outcome", label: d.outcomeLabel, text: project.outcome },
  ];
  return { steps: all.filter((step): step is Step => Boolean(step.text)), active, choose };
}

/* ---- The pieces ---- */

function Identity({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <header className={className}>
      <p className="label !text-accent-2">{project.kind}</p>
      <h3 className="mt-0.5 font-display text-base font-semibold leading-snug">{project.title}</h3>
      <p className="mt-2 text-[0.8125rem] leading-normal">{project.description}</p>
    </header>
  );
}

/** The texts share one cell, so the card keeps the height of the longest one. */
function Texts({ steps, active, heading = false, className = "" }: Pick<Steps, "steps" | "active"> & { heading?: boolean; className?: string }) {
  return (
    <div className={`pc-stack ${className}`}>
      {steps.map((step, n) => (
        <div key={step.key} data-on={n === active} aria-hidden={n !== active}>
          {heading && <p className="label mb-1.5 !text-accent">{step.label}</p>}
          <p className="text-[0.8125rem] leading-normal text-muted">{step.text}</p>
        </div>
      ))}
    </div>
  );
}

/** `short` keeps the repository to its icon (its name stays for screen readers and as a hint), so the pager fits on the same line. */
function Links({ project, short = false }: { project: Project; short?: boolean }) {
  const { ui } = useContent();
  const download = project.liveUrl ? isDownloadUrl(project.liveUrl) : false;
  const base = "tap inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium";
  return (
    <div className="flex flex-wrap gap-2">
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={format(download ? ui.labels.download : ui.labels.liveDemo, { title: project.title })} className={`${base} btn-solid`}>
          {download ? <Download size={13} /> : <ExternalLink size={13} />}
          {download ? ui.labels.downloadButton : ui.labels.liveDemoButton}
        </a>
      )}
      <a href={project.repoUrl} target="_blank" rel="noreferrer" aria-label={format(ui.labels.repository, { title: project.title })} title={ui.projectDetail.viewRepo} className={`${base} ${project.liveUrl ? "btn-line" : "btn-solid"}`}>
        <GithubIcon size={13} />
        {!(short && project.liveUrl) && ui.projectDetail.viewRepo}
      </a>
    </div>
  );
}

/** Previous and next, joined into one control. */
function Pager({ steps, active, choose, count = false }: Steps & { count?: boolean }) {
  if (steps.length < 2) return null;
  const button = "grid h-7 w-7 cursor-pointer place-items-center text-muted transition-colors hover:text-accent disabled:pointer-events-none disabled:opacity-30";
  return (
    <div className="flex shrink-0 items-center divide-x divide-border overflow-hidden rounded-md border border-border">
      <button type="button" aria-label={steps[active - 1]?.label} disabled={active === 0} onClick={() => choose(active - 1)} className={button}>
        <ChevronLeft size={14} />
      </button>
      {count && (
        <span className="grid h-7 place-items-center px-2 font-mono text-[11px] text-muted">
          {active + 1}/{steps.length}
        </span>
      )}
      <button type="button" aria-label={steps[active + 1]?.label} disabled={active === steps.length - 1} onClick={() => choose(active + 1)} className={button}>
        <ChevronRight size={14} />
      </button>
    </div>
  );
}

/** Numbered circles joined by a line, the line filling up to the chosen one. */
function Circles({ steps, active, choose }: Steps) {
  return (
    <div className="flex items-center">
      {steps.map((step, n) => (
        <div key={step.key} className="flex flex-1 items-center last:flex-none">
          <button
            type="button"
            onClick={() => choose(n)}
            aria-label={step.label}
            aria-current={n === active ? "step" : undefined}
            className={`tap grid h-6 w-6 shrink-0 cursor-pointer place-items-center rounded-full border font-mono text-[11px] transition-colors ${n === active ? "border-accent bg-accent text-on-accent" : n < active ? "border-accent text-accent" : "border-border text-muted hover:text-text"}`}
          >
            {n + 1}
          </button>
          {n < steps.length - 1 && <span className={`mx-2 h-px flex-1 transition-colors ${n < active ? "bg-accent" : "bg-border"}`} />}
        </div>
      ))}
    </div>
  );
}

const Foot = ({ children, className = "" }: { children: ReactNode; className?: string }) => <footer className={`mt-auto flex items-center justify-between gap-3 ${className}`}>{children}</footer>;

/* ---- 01 Three zones: a hairline edge to edge between the groups ---- */
function Zones({ project }: CardProps) {
  const s = useSteps(project);
  return (
    <article className={SHELL}>
      <Identity project={project} className="p-4" />
      <section className="flex-1 border-t border-border p-4">
        <Circles {...s} />
        <Texts {...s} heading className="mt-3" />
      </section>
      <Foot className="border-t border-border px-4 py-3">
        <Links project={project} short />
        <Pager {...s} />
      </Foot>
    </article>
  );
}

/* ---- 02 Inset study: the case study in its own box, with its arrows inside ---- */
function Inset({ project }: CardProps) {
  const s = useSteps(project);
  return (
    <article className={`${SHELL} p-4`}>
      <Identity project={project} />
      <section className="mt-3 flex flex-1 flex-col rounded-lg border border-border bg-surface-2/40 p-3">
        <div className="flex items-center justify-between gap-3">
          <p className="label !text-accent">{s.steps[s.active]?.label}</p>
          <Pager {...s} count />
        </div>
        <Texts {...s} className="mt-2" />
      </section>
      <Foot className="pt-3.5">
        <Links project={project} />
      </Foot>
    </article>
  );
}

/* ---- 03 Named steps: number and name together, in three equal columns ---- */
function Named({ project }: CardProps) {
  const s = useSteps(project);
  return (
    <article className={`${SHELL} p-4`}>
      <Identity project={project} />
      <section className="mt-3">
        <div className="grid grid-cols-3 gap-2">
          {s.steps.map((step, n) => (
            <button key={step.key} type="button" aria-current={n === s.active ? "step" : undefined} onClick={() => s.choose(n)} className={`cursor-pointer border-t-2 pt-1.5 text-left transition-colors ${n === s.active ? "border-accent text-text" : "border-border text-muted hover:text-text"}`}>
              <span className="block font-mono text-[11px] text-accent">{pad(n)}</span>
              <span className="block text-xs">{step.label}</span>
            </button>
          ))}
        </div>
        <Texts {...s} className="mt-3" />
      </section>
      <Foot className="pt-3.5">
        <Links project={project} short />
        <Pager {...s} />
      </Foot>
    </article>
  );
}

/* ---- 04 Segments: a pill track, then a ruled footer ---- */
function Segments({ project }: CardProps) {
  const s = useSteps(project);
  return (
    <article className={SHELL}>
      <div className="flex-1 p-4">
        <Identity project={project} />
        <div className="mt-3 flex rounded-lg bg-surface-2/60 p-0.5">
          {s.steps.map((step, n) => (
            <button key={step.key} type="button" aria-current={n === s.active ? "step" : undefined} onClick={() => s.choose(n)} className={`flex-1 cursor-pointer truncate rounded-md px-2 py-1 text-xs transition-colors ${n === s.active ? "bg-bg text-accent" : "text-muted hover:text-text"}`}>
              {step.label}
            </button>
          ))}
        </div>
        <Texts {...s} className="mt-3" />
      </div>
      <Foot className="border-t border-border bg-surface-2/30 px-4 py-2.5">
        <Links project={project} />
      </Foot>
    </article>
  );
}

/* ---- 05 Rail: the steps run down the left of their text ---- */
function Rail({ project }: CardProps) {
  const s = useSteps(project);
  return (
    <article className={`${SHELL} p-4`}>
      <Identity project={project} className="border-b border-border pb-3" />
      <section className="flex gap-3 py-3">
        <div className="flex flex-col items-center">
          {s.steps.map((step, n) => (
            <div key={step.key} className="flex flex-col items-center">
              <button type="button" aria-label={step.label} aria-current={n === s.active ? "step" : undefined} onClick={() => s.choose(n)} className={`tap grid h-6 w-6 cursor-pointer place-items-center rounded-full border font-mono text-[11px] transition-colors ${n === s.active ? "border-accent bg-accent text-on-accent" : "border-border text-muted hover:text-text"}`}>
                {n + 1}
              </button>
              {n < s.steps.length - 1 && <span className={`my-1 h-4 w-px ${n < s.active ? "bg-accent" : "bg-border"}`} />}
            </div>
          ))}
        </div>
        <Texts {...s} heading className="min-w-0 flex-1 content-start" />
      </section>
      <Foot className="border-t border-border pt-3">
        <Links project={project} />
      </Foot>
    </article>
  );
}

/* ---- 06 Timeline: every step is a row, only the chosen one is open ---- */
function Timeline({ project }: CardProps) {
  const s = useSteps(project);
  return (
    <article className={`${SHELL} p-4`}>
      <Identity project={project} />
      <ol className="mt-3 border-t border-border pt-3">
        {s.steps.map((step, n) => {
          const on = n === s.active;
          return (
            <li key={step.key} className="relative pb-2 pl-6 last:pb-0">
              {n < s.steps.length - 1 && <span className="absolute bottom-0 left-[0.3rem] top-4 w-px bg-border" />}
              <span className={`absolute left-0 top-1 h-2.5 w-2.5 rounded-full border ${on ? "border-accent bg-accent" : "border-muted"}`} />
              <button type="button" aria-expanded={on} onClick={() => s.choose(n)} className={`cursor-pointer text-xs transition-colors ${on ? "font-semibold text-accent" : "text-muted hover:text-text"}`}>
                {step.label}
              </button>
              <div className={`grid transition-[grid-template-rows] duration-300 ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="min-h-0 overflow-hidden" aria-hidden={!on}>
                  <p className="pt-1 text-[0.8125rem] leading-normal text-muted">{step.text}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <Foot className="pt-3.5">
        <Links project={project} />
      </Foot>
    </article>
  );
}

/* ---- 07 Bars: three thin bars as the progress, the pager beside the step's name ---- */
function Bars({ project }: CardProps) {
  const s = useSteps(project);
  return (
    <article className={`${SHELL} p-4`}>
      <Identity project={project} />
      <section className="mt-3">
        <div className="flex gap-1.5">
          {s.steps.map((step, n) => (
            <button key={step.key} type="button" aria-label={step.label} aria-current={n === s.active ? "step" : undefined} onClick={() => s.choose(n)} className="flex-1 cursor-pointer py-1.5">
              <span className={`block h-0.5 rounded-full transition-colors ${n <= s.active ? "bg-accent" : "bg-border"}`} />
            </button>
          ))}
        </div>
        <Texts {...s} heading className="mt-2" />
      </section>
      <Foot className="pt-3.5">
        <Links project={project} short />
        <Pager {...s} />
      </Foot>
    </article>
  );
}

/* ---- 08 Big number ---- */
function BigNumber({ project }: CardProps) {
  const s = useSteps(project);
  return (
    <article className={SHELL}>
      <Identity project={project} className="p-4" />
      <section className="mx-4 flex flex-1 gap-3 border-t border-border pt-3">
        <span className="font-display text-3xl font-light leading-none text-accent">{pad(s.active)}</span>
        <Texts {...s} heading className="min-w-0 flex-1 content-start" />
      </section>
      <Foot className="p-4 pt-3.5">
        <Links project={project} short />
        <Pager {...s} />
      </Foot>
    </article>
  );
}

/* ---- 09 Stepper below: read first, then move; circles and links share the foot ---- */
function Below({ project }: CardProps) {
  const s = useSteps(project);
  return (
    <article className={SHELL}>
      <Identity project={project} className="p-4 pb-3" />
      <section className="mx-4 flex flex-1 flex-col rounded-lg bg-surface-2/40 p-3">
        <Texts {...s} heading />
        <div className="mt-auto pt-3">
          <Circles {...s} />
        </div>
      </section>
      <Foot className="p-4 pt-3.5">
        <Links project={project} />
      </Foot>
    </article>
  );
}

/* ---- 10 Header band: the name sits on its own shade ---- */
function Band({ project }: CardProps) {
  const s = useSteps(project);
  return (
    <article className={SHELL}>
      <Identity project={project} className="border-b border-border bg-surface-2/40 p-4" />
      <section className="flex-1 p-4">
        <Circles {...s} />
        <Texts {...s} heading className="mt-3" />
      </section>
      <Foot className="px-4 pb-4">
        <Links project={project} short />
        <Pager {...s} />
      </Foot>
    </article>
  );
}

/* ---- 11 Words: the step names as plain underlined words ---- */
function Words({ project }: CardProps) {
  const s = useSteps(project);
  return (
    <article className={`${SHELL} p-4`}>
      <Identity project={project} />
      <section className="mt-3">
        <div className="flex gap-4 border-b border-border">
          {s.steps.map((step, n) => (
            <button key={step.key} type="button" aria-current={n === s.active ? "step" : undefined} onClick={() => s.choose(n)} className={`-mb-px cursor-pointer border-b-2 pb-1.5 text-xs transition-colors ${n === s.active ? "border-accent text-text" : "border-transparent text-muted hover:text-text"}`}>
              <span className="mr-1 font-mono text-[11px] text-accent">{n + 1}</span>
              {step.label}
            </button>
          ))}
        </div>
        <Texts {...s} className="mt-3" />
      </section>
      <Foot className="pt-3.5">
        <Links project={project} />
      </Foot>
    </article>
  );
}

/* ---- 12 Number column: the card split down the side ---- */
function Column({ project }: CardProps) {
  const s = useSteps(project);
  return (
    <article className={SHELL}>
      <Identity project={project} className="border-b border-border p-4" />
      <section className="flex flex-1 border-b border-border">
        <div className="flex w-10 shrink-0 flex-col divide-y divide-border border-r border-border">
          {s.steps.map((step, n) => (
            <button key={step.key} type="button" aria-label={step.label} aria-current={n === s.active ? "step" : undefined} onClick={() => s.choose(n)} className={`flex-1 cursor-pointer font-mono text-xs transition-colors ${n === s.active ? "bg-accent/15 text-accent" : "text-muted hover:text-text"}`}>
              {pad(n)}
            </button>
          ))}
        </div>
        <Texts {...s} heading className="min-w-0 flex-1 content-start p-3" />
      </section>
      <Foot className="px-4 py-3">
        <Links project={project} />
      </Foot>
    </article>
  );
}

const VARIANTS: Array<{ name: string; note: string; Card: ComponentType<CardProps> }> = [
  { name: "Three zones", note: "Hairlines edge to edge between the name, the study and the links.", Card: Zones },
  { name: "Inset study", note: "The case study in its own box, with its arrows inside.", Card: Inset },
  { name: "Named steps", note: "Number and name together in three columns.", Card: Named },
  { name: "Segments", note: "A pill track for the steps and a shaded foot.", Card: Segments },
  { name: "Rail", note: "The numbers run down beside the text.", Card: Rail },
  { name: "Timeline", note: "Each step is a row; only the chosen one is open.", Card: Timeline },
  { name: "Bars", note: "Three thin bars show the progress.", Card: Bars },
  { name: "Big number", note: "One large number beside the text.", Card: BigNumber },
  { name: "Stepper below", note: "The text first, the circles under it in the same box.", Card: Below },
  { name: "Header band", note: "The name on its own shade.", Card: Band },
  { name: "Words", note: "The step names as underlined words.", Card: Words },
  { name: "Number column", note: "A narrow column of numbers down the side.", Card: Column },
];

const SiteCard = ({ project }: CardProps) => <ProjectCard project={project} />;

/** /teststeps: the card on the site now, then the alternatives, each with all the projects. */
export function StepsLab() {
  const { projects } = useContent();
  const ALL = [{ name: "On the site now", note: "For comparison.", Card: SiteCard }, ...VARIANTS];
  return (
    <div className="px-5 py-12 sm:px-10">
      <div className="mx-auto max-w-3xl">
        <p className="label !text-accent-2">Steps lab · dev only</p>
        <h1 className="mt-2 font-display text-3xl font-semibold">Steps card, other takes</h1>
        <nav className="mt-6 flex flex-wrap gap-2">
          {VARIANTS.map((v, i) => (
            <a key={v.name} href={`#s${i + 1}`} className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted hover:border-accent hover:text-accent">
              {pad(i)} {v.name}
            </a>
          ))}
        </nav>
        {ALL.map(({ name, note, Card }, i) => (
          <section key={name} id={`s${i}`} className="mt-14 scroll-mt-6">
            <div className="mb-5 flex items-baseline gap-3 border-b border-border pb-3">
              <span className="font-mono text-sm text-accent">{i === 0 ? "00" : pad(i - 1)}</span>
              <h2 className="font-display text-xl font-semibold">{name}</h2>
              <p className="hidden text-sm text-muted sm:block">{note}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {projects.map((project) => (
                <Card key={project.slug} project={project} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
