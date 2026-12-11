import type { Content } from "@/types/content";

import { socials } from "../shared";
import profile from "../pages/profile/en";
import about from "../pages/about/en";
import experience from "../pages/experience/en";
import projects from "../pages/projects/en";
import skills from "../pages/skills/en";
import websitePost from "../pages/blog/building-this-website/en";
import mapsPost from "../pages/blog/level-design/en";
import navigation from "../ui/navigation/en";
import uiCommon from "../ui/common/en";
import uiHome from "../ui/home/en";
import uiExperience from "../ui/experience/en";
import uiSkills from "../ui/skills/en";
import uiProjects from "../ui/projects/en";
import uiBlog from "../ui/blog/en";
import uiContact from "../ui/contact/en";
import uiResume from "../ui/resume/en";
import uiLinks from "../ui/links/en";
import uiNotFound from "../ui/not-found/en";

const en: Content = {
  profile,
  socials,
  about,
  experience,
  projects,
  skills,
  blogPosts: [websitePost, mapsPost],
  navigation,
  ui: {
    ...uiCommon,
    ...uiHome,
    ...uiExperience,
    ...uiSkills,
    ...uiProjects,
    ...uiBlog,
    ...uiContact,
    ...uiResume,
    ...uiLinks,
    ...uiNotFound,
  },
};

export default en;
