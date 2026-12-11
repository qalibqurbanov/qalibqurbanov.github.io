import type { Content } from "@/types/content";

const uiBlog: Pick<Content["ui"], "blogList"> = {
  blogList: {
    readArticle: "Read article",
    backToWriting: "Back to Blog",
    videoSource: { label: "Source", value: "{name}'s YouTube channel" },
    videoTimecode: { label: "Timecode", value: "{range}" },
    videoAuthor: { label: "Author", value: "{name}" },
    prev: "Previous article",
    next: "Next article",
    headline: "A Bit of Everything",
    intro: "**No particular theme**, **no publishing schedule**. Just things I **enjoy**, things I'm **curious about**, and whatever else I'd like to **write about**.",
    articles: "Articles",
    filterLabel: "Filter by tag",
    view: "View",
    listView: "List",
    gridView: "Grid",
    pagination: "Pages",
    page: "Page",
    prevPage: "Previous page",
    nextPage: "Next page",
    notFoundTitle: "Article not found",
    notFoundBody: "That article doesn't exist, or the link is out of date.",
  },
};

export default uiBlog;
