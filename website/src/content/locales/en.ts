import avatarUrl from "@/assets/avatar.webp";
import type { Content, Profile } from "@/types/content";

import { crocusoftFacts, email, projectFacts, resumeUrl, socials } from "./shared";

const enProfile: Profile = {
  name: "Galib Gurbanov",
  role: "Software Developer",
  headline: "Software Developer",
  location: "Baku, Azerbaijan",
  summary:
    "I build software end-to-end — from backend APIs and databases to polished web frontends and mobile apps. I like turning ideas into fast, reliable, well-designed products.",
  email,
  resumeUrl,
};

const en: Content = {
  profile: enProfile,
  socials,
  about: {
    paragraphs: [
      "I'm a backend developer with **{years} years of experience**, working primarily within the ==.NET ecosystem==. Between my day-to-day work and freelance projects, I've been part of building **15+ projects**, from internal tools to client-facing platforms that businesses use in their everyday operations.",
      "Alongside backend development, I also spend time designing and optimizing ==databases==, setting up ==DevOps== pipelines for builds and deployments, and handling basic ==Linux== server administration. I also have some experience with the ==frontend==, and a little bit of experience on the ==mobile== side.",
      "Outside of work, I enjoy going for rides on my **road bike**. Sometimes I join group rides, and other times I take longer solo routes, which are a great way to explore new places, clear my head, and enjoy the journey. I also spend some of my free time creating things with ==[GoldSrc](https://en.wikipedia.org/wiki/GoldSrc)==, the engine behind classics like ==[Half-Life 1](https://en.wikipedia.org/wiki/Half-Life_(video_game))== and ==[Counter-Strike 1.6](https://en.wikipedia.org/wiki/Counter-Strike_(video_game))==. I **[design levels](blog:level-design)** and develop server plugins, mainly to introduce new features and improve existing gameplay, making the experience more enjoyable for players.",
    ],
    highlights: [
      { label: "Focus areas", value: "Software Development" },
      { label: "Experience", value: "{years} years" },
      { label: "Projects shipped", value: "15+" },
      { label: "Based in", value: enProfile.location },
      { label: "Open to", value: "Full-time, freelance, remote" },
    ],
  },
  experience: [
    // Test entries; replace with real jobs. The page lists the newest first.
    // The commented-out entry below is only a placeholder for the structure. When there is a new experience, copy it and use it as an example instead of building one from scratch.
    // {
    //   role: "Software Developer",
    //   org: "Test Company Two",
    //   period: "Sep 2022 — Nov 2023",
    //   start: "2022-09",
    //   end: "2023-11",
    //   description: "Test entry: developed web services and background jobs for a customer-facing platform.",
    //   highlights: ["Test result: moved a monolith module to a separate service.", "Test result: set up automated builds and deployments."],
    //   tags: ["ASP.NET Core", "PostgreSQL", "Docker"],
    // },
    {
      role: "Backend Developer",
      ...crocusoftFacts,
      period: "Dec 2023 — Present",
      description:
        "At Crocusoft, I develop and maintain backend solutions with the modern .NET stack for both public and internal systems.",
      projectsIntro: "Some of the public projects I have worked on here include:",
      projects: [
        {
          label: "Crocusoft Corporate Website",
          url: "https://crocusoft.com",
          logo: "/logos/crocusoft.png",
          description: "The official website of **Crocusoft**, where visitors can learn about the company, explore its **services**, see the **projects** it has built for clients and stay up to date with **company news**.",
        },
        {
          label: "Kapital Bank Careers Portal",
          url: "https://careers.bir.az",
          logo: "/logos/kapital-bank.png",
          description: "**Kapital Bank**'s **recruitment platform**, where candidates can explore **job openings**, **apply** and **follow their progress**, while the HR team reviews **applications**, invites people to **interviews** and finds the right talent.",
        },
        {
          label: "Labour Centre of the Organisation of Islamic Cooperation (OIC)",
          url: "https://lc-oic.org",
          logo: "/logos/oic-labour-centre.png",
          description: "The official website of the **OIC Labour Centre**, an international organisation based in Baku that works with **over 30 countries** to create more job opportunities, improve working conditions and make workplaces safer, sharing its activities, events and reports.",
        },
        {
          label: "Azerbaijan's National Sustainable Development Goals (SDGs) Portal",
          url: "https://sdg.azstat.gov.az",
          logo: "/logos/sdg-azstat.ico",
          description: "The official portal of **Azerbaijan's State Statistics Committee** for the **United Nations Sustainable Development Goals**, sharing with the public the country's priorities, its **progress in numbers** and its **national reports** to the UN.",
        },
        {
          label: "Online Marketplace for Machinery and Equipment Spare Parts",
          url: "https://anypartz.com",
          logo: "/logos/anypartz.png",
          description: "A **multi-vendor marketplace** for machinery and equipment **spare parts**, available on **web and mobile**, where suppliers list their products and buyers can easily **find**, **order**, or even **request** the exact part they need.",
        },
        {
          label: "SANAT Art Center",
          url: "https://sanat.az",
          logo: "/logos/sanat.svg",
          description: "The official website of **SANAT Art Center**, presenting its classes in music, dance, painting, sculpture, acting and chess, along with lesson schedules, events and its status as an official **Trinity College London** examination center.",
        },
      ],
      highlightsIntro: "In these projects, I worked with the following:",
      highlights: [
        "Designed, developed and maintained scalable backend services using modern architectural patterns.",
        "Implemented and optimized data access using relational and NoSQL databases to improve application performance.",
        "Enhanced application responsiveness and reliability through caching, asynchronous processing, monitoring, logging and metrics.",
        "Containerized applications with Docker to ensure consistent and reliable deployments.",
      ],
    },
  ],
  projects: [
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
  ],
  // Tech/tool names are proper nouns and intentionally stay the same across locales.
  skills: {
    backend: [
      "C#",
      "ASP.NET Core Web API",
      "Go",
      "Gin",
      "REST API design",
      "Swagger / OpenAPI",
      "JWT / OAuth 2.0",
      "Domain-Driven Design (DDD)",
      "N-Tier Architecture",
      "Clean / Onion Architecture",
      "Hexagonal Architecture",
      "Vertical Slice Architecture",
      "Modular Monolith Architecture",
      "Event-Driven Architecture",
      "CQRS",
      "Mediator",
      "EF Core",
      "Dapper",
      "MSSQL",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "MinIO",
      "RabbitMQ",
      "Kafka",
      "WebSockets",
      "SignalR",
      "BackgroundService / IHostedService",
      "Hangfire",
      "Quartz",
      "OpenTelemetry",
      "Serilog",
      "Elasticsearch",
      "Kibana",
      "Prometheus & Grafana",
      "Mocking",
      "Unit testing",
      "Integration testing",
      "Architecture testing",
      "API versioning",
      "Pagination",
      "gRPC",
      "GraphQL",
      "OpenID Connect",
      "Role-based access control",
      "OWASP Top 10",
      "CORS",
      "Rate limiting",
      "Password hashing",
      "Database migrations",
      "Transactions",
      "Full-text search",
      "Search indexing",
      "NATS",
      "Server-Sent Events",
      "Microservices",
      "API gateway",
      "Saga pattern",
      "Outbox pattern",
      "Idempotency",
      "Retry with backoff",
      "Circuit breaker",
      "Load testing",
      "k6",
      "Profiling",
      "Test-driven development (TDD)",
      "Contract testing",
      "Testcontainers",
    ],
    tools: ["Git", "GitLab CI/CD", "GitHub Actions", "Docker", "Linux", "Nginx"],
  },
  blogPosts: [
    {
      "slug": "building-this-website",
      "title": "Why I Built This Website",
      "excerpt": "A quick hello, the story behind this site, and what you can expect to find here.",
      "tags": ["Programming"],
      "cover": {
        "src": avatarUrl,
        "alt": "Photo of Galib Gurbanov"
      },
      "body": [
        {
          "type": "p",
          "text": "Hi, and welcome! This website is my own little home on the internet, where I show what I work on, share a bit about myself, and write about whatever is on my mind. Here is a quick hello, the story behind it, and what you can expect to find here."
        },
        {
          "type": "h",
          "text": "Why I made it"
        },
        {
          "type": "p",
          "text": "For years, a CV and a handful of profile links were all I had online. They told people what I'd done, but not much about who I am or how I like to work. I wanted **one place of my own** where everything lives together, so anyone can get to know me in a few minutes."
        },
        {
          "type": "p",
          "text": "It was also a chance to play. Most of my days are spent on the **backend**, so building this gave me a reason to step over to the other side and care about every little detail on the screen."
        },
        {
          "type": "h",
          "text": "What you'll find here"
        },
        {
          "type": "p",
          "text": "On the main pages you can read **about me**, look through my **experience** and **projects**, and see the **skills** I use every day. The blog is the more personal part. Some posts will be about code, others about hobbies like **making maps**, and some about anything else I feel like sharing."
        },
        {
          "type": "h",
          "text": "How it's built"
        },
        {
          "type": "p",
          "text": "The site is made with **React**, **TypeScript** and **Vite**, styled with **Tailwind CSS**, and hosted on **GitHub Pages**. It speaks **English, Azerbaijani and Russian**, has a light and a dark mode, and the contact form sends your message straight to my inbox through a small **Cloudflare Worker**."
        },
        {
          "type": "p",
          "text": "I also had a lot of fun with the little things, like the opening animation, the custom right-click menu and the live GitHub numbers on the project cards. None of them are essential, but they made building it a joy."
        },
        {
          "type": "h",
          "text": "What's next"
        },
        {
          "type": "p",
          "text": "A website is never really finished, and honestly that's the best part. I'll keep polishing it, adding new projects and writing here now and then. If you'd like to say hello, my inbox is always open. Thanks for stopping by!"
        }
      ]
    },
    {
      "slug": "level-design",
      "title": "Making Maps for Counter-Strike",
      "excerpt": "A look back at my level design background, with some of the maps I've made over the years.",
      "tags": ["Hobby"],
      "cover": {
        "src": "/blog/level-design/surf_nightway/00_surf_nightway_full.webp",
        "alt": "Overview of the map surf_nightway floating in a pink nebula sky"
      },
      "body": [
        {
          "type": "p",
          "text": "Hey, and welcome! This one is about a hobby that has been with me for a long time, so get comfortable and enjoy a small trip back in time."
        },
        {
          "type": "p",
          "text": "One of the things I've enjoyed doing in my free time is making maps for Counter-Strike. I got into it around **2013–2014**, under the nickname **RoyZ**, and spent quite a few years creating maps for the **[GoldSrc engine](https://developer.valvesoftware.com/wiki/Valve_Hammer_Editor_(GoldSrc))**."
        },
        {
          "type": "p",
          "text": "I make maps that are playable in most games using GoldSrc, but my main focus has always been **[Counter-Strike 1.6](https://en.wikipedia.org/wiki/Counter-Strike_(video_game))**. I started with **[bhop speedrun maps](https://wiki.sourceruns.org/Bunnyhopping.html)**, where the goal is to reach the finish as quickly as possible using the game's movement mechanics. Later, I got into **[surf speedrun mapping](https://en.wikipedia.org/wiki/Counter-Strike_surfing)**, where players slide along angled ramps and use their momentum to make their way to the finish."
        },
        {
          "type": "p",
          "text": "Over the years, I also had the chance to work on a few maps with creators from Brazil, Russia and other countries. Some of them are still played on popular surf servers, including **[Surf Gateway](https://speedrun.eu/)**, where players from all over the world come together."
        },
        {
          "type": "p",
          "text": "I started out with **[Valve Hammer Editor](https://developer.valvesoftware.com/wiki/Valve_Hammer_Editor_(GoldSrc))** and later switched to **[J.A.C.K.](https://jack.hlfx.ru/en/)**. Almost every map has my signature, **Map By RoyZ**, usually alongside the Azerbaijani flag (and sometimes the Turkish one)."
        },
        {
          "type": "p",
          "text": "I don't make maps as often these days. They take quite a bit of time, and with regular work and other things keeping me busy, I don't always get the chance. Still, it's something I enjoy coming back to whenever I can."
        },
        {
          "type": "p",
          "text": "Below, you'll find some of my surf maps, their videos, screenshots, and a few links related to each map."
        },
        {
          "type": "accordion",
          "title": "surf_nightway",
          "image": "/blog/level-design/surf_nightway/00_surf_nightway_full.webp",
          "meta": [
            "1 video",
            "26 screenshots"
          ],
          "links": [
            {
              "label": "Live player toplist for this map",
              "href": "https://speedrun.eu/maps/surf_nightway/records",
              "kind": "toplist"
            },
            {
              "label": "More details about this map",
              "href": "https://counter-strike-boost.com/map/surf_nightway",
              "kind": "info"
            }
          ],
          "blocks": [
            {
              "type": "video",
              "title": "surf_nightway: video on YouTube",
              "youtube": "J-yuu-iOrFc",
              "source": "Surf Gateway",
              "author": "Me"
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/blog/level-design/surf_nightway/00_surf_nightway_full.webp",
                  "alt": "surf_nightway: overview"
                },
                {
                  "src": "/blog/level-design/surf_nightway/00_surf_nightway_hammer.webp",
                  "alt": "surf_nightway: in the editor"
                },
                {
                  "src": "/blog/level-design/surf_nightway/01_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 1"
                },
                {
                  "src": "/blog/level-design/surf_nightway/02_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 2"
                },
                {
                  "src": "/blog/level-design/surf_nightway/03_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 3"
                },
                {
                  "src": "/blog/level-design/surf_nightway/04_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 4"
                },
                {
                  "src": "/blog/level-design/surf_nightway/05_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 5"
                },
                {
                  "src": "/blog/level-design/surf_nightway/06_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 6"
                },
                {
                  "src": "/blog/level-design/surf_nightway/07_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 7"
                },
                {
                  "src": "/blog/level-design/surf_nightway/08_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 8"
                },
                {
                  "src": "/blog/level-design/surf_nightway/09_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 9"
                },
                {
                  "src": "/blog/level-design/surf_nightway/10_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 10"
                },
                {
                  "src": "/blog/level-design/surf_nightway/11_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 11"
                },
                {
                  "src": "/blog/level-design/surf_nightway/12_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 12"
                },
                {
                  "src": "/blog/level-design/surf_nightway/13_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 13"
                },
                {
                  "src": "/blog/level-design/surf_nightway/14_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 14"
                },
                {
                  "src": "/blog/level-design/surf_nightway/15_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 15"
                },
                {
                  "src": "/blog/level-design/surf_nightway/16_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 16"
                },
                {
                  "src": "/blog/level-design/surf_nightway/17_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 17"
                },
                {
                  "src": "/blog/level-design/surf_nightway/18_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 18"
                },
                {
                  "src": "/blog/level-design/surf_nightway/19_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 19"
                },
                {
                  "src": "/blog/level-design/surf_nightway/20_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 20"
                },
                {
                  "src": "/blog/level-design/surf_nightway/21_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 21"
                },
                {
                  "src": "/blog/level-design/surf_nightway/22_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 22"
                },
                {
                  "src": "/blog/level-design/surf_nightway/23_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 23"
                },
                {
                  "src": "/blog/level-design/surf_nightway/24_surf_nightway.webp",
                  "alt": "surf_nightway: screenshot 24"
                }
              ]
            }
          ]
        },
        {
          "type": "accordion",
          "title": "surf_fallway",
          "image": "/blog/level-design/surf_fallway/00_surf_fallway_full.webp",
          "meta": [
            "1 video",
            "42 screenshots"
          ],
          "links": [
            {
              "label": "Live player toplist for this map",
              "href": "https://speedrun.eu/maps/surf_fallway/records",
              "kind": "toplist"
            },
            {
              "label": "More details about this map",
              "href": "https://counter-strike-boost.com/map/surf_fallway",
              "kind": "info"
            }
          ],
          "blocks": [
            {
              "type": "video",
              "title": "surf_fallway: video on YouTube",
              "youtube": "6t0mjKb2DlE",
              "source": "Surf Gateway",
              "author": "Me"
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/blog/level-design/surf_fallway/00_surf_fallway_full.webp",
                  "alt": "surf_fallway: overview"
                },
                {
                  "src": "/blog/level-design/surf_fallway/00_surf_fallway_hammer.webp",
                  "alt": "surf_fallway: in the editor"
                },
                {
                  "src": "/blog/level-design/surf_fallway/01_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 1"
                },
                {
                  "src": "/blog/level-design/surf_fallway/02_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 2"
                },
                {
                  "src": "/blog/level-design/surf_fallway/03_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 3"
                },
                {
                  "src": "/blog/level-design/surf_fallway/04_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 4"
                },
                {
                  "src": "/blog/level-design/surf_fallway/05_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 5"
                },
                {
                  "src": "/blog/level-design/surf_fallway/06_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 6"
                },
                {
                  "src": "/blog/level-design/surf_fallway/07_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 7"
                },
                {
                  "src": "/blog/level-design/surf_fallway/08_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 8"
                },
                {
                  "src": "/blog/level-design/surf_fallway/09_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 9"
                },
                {
                  "src": "/blog/level-design/surf_fallway/10_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 10"
                },
                {
                  "src": "/blog/level-design/surf_fallway/11_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 11"
                },
                {
                  "src": "/blog/level-design/surf_fallway/12_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 12"
                },
                {
                  "src": "/blog/level-design/surf_fallway/13_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 13"
                },
                {
                  "src": "/blog/level-design/surf_fallway/14_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 14"
                },
                {
                  "src": "/blog/level-design/surf_fallway/15_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 15"
                },
                {
                  "src": "/blog/level-design/surf_fallway/16_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 16"
                },
                {
                  "src": "/blog/level-design/surf_fallway/17_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 17"
                },
                {
                  "src": "/blog/level-design/surf_fallway/18_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 18"
                },
                {
                  "src": "/blog/level-design/surf_fallway/19_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 19"
                },
                {
                  "src": "/blog/level-design/surf_fallway/20_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 20"
                },
                {
                  "src": "/blog/level-design/surf_fallway/21_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 21"
                },
                {
                  "src": "/blog/level-design/surf_fallway/22_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 22"
                },
                {
                  "src": "/blog/level-design/surf_fallway/23_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 23"
                },
                {
                  "src": "/blog/level-design/surf_fallway/24_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 24"
                },
                {
                  "src": "/blog/level-design/surf_fallway/25_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 25"
                },
                {
                  "src": "/blog/level-design/surf_fallway/26_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 26"
                },
                {
                  "src": "/blog/level-design/surf_fallway/27_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 27"
                },
                {
                  "src": "/blog/level-design/surf_fallway/28_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 28"
                },
                {
                  "src": "/blog/level-design/surf_fallway/29_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 29"
                },
                {
                  "src": "/blog/level-design/surf_fallway/30_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 30"
                },
                {
                  "src": "/blog/level-design/surf_fallway/31_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 31"
                },
                {
                  "src": "/blog/level-design/surf_fallway/32_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 32"
                },
                {
                  "src": "/blog/level-design/surf_fallway/33_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 33"
                },
                {
                  "src": "/blog/level-design/surf_fallway/34_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 34"
                },
                {
                  "src": "/blog/level-design/surf_fallway/35_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 35"
                },
                {
                  "src": "/blog/level-design/surf_fallway/36_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 36"
                },
                {
                  "src": "/blog/level-design/surf_fallway/37_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 37"
                },
                {
                  "src": "/blog/level-design/surf_fallway/38_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 38"
                },
                {
                  "src": "/blog/level-design/surf_fallway/39_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 39"
                },
                {
                  "src": "/blog/level-design/surf_fallway/40_surf_fallway.webp",
                  "alt": "surf_fallway: screenshot 40"
                }
              ]
            }
          ]
        },
        {
          "type": "accordion",
          "title": "surf_0way",
          "image": "/blog/level-design/surf_0way/00_surf_0way_full.webp",
          "meta": [
            "1 video",
            "18 screenshots"
          ],
          "links": [
            {
              "label": "Live player toplist for this map",
              "href": "https://speedrun.eu/maps/surf_0way/records",
              "kind": "toplist"
            },
            {
              "label": "More details about this map",
              "href": "https://counter-strike-boost.com/map/surf_0way",
              "kind": "info"
            }
          ],
          "blocks": [
            {
              "type": "video",
              "title": "surf_0way: video on YouTube",
              "youtube": "v695L2z8dl4",
              "source": "Surf Gateway",
              "author": "Me",
              "start": 73,
              "end": 90
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/blog/level-design/surf_0way/00_surf_0way_full.webp",
                  "alt": "surf_0way: overview"
                },
                {
                  "src": "/blog/level-design/surf_0way/00_surf_0way_hammer.webp",
                  "alt": "surf_0way: in the editor"
                },
                {
                  "src": "/blog/level-design/surf_0way/01_surf_0way.webp",
                  "alt": "surf_0way: screenshot 1"
                },
                {
                  "src": "/blog/level-design/surf_0way/02_surf_0way.webp",
                  "alt": "surf_0way: screenshot 2"
                },
                {
                  "src": "/blog/level-design/surf_0way/03_surf_0way.webp",
                  "alt": "surf_0way: screenshot 3"
                },
                {
                  "src": "/blog/level-design/surf_0way/04_surf_0way.webp",
                  "alt": "surf_0way: screenshot 4"
                },
                {
                  "src": "/blog/level-design/surf_0way/05_surf_0way.webp",
                  "alt": "surf_0way: screenshot 5"
                },
                {
                  "src": "/blog/level-design/surf_0way/06_surf_0way.webp",
                  "alt": "surf_0way: screenshot 6"
                },
                {
                  "src": "/blog/level-design/surf_0way/07_surf_0way.webp",
                  "alt": "surf_0way: screenshot 7"
                },
                {
                  "src": "/blog/level-design/surf_0way/08_surf_0way.webp",
                  "alt": "surf_0way: screenshot 8"
                },
                {
                  "src": "/blog/level-design/surf_0way/09_surf_0way.webp",
                  "alt": "surf_0way: screenshot 9"
                },
                {
                  "src": "/blog/level-design/surf_0way/10_surf_0way.webp",
                  "alt": "surf_0way: screenshot 10"
                },
                {
                  "src": "/blog/level-design/surf_0way/11_surf_0way.webp",
                  "alt": "surf_0way: screenshot 11"
                },
                {
                  "src": "/blog/level-design/surf_0way/12_surf_0way.webp",
                  "alt": "surf_0way: screenshot 12"
                },
                {
                  "src": "/blog/level-design/surf_0way/13_surf_0way.webp",
                  "alt": "surf_0way: screenshot 13"
                },
                {
                  "src": "/blog/level-design/surf_0way/14_surf_0way.webp",
                  "alt": "surf_0way: screenshot 14"
                },
                {
                  "src": "/blog/level-design/surf_0way/15_surf_0way.webp",
                  "alt": "surf_0way: screenshot 15"
                },
                {
                  "src": "/blog/level-design/surf_0way/16_surf_0way.webp",
                  "alt": "surf_0way: screenshot 16"
                }
              ]
            }
          ]
        },
        {
          "type": "accordion",
          "title": "surf_mixedway",
          "image": "/blog/level-design/surf_mixedway/00_surf_mixedway_full.webp",
          "meta": [
            "1 video",
            "36 screenshots"
          ],
          "links": [
            {
              "label": "Live player toplist for this map",
              "href": "https://speedrun.eu/maps/surf_mixedway/records",
              "kind": "toplist"
            },
            {
              "label": "More details about this map",
              "href": "https://counter-strike-boost.com/map/surf_mixedway",
              "kind": "info"
            }
          ],
          "blocks": [
            {
              "type": "video",
              "title": "surf_mixedway: video on YouTube",
              "youtube": "Vxrbew-QgVU",
              "source": "Surf Gateway",
              "author": "Me & Hamburglar",
              "authorFlag": "BR",
              "start": 0,
              "end": 42
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/blog/level-design/surf_mixedway/00_surf_mixedway_full.webp",
                  "alt": "surf_mixedway: overview"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/00_surf_mixedway_hammer.webp",
                  "alt": "surf_mixedway: in the editor"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/01_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 1"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/02_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 2"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/03_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 3"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/04_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 4"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/05_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 5"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/06_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 6"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/07_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 7"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/08_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 8"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/09_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 9"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/10_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 10"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/11_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 11"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/12_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 12"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/13_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 13"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/14_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 14"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/15_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 15"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/16_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 16"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/17_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 17"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/18_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 18"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/19_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 19"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/20_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 20"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/21_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 21"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/22_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 22"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/23_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 23"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/24_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 24"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/25_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 25"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/26_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 26"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/27_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 27"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/28_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 28"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/29_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 29"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/30_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 30"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/31_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 31"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/32_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 32"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/34_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 33"
                },
                {
                  "src": "/blog/level-design/surf_mixedway/35_surf_mixedway.webp",
                  "alt": "surf_mixedway: screenshot 34"
                }
              ]
            }
          ]
        },
        {
          "type": "accordion",
          "title": "surf_lastway",
          "image": "/blog/level-design/surf_lastway/00_surf_lastway_full.webp",
          "meta": [
            "1 video",
            "15 screenshots"
          ],
          "links": [
            {
              "label": "Live player toplist for this map",
              "href": "https://speedrun.eu/maps/surf_lastway/records",
              "kind": "toplist"
            },
            {
              "label": "More details about this map",
              "href": "https://counter-strike-boost.com/map/surf_lastway",
              "kind": "info"
            }
          ],
          "blocks": [
            {
              "type": "video",
              "title": "surf_lastway: video on YouTube",
              "youtube": "pLM_VSHTKt0",
              "source": "Surf Gateway",
              "author": "Me",
              "start": 91,
              "end": 105
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/blog/level-design/surf_lastway/00_surf_lastway_full.webp",
                  "alt": "surf_lastway: overview"
                },
                {
                  "src": "/blog/level-design/surf_lastway/00_surf_lastway_hammer.webp",
                  "alt": "surf_lastway: in the editor"
                },
                {
                  "src": "/blog/level-design/surf_lastway/01_surf_lastway.webp",
                  "alt": "surf_lastway: screenshot 1"
                },
                {
                  "src": "/blog/level-design/surf_lastway/02_surf_lastway.webp",
                  "alt": "surf_lastway: screenshot 2"
                },
                {
                  "src": "/blog/level-design/surf_lastway/03_surf_lastway.webp",
                  "alt": "surf_lastway: screenshot 3"
                },
                {
                  "src": "/blog/level-design/surf_lastway/04_surf_lastway.webp",
                  "alt": "surf_lastway: screenshot 4"
                },
                {
                  "src": "/blog/level-design/surf_lastway/05_surf_lastway.webp",
                  "alt": "surf_lastway: screenshot 5"
                },
                {
                  "src": "/blog/level-design/surf_lastway/06_surf_lastway.webp",
                  "alt": "surf_lastway: screenshot 6"
                },
                {
                  "src": "/blog/level-design/surf_lastway/07_surf_lastway.webp",
                  "alt": "surf_lastway: screenshot 7"
                },
                {
                  "src": "/blog/level-design/surf_lastway/08_surf_lastway.webp",
                  "alt": "surf_lastway: screenshot 8"
                },
                {
                  "src": "/blog/level-design/surf_lastway/09_surf_lastway.webp",
                  "alt": "surf_lastway: screenshot 9"
                },
                {
                  "src": "/blog/level-design/surf_lastway/10_surf_lastway.webp",
                  "alt": "surf_lastway: screenshot 10"
                },
                {
                  "src": "/blog/level-design/surf_lastway/11_surf_lastway.webp",
                  "alt": "surf_lastway: screenshot 11"
                },
                {
                  "src": "/blog/level-design/surf_lastway/12_surf_lastway.webp",
                  "alt": "surf_lastway: screenshot 12"
                },
                {
                  "src": "/blog/level-design/surf_lastway/13_surf_lastway.webp",
                  "alt": "surf_lastway: screenshot 13"
                }
              ]
            }
          ]
        },
        {
          "type": "accordion",
          "title": "surf_simulatedway",
          "image": "/blog/level-design/surf_simulatedway/00_surf_simulatedway_full.webp",
          "meta": [
            "1 video",
            "29 screenshots"
          ],
          "links": [
            {
              "label": "Live player toplist for this map",
              "href": "https://speedrun.eu/maps/surf_simulatedway/records",
              "kind": "toplist"
            },
            {
              "label": "More details about this map",
              "href": "https://counter-strike-boost.com/map/surf_simulatedway",
              "kind": "info"
            }
          ],
          "blocks": [
            {
              "type": "video",
              "title": "surf_simulatedway: video on YouTube",
              "youtube": "iFh29TnLsgs",
              "source": "Surf Gateway",
              "author": "Me",
              "start": 46,
              "end": 78
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/blog/level-design/surf_simulatedway/00_surf_simulatedway_full.webp",
                  "alt": "surf_simulatedway: overview"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/00_surf_simulatedway_hammer.webp",
                  "alt": "surf_simulatedway: in the editor"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/01_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 1"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/02_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 2"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/03_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 3"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/04_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 4"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/05_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 5"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/06_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 6"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/07_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 7"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/08_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 8"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/09_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 9"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/10_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 10"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/11_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 11"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/12_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 12"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/13_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 13"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/14_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 14"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/15_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 15"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/16_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 16"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/17_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 17"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/18_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 18"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/19_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 19"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/20_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 20"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/21_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 21"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/22_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 22"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/23_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 23"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/24_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 24"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/25_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 25"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/26_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 26"
                },
                {
                  "src": "/blog/level-design/surf_simulatedway/27_surf_simulatedway.webp",
                  "alt": "surf_simulatedway: screenshot 27"
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ],
  ui: {
    hero: {
      tagline: "I turn ideas into working {highlight}.",
      highlightWord: "software",
    },
    home: {
      intro: "I build software **end-to-end** — from **backend APIs and databases** to polished **websites, mobile and desktop apps**. I like turning ideas into **fast, reliable, well-designed** products.",
      ecosystem: "Main ecosystem",
      chapters: ["A bit about me","Beyond backend","Away from the keyboard"],
      dayToDay: {
        label: "I enjoy",
        items: ["APIs", "Databases", "Architecture", "Performance", "Real-time", "Integrations", "Security", "CI/CD"],
      },
    },
    links: {
      title: "Links",
      intro: "Everywhere you can find me, in one place.",
      profiles: "Profiles",
      contact: "Get in touch",
    },
    sections: {
      about: { title: "About", headline: "A Little About Me", intro: "I'm a developer who loves building things that **work well** and **feel good** to use. Here's a bit about what I do, how I like to work, and who I am away from the keyboard." },
      experience: { title: "Experience", headline: "Where I've Worked", intro: "The teams I've grown with over the years, what I did there, and some of the **projects** I helped bring to life along the way." },
      projects: { title: "Projects", headline: "Things I've Built", intro: "**Open-source tools** and **side projects** I made, mostly to solve problems I kept running into myself. Feel free to look around or try one out." },
      skills: { title: "Skills", headline: "What I Work With", intro: "The **languages**, **frameworks** and **tools** I reach for every day, from the backend all the way to deployment." },
      blog: { title: "Blog" },
      contact: { title: "What's Next?" },
    },
    contactModal: {
      title: "Send a message",
      description: "Leave your details and message — I'll get back to you by email.",
      nameLabel: "Name",
      emailLabel: "Your email",
      messageLabel: "Message",
      namePlaceholder: "What should I call you?",
      emailPlaceholder: "Where can I reach you?",
      messagePlaceholder: "Have something in mind or just want to say hi? I'd love to hear from you...",
      quoteLabel: "Quote",
      removeQuote: "Remove the quote",
      quoteReplyPlaceholder: "What would you like to say about it?",
      attachLabel: "Attachments (optional)",
      dropHint: "Drag files here or click to browse",
      dropActive: "Drop files to attach",
      filesTooLarge: "Files can total {max} at most, up to {count} files.",
      removeFile: "Remove file",
      send: "Send message",
      sending: "Sending…",
      successTitle: "Message sent",
      successBody: "Thanks for reaching out — I'll reply as soon as I can.",
      error: "Couldn't send your message. Please try again in a moment.",
      waitFast: "That was too quick. Please wait {time} and try again.",
      waitPause: "You can send one message every {seconds} seconds. Please wait {time}. You can send again at {clock}.",
      waitLimit: "You can send up to {count} messages an hour, and you have reached that limit. Please wait {time}. You can send again at {clock}.",
      waitServer: "This internet connection can send up to {count} messages an hour, and that limit is reached. Please wait {time}. You can send again at {clock}.",
      tooMany: "This internet connection can send up to {count} messages an hour, and that limit is reached. Please try again a bit later.",
      limits: "You can send up to {count} messages an hour, at least {seconds} seconds apart. Each can have up to {chars} characters.",
      limitsSent: "You can send up to {count} messages an hour ({sent} sent so far, {left} left), at least {seconds} seconds apart. Each can have up to {chars} characters.",
      sentAll: "You've used all {count} messages for this hour. You can send again at {clock}.",
      needName: "Please enter your name.",
      needEmail: "Please enter a valid email address.",
      needMessage: "Please write a message.",
      emailInstead: "Or email me directly",
      mailTitle: "Your email app is opening",
      mailBody: "The message is ready to send from your email app. If nothing opened, write to {email} directly.",
      mailSend: "Open in email app",
      close: "Close",
    },
    skillGroups: {
      backend: "Backend",
      tools: "Tools",
    },
    skillsLearning: "Currently learning",
    experienceLabels: { currentlyAt: "Currently at", now: "now", results: "Key contributions", publicProjects: "Selected public projects I worked on", stack: "Tools and skills used here, among others" },
    contact: {
      headlineLead: "Let's build",
      headlineAccent: "something good.",
      body: "I'm currently open to **new opportunities** and **interesting projects**.",
      status: "Open to new work",
      openTo: ["Full-time","Freelance","Remote"],
      send: "Send a message",
      copy: "Copy email",
      copied: "Copied",
      writeNote: "Whether you have a question or just want to say hi — my inbox is always open.",
      resumeNote: "A quick look at my professional journey so far.",
    },
    nav: {
      toggleMenu: "Toggle menu",
      menu: "Menu",
      primary: "Sections",
    },
    blogList: {
      readArticle: "Read article",
      backToWriting: "Back to Blog",
      videoSource: { label: "Source", value: "{name}'s YouTube channel" },
      videoTimecode: { label: "Timecode", value: "{range}" },
      videoAuthor: { label: "Author", value: "{name}" },
      prev: "Previous article",
      next: "Next article",
      headline: "A Bit of Everything",
      intro: "**No particular theme**, **no publishing schedule**. Just things I **enjoy**, things I'm **curious about**, and whatever else I'd like to **write about**.",
      articles: "Articles",
      filterLabel: "Filter by tag",
      view: "View",
      listView: "List",
      gridView: "Grid",
      pagination: "Pages",
      page: "Page",
      prevPage: "Previous page",
      nextPage: "Next page",
      notFoundTitle: "Article not found",
      notFoundBody: "That article doesn't exist, or the link is out of date.",
    },
    backToTop: "Back to top",
    resumeView: {
      back: "Back",
      fallback: "Your browser can't display PDFs inline.",
      open: "Open in new tab",
      download: "Download",
      print: "Print",
      page: "Page",
    },
    labels: {
      email: "Email",
      resume: "Resume",
      reportBug: "Report a bug",
      viewSource: "View source on GitHub",
      socialMedia: "Social media",
      projectLinks: "Project",
      language: "Language",
      toggleTheme: "Toggle theme ({shortcut})",
      settings: "Settings",
      message: "Message",
      appearance: "Appearance",
      palette: "Colour scheme",
      style: "Theme",
      close: "Close",
      home: "Home",
      modeLight: "light",
      modeDark: "dark",
      motion: "Animations: {level}",
      repository: "{title} repository",
      liveDemo: "{title} live demo",
      download: "{title} download",
      downloadButton: "Download",
      liveDemoButton: "Live demo",
      stars: "GitHub stars: how many people starred this repository",
      statusData: "Data from GitHub, refreshed every hour",
      statusBranch: "Branch: the repository's main branch on GitHub",
      downloads: "Downloads: how many times the release files were downloaded",
    },
    notFound: {
      eyebrow: "Error",
      title: "Page not found",
      message: "Sorry, we couldn't find {path}.",
      back: "Let's take you back to the {home}.",
      home: "home page",
    },
    contextMenu: {
      copyPageLink: "Copy page link",
      pageLinkCopied: "Page link copied to clipboard",
      downloadResume: "Download Resume",
      viewSourceOnGithub: "View source on GitHub",
      reportBug: "Report a bug",
      openInNewTab: "Open in new tab",
      copyLinkAddress: "Copy link address",
      linkAddressCopied: "Link address copied",
      viewImage: "View image",
      viewVideo: "View video",
      saveImage: "Save image",
      saveVideo: "Save video",
      copySelection: "Copy selected text",
      selectionCopied: "Text copied",
      searchGoogle: "Search on Google",
      quoteInMessage: "Quote in a message",
    },
    projectDetail: {
      overviewTab: "Overview",
      caseTab: "Case study",
      back: "Back to projects",
      problemLabel: "The problem",
      approachLabel: "The approach",
      stackLabel: "Stack",
      outcomeLabel: "Outcome",
      viewRepo: "View repository",
      viewLive: "View live",
      viewDownload: "Download",
      notFoundTitle: "Project not found",
      notFoundBody: "That case study doesn't exist, or the link is out of date.",
      backHome: "Back to home",
      prev: "Previous project",
      next: "Next project",
      copyLink: "Copy link",
      linkCopied: "Link copied",
    },
    projectList: {
      filterLabel: "Filter projects by tag",
      filterAll: "all",
      moreTitle: "More on GitHub",
      moreBody: "Smaller experiments and everything else I build live in my repositories.",
      moreCta: "Browse all repositories",
      matchLabel: "Tag matching",
      matchAny: "Any tag",
      matchAll: "All tags",
      matchAnyHint: "Show projects that have at least one of the selected tags",
      matchAllHint: "Show only projects that have every selected tag",
      noMatch: "No project has all of these tags.",
    },
  },
};

export default en;
