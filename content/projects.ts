export interface ProjectLinks {
  /** Live site URL (opens in a new tab). */
  live?: string;
  /** Source repository URL (opens in a new tab). */
  github?: string;
  /** Links to a Journal post by slug. */
  journal?: { slug: string };
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  year: string;
  /** e.g. "Live · 1K DAU", "Internal". */
  status: string;
  stack: string[];
  summary: string;
  links?: ProjectLinks;
}

export const projects: Project[] = [
  {
    id: "blunder-client",
    name: "Blunder Client",
    tagline: "Browser-based Thunder Client replacement.",
    year: "2026",
    status: "Live",
    stack: ["React", "TypeScript", "Next.js", "Tailwind", "Claude"],
    links: {
      live: "https://blunder-client.vercel.app/",
      github: "https://github.com/continentaldivide/blunder-client",
      journal: {
        slug: "learning-how-to-vibe-code",
      },
    },
    summary: "This spring I discovered that Thunder Client's 'free' version is no longer free for WSL users. All the big boy API apps were way more tool than I needed. So when I sat down to write my own, I wondered what I could learn and how much time I could save by asking Claude to build it for me. The actual app isn't much more than a glorified fetch wrapper, but the process of prompting, iterating, and debugging with Claude was a fascinating exercise in prompt engineering and AI-assisted development.",
  },
  {
    id: "remix-checklist",
    name: "Remix Checklist",
    tagline: "Collection tracking for World of Warcraft: Remix.",
    year: "2024",
    status: "Live · 1K DAU",
    stack: ["React", "TypeScript", "Next.js", "Tailwind"],
    links: {
      live: "https://remixchecklist.com",
      github: "https://github.com/continentaldivide/remix-checklist",
      journal: {
        slug: "remix-checklist-postmortem",
      },
    },
    summary:
      "An interactive, mobile-first checklist for every collectible in World of Warcraft's Mists of Pandaria: Remix event. The event's start date handed me a real deadline for once, which forced me to ship at MVP instead of polishing forever. It drew ~3,400 visitors on day one and a steady thousand a day through the event — plus an unexpected opportunity to practice project management when contributors turned up to open PRs against a repo I'd assumed no one would visit.",
  },
  {
    id: "destiny-status",
    name: "Destiny Status",
    tagline: "Character lookup for Destiny 2.",
    year: "2023",
    status: "Live",
    stack: [
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind",
      "Bungie API",
      "IndexedDB",
    ],
    links: {
      live: "https://destinystatus.net",
      github: "https://github.com/continentaldivide/destiny-status",
      journal: {
        slug: "destiny-status-postmortem",
      },
    },
    summary:
      "This one-page app offering a quick look at a Destiny character's loadout and power level is an homage to the original (Destiny 1) Destiny Status which had been offline for years. Working with Bungie's API is empowering and terrifying -- they give developers an overwhelming amount of tools for making stuff. Learned a ton about React, API design, and fetching data from a local browser database (IndexedDB) in the process.",
  },
  {
    id: "sobet",
    name: "SoBet Test Suite",
    tagline: "Internship · Laravel unit testing suite.",
    year: "2024",
    status: "Internal",
    stack: ["PHP", "PHPUnit", "Laravel", "MySQL"],
    links: {
      journal: {
        slug: "sobet-postmortem",
      },
    },
    summary: "Coming soon.",
  },
];
