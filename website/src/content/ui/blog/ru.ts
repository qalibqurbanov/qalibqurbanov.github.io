import type { Content } from "@/types/content";

const uiBlog: Pick<Content["ui"], "blogList"> = {
  blogList: {
    readArticle: "Читать статью",
    backToWriting: "Назад к блогу",
    videoSource: { label: "Источник", value: "YouTube-канал {name}" },
    videoTimecode: { label: "Таймкод", value: "{range}" },
    videoAuthor: { label: "Автор", value: "{name}" },
    prev: "Предыдущая статья",
    next: "Следующая статья",
    headline: "Понемногу обо всём",
    intro: "**Без особой темы** и **без графика публикаций**. Просто то, что мне **нравится**, что мне **интересно**, и всё остальное, о чём **хочется написать**.",
    articles: "Статьи",
    filterLabel: "Фильтр по тегу",
    view: "Вид",
    listView: "Список",
    gridView: "Сетка",
    pagination: "Страницы",
    page: "Страница",
    prevPage: "Предыдущая страница",
    nextPage: "Следующая страница",
    notFoundTitle: "Статья не найдена",
    notFoundBody: "Такой статьи нет, или ссылка устарела.",
  },
};

export default uiBlog;
