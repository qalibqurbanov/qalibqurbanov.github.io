import { House } from "lucide-react";

import avatarUrl from "@/assets/avatar.webp";
import { openContactModal } from "@/components/contact/openContact";
import { PAGE_ICONS } from "@/components/layout/shared";
import { usePage } from "@/hooks/usePage";
import { resumeHref } from "@/hooks/useProjectRoute";
import { useContent } from "@/i18n/context";

/** Everything a menu says and does. Each design only decides how it is laid out. */
export function useMenu() {
  const { profile, navigation, ui } = useContent();
  const page = usePage();
  const pages = navigation.map((item, index) => ({
    ...item,
    index,
    number: String(index + 1).padStart(2, "0"),
    Icon: PAGE_ICONS[item.href] ?? House,
    active: item.href === `#${page}`,
  }));
  const [first, ...rest] = profile.name.split(" ");
  return {
    name: profile.name,
    first,
    last: rest.join(" "),
    role: profile.headline,
    photo: avatarUrl,
    pages,
    message: ui.labels.message,
    writeMessage: ui.labels.writeMessage,
    resume: ui.labels.resume,
    write: openContactModal,
    resumeHref: resumeHref(page),
  };
}
