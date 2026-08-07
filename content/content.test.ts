import { describe, it, expect } from "vitest";
import { projects } from "./projects";
import { garden } from "./garden";
import { site } from "./site";
import { getPostSlugs } from "@/lib/journal";

/** True only for a real, in-range YYYY-MM-DD calendar date. */
function isIsoDate(s: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(`${s}T00:00:00Z`));
}

const unique = <T>(xs: T[]) => new Set(xs).size === xs.length;

describe("projects content", () => {
  it("has unique ids", () => {
    expect(unique(projects.map((p) => p.id))).toBe(true);
  });

  it("only references journal slugs that exist", () => {
    const slugs = new Set(getPostSlugs());
    const refs = projects
      .map((p) => p.links?.journal?.slug)
      .filter((s): s is string => Boolean(s));

    expect(refs.length).toBeGreaterThan(0);
    for (const ref of refs) expect(slugs).toContain(ref);
  });

  it("has a four-digit year for every project", () => {
    for (const p of projects) expect(p.year).toMatch(/^\d{4}$/);
  });
});

describe("garden content", () => {
  it("has unique ids", () => {
    expect(unique(garden.map((g) => g.id))).toBe(true);
  });

  it("has a valid 'added' date for every entry", () => {
    for (const g of garden) {
      expect(isIsoDate(g.added), `${g.id} added=${g.added}`).toBe(true);
    }
  });

  it("has a four-digit publication year for every entry", () => {
    for (const g of garden) expect(g.year).toMatch(/^\d{4}$/);
  });
});

describe("site content", () => {
  it("has a valid absolute https url", () => {
    const url = new URL(site.url);
    expect(url.protocol).toBe("https:");
  });

  it("has at least one contact link", () => {
    expect(site.contacts.length).toBeGreaterThan(0);
  });

  it("gives every non-email contact an absolute href", () => {
    for (const c of site.contacts) {
      if (c.kind !== "email") expect(() => new URL(c.href)).not.toThrow();
    }
  });
});
