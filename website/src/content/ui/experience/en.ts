import type { Content } from "@/types/content";

const uiExperience: Pick<Content["ui"], "experienceLabels"> = {
  experienceLabels: { currentlyAt: "Currently at", now: "now", results: "Key contributions", publicProjects: "Selected public projects I worked on", stack: "Tools and skills used here, among others" },
};

export default uiExperience;
