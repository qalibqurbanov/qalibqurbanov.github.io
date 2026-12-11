import { ArrowUpRight, Folder, Sparkles, Star } from "lucide-react";
import { Fragment, useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, MouseEvent } from "react";

import type { CardProps, Variant } from "./ProjectCardLab";
import { Actions, Cover, Figures, useBits } from "./ProjectCardLab";

import "./lab-more.css";

/* Dev-only design lab, second set: more card directions for the Projects page. The first set lives in
   ProjectCardLab.tsx and is left as it is. */

/* ---- 17 Holographic ---- */
function HoloCard({ project }: CardProps) {
  const { href } = useBits(project);
  const shine = (event: MouseEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--px", String((event.clientX - box.left) / box.width));
    event.currentTarget.style.setProperty("--py", String((event.clientY - box.top) / box.height));
  };
  return (
    <article
      onMouseMove={shine}
      className="lx-holo group relative flex h-full flex-col rounded-2xl border border-white/10 bg-gradient-to-br from-surface to-surface-2 p-6"
    >
      <Cover href={href} label={project.title} />
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium backdrop-blur">
          <Sparkles size={12} className="text-accent" /> {project.kind}
        </span>
        <Figures project={project} />
      </div>
      <h3 className="mt-6 font-display text-2xl font-bold">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-text/75">{project.description}</p>
      <div className="mt-auto pt-6">
        <Actions project={project} />
      </div>
    </article>
  );
}

/* ---- 18 Glitch ---- */
function GlitchCard({ project, index }: CardProps) {
  const { href, num } = useBits(project);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-[#07070d] p-6">
      <Cover href={href} label={project.title} />
      <span className="font-mono text-[11px] text-accent-2">
        ERR_{num(index)} // {project.kind}
      </span>
      <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight">
        <span className="lx-glitch" data-text={project.title}>
          {project.title}
        </span>
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
      <div className="mt-auto pt-6">
        <Actions project={project} compact />
      </div>
    </article>
  );
}

/* ---- 19 Folder ---- */
function FolderCard({ project }: CardProps) {
  const { href, stack } = useBits(project);
  return (
    <article className="group relative flex h-full flex-col pt-7">
      <Cover href={href} label={project.title} />
      <div className="absolute left-0 top-0 flex h-8 w-44 items-center gap-1.5 rounded-t-xl border border-b-0 border-border bg-surface-2 px-3 text-xs text-muted transition-colors group-hover:text-accent">
        <Folder size={13} /> {project.slug}
      </div>
      <div className="flex flex-1 flex-col rounded-b-xl rounded-tr-xl border border-border bg-surface-2 p-5 transition-transform duration-300 group-hover:-translate-y-1">
        <h3 className="font-display text-lg font-semibold">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
        <ul className="mt-4 space-y-1 font-mono text-xs text-muted">
          {stack.slice(0, 3).map((s) => (
            <li key={s} className="flex items-center gap-2">
              <span className="text-accent">├─</span> {s}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-5">
          <Actions project={project} compact />
        </div>
      </div>
    </article>
  );
}

/* ---- 20 Split reveal ---- */
function SplitCard({ project, index }: CardProps) {
  const { href, num } = useBits(project);
  // Each half is a window onto one full-width cover, so the title lines up across the cut.
  const half = "absolute inset-y-0 z-20 w-1/2 overflow-hidden transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]";
  const cover = "absolute inset-y-0 flex w-[200%] items-center justify-center bg-gradient-to-br from-[#13283a] via-[#1a1830] to-[#2c1430] px-8 text-center";
  return (
    <article className="group relative h-full min-h-60 overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="flex h-full flex-col p-6">
        <p className="label !text-accent-2">{project.kind}</p>
        <a href={href} className="mt-2 font-display text-xl font-semibold hover:text-accent">
          {project.title}
        </a>
        <p className="mt-2 text-sm text-muted">{project.description}</p>
        <div className="mt-auto pt-4">
          <Actions project={project} />
        </div>
      </div>
      {/* The cover is cut in two and its halves slide away to the sides. */}
      <div className={`${half} left-0 group-hover:-translate-x-full`} aria-hidden="true">
        <div className={`${cover} left-0`}>
          <span className="font-display text-3xl font-bold leading-tight">{project.title}</span>
        </div>
      </div>
      <div className={`${half} right-0 group-hover:translate-x-full`} aria-hidden="true">
        <div className={`${cover} right-0`}>
          <span className="font-display text-3xl font-bold leading-tight">{project.title}</span>
        </div>
      </div>
      <span className="pointer-events-none absolute bottom-4 left-1/2 z-30 -translate-x-1/2 font-mono text-xs text-text/70 transition-opacity group-hover:opacity-0">
        {num(index)} · hover to open
      </span>
    </article>
  );
}

/* ---- 21 Marquee ---- */
function MarqueeCard({ project }: CardProps) {
  const { href, stack } = useBits(project);
  const items = [...stack, ...stack];
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/70">
      <Cover href={href} label={project.title} />
      <div className="p-6">
        <p className="label !text-accent-2">{project.kind}</p>
        <h3 className="mt-2 font-display text-xl font-semibold">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
        <div className="relative z-10 mt-5">
          <Actions project={project} compact />
        </div>
      </div>
      <div className="lx-marquee mt-auto border-t border-border bg-accent/5 py-2.5">
        <div className="lx-marquee-track">
          {items.map((s, i) => (
            <span key={i} className="mx-4 whitespace-nowrap font-mono text-xs uppercase tracking-wider text-accent">
              {s} <span className="ml-4 text-accent-2">✦</span>
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

/* ---- 22 Orbit ---- */
function OrbitCard({ project }: CardProps) {
  const { href, stack } = useBits(project);
  const chips = stack.slice(0, 6);
  return (
    <article className="group relative flex h-full flex-col items-center overflow-hidden rounded-2xl border border-border bg-surface/60 p-6 text-center">
      <Cover href={href} label={project.title} />
      <div className="relative my-2 aspect-square w-full max-w-[15rem]">
        <span className="absolute inset-[12%] rounded-full border border-dashed border-accent/30" />
        <div className="lx-orbit-ring">
          {chips.map((s, i) => (
            <span key={s} className="lx-orbit-chip" style={{ "--a": `${(360 / chips.length) * i}deg`, "--r": "6.3rem" } as CSSProperties}>
              <span className="whitespace-nowrap rounded-full border border-border bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-accent">{s}</span>
            </span>
          ))}
        </div>
        <div className="absolute inset-[30%] flex flex-col items-center justify-center rounded-full bg-gradient-to-br from-accent/20 to-accent-2/20">
          <span className="px-2 font-display text-sm font-semibold leading-tight">{project.title}</span>
        </div>
      </div>
      <p className="text-sm text-muted">{project.description}</p>
      <div className="relative z-10 mt-auto pt-4">
        <Actions project={project} compact />
      </div>
    </article>
  );
}

/* ---- 23 Receipt ---- */
function ReceiptCard({ project, index }: CardProps) {
  const { href, stack, stats, num } = useBits(project);
  const row = "flex items-baseline gap-2";
  const dots = "flex-1 border-b border-dotted border-[#0b0b14]/40";
  return (
    <article className="lx-receipt group relative h-full bg-[#f3f1ea] px-6 pb-8 pt-6 font-mono text-[12px] text-[#0b0b14] transition-transform duration-300 hover:-translate-y-1">
      <Cover href={href} label={project.title} />
      <p className="text-center text-[11px] uppercase tracking-[0.3em] opacity-60">Order #{num(index)}</p>
      <h3 className="mt-2 text-center font-display text-lg font-bold">{project.title}</h3>
      <p className="text-center text-[11px] opacity-60">{project.kind}</p>
      <div className="my-4 border-t border-dashed border-[#0b0b14]/40" />
      <ul className="space-y-1.5">
        {stack.slice(0, 5).map((s) => (
          <li key={s} className={row}>
            <span>{s}</span>
            <span className={dots} />
            <span>1x</span>
          </li>
        ))}
      </ul>
      <div className="my-4 border-t border-dashed border-[#0b0b14]/40" />
      <p className={`${row} font-bold`}>
        <span>TOTAL STARS</span>
        <span className={dots} />
        <span>★ {stats?.stars ?? 0}</span>
      </p>
      {stats && stats.downloads > 0 && (
        <p className={row}>
          <span>DOWNLOADS</span>
          <span className={dots} />
          <span>{stats.downloads}</span>
        </p>
      )}
      <p className="mt-4 text-center text-[11px] opacity-60">Thank you for visiting ✦</p>
    </article>
  );
}

/* ---- 24 Polaroid ---- */
function PolaroidCard({ project, index }: CardProps) {
  const { href } = useBits(project);
  // One letter: joined initials can spell real words (SoundCloud Artwork Downloader is "SAD").
  const initials = project.title[0];
  const hues = ["from-accent/70 to-accent-2/70", "from-accent-2/70 to-[#7c5cff]/70", "from-[#7c5cff]/70 to-accent/70"];
  return (
    <article className="group relative h-full rounded-sm bg-[#f5f5f0] p-3 pb-5 text-[#14141c] shadow-2xl transition-transform duration-300 hover:-rotate-1 hover:scale-[1.02]">
      <Cover href={href} label={project.title} />
      <div className={`flex aspect-[4/3] items-center justify-center bg-gradient-to-br ${hues[index % 3]}`}>
        <span className="font-display text-8xl font-bold text-white/90 drop-shadow">{initials}</span>
      </div>
      <p className="mt-4 text-center font-display text-lg font-semibold italic">{project.title}</p>
      <p className="mt-1 px-2 text-center text-xs leading-relaxed text-[#14141c]/65">{project.description}</p>
    </article>
  );
}

/* ---- 25 Blob ---- */
function BlobCard({ project }: CardProps) {
  const { href } = useBits(project);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-border bg-surface/70 p-7">
      <span className="lx-blob" aria-hidden="true" />
      <Cover href={href} label={project.title} />
      <p className="relative text-xs uppercase tracking-[0.25em] text-muted">{project.kind}</p>
      <h3 className="relative mt-3 max-w-[85%] font-display text-2xl font-bold leading-tight">{project.title}</h3>
      <p className="relative mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
      <div className="relative mt-auto flex items-center justify-between pt-6">
        <Figures project={project} />
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-text text-bg transition-transform group-hover:rotate-45">
          <ArrowUpRight size={18} />
        </span>
      </div>
    </article>
  );
}

/* ---- 26 Clay ---- */
function ClayCard({ project }: CardProps) {
  const { href, stack } = useBits(project);
  return (
    <article className="lx-clay group relative flex h-full flex-col rounded-[1.75rem] p-7">
      <Cover href={href} label={project.title} />
      <span className="lx-clay flex h-12 w-12 items-center justify-center rounded-2xl font-display text-lg font-bold text-accent">{project.title[0]}</span>
      <h3 className="mt-5 font-display text-xl font-semibold">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {stack.slice(0, 3).map((s) => (
          <span key={s} className="lx-clay rounded-full px-3 py-1 text-[11px] text-muted">
            {s}
          </span>
        ))}
      </div>
      <div className="relative z-10 mt-auto pt-6">
        <Actions project={project} compact />
      </div>
    </article>
  );
}

/* ---- 27 Laser scan ---- */
function ScanCard({ project, index }: CardProps) {
  const { href, stack, num } = useBits(project);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-[#08080f] p-6">
      <span className="lx-scan-line" aria-hidden="true" />
      <Cover href={href} label={project.title} />
      <div className="flex items-center justify-between font-mono text-[11px] text-muted">
        <span>SCAN #{num(index)}</span>
        <span className="text-accent opacity-0 transition-opacity delay-700 group-hover:opacity-100">IDENTIFIED</span>
      </div>
      <h3 className="mt-4 font-display text-2xl font-bold">{project.title}</h3>
      <p className="text-xs text-accent-2">{project.kind}</p>
      <div className="lx-scan-reveal">
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
        <p className="mt-3 font-mono text-xs text-accent">{stack.slice(0, 4).join(" / ")}</p>
      </div>
      <div className="relative z-10 mt-auto pt-5">
        <Actions project={project} compact />
      </div>
    </article>
  );
}

/* ---- 28 Deck ---- */
function DeckCard({ project }: CardProps) {
  const { href } = useBits(project);
  return (
    <div className="group relative h-full pb-4 pr-5">
      <div className="lx-deck-layer" aria-hidden="true" />
      <div className="lx-deck-layer" aria-hidden="true" />
      <article className="relative flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-xl">
        <Cover href={href} label={project.title} />
        <p className="label !text-accent-2">{project.kind}</p>
        <h3 className="mt-2 font-display text-xl font-semibold">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
        <div className="mt-auto pt-5">
          <Actions project={project} />
        </div>
      </article>
    </div>
  );
}

/* ---- 29 Brutalist ---- */
function BrutalistCard({ project, index }: CardProps) {
  const { href, num } = useBits(project);
  return (
    <article className="group relative flex h-full flex-col border-2 border-text bg-bg p-5 shadow-[6px_6px_0_var(--color-accent)] transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[10px_10px_0_var(--color-accent-2)]">
      <Cover href={href} label={project.title} />
      <div className="flex items-start justify-between border-b-2 border-text pb-3">
        <span className="font-display text-4xl font-black leading-none">{num(index)}</span>
        <span className="bg-text px-2 py-0.5 text-[11px] font-bold uppercase text-bg">{project.kind}</span>
      </div>
      <h3 className="mt-4 font-display text-2xl font-black uppercase leading-none">{project.title}</h3>
      <p className="mt-3 text-sm">{project.description}</p>
      <div className="mt-auto pt-5">
        <Actions project={project} compact />
      </div>
    </article>
  );
}

/* ---- 30 Diagonal ---- */
function DiagonalCard({ project, index }: CardProps) {
  const { href, num } = useBits(project);
  return (
    <article className="group relative flex h-full min-h-64 flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6">
      <div
        className="absolute inset-0 bg-gradient-to-br from-accent to-accent-2 transition-[clip-path] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] [clip-path:polygon(62%_0,100%_0,100%_100%,88%_100%)] group-hover:[clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]"
        aria-hidden="true"
      />
      <Cover href={href} label={project.title} />
      <span className="absolute right-5 top-4 font-display text-5xl font-black text-bg/90">{num(index)}</span>
      <div className="relative mt-auto transition-colors duration-500 group-hover:text-bg">
        <p className="text-xs font-semibold uppercase tracking-widest opacity-70">{project.kind}</p>
        <h3 className="mt-2 max-w-[70%] font-display text-2xl font-bold leading-tight">{project.title}</h3>
        <p className="mt-2 max-w-[75%] text-sm opacity-80">{project.description}</p>
      </div>
    </article>
  );
}

/* ---- Liquid diagonal: 25 Blob and 30 Diagonal in one ---- */

/** A random number between two values. */
const rand = (min: number, max: number) => min + Math.random() * (max - min);

/** The character of one liquid card, made up afresh for each card each time the page loads, so no two cards look or move alike: which colour
 * each orb takes, how big the orbs are and where they sit in the corner, which way and how fast each drifts, how far and which way each
 * spreads when the card is pointed at, the angle of the diagonal fade and of the wash, and which of the two orbs the pointer's drop comes
 * out of. */
function makeLiquid() {
  const cyan = "color-mix(in srgb, var(--color-accent) 72%, var(--color-surface))";
  const rose = "color-mix(in srgb, var(--color-accent-2) 64%, var(--color-surface))";
  const swap = Math.random() < 0.5;
  const source = Math.random() < 0.5 ? "a" : "b";
  const ca = swap ? rose : cyan;
  const cb = swap ? cyan : rose;
  const vars = {
    "--ca": ca,
    "--cb": cb,
    "--cs": source === "a" ? ca : cb,
    "--aw": `${rand(11, 18).toFixed(1)}rem`,
    "--bw": `${rand(9, 15).toFixed(1)}rem`,
    "--ar": `${rand(0, 2.5).toFixed(1)}rem`,
    "--at": `${rand(0, 2.5).toFixed(1)}rem`,
    "--br": `${rand(1, 4).toFixed(1)}rem`,
    "--bb": `${rand(1.5, 4.5).toFixed(1)}rem`,
    "--ad": `${rand(9, 19).toFixed(1)}s`,
    "--bd": `${rand(12, 23).toFixed(1)}s`,
    "--aph": `-${rand(0, 19).toFixed(1)}s`,
    "--bph": `-${rand(0, 23).toFixed(1)}s`,
    "--ax": `${rand(-3, 1).toFixed(1)}rem`,
    "--ay": `${rand(-2, 2.5).toFixed(1)}rem`,
    "--as": rand(0.85, 1.25).toFixed(2),
    "--bx": `${rand(-3, 1).toFixed(1)}rem`,
    "--by": `${rand(-2.5, 1.5).toFixed(1)}rem`,
    "--bs": rand(0.8, 1.2).toFixed(2),
    "--has": rand(2.8, 3.8).toFixed(2),
    "--hax": `${rand(-12, -6).toFixed(1)}rem`,
    "--hay": `${rand(-1.5, 3.5).toFixed(1)}rem`,
    "--hbs": rand(2.3, 3.2).toFixed(2),
    "--hbx": `${rand(-6, -1).toFixed(1)}rem`,
    "--hby": `${rand(-2.5, 2).toFixed(1)}rem`,
    "--edge": `${rand(96, 114).toFixed(0)}deg`,
    "--wash": `${rand(100, 170).toFixed(0)}deg`,
  } as CSSProperties;
  return { source, vars };
}

function BlobDiagonalCard({ project, index }: CardProps) {
  const { href, num } = useBits(project);
  const goo = `goo${useId().replace(/:/g, "")}`;
  const [liquid] = useState(makeLiquid);
  const field = useRef<HTMLDivElement>(null);
  const drop = useRef<HTMLSpanElement>(null);
  const orbA = useRef<HTMLSpanElement>(null);
  const orbB = useRef<HTMLSpanElement>(null);
  const frame = useRef(0);

  // Where things are, in the liquid's own coordinates (its box starts a little outside the card).
  const local = (clientX: number, clientY: number): [number, number] => {
    const box = field.current?.getBoundingClientRect();
    return box ? [clientX - box.left, clientY - box.top] : [0, 0];
  };
  /** The centre of the orb the drop belongs to, where it is right now (the orb drifts and swells). */
  const orbCentre = (): [number, number] => {
    const box = (liquid.source === "a" ? orbA : orbB).current?.getBoundingClientRect();
    return box ? local(box.left + box.width / 2, box.top + box.height / 2) : [0, 0];
  };
  const put = (x: number, y: number, scale: number, move: string, grow: string) => {
    const el = drop.current;
    if (!el) return;
    el.style.transition = `left ${move}, top ${move}, transform ${grow}`;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.transform = `scale(${scale})`;
  };

  // The drop is a piece of the card's own liquid. Pointed at, it starts inside its orb (the same colour, so it cannot be seen there), and
  // pulls away toward the pointer, the goo stretching a neck between them; it follows the pointer with a little lag. When the pointer
  // leaves, it flows back toward its orb (which is still moving, so it keeps heading for where it is now) and melts into it.
  const enter = (event: MouseEvent<HTMLElement>) => {
    cancelAnimationFrame(frame.current);
    const el = drop.current;
    if (!el) return;
    const [ox, oy] = orbCentre();
    put(ox, oy, 0.55, "0s", "0s");
    void el.offsetWidth;
    const [px, py] = local(event.clientX, event.clientY);
    put(px, py, 1, "1000ms cubic-bezier(0.3, 0.8, 0.2, 1)", "1200ms cubic-bezier(0.25, 0.8, 0.25, 1)");
  };
  const move = (event: MouseEvent<HTMLElement>) => {
    const [px, py] = local(event.clientX, event.clientY);
    const el = drop.current;
    if (el) {
      el.style.transition = "left 650ms cubic-bezier(0.2, 0.8, 0.2, 1), top 650ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 1200ms cubic-bezier(0.25, 0.8, 0.25, 1)";
      el.style.left = `${px}px`;
      el.style.top = `${py}px`;
    }
  };
  const leave = () => {
    cancelAnimationFrame(frame.current);
    const el = drop.current;
    if (!el) return;
    // The return is moved by code, not by a CSS transition: the orb it is heading for is still moving and shrinking back, so the drop keeps
    // steering toward where the orb is now. It flows at a pace that picks up as it goes, shrinks as it nears, and is swallowed by the orb.
    el.style.transition = "none";
    let x = parseFloat(el.style.left) || 0;
    let y = parseFloat(el.style.top) || 0;
    let scale = new DOMMatrixReadOnly(getComputedStyle(el).transform).a || 0;
    const started = performance.now();
    let last = started;
    const home = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const elapsed = (now - started) / 1000;
      const [ox, oy] = orbCentre();
      const pull = 1 - Math.exp(-(3.5 + elapsed * 5) * dt);
      x += (ox - x) * pull;
      y += (oy - y) * pull;
      const gap = Math.hypot(ox - x, oy - y);
      const aim = gap < 36 ? 0 : 0.55;
      scale += (aim - scale) * (1 - Math.exp(-5 * dt));
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.transform = `scale(${Math.max(0, scale)})`;
      if ((gap < 4 && scale < 0.04) || elapsed > 3.5) {
        el.style.transform = "scale(0)";
        return;
      }
      frame.current = requestAnimationFrame(home);
    };
    frame.current = requestAnimationFrame(home);
  };

  return (
    <article
      onMouseEnter={enter}
      onMouseMove={move}
      onMouseLeave={leave}
      style={liquid.vars}
      className="group relative flex h-full min-h-64 flex-col overflow-hidden rounded-[2rem] border border-border bg-surface p-7"
    >
      {/* The goo: blurring shapes and then sharpening them again makes shapes that touch melt into one another, like liquid. */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id={goo}>
          <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
          <feColorMatrix in="blur" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 11 -4.5" />
        </filter>
      </svg>
      {/* The Diagonal card's corner slice, made of liquid, with a soft diagonal edge. Pointed at, the slice slides softly over the whole card, a
          gentle gradient fades in under it so the text is readable everywhere, and the two orbs in the corner swell and spread until they fill
          the card. The drop that follows the pointer is pulled out of one of them and flows back into it (see above). */}
      <div className="lx-bd-slice absolute inset-0" aria-hidden="true">
        <span className="lx-bd-wash absolute inset-0" />
        <div ref={field} className="lx-bd-goo" style={{ filter: `url(#${goo})` }}>
          <span ref={orbA} className="lx-bd-orb lx-bd-a" />
          <span ref={orbB} className="lx-bd-orb lx-bd-b" />
          <span ref={drop} className="lx-bd-orb lx-bd-c" />
        </div>
      </div>
      <Cover href={href} label={project.title} />
      <span className="lx-bd-num absolute right-6 top-3 font-display text-6xl font-black">{num(index)}</span>
      <div className="relative mt-auto transition-colors duration-500 group-hover:text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] opacity-70">{project.kind}</p>
        <h3 className="mt-3 max-w-[70%] font-display text-2xl font-bold leading-tight">{project.title}</h3>
        <p className="mt-3 max-w-[75%] text-sm leading-relaxed opacity-80">{project.description}</p>
      </div>
      <div className="relative mt-5 flex items-center justify-between transition-colors duration-500 group-hover:text-white">
        <span className="transition-colors duration-500 group-hover:[&_*]:!text-white">
          <Figures project={project} />
        </span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-text text-bg transition-[transform,background-color,color] duration-500 group-hover:rotate-[405deg] group-hover:bg-bg group-hover:text-text">
          <ArrowUpRight size={18} />
        </span>
      </div>
    </article>
  );
}

/* ---- 31 Circuit ---- */
function CircuitCard({ project }: CardProps) {
  const { href, stack } = useBits(project);
  const chips = stack.slice(0, 4);
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-border bg-[#070b0f] p-6">
      <Cover href={href} label={project.title} />
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-md border-2 border-accent/60 font-mono text-xs font-bold text-accent shadow-[0_0_14px_-4px_var(--color-accent)]">
          IC
        </span>
        <div>
          <h3 className="font-display text-lg font-semibold">{project.title}</h3>
          <p className="text-xs text-accent-2">{project.kind}</p>
        </div>
      </div>
      <div className="relative ml-5 mt-3 border-l-2 border-accent/30 pl-6">
        {chips.map((s, i) => (
          <div key={s} className="relative py-1.5">
            <span
              className="absolute -left-6 top-1/2 h-0.5 w-5 bg-accent/30 transition-colors duration-300 group-hover:bg-accent"
              style={{ transitionDelay: `${i * 90}ms` }}
            />
            <span
              className="absolute -left-[1.6rem] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-accent/40 transition-colors duration-300 group-hover:bg-accent group-hover:shadow-[0_0_8px_var(--color-accent)]"
              style={{ transitionDelay: `${i * 90}ms` }}
            />
            <span className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-muted">{s}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
      <div className="relative z-10 mt-auto pt-5">
        <Actions project={project} compact />
      </div>
    </article>
  );
}

/* ---- 32 Typewriter ---- */
function TypewriterCard({ project }: CardProps) {
  const { href } = useBits(project);
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (!typing) return;
    timer.current = window.setInterval(() => {
      setShown((n) => {
        if (n >= project.description.length) {
          window.clearInterval(timer.current);
          return n;
        }
        return n + 2;
      });
    }, 18);
    return () => window.clearInterval(timer.current);
  }, [typing, project.description.length]);
  return (
    <article onMouseEnter={() => setTyping(true)} className="group relative flex h-full flex-col rounded-xl border border-border bg-surface/70 p-6">
      <Cover href={href} label={project.title} />
      <p className="font-mono text-[11px] text-accent-2">{project.kind.toLowerCase()}.txt</p>
      <h3 className="mt-2 font-display text-xl font-semibold">{project.title}</h3>
      <p className="mt-3 min-h-[4.5rem] font-mono text-[13px] leading-relaxed text-muted">
        {shown === 0 ? <span className="text-muted/50">Point at me…</span> : project.description.slice(0, shown)}
        <span className="ml-0.5 inline-block h-3.5 w-[7px] translate-y-0.5 animate-pulse bg-accent" />
      </p>
      <div className="relative z-10 mt-auto pt-5">
        <Actions project={project} compact />
      </div>
    </article>
  );
}

/* ---- 33 Element ---- */
function ElementCard({ project, index }: CardProps) {
  const { href, stats } = useBits(project);
  const symbol = project.title
    .split(/\s+/)
    .map((w, i) => (i === 0 ? w[0].toUpperCase() : w[0].toLowerCase()))
    .join("")
    .slice(0, 2);
  return (
    <article className="group relative flex h-full gap-5 rounded-xl border border-border bg-surface/70 p-5 transition-colors hover:border-accent/50">
      <Cover href={href} label={project.title} />
      <div className="flex aspect-square w-28 shrink-0 flex-col justify-between rounded-lg border-2 border-accent/60 bg-accent/10 p-2.5 transition-transform group-hover:scale-105">
        <div className="flex justify-between font-mono text-[11px] text-accent">
          <span>{index + 1}</span>
          <span className="inline-flex items-center gap-0.5">
            <Star size={10} /> {stats?.stars ?? 0}
          </span>
        </div>
        <span className="text-center font-display text-4xl font-bold leading-none text-accent">{symbol}</span>
        <span className="truncate text-center text-[10px] text-muted">{project.kind}</span>
      </div>
      <div className="min-w-0">
        <h3 className="font-display text-lg font-semibold">{project.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.description}</p>
        <div className="mt-3">
          <Actions project={project} compact />
        </div>
      </div>
    </article>
  );
}

/* ---- 34 Kinetic type ---- */
function KineticCard({ project }: CardProps) {
  const { href } = useBits(project);
  return (
    <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface/60 p-6">
      <Cover href={href} label={project.title} />
      <p className="text-xs uppercase tracking-[0.3em] text-muted">{project.kind}</p>
      <h3 className="lx-kinetic mt-8 font-display text-3xl font-bold leading-tight" aria-label={project.title}>
        {/* Letters move one by one, but each word stays together and the spaces between words are real, so it wraps by word. */}
        {project.title.split(" ").map((word, w, words) => {
          const start = words.slice(0, w).join(" ").length + (w > 0 ? 1 : 0);
          return (
            <Fragment key={w}>
              <span className="inline-block whitespace-nowrap" aria-hidden="true">
                {[...word].map((ch, i) => (
                  <span key={i} className="lx-letter inline-block" style={{ "--i": start + i } as CSSProperties}>
                    {ch}
                  </span>
                ))}
              </span>
              {w < words.length - 1 && " "}
            </Fragment>
          );
        })}
      </h3>
      <p className="mt-3 text-sm text-muted">{project.description}</p>
      <div className="relative z-10 mt-5">
        <Actions project={project} compact />
      </div>
    </article>
  );
}

export const MORE_VARIANTS: Variant[] = [
  { name: "Holographic", note: "A rainbow foil sheen that shifts as the pointer moves.", Card: HoloCard },
  { name: "Glitch", note: "On hover the title splits into flickering coloured copies.", Card: GlitchCard },
  { name: "Folder", note: "A file folder with a named tab and the stack as a tree.", Card: FolderCard },
  { name: "Split reveal", note: "A cover cut in two; its halves slide apart to show the card.", Card: SplitCard },
  { name: "Marquee", note: "The stack runs along the bottom and speeds up on hover.", Card: MarqueeCard },
  { name: "Orbit", note: "The stack circles the project like satellites; hover pauses it.", Card: OrbitCard },
  { name: "Receipt", note: "A torn till receipt: the stack as items, stars as the total.", Card: ReceiptCard },
  { name: "Polaroid", note: "An instant photo with big initials and a handwritten-style caption.", Card: PolaroidCard },
  { name: "Blob", note: "A soft colour shape keeps changing behind the text.", Card: BlobCard },
  { name: "Clay", note: "Soft, pressed-out surfaces that sink in when pointed at.", Card: ClayCard },
  { name: "Laser scan", note: "A laser sweeps down and reveals the details behind it.", Card: ScanCard },
  { name: "Deck", note: "Cards stacked underneath fan out on hover.", Card: DeckCard },
  { name: "Brutalist", note: "Heavy borders, a hard offset shadow, uppercase type.", Card: BrutalistCard },
  { name: "Diagonal", note: "A colour slice in the corner sweeps over the whole card on hover.", Card: DiagonalCard },
  { name: "Circuit", note: "The stack wired to a chip; the traces light up on hover.", Card: CircuitCard },
  { name: "Typewriter", note: "The description types itself out when you point at it.", Card: TypewriterCard },
  { name: "Element", note: "A periodic-table tile: number, symbol and stars as the mass.", Card: ElementCard },
  { name: "Kinetic type", note: "The letters of the title rise one after another on hover.", Card: KineticCard },
  {
    name: "Liquid diagonal",
    note: "Diagonal's corner slice made of gooey liquid that melts together; on hover it floods the card and a drop follows the pointer.",
    Card: BlobDiagonalCard,
  },
];
