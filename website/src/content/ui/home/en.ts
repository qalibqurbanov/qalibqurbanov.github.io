import type { Content } from "@/types/content";

const uiHome: Pick<Content["ui"], "hero" | "home"> = {
  hero: {
    tagline: "I turn ideas into working {highlight}.",
    highlightWord: "software",
  },
  home: {
    intro: "I build software **end-to-end** — from **backend APIs and databases** to polished **websites, mobile and desktop apps**. I like turning ideas into **fast, reliable, well-designed** products.",
    ecosystem: "Main ecosystem",
    chapters: ["A bit about me","Beyond backend","Away from the keyboard"],
    dayToDay: {
      label: "I enjoy",
      items: ["APIs", "Databases", "Architecture", "Performance", "Real-time", "Integrations", "Security", "CI/CD"],
    },
  },
};

export default uiHome;
