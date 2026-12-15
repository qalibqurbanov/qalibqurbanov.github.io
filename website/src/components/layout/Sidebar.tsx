import { Bug, House, Send } from "lucide-react";
import type { CSSProperties } from "react";
import { useState } from "react";

import avatarUrl from "@/assets/avatar.webp";
import { openContactModal } from "@/components/contact/openContact";
import { FileDrawIcon } from "@/components/icons/DrawIcons";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { SettingsMenu } from "@/components/ui/SettingsMenu";
import { usePage } from "@/hooks/usePage";
import { resumeHref } from "@/hooks/useProjectRoute";
import { useContent } from "@/i18n/context";
import { reportBugUrl, SITE_REPO_URL } from "@/lib/github/githubIssue";
import { useNotFound } from "@/lib/routing/notFound";

import { Avatar } from "./Avatar";
import { PAGE_ICONS, TOOL, useSocialLinks } from "./shared";

/** The fixed identity column of the desktop layout: my picture, name and title with the résumé in one capsule, the pages, a message bar with my face on it,
 * and the social links, on one quiet card. It opens the way a page does: the name in the headline gradient, and the
 * magenta star and a short dash beside the open page, while a second, blue dash glides to whichever page is pointed at. Its styles, and how everything in it follows the size of the window, are in sidebar.css. */
export function Sidebar() {
  return (
    <aside className="shell-side hidden p-3 lg:block">
      <MenuCard />
    </aside>
  );
}

/** The card itself: the desktop column shows it all the time, the phone's menu when it is opened, so both say the same. */
export function MenuCard() {
  const { profile, navigation, ui } = useContent();
  const page = usePage();
  const notFound = useNotFound();
  const links = useSocialLinks();
  const hasResume = profile.resumeUrl && profile.resumeUrl !== "#";

  // The star and the dash stay beside the open page. A second, blue dash leaves it for the page that is pointed at (or focused) and goes back
  // into it when that ends.
  const [pointed, setPointed] = useState<number | null>(null);
  const open = notFound ? -1 : navigation.findIndex((item) => item.href === `#${page}`);
  const marks = [
    { key: "open", at: open, hidden: open < 0 },
    { key: "pointed", at: pointed ?? open, hidden: pointed === null || pointed === open },
  ];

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

          <nav aria-label={ui.nav.primary}>
            <div className="sig-list">
              {marks.map((mark) => (
                <span
                  key={mark.key}
                  className={`sig-mark sig-mark-${mark.key} rise`}
                  aria-hidden="true"
                  data-hidden={mark.hidden || undefined}
                  style={{ "--at": Math.max(mark.at, 0), "--i": Math.max(open, 0) } as CSSProperties}
                >
                  {mark.key === "open" && <em>✦</em>}
                  <i />
                </span>
              ))}
              <ul onMouseLeave={() => setPointed(null)} onBlur={() => setPointed(null)}>
                {navigation.map((item, index) => {
                  const PageIcon = PAGE_ICONS[item.href] ?? House;
                  return (
                    <li key={item.href} className="rise" style={{ "--i": index } as CSSProperties}>
                      <a href={item.href} aria-current={index === open ? "page" : undefined} onMouseEnter={() => setPointed(index)} onFocus={() => setPointed(index)}>
                        <i aria-hidden="true">
                          <PageIcon size={16} />
                        </i>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>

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
