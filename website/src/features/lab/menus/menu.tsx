import { Bug } from "lucide-react";

import { GithubIcon } from "@/components/icons/BrandIcons";
import { TOOL, useSocialLinks } from "@/components/layout/shared";
import { SettingsMenu } from "@/components/ui/SettingsMenu";
import { useContent } from "@/i18n/context";
import { reportBugUrl, SITE_REPO_URL } from "@/lib/github/githubIssue";

/** The social links, and the bug report, the source and the settings, as the site's menu has them. */
export function Foot() {
  const links = useSocialLinks();
  const { ui } = useContent();
  return (
    <div className="foot">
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
  );
}
