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
  tags: string[];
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
    note: "NYI",
  },
  {
    id: "things-you-should-never-do",
    title: "Things You Should Never Do, Part I",
    author: "Joel Spolsky",
    source: "joelonsoftware.com",
    href: "https://www.joelonsoftware.com/2000/04/06/things-you-should-never-do-part-i/",
    year: "2000",
    added: "2023-11-15",
    tags: ["software"],
    note: "NYI",
  },
];
