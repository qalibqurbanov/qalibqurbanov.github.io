import { Film, Image as ImageIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { DownloadDrawIcon } from "@/components/icons/DrawIcons";
import { Panel } from "@/components/ui/Panel";
import { MediaImage, MediaSpinner } from "@/components/ui/MediaImage";
import { PILL_BLUE } from "@/components/ui/pill";
import { Reveal } from "@/components/ui/Reveal";
import { ViewModal } from "@/components/ui/ViewModal";
import { useContent } from "@/i18n/context";

import type { MediaTarget } from "./openMedia";
import { mediaFileName, OPEN_MEDIA_EVENT, saveMedia } from "./openMedia";

/** The video in the viewer, with a spinner on it until enough of it has arrived to play. */
function LoadingVideo({ src }: { src: string }) {
  const [ready, setReady] = useState(false);
  return (
    <span className="relative block min-h-48 min-w-48 overflow-hidden rounded-md">
      <video src={src} controls autoPlay playsInline onLoadedData={() => setReady(true)} onError={() => setReady(true)} className="max-h-[calc(100dvh-10rem)] max-w-full rounded-md" />
      {!ready && <MediaSpinner size={32} />}
    </span>
  );
}

/** The image or video picked from the right-click menu, shown large in the site's own dialog, with its file name
 * in the title row and a button to save it. */
export function MediaViewer() {
  const { ui } = useContent();
  const [media, setMedia] = useState<MediaTarget | null>(null);

  useEffect(() => {
    const onOpen = (event: Event) => {
      if (event instanceof CustomEvent && event.detail) setMedia(event.detail as MediaTarget);
    };
    window.addEventListener(OPEN_MEDIA_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_MEDIA_EVENT, onOpen);
  }, []);

  if (!media) return null;

  const name = mediaFileName(media);
  const isVideo = media.kind === "video";
  const saveLabel = isVideo ? ui.contextMenu.saveVideo : ui.contextMenu.saveImage;

  const actions = (
    <button type="button" onClick={() => void saveMedia(media).catch(() => {})} className={`${PILL_BLUE} h-[1.625rem]!`} aria-label={saveLabel} title={saveLabel}>
      <DownloadDrawIcon />
      <span className="hidden md:inline">{saveLabel}</span>
    </button>
  );

  return (
    <ViewModal key={media.src} title={name} widthClass="max-w-4xl" onClose={() => setMedia(null)}>
      {(close) => (
        <main className="flex min-h-0 flex-col" data-media-viewer="">
          <Reveal className="flex min-h-0 flex-col">
            <Panel title={name} glass icon={isVideo ? <Film size={14} /> : <ImageIcon size={14} />} actions={actions} className="flex min-h-0 flex-col" onClose={close}>
              <div className="flex min-h-0 flex-1 items-center justify-center p-3 sm:p-5">
                {isVideo ? (
                  <LoadingVideo src={media.src} />
                ) : (
                  <MediaImage src={media.src} alt={name} lazy={false} frame="min-h-48 min-w-48 rounded-md" className="max-h-[calc(100dvh-10rem)] max-w-full rounded-md object-contain" spinner={32} />
                )}
              </div>
            </Panel>
          </Reveal>
        </main>
      )}
    </ViewModal>
  );
}
