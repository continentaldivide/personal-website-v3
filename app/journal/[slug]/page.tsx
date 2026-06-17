import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/container";
import { Tags } from "@/components/ui";
import { getPost, getPostSlugs } from "@/lib/journal";

// Only prerender posts that exist; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function JournalPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  // Compiled MDX body. Frontmatter is stripped by remark-frontmatter.
  const { default: Post } = await import(`@/content/journal/${slug}.mdx`);

  return (
    <Container className="py-12 md:py-16">
      <article className="mx-auto max-w-[680px]">
        <Link
          href="/journal"
          className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
        >
          ← Journal
        </Link>

        <header className="mt-8 border-b border-rule pb-8">
          <div className="mb-3 font-serif text-[15px] italic text-teal">
            {post.dateLabel}
          </div>
          <h1 className="m-0 font-serif text-[40px] font-normal leading-[1.08] tracking-[-0.02em] text-ink md:text-[46px]">
            {post.title}
          </h1>
          <div className="mt-5">
            <Tags tags={post.tags} />
          </div>
        </header>

        <div className="mt-2">
          <Post />
        </div>
      </article>
    </Container>
  );
}
