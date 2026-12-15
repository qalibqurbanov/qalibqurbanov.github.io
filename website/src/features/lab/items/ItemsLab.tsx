import { Bug, Send } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import avatarUrl from "@/assets/avatar.webp";
import { ContactModal, MediaViewer } from "@/app/sections";
import { openContactModal, OPEN_CONTACT_EVENT } from "@/components/contact/openContact";
import { FileDrawIcon } from "@/components/icons/DrawIcons";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { Avatar } from "@/components/layout/Avatar";
import { TOOL, useSocialLinks } from "@/components/layout/shared";
import { OPEN_MEDIA_EVENT } from "@/components/media/openMedia";
import { OnDemand } from "@/components/ui/OnDemand";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { SettingsMenu } from "@/components/ui/SettingsMenu";
import { TooltipLayer } from "@/components/ui/TooltipLayer";
import { usePage } from "@/hooks/usePage";
import { resumeHref } from "@/hooks/useProjectRoute";
import { useContent, useLocale } from "@/i18n/context";
import { reportBugUrl, SITE_REPO_URL } from "@/lib/github/githubIssue";

import { Pages } from "../menus/TestMenus";
// The pager and the menu column of the other test page, so both look and behave the same.
import "../menus/base.css";
import { DESIGNS } from "./list";

/** The site's own menu card as it is: the picture, the name, the title with the résumé, the message bar and the footer. Only the list of pages is the design. */
function Card({ children }: { children: React.ReactNode }) {
  const { profile, ui } = useContent();
  const page = usePage();
  const links = useSocialLinks();
  const hasResume = profile.resumeUrl && profile.resumeUrl !== "#";
  return (
    <div className="sig">
      <div className="sig-in">
        <header>
          <a href="#links" aria-label={ui.links.title} className="sig-face">
            <Avatar src={avatarUrl} alt={profile.name} />
          </a>
          <p className="sig-name contact-grad" aria-label={profile.name}>
            <ScrambleText text={profile.name} playOnMount={false} duration={700} />
          </p>
          <p className="sig-title">
            <span>{profile.headline}</span>
            {hasResume && (
              <a href={resumeHref(page)} className="sig-resume">
                <FileDrawIcon />
                {ui.labels.resume}
              </a>
            )}
          </p>
        </header>

        <div className="it-wrap">{children}</div>

        <div className="sig-write">
          <button type="button" onClick={openContactModal}>
            <img src={avatarUrl} alt="" />
            <span>
              <em>{ui.labels.writeMessage}</em>
              <b className="sig-dots" aria-hidden="true">
                <i>.</i>
                <i>.</i>
                <i>.</i>
              </b>
            </span>
            <Send aria-hidden="true" />
          </button>
        </div>

        <footer>
          <div>
            <ul aria-label={ui.labels.socialMedia}>
              {links.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={label} className={TOOL}>
                    <Icon size={15} />
                  </a>
                </li>
              ))}
            </ul>
            <span>
              <a href={reportBugUrl()} target="_blank" rel="noreferrer" aria-label={ui.labels.reportBug} title={ui.labels.reportBug} className={`${TOOL} tool-danger`}>
                <Bug size={15} />
              </a>
              <a href={SITE_REPO_URL} target="_blank" rel="noreferrer" aria-label={ui.labels.viewSource} title={ui.labels.viewSource} className={`${TOOL} tool-green`}>
                <GithubIcon size={15} />
              </a>
              <SettingsMenu up />
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}

const startIndex = () => {
  const asked = Number(new URLSearchParams(window.location.search).get("d")) - 1;
  return asked >= 0 && asked < DESIGNS.length ? Math.floor(asked) : 0;
};

export function ItemsLab() {
  const [index, setIndex] = useState(startIndex);
  const { locale } = useLocale();
  const design = DESIGNS[index];

  // Changing the language moves the address to /en/, /az/ and so on; this page has to stay where it is.
  useEffect(() => {
    if (window.location.pathname.startsWith("/testmenuitem")) return;
    window.history.replaceState(null, "", `/testmenuitem/${window.location.search}${window.location.hash}`);
  }, [locale]);

  const show = useCallback((next: number) => {
    const at = (next + DESIGNS.length) % DESIGNS.length;
    setIndex(at);
    window.history.replaceState(null, "", `${window.location.pathname}?d=${at + 1}${window.location.hash}`);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.ctrlKey || event.metaKey || event.altKey || /INPUT|TEXTAREA/.test(target.tagName) || document.querySelector('[role="dialog"]')) return;
      if (event.key === "ArrowRight") show(index + 1);
      if (event.key === "ArrowLeft") show(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, show]);

  return (
    <>
      <OnDemand component={ContactModal} event={OPEN_CONTACT_EVENT} />
      <OnDemand component={MediaViewer} event={OPEN_MEDIA_EVENT} />
      <TooltipLayer />

      <aside className="tm-side p-3">
        <Card>
          <design.Items key={design.id} />
        </Card>
      </aside>
      <div className="tm-content">
        <Pages />
      </div>

      <nav className="tm-pager" aria-label="Designs">
        <button type="button" onClick={() => show(index - 1)} aria-label="Previous design">
          <ChevronLeft size={17} />
        </button>
        <p>
          <b>
            {String(index + 1).padStart(2, "0")} / {String(DESIGNS.length).padStart(2, "0")}
          </b>
          <span>{design.name}</span>
        </p>
        <button type="button" onClick={() => show(index + 1)} aria-label="Next design">
          <ChevronRight size={17} />
        </button>
      </nav>
    </>
  );
}
