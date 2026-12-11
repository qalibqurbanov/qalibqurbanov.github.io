import type { Content } from "@/types/content";

const uiProjects: Pick<Content["ui"], "projectList" | "projectDetail"> = {
  projectList: {
    filterLabel: "Фильтр проектов по тегу",
    filterAll: "все",
    moreTitle: "Ещё на GitHub",
    moreBody: "Мелкие эксперименты и всё остальное, что я делаю, лежит в моих репозиториях.",
    moreCta: "Все репозитории",
    matchLabel: "Совпадение тегов",
    matchAny: "Любой тег",
    matchAll: "Все теги",
    matchAnyHint: "Показать проекты хотя бы с одним из выбранных тегов",
    matchAllHint: "Показать только проекты со всеми выбранными тегами",
    noMatch: "Нет проекта со всеми этими тегами.",
  },
  projectDetail: {
    overviewTab: "Обзор",
    caseTab: "Кейс",
    back: "Назад к проектам",
    problemLabel: "Проблема",
    approachLabel: "Подход",
    stackLabel: "Стек",
    outcomeLabel: "Результат",
    viewRepo: "Открыть репозиторий",
    viewLive: "Открыть демо",
    viewDownload: "Скачать",
    notFoundTitle: "Проект не найден",
    notFoundBody: "Этого кейса не существует, либо ссылка устарела.",
    backHome: "На главную",
    prev: "Предыдущий проект",
    next: "Следующий проект",
    copyLink: "Копировать ссылку",
    linkCopied: "Ссылка скопирована",
  },
};

export default uiProjects;
