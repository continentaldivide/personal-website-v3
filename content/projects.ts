export interface ProjectLinks {
  /** Live site URL (opens in a new tab). */
  live?: string;
  /** Source repository URL (opens in a new tab). */
  github?: string;
  /** Links to a Journal post by slug. */
  journal?: { slug: string; title: string };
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
        title: "Thoughts on Remix Checklist",
      },
    },
    summary: "Description NYI",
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
    },
    summary: "Description NYI",
  },
  {
    id: "sobet",
    name: "SoBet Test Suite",
    tagline: "Internship · Laravel unit testing suite.",
    year: "2024",
    status: "Internal",
    stack: ["Playwright", "TypeScript", "CI"],
    links: {
      journal: {
        slug: "sobet-postmortem",
        title: "Twelve weeks as a testing intern",
      },
    },
    summary: "Description NYI",
  },
];
