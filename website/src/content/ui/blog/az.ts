import type { Content } from "@/types/content";

const uiBlog: Pick<Content["ui"], "blogList"> = {
  blogList: {
    readArticle: "Məqaləni oxu",
    backToWriting: "Bloqa qayıt",
    videoSource: { label: "Mənbə", value: "{name}-in YouTube kanalı" },
    videoTimecode: { label: "Vaxt kodu", value: "{range}" },
    videoAuthor: { label: "Müəllif", value: "{name}" },
    prev: "Əvvəlki məqalə",
    next: "Növbəti məqalə",
    headline: "Hər şeydən bir az",
    intro: "**Nə xüsusi bir mövzu** var, **nə də yazı cədvəli**. Sadəcə **xoşladığım**, **maraq duyduğum** və **yazmaq istədiyim** başqa hər şey.",
    articles: "Məqalələr",
    filterLabel: "Teqə görə süz",
    view: "Görünüş",
    listView: "Siyahı",
    gridView: "Şəbəkə",
    pagination: "Səhifələr",
    page: "Səhifə",
    prevPage: "Əvvəlki səhifə",
    nextPage: "Növbəti səhifə",
    notFoundTitle: "Məqalə tapılmadı",
    notFoundBody: "Bu məqalə mövcud deyil və ya keçid köhnəlib.",
  },
};

export default uiBlog;
