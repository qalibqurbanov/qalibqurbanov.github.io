import type { Content } from "@/types/content";

const uiNotFound: Pick<Content["ui"], "notFound"> = {
  notFound: {
    eyebrow: "Xəta",
    title: "Səhifə tapılmadı",
    message: "Üzr istəyirik, {path} səhifəsini tapa bilmədik.",
    back: "Gəl səni {home} qaytaraq.",
    home: "ana səhifəyə",
  },
};

export default uiNotFound;
