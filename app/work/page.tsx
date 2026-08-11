import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { Label, PageTitle, StackChips } from "@/components/ui";
import { projects, type ProjectLinks } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "stuff I made",
};

function ProjectLinkRow({
  project,
  links,
}: {
  project: string;
  links?: ProjectLinks;
}) {
  if (!links) return null;
  return (
    <div className="mt-[18px] flex flex-wrap items-center gap-[22px] font-serif text-[16px]">
      {links.live && (
        <Link
          href={links.live}
          target="_blank"
          rel="noopener noreferrer"
          className="border-b border-teal pb-0.5 text-teal"
          data-umami-event="Project link"
          data-umami-event-type="live"
          data-umami-event-project={project}
        >
          Visit live ↗
        </Link>
      )}
      {links.github && (
        <Link
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="border-b border-rule pb-0.5 text-ink transition-colors hover:border-ink"
          data-umami-event="Project link"
          data-umami-event-type="source"
          data-umami-event-project={project}
        >
          View source ↗
        </Link>
      )}
      {links.journal && (
        <Link
          href={`/journal/${links.journal.slug}`}
          className="border-b border-rule pb-0.5 text-accent transition-colors hover:border-accent"
          data-umami-event="Project link"
          data-umami-event-type="journal"
          data-umami-event-project={project}
        >
          Read the build notes →
        </Link>
      )}
    </div>
  );
}

export default function WorkPage() {
  return (
    <Container className="py-10">
      <PageTitle>stuff I made</PageTitle>
      {projects.map((p) => (
        <div
          key={p.id}
          className="grid items-start gap-6 border-b border-rule py-[30px] md:grid-cols-[1.1fr_minmax(0,2fr)] md:gap-10"
        >
          <div>
            <Label className="mb-2.5 text-teal">
              {p.year} · {p.status}
            </Label>
            <h2 className="m-0 mb-2 font-serif text-[32px] font-normal leading-[1.04] tracking-[-0.02em] text-ink">
              {p.name}
            </h2>
            <div className="font-serif text-[15px] italic leading-[1.4] text-muted">
              {p.tagline}
            </div>
          </div>
          <div>
            <p className="m-0 mb-3.5 font-serif text-[15px] leading-[1.6] text-ink">
              {p.summary}
            </p>
            <StackChips stack={p.stack} />
            <ProjectLinkRow project={p.id} links={p.links} />
          </div>
        </div>
      ))}
    </Container>
  );
}
