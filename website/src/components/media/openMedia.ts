export const OPEN_MEDIA_EVENT = "open-media-viewer";

export interface MediaTarget {
  kind: "image" | "video";
  src: string;
}

/** Opens the image or video viewer. Kept apart from the viewer so the right-click menu does not pull its code into the first load. */
export function openMediaViewer(media: MediaTarget) {
  window.dispatchEvent(new CustomEvent<MediaTarget>(OPEN_MEDIA_EVENT, { detail: media }));
}

/** A file name for saving: the last part of the address, or a plain name for an inline (data or blob) file. */
export function mediaFileName(media: MediaTarget): string {
  if (!/^(data|blob):/i.test(media.src)) {
    try {
      const name = decodeURIComponent(new URL(media.src).pathname.split("/").pop() ?? "");
      if (name) return name;
    } catch {
      /* falls through to the plain name */
    }
  }
  const ext = /^data:(?:image|video)\/([a-z0-9+]+)/i.exec(media.src)?.[1]?.replace("svg+xml", "svg").replace("jpeg", "jpg");
  return `${media.kind}${ext ? `.${ext}` : ""}`;
}

const MIME: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  avif: "image/avif",
  gif: "image/gif",
  svg: "image/svg+xml",
  mp4: "video/mp4",
  webm: "video/webm",
  mov: "video/quicktime",
};

interface SaveFilePickerWindow {
  showSaveFilePicker?: (options: {
    suggestedName?: string;
    types?: { description?: string; accept: Record<string, string[]> }[];
  }) => Promise<{ createWritable: () => Promise<{ write: (data: Blob) => Promise<void>; close: () => Promise<void> }> }>;
}

/** Saves the file through the system's "Save as" dialog, so the visitor picks the folder and the name. Browsers
 * without that dialog (Firefox, Safari) fall back to a normal download, which asks where to save when the browser
 * is set to. Nothing happens if the visitor cancels the dialog. */
export async function saveMedia(media: MediaTarget): Promise<void> {
  const name = mediaFileName(media);
  const picker = (window as unknown as SaveFilePickerWindow).showSaveFilePicker;

  if (picker) {
    const ext = name.split(".").pop()?.toLowerCase() ?? "";
    const mime = MIME[ext];
    let handle;
    try {
      // The dialog must open while the click still counts as the visitor's own action, so before the file is fetched.
      handle = await picker({ suggestedName: name, types: mime ? [{ accept: { [mime]: [`.${ext}`] } }] : undefined });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      handle = null;
    }
    if (handle) {
      const blob = await (await fetch(media.src)).blob();
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      return;
    }
  }

  // A same-site file is fetched first so the browser treats it as a download, not a page to open.
  let href = media.src;
  let revoke = false;
  try {
    href = URL.createObjectURL(await (await fetch(media.src)).blob());
    revoke = true;
  } catch {
    /* a file from another site that refuses to be fetched: link to it directly */
  }
  const link = document.createElement("a");
  link.href = href;
  link.download = name;
  link.rel = "noopener";
  link.click();
  if (revoke) window.setTimeout(() => URL.revokeObjectURL(href), 10_000);
}
