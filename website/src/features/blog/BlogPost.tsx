import { ArrowLeft, ArrowRight, ChevronDown, Info, Trophy } from "lucide-react";
import { createContext, useContext, useId, useState } from "react";

import { BookDrawIcon } from "@/components/icons/DrawIcons";
import { renderEmphasis } from "@/components/ui/emphasis";
import { MediaImage, MediaSpinner } from "@/components/ui/MediaImage";
import { Panel } from "@/components/ui/Panel";
import { Reveal } from "@/components/ui/Reveal";
import { ViewModal } from "@/components/ui/ViewModal";
import { blogHref } from "@/hooks/useProjectRoute";
import { useContent } from "@/i18n/context";
import type { BlogPost as Post, PostBlock, PostLink } from "@/types/content";

import { PostTags } from "./PostTags";

interface BlogPostProps {
  post: Post | null;
  onBack: () => void;
}

const STEP = "group flex min-w-0 items-center gap-3 text-left transition-colors hover:text-accent";

const EASE = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

/** Which folding part of the article is open: only one at a time, so opening one closes the other. */
const OpenPart = createContext<{ open: string | null; toggle: (title: string) => void }>({ open: null, toggle: () => {} });

/** An article's blocks, with the one-open-at-a-time state of its folding parts. */
function ArticleBody({ blocks }: { blocks: PostBlock[] }) {
  const [open, setOpen] = useState<string | null>(() => {
    const first = blocks.find((block) => block.type === "accordion" && block.open);
    return first?.type === "accordion" ? first.title : null;
  });
  const toggle = (title: string) => setOpen((current) => (current === title ? null : title));
  return (
    <OpenPart value={{ open, toggle }}>
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </OpenPart>
  );
}

/** A part of an article that folds open on a click, with the bar of a job on the Experience page (without its rail):
 * the bar, then the body easing between no height and its full height. Videos inside load only once it is open. */
function Accordion({ block }: { block: Extract<PostBlock, { type: "accordion" }> }) {
  const parts = useContext(OpenPart);
  const open = parts.open === block.title;
  // The inside is built the first time it opens and then kept, so closing can still play its animation.
  const [seen, setSeen] = useState(open);
  const panelId = useId();
  return (
    <div className={`post-part rounded-xl transition-shadow ${EASE} [p+&]:mt-8 ring-1 ${open ? "ring-accent/40" : "ring-accent/15 hover:ring-accent/30"}`}>
      {/* The bar. A link cannot sit inside a button, so the button fills the bar from behind, and only the links on top
          catch the pointer themselves. */}
      <div
        className={`post-bar relative flex w-full items-center gap-4 rounded-xl bg-gradient-to-r to-transparent px-4 py-3 transition-colors duration-300 ${open ? "from-accent/[0.08] via-surface-2/20" : "from-surface-2/60 via-surface-2/20 hover:from-surface-2"}`}
      >
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={block.title}
          onClick={() => {
            setSeen(true);
            parts.toggle(block.title);
          }}
          className="absolute inset-0 cursor-pointer rounded-[inherit]"
        />
        {block.image && (
          <MediaImage
            src={block.image}
            alt=""
            frame="pointer-events-none aspect-video h-11 shrink-0 rounded border border-border"
            className="h-full w-full object-cover"
            spinner={14}
          />
        )}
        <div className="pointer-events-none relative min-w-0 flex-1">
          <h2 className="truncate text-base font-semibold leading-snug">{block.title}</h2>
          {block.links && block.links.length > 0 && <LinkList links={block.links} className="pointer-events-auto mt-1 w-fit gap-0.5 text-xs" iconSize={12} />}
        </div>
        {block.meta && block.meta.length > 0 && (
          // One box split by thin dividers, like "Full-time | Freelance" on the Contact page.
          <span className="pointer-events-none relative hidden shrink-0 items-center divide-x divide-accent/25 whitespace-nowrap rounded-full border border-accent/25 text-xs text-accent sm:inline-flex">
            {block.meta.map((note) => (
              <span key={note} className="px-3 py-1">
                {note}
              </span>
            ))}
          </span>
        )}
        <ChevronDown
          size={18}
          aria-hidden="true"
          className={`pointer-events-none relative shrink-0 text-muted transition-[transform,color] ${EASE} ${open ? "rotate-180 text-accent" : ""}`}
        />
      </div>
      <div id={panelId} className={`grid transition-[grid-template-rows] ${EASE} ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div
          className={`min-h-0 overflow-hidden transition-[opacity,transform] ${EASE} ${open ? "translate-y-0 opacity-100 delay-75" : "-translate-y-2 opacity-0"}`}
          inert={!open}
        >
          {/* The padding sits inside, so a folded part is fully flat. */}
          <div className="rounded-b-xl bg-gradient-to-b from-accent/[0.06] to-surface-2/30 px-4 pb-5 pt-1">
            {seen ? block.blocks.map((inner, i) => <Block key={i} block={inner} />) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

/** A YouTube player with a spinner on its frame until the player has loaded. */
function Video({ block }: { block: Extract<PostBlock, { type: "video" }> }) {
  const [loaded, setLoaded] = useState(false);
  // youtube-nocookie: no tracking cookies until the visitor actually plays the video.
  const query = new URLSearchParams({ rel: "0", ...(block.start ? { start: String(block.start) } : {}), ...(block.end ? { end: String(block.end) } : {}) });
  return (
    <div className="relative mt-6 overflow-hidden rounded-lg border border-border bg-black">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${block.youtube}?${query}`}
        title={block.title}
        loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        onLoad={() => setLoaded(true)}
        className={`aspect-video w-full transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
      {!loaded && <MediaSpinner size={28} />}
    </div>
  );
}

/** Links one per line: the main one (the live toplist) in the accent colour with a beating trophy, the others quiet. */
function LinkList({ links, className, iconSize = 14 }: { links: PostLink[]; className: string; iconSize?: number }) {
  return (
    <div className={`flex flex-col items-start ${className}`}>
      {links.map((link) => {
        const main = link.kind === "toplist";
        return (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group inline-flex items-center gap-1.5 transition-colors duration-300 ${main ? "text-accent hover:text-text" : "text-muted hover:text-accent"}`}
          >
            {main ? <Trophy size={iconSize + 2} strokeWidth={2.2} aria-hidden="true" className="trophy-live" /> : <Info size={iconSize} aria-hidden="true" />}
            <span className="underline decoration-current/30 underline-offset-4 group-hover:decoration-current">{link.label}</span>
          </a>
        );
      })}
    </div>
  );
}

/** One block of an article's text. Pictures open full size in a new tab. */
function Block({ block }: { block: PostBlock }) {
  if (block.type === "accordion") return <Accordion block={block} />;
  if (block.type === "section")
    return (
      <h2 className="line-accent mt-14 flex items-center gap-3 border-t pt-8 font-display text-3xl font-semibold tracking-tight text-text">
        <span className="h-7 w-1 rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]" aria-hidden="true" />
        {block.text}
      </h2>
    );
  // A heading inside an article: cyan in the display face, after the pink star of the About and Skills pages (the site's two accents), so
  // it reads as a step down from the gradient title without any extra lines.
  if (block.type === "h")
    return (
      <h2 className="mt-10 flex items-baseline gap-2.5 font-display text-xl font-semibold tracking-tight text-accent">
        <span className="text-[0.8125rem] font-normal text-accent-2" aria-hidden="true">
          ✦
        </span>
        {block.text}
      </h2>
    );
  if (block.type === "links") return <LinkList links={block.items} className="mt-4 gap-2 text-sm" />;
  if (block.type === "video") return <Video block={block} />;
  if (block.type === "gallery")
    return (
      <figure className="mt-6">
        {block.title && <figcaption className="mb-3 font-mono text-xs text-accent">{block.title}</figcaption>}
        <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 lg:grid-cols-5">
          {block.images.map((image) => (
            <a key={image.src} href={image.src} target="_blank" rel="noreferrer" className="block">
              <MediaImage
                src={image.src}
                alt={image.alt}
                frame="rounded-md border border-border"
                className="aspect-video w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                spinner={16}
              />
            </a>
          ))}
        </div>
      </figure>
    );
  if (block.type === "p") return <p className="mt-5 text-[15.5px] leading-[1.8] text-muted">{renderEmphasis(block.text)}</p>;
  return (
    <figure className="mt-8">
      <a href={block.src} target="_blank" rel="noreferrer" className="block">
        <MediaImage
          src={block.src}
          alt={block.alt}
          frame="rounded-lg border border-border"
          className="aspect-video w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
        />
      </a>
      {block.caption && <figcaption className="mt-2 text-center text-xs text-muted">{block.caption}</figcaption>}
    </figure>
  );
}

/** An article's reading page: a comfortable column with its title, lead, picture and text, and links to the
 * previous and next article. Readability comes before compactness here. */
export function BlogPost({ post, onBack }: BlogPostProps) {
  const { blogPosts, ui } = useContent();
  const t = ui.blogList;

  const index = post ? blogPosts.findIndex((item) => item.slug === post.slug) : -1;
  const count = blogPosts.length;
  const prev = count > 1 && index !== -1 ? blogPosts[(index - 1 + count) % count] : null;
  const next = count > 1 && index !== -1 ? blogPosts[(index + 1) % count] : null;

  return (
    <ViewModal title={post?.title ?? t.notFoundTitle} widthClass="max-w-4xl" padClass="p-3 sm:p-4" onClose={onBack}>
      {(close) => (
        <main className="min-h-0 flex-1">
          {!post ? (
            <div className="py-24 text-center">
              <h1 className="text-2xl font-semibold">{t.notFoundTitle}</h1>
              <p className="mt-3 text-muted">{t.notFoundBody}</p>
              <button type="button" onClick={close} className="btn-solid mt-8 inline-flex cursor-pointer items-center px-6 py-3 text-sm font-medium">
                {t.backToWriting}
              </button>
            </div>
          ) : (
            // Keyed by article, so stepping to the next one plays the entrance again.
            <Reveal key={post.slug} className="flex h-full min-h-0 flex-col">
              <Panel title={ui.sections.blog.title} glass icon={<BookDrawIcon size={14} />} tone="violet" className="flex min-h-0 flex-1 flex-col" onClose={close}>
                <article className="custom-scrollbar min-h-0 flex-1 overflow-y-auto px-6 py-10 sm:px-12 sm:py-14">
                  {/* The header, centred: tags and the title in the display face and the cyan-to-magenta gradient of the site's headlines, closed off
                      from the text by a plain line. The summary is only for the card in the list; the article opens with its own first paragraph. */}
                  <header className="line-grad flex flex-col items-center border-b pb-8 text-center">
                    <PostTags tags={post.tags} className="mb-4 justify-center" />
                    <h1 className="contact-grad w-fit max-w-full text-balance pb-[0.12em] font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                      {post.title}
                    </h1>
                  </header>
                  <ArticleBody blocks={post.body} />
                </article>

                {prev && next && (
                  <nav
                    aria-label={t.backToWriting}
                    className="line-accent grid shrink-0 grid-cols-2 gap-4 border-t bg-surface-2/60 px-5 py-3 text-sm text-muted"
                  >
                    <a href={blogHref(prev.slug)} className={`${STEP} justify-self-start`} aria-label={`${t.prev}: ${prev.title}`}>
                      <ArrowLeft size={15} className="shrink-0 transition-transform group-hover:-translate-x-0.5" />
                      <span className="min-w-0">
                        <span className="block text-xs">{t.prev}</span>
                        <span className="block truncate text-text">{prev.title}</span>
                      </span>
                    </a>
                    <a href={blogHref(next.slug)} className={`${STEP} justify-self-end text-right`} aria-label={`${t.next}: ${next.title}`}>
                      <span className="min-w-0">
                        <span className="block text-xs">{t.next}</span>
                        <span className="block truncate text-text">{next.title}</span>
                      </span>
                      <ArrowRight size={15} className="shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </nav>
                )}
              </Panel>
            </Reveal>
          )}
        </main>
      )}
    </ViewModal>
  );
}
