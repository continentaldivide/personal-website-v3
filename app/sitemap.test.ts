import { describe, it, expect, vi } from "vitest";

// Fixed post set so assertions don't track real content.
vi.mock("@/lib/journal", () => ({
  getAllPosts: () => [
    { slug: "first", title: "First", date: "2024-01-02", dateLabel: "", tags: [], description: "" },
    { slug: "second", title: "Second", date: "2023-05-06", dateLabel: "", tags: [], description: "" },
  ],
}));

import sitemap from "./sitemap";
import { site } from "@/content/site";

describe("sitemap", () => {
  it("includes every top-level route", () => {
    const urls = new Set(sitemap().map((e) => e.url));
    for (const p of ["", "/work", "/journal", "/garden"]) {
      expect(urls).toContain(`${site.url}${p}`);
    }
  });

  it("emits a real /journal/<slug> URL for each post", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain(`${site.url}/journal/first`);
    expect(urls).toContain(`${site.url}/journal/second`);
  });

  it("has one entry per post plus the four static routes", () => {
    expect(sitemap()).toHaveLength(4 + 2);
  });

  it("gives every entry a well-formed absolute url under the site origin", () => {
    for (const entry of sitemap()) {
      const url = new URL(entry.url);
      expect(url.origin).toBe(new URL(site.url).origin);
    }
  });
});
