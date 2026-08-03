import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

// Journal posts live as MDX files in content/journal/<slug>.mdx.
// Frontmatter supplies the metadata; the body is rendered by the [slug] route
// via @next/mdx. This module reads only the frontmatter (for list pages, the
// RSS feed, sitemap, etc.) — it never compiles MDX, so it stays fast.

const JOURNAL_DIR = path.join(process.cwd(), "content", "journal");

export interface PostMeta {
  slug: string;
  title: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  /** Human label, e.g. "Mar 18, 2026". */
  dateLabel: string;
  tags: string[];
  description: string;
}

function formatDate(date: string): string {
  // Parse as UTC to avoid timezone-dependent off-by-one days.
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function readPost(slug: string): PostMeta {
  const raw = fs.readFileSync(path.join(JOURNAL_DIR, `${slug}.mdx`), "utf8");
  const { data } = matter(raw);
  return {
    slug,
    title: String(data.title ?? slug),
    date: String(data.date ?? ""),
    dateLabel: data.date ? formatDate(String(data.date)) : "",
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    description: String(data.description ?? ""),
  };
}

/** All posts, newest first. */
export function getAllPosts(): PostMeta[] {
  const slugs = fs
    .readdirSync(JOURNAL_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));

  return slugs.map(readPost).sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** Metadata for a single post, or undefined if it doesn't exist. */
export function getPost(slug: string): PostMeta | undefined {
  const file = path.join(JOURNAL_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return undefined;
  return readPost(slug);
}

export function getPostSlugs(): string[] {
  return getAllPosts().map((p) => p.slug);
}
