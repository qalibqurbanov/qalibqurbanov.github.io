import type { Content } from "@/types/content";

const uiSkills: Pick<Content["ui"], "skillGroups" | "skillsLearning"> = {
  skillGroups: {
    backend: "Backend",
    tools: "Tools",
  },
  skillsLearning: "Currently learning",
};

export default uiSkills;
