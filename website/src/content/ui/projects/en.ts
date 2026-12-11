import type { Content } from "@/types/content";

const uiProjects: Pick<Content["ui"], "projectList" | "projectDetail"> = {
  projectList: {
    filterLabel: "Filter projects by tag",
    filterAll: "all",
    moreTitle: "More on GitHub",
    moreBody: "Smaller experiments and everything else I build live in my repositories.",
    moreCta: "Browse all repositories",
    matchLabel: "Tag matching",
    matchAny: "Any tag",
    matchAll: "All tags",
    matchAnyHint: "Show projects that have at least one of the selected tags",
    matchAllHint: "Show only projects that have every selected tag",
    noMatch: "No project has all of these tags.",
  },
  projectDetail: {
    overviewTab: "Overview",
    caseTab: "Case study",
    back: "Back to projects",
    problemLabel: "The problem",
    approachLabel: "The approach",
    stackLabel: "Stack",
    outcomeLabel: "Outcome",
    viewRepo: "View repository",
    viewLive: "View live",
    viewDownload: "Download",
    notFoundTitle: "Project not found",
    notFoundBody: "That case study doesn't exist, or the link is out of date.",
    backHome: "Back to home",
    prev: "Previous project",
    next: "Next project",
    copyLink: "Copy link",
    linkCopied: "Link copied",
  },
};

export default uiProjects;
