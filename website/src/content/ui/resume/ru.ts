import type { Content } from "@/types/content";

const uiResume: Pick<Content["ui"], "resumeView"> = {
  resumeView: {
    back: "Назад",
    fallback: "Ваш браузер не может показать PDF на этой странице.",
    open: "Открыть в новой вкладке",
    download: "Скачать",
    print: "Печать",
    page: "Стр.",
  },
};

export default uiResume;
