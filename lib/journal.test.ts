import { describe, it, expect, beforeEach, vi } from "vitest";

// In-memory file store, keyed by basename (e.g. "foo.mdx"). Hoisted so the
// vi.mock factory below can reference it. Tests populate it in beforeEach.
const { files } = vi.hoisted(() => ({ files: {} as Record<string, string> }));

const basename = (p: string) => p.split(/[\\/]/).pop() ?? p;

vi.mock("node:fs", () => ({
  default: {
    readdirSync: () => Object.keys(files),
    readFileSync: (p: string) => {
      const name = basename(p);
      if (!(name in files)) throw new Error(`ENOENT: ${p}`);
      return files[name];
    },
    existsSync: (p: string) => basename(p) in files,
  },
}));

import { getAllPosts, getPost, getPostSlugs } from "./journal";

/** Build an MDX file body with the given frontmatter. */
function mdx(data: Record<string, unknown>, body = "Body text."): string {
  const yaml = Object.entries(data)
    .map(([k, v]) => `${k}: ${JSON.stringify(v)}`)
    .join("\n");
  return `---\n${yaml}\n---\n${body}\n`;
}

beforeEach(() => {
  for (const key of Object.keys(files)) delete files[key];
});

describe("getAllPosts", () => {
  it("returns posts sorted newest-first by date", () => {
    files["old.mdx"] = mdx({ title: "Old", date: "2022-01-01" });
    files["new.mdx"] = mdx({ title: "New", date: "2024-12-31" });
    files["mid.mdx"] = mdx({ title: "Mid", date: "2023-06-15" });

    expect(getAllPosts().map((p) => p.slug)).toEqual(["new", "mid", "old"]);
  });

  it("ignores non-mdx files in the directory", () => {
    files["post.mdx"] = mdx({ title: "Post", date: "2024-01-01" });
    files[".DS_Store"] = "junk";
    files["notes.txt"] = "not a post";

    expect(getAllPosts().map((p) => p.slug)).toEqual(["post"]);
  });

  it("formats dateLabel correctly regardless of local timezone", () => {
    // vitest.config.ts pins TZ to UTC+14; a naive local-time parse would shift
    // this to the previous day. The UTC parse keeps it on Aug 8.
    files["p.mdx"] = mdx({ title: "P", date: "2023-08-08" });

    expect(getAllPosts()[0].dateLabel).toBe("Aug 8, 2023");
  });

  it("falls back to the slug when title is missing", () => {
    files["untitled.mdx"] = mdx({ date: "2024-01-01" });

    expect(getAllPosts()[0].title).toBe("untitled");
  });

  it("leaves date and dateLabel empty when date is missing", () => {
    files["nodate.mdx"] = mdx({ title: "No Date" });
    const post = getAllPosts()[0];

    expect(post.date).toBe("");
    expect(post.dateLabel).toBe("");
  });

  it("defaults tags and description to safe values when absent", () => {
    files["bare.mdx"] = mdx({ title: "Bare", date: "2024-01-01" });
    const post = getAllPosts()[0];

    expect(post.tags).toEqual([]);
    expect(post.description).toBe("");
  });

  it("coerces frontmatter tags to an array of strings", () => {
    files["tagged.mdx"] = mdx({ title: "T", date: "2024-01-01", tags: ["a", "b"] });

    expect(getAllPosts()[0].tags).toEqual(["a", "b"]);
  });
});

describe("getPost", () => {
  it("returns metadata for an existing slug", () => {
    files["exists.mdx"] = mdx({ title: "Exists", date: "2024-03-04" });

    expect(getPost("exists")).toMatchObject({
      slug: "exists",
      title: "Exists",
      date: "2024-03-04",
    });
  });

  it("returns undefined for a missing slug", () => {
    expect(getPost("ghost")).toBeUndefined();
  });
});

describe("getPostSlugs", () => {
  it("returns slugs newest-first", () => {
    files["a.mdx"] = mdx({ title: "A", date: "2020-01-01" });
    files["b.mdx"] = mdx({ title: "B", date: "2025-01-01" });

    expect(getPostSlugs()).toEqual(["b", "a"]);
  });
});
