import type { Content } from "@/types/content";

import { socials } from "../shared";
import profile from "../pages/profile/az";
import about from "../pages/about/az";
import experience from "../pages/experience/az";
import projects from "../pages/projects/az";
import skills from "../pages/skills/az";
import websitePost from "../pages/blog/building-this-website/az";
import mapsPost from "../pages/blog/level-design/az";
import navigation from "../ui/navigation/az";
import uiCommon from "../ui/common/az";
import uiHome from "../ui/home/az";
import uiExperience from "../ui/experience/az";
import uiSkills from "../ui/skills/az";
import uiProjects from "../ui/projects/az";
import uiBlog from "../ui/blog/az";
import uiContact from "../ui/contact/az";
import uiResume from "../ui/resume/az";
import uiLinks from "../ui/links/az";
import uiNotFound from "../ui/not-found/az";

const az: Content = {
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

export default az;
