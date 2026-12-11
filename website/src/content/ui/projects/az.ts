import type { Content } from "@/types/content";

const uiProjects: Pick<Content["ui"], "projectList" | "projectDetail"> = {
  projectList: {
    filterLabel: "Layihələri teqə görə süz",
    filterAll: "hamısı",
    moreTitle: "GitHub-da daha çoxu",
    moreBody: "Kiçik təcrübələr və qurduğum digər hər şey repozitoriyalarımdadır.",
    moreCta: "Bütün repozitoriyalara bax",
    matchLabel: "Teq uyğunluğu",
    matchAny: "İstənilən teq",
    matchAll: "Bütün teqlər",
    matchAnyHint: "Seçilmiş teqlərdən ən azı birinə sahib layihələri göstər",
    matchAllHint: "Yalnız seçilmiş bütün teqlərə sahib layihələri göstər",
    noMatch: "Heç bir layihədə bu teqlərin hamısı yoxdur.",
  },
  projectDetail: {
    overviewTab: "Ümumi baxış",
    caseTab: "Case study",
    back: "Layihələrə qayıt",
    problemLabel: "Problem",
    approachLabel: "Yanaşma",
    stackLabel: "Texnologiyalar",
    outcomeLabel: "Nəticə",
    viewRepo: "Repositoriyaya bax",
    viewLive: "Canlı versiyaya bax",
    viewDownload: "Yüklə",
    notFoundTitle: "Layihə tapılmadı",
    notFoundBody: "Bu layihə mövcud deyil, ya da link köhnəlib.",
    backHome: "Ana səhifəyə qayıt",
    prev: "Əvvəlki layihə",
    next: "Növbəti layihə",
    copyLink: "Linki kopyala",
    linkCopied: "Link kopyalandı",
  },
};

export default uiProjects;
