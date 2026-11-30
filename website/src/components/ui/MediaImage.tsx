import { LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** A spinning circle in the middle of a picture or video frame while its file is still on the way. */
export function MediaSpinner({ size = 20 }: { size?: number }) {
  return (
    <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-surface-2/70" aria-hidden="true">
      <LoaderCircle size={size} className="animate-spin text-accent drop-shadow-[0_0_6px_var(--color-accent)]" />
    </span>
  );
}

interface MediaImageProps {
  src: string;
  alt: string;
  /** Classes for the box the picture sits in (size, border, corners). */
  frame: string;
  /** Classes for the picture itself. */
  className: string;
  spinner?: number;
  lazy?: boolean;
}

/** A picture that shows a spinner on its frame until the whole file has arrived, then fades in. */
export function MediaImage({ src, alt, frame, className, spinner, lazy = true }: MediaImageProps) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // A new address starts over; a picture already in the cache can finish before React listens for its load event.
  useEffect(() => {
    const img = ref.current;
    setLoaded(Boolean(img?.complete && img.naturalWidth > 0));
  }, [src]);

  return (
    <span className={`relative block overflow-hidden ${frame}`}>
      <img
        ref={ref}
        src={src}
        alt={alt}
        loading={lazy ? "lazy" : "eager"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`${className} transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
      {!loaded && <MediaSpinner size={spinner} />}
    </span>
  );
}
