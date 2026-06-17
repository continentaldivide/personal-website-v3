import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

/*
  Global MDX components — required by @next/mdx with the App Router.
  These style the rendered Journal post body so it extends the site's
  editorial type system (Spectral serif body, warm ink, blue accent links).
*/
const components: MDXComponents = {
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className="font-serif text-ink text-[28px] leading-tight tracking-[-0.02em] mt-12 mb-4"
      {...props}
    />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className="font-serif text-ink text-[22px] leading-snug tracking-[-0.01em] mt-10 mb-3"
      {...props}
    />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p
      className="font-serif text-ink text-[18px] leading-[1.7] my-5"
      {...props}
    />
  ),
  a: ({ href = "", ...props }: ComponentPropsWithoutRef<"a">) => {
    const external = /^https?:\/\//.test(href);
    return (
      <Link
        href={href}
        className="text-accent underline decoration-rule-strong underline-offset-4 transition-colors hover:decoration-accent"
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      />
    );
  },
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className="font-serif text-ink text-[18px] leading-[1.7] my-5 list-disc pl-6 space-y-2 marker:text-muted"
      {...props}
    />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className="font-serif text-ink text-[18px] leading-[1.7] my-5 list-decimal pl-6 space-y-2 marker:text-muted"
      {...props}
    />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="my-6 border-l-[3px] border-accent bg-surface rounded-r-2xl py-4 px-6 font-serif italic text-muted text-[17px] leading-[1.6]"
      {...props}
    />
  ),
  code: (props: ComponentPropsWithoutRef<"code">) => (
    <code
      className="font-mono text-[0.85em] text-ink bg-surface rounded px-1.5 py-0.5"
      {...props}
    />
  ),
  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <pre
      className="my-6 overflow-x-auto rounded-lg border border-rule bg-surface p-4 text-[14px] leading-[1.6] [&_code]:bg-transparent [&_code]:p-0"
      {...props}
    />
  ),
  hr: () => <hr className="my-10 border-0 border-t border-rule" />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
