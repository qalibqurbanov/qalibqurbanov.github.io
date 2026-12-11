import type { Content } from "@/types/content";

import { projectFacts } from "../../shared";

const projects: Content["projects"] = [
  {
    ...projectFacts["soundcloud-artwork-downloader"],
    title: "SoundCloud Artwork Downloader",
    kind: "Windows desktop tool",
    description:
      "A Windows desktop tool that scrapes a SoundCloud track page for its cover art and downloads the full-resolution original — no SoundCloud API key needed.",
    problem:
      "SoundCloud doesn't expose an easy way to grab a track's full-resolution artwork — the API requires registration, and the site only serves small thumbnail sizes by default.",
    approach:
      "Built a WinForms app that validates the pasted track URL with a regex, loads the track page with HtmlAgilityPack, and pulls the artwork <img> tag's src — then rewrites the URL's size suffix to \"-original\" to get the uncropped, full-resolution version before downloading it in the size the user picked.",
    outcome:
      "A small, single-purpose utility that saves an artwork image in a few clicks, and remembers the user's last-used folder and naming preference via an INI config file.",
  },
  {
    ...projectFacts["imager"],
    title: "Imager",
    kind: "Windows desktop app",
    description: "A Windows desktop app for uploading images to ImgBB in bulk and instantly getting shareable links back.",
    problem:
      "Uploading a batch of images to a hosting site and collecting each one's link individually is slow and repetitive when you just want to quickly share a few screenshots.",
    approach:
      "A WinForms app where you drag and drop images (or whole folders) onto a drop zone. Each file is checked against the allowed extensions, uploaded to the ImgBB API in sequence, and the JSON response is parsed for its hosted URL — the finished links are copied to the clipboard in one pass. It also has a light/dark theme and can minimize to the system tray.",
    outcome: "Turns a multi-step manual upload-and-copy-link routine into a single drag-and-drop-and-go action.",
  },
  {
    ...projectFacts["always-open-tab-next"],
    title: "Always Open Tab Next",
    kind: "Chrome extension",
    description: "A Chrome extension that opens every new tab right next to the one you're on, instead of at the end of the tab strip.",
    problem:
      "Chrome opens new tabs at the far end of the tab strip, even in the middle of a research session with twenty tabs open — so each new page lands far away from the one it came from.",
    approach:
      "A Manifest V3 extension with a single background service worker and no UI. It tracks the active tab and its position through the tab activation and move events, and when any tab is created — from Ctrl+T, the + button, a middle-click, or a link that opens in a new tab — it moves that tab to the position right after the active one. A short 50 ms retry covers the case where Chrome's + button puts the tab at the end before the extension can step in.",
    outcome:
      "New tabs always appear beside the tab they came from, with nothing to configure. The extension only asks for the tabs permission, collects no data, makes no network requests, and never reads page content.",
  },
];

export default projects;
