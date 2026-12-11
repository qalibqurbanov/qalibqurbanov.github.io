import avatarUrl from "@/assets/avatar.webp";
import type { BlogPost } from "@/types/content";

const post: BlogPost = {
  "slug": "building-this-website",
  "title": "Hi, nice to see you here",
  "excerpt": "A quick hello, the story behind this site, and what you can expect to find here.",
  "tags": ["Programming"],
  "cover": {
    "src": avatarUrl,
    "alt": "Photo of Galib Gurbanov"
  },
  "body": [
    {
      "type": "p",
      "text": "This website is my own little home on the internet, where I show what I work on, share a bit about myself, and write about whatever is on my mind. Here is a quick hello, the story behind it, and what you can expect to find here."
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
};

export default post;
