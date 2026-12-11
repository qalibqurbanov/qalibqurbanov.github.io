import type { Content } from "@/types/content";

const uiResume: Pick<Content["ui"], "resumeView"> = {
  resumeView: {
    back: "Geri",
    fallback: "Brauzeriniz PDF-i bu səhifədə göstərə bilmir.",
    open: "Yeni tabda aç",
    download: "Yüklə",
    print: "Çap et",
    page: "Səhifə",
  },
};

export default uiResume;
