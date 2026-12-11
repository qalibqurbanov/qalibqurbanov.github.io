import type { Content } from "@/types/content";

import { crocusoftFacts } from "../../shared";

const experience: Content["experience"] = [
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
];

export default experience;
