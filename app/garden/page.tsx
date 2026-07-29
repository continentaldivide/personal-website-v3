import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { Label, PageTitle, Tags } from "@/components/ui";
import { garden, type GardenEntry } from "@/content/garden";

export const metadata: Metadata = {
  title: "Garden",
  description: "stuff I read",
};

// Group entries by the year they were filed, newest-first. Sorts defensively
// so entries can be appended in any order in content/garden.ts.
function groupByYear(
  entries: GardenEntry[],
): { year: string; entries: GardenEntry[] }[] {
  const sorted = [...entries].sort((a, b) => b.added.localeCompare(a.added));
  const groups: { year: string; entries: GardenEntry[] }[] = [];
  for (const entry of sorted) {
    const year = entry.added.slice(0, 4);
    const last = groups.at(-1);
    if (last?.year === year) last.entries.push(entry);
    else groups.push({ year, entries: [entry] });
  }
  return groups;
}

export default function GardenPage() {
  const groups = groupByYear(garden);

  return (
    <Container className="py-10">
      <PageTitle sub="subtitle NYI">stuff I read</PageTitle>

      {groups.map((group) => (
        <div key={group.year}>
          <div className="flex items-center gap-3.5 pt-[18px] pb-2.5">
            <div className="font-serif text-[18px] italic text-teal">
              {group.year}
            </div>
            <div className="h-px flex-1 bg-rule" />
          </div>

          {group.entries.map((g) => (
            <div
              key={g.id}
              className="grid items-start gap-8 border-b border-rule py-[34px] md:grid-cols-[1fr_1.3fr] md:gap-11"
            >
              <div className="pt-1.5">
                <Label className="text-muted">
                  Filed {g.added} · From {g.year}
                </Label>
                <h3 className="m-0 mb-1.5 mt-2.5 font-serif text-[25px] font-medium leading-[1.18] text-ink">
                  <Link
                    href={g.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent underline decoration-accent/40 decoration-1 underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    {g.title}
                  </Link>
                </h3>
                <div className="font-serif text-[15px] italic text-muted">
                  {g.author} · {g.source}
                </div>
                <div className="mt-4">
                  <Tags tags={g.tags} />
                </div>
              </div>

              <div className="rounded-2xl border border-rule border-l-[3px] border-l-accent bg-surface px-7 py-[22px]">
                <Label className="mb-3 text-accent">My note</Label>
                <p className="m-0 font-serif text-[16.5px] leading-[1.65] text-ink">
                  {g.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      ))}
    </Container>
  );
}
