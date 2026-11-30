/** An article's tags as small pills in the site's cyan accent, lit like the chosen option of the round switches and the current
 * page number: a cyan hairline, a faint cyan fill and the word in cyan. With `glass` they sit on a picture, so they get a frosted,
 * darkened back to stay readable on any image. Shown on its card in the Blog list and over its title when it is open. */
export function PostTags({ tags, className = "", glass = false }: { tags?: string[]; className?: string; glass?: boolean }) {
  if (!tags || tags.length === 0) return null;
  const back = glass
    ? "bg-[color-mix(in_srgb,var(--color-bg)_62%,transparent)] backdrop-blur-md"
    : "bg-[color-mix(in_srgb,var(--color-accent)_12%,transparent)]";
  return (
    <span className={`inline-flex flex-wrap items-center gap-1.5 ${className}`}>
      {tags.map((tag) => (
        <span
          key={tag}
          className={`inline-flex h-5 items-center rounded-full border border-[color-mix(in_srgb,var(--color-accent)_48%,transparent)] px-2 font-mono text-[0.625rem] uppercase leading-none tracking-[0.12em] text-accent ${back}`}
        >
          {tag}
        </span>
      ))}
    </span>
  );
}
