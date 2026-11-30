import { ArrowRight, ChevronLeft, ChevronRight, LayoutGrid, List } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { MediaImage } from "@/components/ui/MediaImage";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/SectionHeading";
import { blogHref } from "@/hooks/useProjectRoute";
import { useContent } from "@/i18n/context";
import type { BlogPost, Content } from "@/types/content";

import { PostTags } from "./PostTags";

type View = "list" | "grid";

/** How many articles one page holds, in either view (it divides by two and by three, so the grid's rows stay filled). */
const PAGE_SIZE = 6;
const VIEW_KEY = "blog-view";

function readView(): View {
  try {
    return localStorage.getItem(VIEW_KEY) === "grid" ? "grid" : "list";
  } catch {
    return "list";
  }
}

type Labels = Content["ui"]["blogList"];

/** The title in the display face, lit cyan when the card is pointed at. The link covers the whole card. */
function Title({ post, size }: { post: BlogPost; size: string }) {
  return (
    <h3 className={`font-display font-semibold leading-snug tracking-tight text-text transition-colors duration-300 group-hover:text-accent ${size}`}>
      <a href={blogHref(post.slug)} className="after:absolute after:inset-0 after:content-['']">
        {post.title}
      </a>
    </h3>
  );
}

/** The foot of the card: "Read article" in small mono capitals on a hairline, and a round arrow that fills with cyan and turns to point
 * up and out when the card is pointed at. Pinned to the bottom, so cards side by side line up. */
function ReadMore({ label }: { label: string }) {
  return (
    <div className="mt-auto flex items-center justify-between gap-3 line-accent border-t pt-3">
      <span className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-muted transition-colors duration-300 group-hover:text-accent">{label}</span>
      <span
        aria-hidden="true"
        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--color-accent)_45%,transparent)] text-accent transition-[background-color,border-color,color,box-shadow] duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent group-hover:shadow-[0_0_14px_-2px_var(--color-accent)]"
      >
        <ArrowRight size={13} className="transition-transform duration-300 group-hover:-rotate-45" />
      </span>
    </div>
  );
}

/** The cover, edge to edge in the card, with the tags laid over its corner on frosted glass, drifting a little closer when the card is
 * pointed at. The zoom is on the picture's own box inside a clipping frame, so it eases in and out and never spills over the card's edge.
 * A card without a cover shows its tags over the title instead (see `CardBody`). */
function Cover({ post, frame, fill = "" }: { post: BlogPost; frame: string; fill?: string }) {
  if (!post.cover) return null;
  return (
    <span className={`relative block overflow-hidden ${frame}`}>
      <MediaImage
        src={post.cover.src}
        alt=""
        frame="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        className={`h-full w-full object-cover ${fill}`}
      />
      {/* A soft shade at the bottom of the picture, so it melts into the card. */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-surface/70 to-transparent" />
      <PostTags tags={post.tags} glass className="absolute left-2.5 top-2.5" />
    </span>
  );
}

function CardBody({ post, t, size, clamp }: { post: BlogPost; t: Labels; size: string; clamp: string }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2 p-4">
      {!post.cover && <PostTags tags={post.tags} />}
      <Title post={post} size={size} />
      <p className={`text-[0.8125rem] leading-relaxed text-muted ${clamp}`}>{post.excerpt}</p>
      <ReadMore label={t.readArticle} />
    </div>
  );
}

/** The card frame. Its cyan-to-magenta edge (`.panel::before`) is lifted above the cover, which would otherwise hide it along the picture. */
const CARD = "panel group relative flex h-full flex-col overflow-hidden before:z-10";

/** One article as a row: the cover down the left side, the words beside it. */
function ListCard({ post, t }: { post: BlogPost; t: Labels }) {
  return (
    <article className={`${CARD} sm:flex-row`}>
      {/* On wider screens the picture fills the row from top to bottom, whatever its own shape, so every row is as tall as its words. */}
      <Cover post={post} frame="aspect-[2/1] w-full shrink-0 sm:aspect-auto sm:w-52" fill="sm:absolute sm:inset-0" />
      <CardBody post={post} t={t} size="text-[1.0625rem]" clamp="line-clamp-2" />
    </article>
  );
}

/** One article as a tile: the cover across the top, the words under it. */
function GridCard({ post, t }: { post: BlogPost; t: Labels }) {
  return (
    <article className={CARD}>
      <Cover post={post} frame="aspect-[16/9] w-full shrink-0" />
      <CardBody post={post} t={t} size="text-base" clamp="line-clamp-3" />
    </article>
  );
}

/** The filter buttons, the same as the tag filter on the Projects page. */
const CHIP = "cursor-pointer rounded-md border px-2.5 py-1 font-mono text-xs transition-colors [@media(pointer:coarse)]:py-2";

const PAGE_BTN =
  "inline-flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-full border px-2.5 font-mono text-xs tabular-nums transition-colors duration-300 disabled:cursor-default disabled:opacity-35";
const PAGE_IDLE =
  "border-[color-mix(in_srgb,var(--color-accent)_32%,transparent)] text-muted enabled:hover:border-[color-mix(in_srgb,var(--color-accent)_55%,transparent)] enabled:hover:text-text";
const PAGE_ON =
  "border-[color-mix(in_srgb,var(--color-accent)_48%,transparent)] bg-[color-mix(in_srgb,var(--color-accent)_16%,transparent)] text-text shadow-[0_0_12px_-2px_color-mix(in_srgb,var(--color-accent)_40%,transparent)]";

/** The writing list: a headline and a few words about what is written here, a switch between a list (one article a row) and a
 * grid (two a row), the articles of the current page, and the page numbers at the bottom. Articles carry no dates: they come
 * now and then, and a date would only make them look old. The chosen view is remembered in this browser. */
export function Blog() {
  const { blogPosts, ui } = useContent();
  const t = ui.blogList;
  const [view, setView] = useState<View>(readView);
  const [page, setPage] = useState(1);
  const [tag, setTag] = useState<string | null>(null);
  const top = useRef<HTMLDivElement>(null);

  // Every tag that is on at least one article, in the order they first appear. A tag no longer used drops out of the row by itself.
  const tags = [...new Set(blogPosts.flatMap((post) => post.tags ?? []))];
  const active = tag && tags.includes(tag) ? tag : null;
  const matching = active ? blogPosts.filter((post) => post.tags?.includes(active)) : blogPosts;

  const pages = Math.max(1, Math.ceil(matching.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const shown = matching.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  useEffect(() => {
    try {
      localStorage.setItem(VIEW_KEY, view);
    } catch {
      /* the choice is only kept for this visit */
    }
  }, [view]);

  function pick(next: string | null) {
    setTag(next);
    setPage(1);
  }

  function goTo(next: number) {
    if (next < 1 || next > pages || next === current) return;
    setPage(next);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <Section id="blog" title={ui.sections.blog.title} headline={t.headline} intro={t.intro}>

      <Reveal>
        <div ref={top} className="line-accent mb-5 flex scroll-mt-6 flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b pb-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-muted">
              <span className="mr-2 text-[0.8125rem] text-accent-2" aria-hidden="true">
                ✦
              </span>
              {t.articles}
              <span className="ml-2 text-text">{matching.length}</span>
            </span>
            {/* The tags as a filter, in the look of the filter on the Projects page: one at a time, "all" clears it. */}
            {tags.length > 0 && (
              <div role="group" aria-label={t.filterLabel} className="flex flex-wrap items-center gap-1.5">
                {[null, ...tags].map((name) => {
                  const on = name === active;
                  return (
                    <button
                      key={name ?? "all"}
                      type="button"
                      aria-pressed={on}
                      onClick={() => pick(name)}
                      className={`${CHIP} ${on ? "border-accent text-accent" : "border-[color-mix(in_srgb,var(--color-accent)_32%,transparent)] text-muted hover:border-accent/60 hover:text-text"}`}
                    >
                      {name ?? ui.projectList.filterAll}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          {/* The view switch, in the look of the tag filter beside it: two small icon buttons joined in one outline, the chosen one lit cyan
              like the chosen tag. Each names itself in a tooltip. */}
          <div role="group" aria-label={t.view} className="flex shrink-0 overflow-hidden rounded-md border border-[color-mix(in_srgb,var(--color-accent)_32%,transparent)]">
            {(
              [
                { id: "list", Icon: List, label: t.listView },
                { id: "grid", Icon: LayoutGrid, label: t.gridView },
              ] as const
            ).map(({ id, Icon, label }, index) => {
              const on = view === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={on}
                  aria-label={label}
                  title={label}
                  onClick={() => setView(id)}
                  className={`inline-flex h-7 w-8 cursor-pointer items-center justify-center transition-colors [@media(pointer:coarse)]:h-9 ${index > 0 ? "border-l border-[color-mix(in_srgb,var(--color-accent)_32%,transparent)]" : ""} ${on ? "bg-accent/10 text-accent" : "text-muted hover:text-text"}`}
                >
                  <Icon size={14} aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <ol key={`${view}-${current}-${active ?? ""}`} className={view === "grid" ? "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3" : "space-y-3"}>
        {shown.map((post, index) => (
          <li key={post.slug}>
            <Reveal delayMs={index * 60} className="h-full">
              {view === "grid" ? <GridCard post={post} t={t} /> : <ListCard post={post} t={t} />}
            </Reveal>
          </li>
        ))}
      </ol>

      <nav aria-label={t.pagination} className="mt-8 flex items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => goTo(current - 1)}
          disabled={current === 1}
          aria-label={t.prevPage}
          title={t.prevPage}
          className={`${PAGE_BTN} ${PAGE_IDLE}`}
        >
          <ChevronLeft size={14} aria-hidden="true" />
        </button>
        {Array.from({ length: pages }, (_, i) => i + 1).map((number) => (
          <button
            key={number}
            type="button"
            onClick={() => goTo(number)}
            aria-current={number === current ? "page" : undefined}
            aria-label={`${t.page} ${number}`}
            className={`${PAGE_BTN} ${number === current ? PAGE_ON : PAGE_IDLE}`}
          >
            {number}
          </button>
        ))}
        <button
          type="button"
          onClick={() => goTo(current + 1)}
          disabled={current === pages}
          aria-label={t.nextPage}
          title={t.nextPage}
          className={`${PAGE_BTN} ${PAGE_IDLE}`}
        >
          <ChevronRight size={14} aria-hidden="true" />
        </button>
      </nav>
    </Section>
  );
}
