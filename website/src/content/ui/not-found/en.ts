import type { Content } from "@/types/content";

const uiNotFound: Pick<Content["ui"], "notFound"> = {
  notFound: {
    eyebrow: "Error",
    title: "Page not found",
    message: "Sorry, we couldn't find {path}.",
    back: "Let's take you back to the {home}.",
    home: "home page",
  },
};

export default uiNotFound;
