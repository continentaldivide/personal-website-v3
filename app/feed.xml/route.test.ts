import { describe, it, expect, vi } from "vitest";

// Feed the route a fixed post set so assertions don't track real content.
vi.mock("@/lib/journal", () => ({
  getAllPosts: () => [
    {
      slug: "first",
      title: `Tom & Jerry <3 "quotes" 'apos'`,
      date: "2024-01-02",
      dateLabel: "",
      tags: [],
      description: "M&M's are <b>great</b>",
    },
    {
      slug: "second",
      title: "Second Post",
      date: "2023-05-06",
      dateLabel: "",
      tags: [],
      description: "",
    },
  ],
}));

import { GET } from "./route";
import { site } from "@/content/site";

async function feed(): Promise<string> {
  return (await GET()).text();
}

describe("RSS feed route", () => {
  it("serves an RSS content type", async () => {
    const res = GET();
    expect(res.headers.get("Content-Type")).toBe(
      "application/rss+xml; charset=utf-8",
    );
  });

  it("escapes all five XML special characters in titles", async () => {
    const xml = await feed();
    expect(xml).toContain(
      "<title>Tom &amp; Jerry &lt;3 &quot;quotes&quot; &apos;apos&apos;</title>",
    );
    // No raw special characters leaked into the escaped title.
    expect(xml).not.toContain("Tom & Jerry");
    expect(xml).not.toContain("<3");
  });

  it("escapes special characters in descriptions", async () => {
    expect(await feed()).toContain(
      "<description>M&amp;M&apos;s are &lt;b&gt;great&lt;/b&gt;</description>",
    );
  });

  it("emits one <item> per post", async () => {
    expect((await feed()).match(/<item>/g)).toHaveLength(2);
  });

  it("builds link and guid from the site url and slug", async () => {
    const xml = await feed();
    expect(xml).toContain(`<link>${site.url}/journal/first</link>`);
    expect(xml).toContain(
      `<guid isPermaLink="true">${site.url}/journal/first</guid>`,
    );
  });

  it("formats pubDate as an RFC-822 UTC string", async () => {
    expect(await feed()).toContain(
      "<pubDate>Tue, 02 Jan 2024 00:00:00 GMT</pubDate>",
    );
  });

  it("uses the site name in the channel title", async () => {
    expect(await feed()).toContain(`<title>${site.name} — Journal</title>`);
  });
});
