import type { Content } from "@/types/content";

import { socials } from "../shared";
import profile from "../pages/profile/ru";
import about from "../pages/about/ru";
import experience from "../pages/experience/ru";
import projects from "../pages/projects/ru";
import skills from "../pages/skills/ru";
import websitePost from "../pages/blog/building-this-website/ru";
import mapsPost from "../pages/blog/level-design/ru";
import navigation from "../ui/navigation/ru";
import uiCommon from "../ui/common/ru";
import uiHome from "../ui/home/ru";
import uiExperience from "../ui/experience/ru";
import uiSkills from "../ui/skills/ru";
import uiProjects from "../ui/projects/ru";
import uiBlog from "../ui/blog/ru";
import uiContact from "../ui/contact/ru";
import uiResume from "../ui/resume/ru";
import uiLinks from "../ui/links/ru";
import uiNotFound from "../ui/not-found/ru";

const ru: Content = {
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

export default ru;
