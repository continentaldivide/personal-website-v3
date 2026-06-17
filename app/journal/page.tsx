import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { PageTitle, Tags } from "@/components/ui";
import { getAllPosts } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Journal",
  description: "stuff I wrote",
};

export default function JournalPage() {
  const posts = getAllPosts();

  return (
    <Container className="py-10">
      <PageTitle sub="subtitle NYI">stuff I wrote</PageTitle>
      {posts.map((p) => (
        <article
          key={p.slug}
          className="grid items-baseline gap-3 border-b border-rule py-[22px] md:grid-cols-[150px_1fr] md:gap-[30px]"
        >
          <div className="font-serif text-[15px] italic text-teal">
            {p.dateLabel}
          </div>
          <div>
            <h2 className="m-0 mb-[7px] font-serif text-[25px] font-normal leading-[1.12] tracking-[-0.02em]">
              <Link
                href={`/journal/${p.slug}`}
                className="text-ink transition-colors hover:text-accent"
              >
                {p.title}
              </Link>
            </h2>
            <p className="m-0 mb-2.5 max-w-[720px] font-serif text-[15px] leading-[1.5] text-muted">
              {p.excerpt}
            </p>
            <Tags tags={p.tags} />
          </div>
        </article>
      ))}
    </Container>
  );
}
