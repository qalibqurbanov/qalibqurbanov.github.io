import type { Profile } from "@/types/content";

import { email, resumeUrl } from "../../shared";

const profile: Profile = {
  name: "Galib Gurbanov",
  role: "Software Developer",
  headline: "Software Developer",
  location: "Baku, Azerbaijan",
  summary:
    "I build software end-to-end — from backend APIs and databases to polished web frontends and mobile apps. I like turning ideas into fast, reliable, well-designed products.",
  email,
  resumeUrl,
};

export default profile;
