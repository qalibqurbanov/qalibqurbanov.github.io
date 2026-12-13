import { ChevronLeft, ChevronRight, LayoutGrid, List } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { MediaImage } from "@/components/ui/MediaImage";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/SectionHeading";
import { blogHref } from "@/hooks/useProjectRoute";
import { useContent } from "@/i18n/context";
import type { BlogPost, Content } from "@/types/content";

import "@/features/projects/project-card.css";
import "./blog.css";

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

/** The cover as a framed picture, drifting a little closer when the article is pointed at. The zoom is on the picture's own box inside a
 * clipping frame, so it eases in and out and never spills over the frame's edge. */
function Cover({ post, frame, fill = "" }: { post: BlogPost; frame: string; fill?: string }) {
  if (!post.cover) return null;
  return (
    <span className={`relative block overflow-hidden rounded-lg border border-border transition-colors duration-300 group-hover:border-accent ${frame}`}>
      <MediaImage
        src={post.cover.src}
        alt=""
        frame="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        className={`h-full w-full object-cover ${fill}`}
      />
    </span>
  );
}

/** The words of a card, set like a project's: the tags, then the name and the excerpt. */
function CardBody({ post, t, size, clamp, tile = false }: { post: BlogPost; t: Labels; size: string; clamp: string; tile?: boolean }) {
  const href = blogHref(post.slug);
  return (
    <div className="flex min-w-0 flex-1 flex-col">
      <div className="flex flex-wrap items-center gap-2">
        {post.tags?.map((tag) => (
          <span key={tag} className="pc-kind rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] text-muted">
            {tag}
          </span>
        ))}
        {tile && (
          <span className="ml-auto">
            <GoArrow post={post} label={t.readArticle} />
          </span>
        )}
      </div>
      {/* in a row the arrow ends the name's line, so the excerpt under it has the whole width; a tile is too narrow for that and
          has it on the tags' line */}
      <div className="mt-3 flex items-center gap-3">
        <h3 className={`pc-name min-w-0 flex-1 font-display font-bold leading-tight ${size}`}>
          <span className="pc-star font-normal text-accent-2" aria-hidden="true">
            ✦
          </span>
          <a href={href}>{post.title}</a>
        </h3>
        {!tile && <GoArrow post={post} label={t.readArticle} />}
      </div>
      <p className="pc-about mt-2 text-[0.8125rem] leading-normal text-muted">
        <span className="pc-line" aria-hidden="true" />
        <span className={`pc-about-text ${clamp}`}>{post.excerpt}</span>
      </p>
    </div>
  );
}

/** The "read" arrow: a thin line and its head, which stretches and takes the accent with the rest of the article. It sits above the
 * card's own link, so it can show its name; the title is the link the keyboard lands on. */
function GoArrow({ post, label }: { post: BlogPost; label: string }) {
  return <a href={blogHref(post.slug)} tabIndex={-1} aria-hidden="true" title={label} className="post-go" />;
}

/** No box round an article, the same as a project. The whole of it is a link: a sheet of its own over the words, not the title's
 * stretched, because the title slides on hover and would take the stretched link with it. */
const CARD = "pc-project pc-post group flex h-full flex-col gap-4";

function CardLink({ post }: { post: BlogPost }) {
  return <a href={blogHref(post.slug)} tabIndex={-1} aria-hidden="true" className="absolute inset-0 z-[1]" />;
}

/** One article as a row: the cover down the left side, the words beside it. */
function ListCard({ post, t }: { post: BlogPost; t: Labels }) {
  return (
    <article className={`${CARD} sm:flex-row sm:gap-5`}>
      {/* On wider screens the picture fills the row from top to bottom, whatever its own shape, so every row is as tall as its words. */}
      <Cover post={post} frame="aspect-[2/1] w-full shrink-0 sm:aspect-auto sm:min-h-28 sm:w-52" fill="sm:absolute sm:inset-0" />
      <CardBody post={post} t={t} size="text-xl" clamp="line-clamp-2" />
      <CardLink post={post} />
    </article>
  );
}

/** One article as a tile: the cover across the top, the words under it. */
function GridCard({ post, t }: { post: BlogPost; t: Labels }) {
  return (
    <article className={CARD}>
      <Cover post={post} frame="aspect-[16/9] w-full shrink-0" />
      <CardBody post={post} t={t} size="text-lg" clamp="line-clamp-3" tile />
      <CardLink post={post} />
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

      <ol key={`${view}-${current}-${active ?? ""}`} className={view === "grid" ? "grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3" : "space-y-10"}>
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
