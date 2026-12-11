import type { Content } from "@/types/content";

const uiHome: Pick<Content["ui"], "hero" | "home"> = {
  hero: {
    tagline: "Mən ideyaları işləyən {highlight}na çevirirəm.",
    highlightWord: "proqram təminatı",
  },
  home: {
    intro: "Mən proqram təminatını **başdan-sona** qururam — **backend API-lərdən və verilənlər bazalarından** cilalanmış **veb saytlara, mobil və desktop tətbiqlərə** qədər. İdeyaları **sürətli, etibarlı və yaxşı dizayn olunmuş** məhsullara çevirməyi sevirəm.",
    ecosystem: "Əsas ekosistem",
    chapters: ["Mənim haqqımda bir az","Backend-dən kənarda","Klaviaturadan uzaqda"],
    dayToDay: {
      label: "Xoşuma gələn",
      items: ["API-lar", "Verilənlər bazaları", "Arxitektura", "Performans", "Real-time", "İnteqrasiyalar", "Təhlükəsizlik", "CI/CD"],
    },
  },
};

export default uiHome;
