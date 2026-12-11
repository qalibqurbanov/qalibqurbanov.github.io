import type { Content } from "@/types/content";

const uiResume: Pick<Content["ui"], "resumeView"> = {
  resumeView: {
    back: "Back",
    fallback: "Your browser can't display PDFs inline.",
    open: "Open in new tab",
    download: "Download",
    print: "Print",
    page: "Page",
  },
};

export default uiResume;
