import type { Content } from "@/types/content";

const uiLinks: Pick<Content["ui"], "links"> = {
  links: {
    title: "Ссылки",
    intro: "**Все места**, где меня можно найти, на **одной странице**.",
    profiles: "Профили",
    contact: "Связаться",
  },
};

export default uiLinks;
