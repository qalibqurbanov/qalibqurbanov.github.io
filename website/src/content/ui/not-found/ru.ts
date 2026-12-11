import type { Content } from "@/types/content";

const uiNotFound: Pick<Content["ui"], "notFound"> = {
  notFound: {
    eyebrow: "Ошибка",
    title: "Страница не найдена",
    message: "Извините, не удалось найти страницу {path}.",
    back: "Давайте вернёмся на {home}.",
    home: "главную страницу",
  },
};

export default uiNotFound;
