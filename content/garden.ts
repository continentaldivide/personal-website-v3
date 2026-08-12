// Garden page content — a curated reading list. Each entry pairs a citation
// with Andrew's own note (the centerpiece). Add an entry = append below.
// The page groups entries by the year they were `added` (newest first).

export interface GardenEntry {
  id: string;
  title: string;
  author: string;
  source: string;
  /** URL of the original piece (opens in a new tab). */
  href: string;
  /** Year the original was published. */
  year: string;
  /** Date filed, YYYY-MM-DD. Drives year grouping and ordering. */
  added: string;
  tags?: string[];
  note: string;
}

export const garden: GardenEntry[] = [
  {
    id: "grug-brained",
    title: "The Grug Brained Developer",
    author: "Carson Gross",
    source: "grugbrain.dev",
    href: "https://grugbrain.dev/",
    year: "2022",
    added: "2023-03-02",
    tags: ["philosophy", "humor"],
    note: "When I discovered this page, I was new enough to software development that a lot of the advice/wisdom I was discovering was still a little too abstract for me (e.g., Sandi Metz's 'Duplication is cheaper than the wrong abstraction': https://sandimetz.com/blog/2016/1/20/the-wrong-abstraction). I think one of the brilliant elements of Carson Gross's pearls of wisdom -- aside from the extremely funny presentation -- is that the caveman motif requires the advice to be pared down to an atomic level that any dev can digest. I didn't need to have worked on complex software or even been in the situations Grug describes for these ideas to make sense to me.",
  },
  {
    id: "things-you-should-never-do",
    title: "Things You Should Never Do, Part I",
    author: "Joel Spolsky",
    source: "joelonsoftware.com",
    href: "https://www.joelonsoftware.com/2000/04/06/things-you-should-never-do-part-i/",
    year: "2000",
    added: "2023-06-12",
    tags: ["software"],
    note: "Coming soon.",
  },
  {
    id: "home-cooked-app",
    title: "An app can be a home cooked meal",
    author: "Robin Sloan",
    source: "robinsloan.com",
    href: "https://www.robinsloan.com/notes/home-cooked-app/",
    year: "2020",
    added: "2024-10-22",
    tags: ["software"],
    note: "By the time I found this one, I had spent a fair amount of time chewing on whether programmers 'should' engage in programming as a free-time hobby -- but I had never considered the place of software in the domestic sphere as a gift of service to one's family or community. This was a huge revelation!",
  },
  {
    id: "meeting-people",
    title: "Meeting People",
    author: "Will Larson",
    source: "lethain.com",
    href: "https://lethain.com/meeting-people/",
    year: "2019",
    added: "2023-11-15",
    tags: ["software", "networking"],
    note: "I'm intensely allergic to the (necessarily?) transactional nature of the LinkedIn-verse, and by association,  deeply suspicious of 'networking.' This article about networking from Will Larson's blog -- a gold mine of career-focused engineering advice -- forced me to reconsider that suspicion and reimagine networking as 'maintaining the group of folks you can learn with along the way.'",
  },
  {
    id: "left-pad",
    title:
      "How one programmer broke the internet by deleting a tiny piece of code",
    author: "Keith Collins",
    source: "qz.com",
    href: "https://qz.com/646467/how-one-programmer-broke-the-internet-by-deleting-a-tiny-piece-of-code",
    year: "2016",
    added: "2018-11-15",
    tags: ["software", "NPM", "dependencies"],
    note: "Coming soon.",
  },
  {
    id: "a-social-filesystem",
    title: "A Social Filesystem",
    author: "Dan Abramov",
    source: "overreacted.io",
    href: "https://overreacted.io/a-social-filesystem/",
    year: "2026",
    added: "2026-08-12",
    tags: ["fediverse", "AT protocol"],
    note: "I hadn't thought much about how the fediverse works until stumbling across this post. Dan has an incredible gift for explaining each design choice of a complex system in a step-by-step way. Centering files as the source of truth that federated apps respond to like software helped me understand the AT protocol and the fediverse in a way that I hadn't before.",
  },
  {
    id: "maximizing-success-in-engineering-interviews",
    title: "Maximizing Success in Engineering Interviews",
    author: "Lauren Tan",
    source: "no.lol",
    href: "https://www.no.lol/2019-03-25-maximizing-success-in-engineering-interviews/",
    year: "2019",
    added: "2025-02-24",
    tags: ["interviews", "career"],
    note: "Engineering interviews are intimidating and stressful. Lauren's advice in this post is some of the most practical and actionable I've seen. A must-read for engineers at any stage of their career.",
  },
];
