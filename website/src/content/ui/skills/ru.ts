import type { Content } from "@/types/content";

const uiSkills: Pick<Content["ui"], "skillGroups" | "skillsLearning"> = {
  skillGroups: {
    backend: "Backend",
    tools: "Инструменты",
  },
  skillsLearning: "Сейчас изучаю",
};

export default uiSkills;
