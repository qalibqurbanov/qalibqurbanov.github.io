import type { Content } from "@/types/content";

const uiSkills: Pick<Content["ui"], "skillGroups" | "skillsLearning"> = {
  skillGroups: {
    backend: "Backend",
    tools: "Alətlər",
  },
  skillsLearning: "Hazırda öyrənirəm",
};

export default uiSkills;
