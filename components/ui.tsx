import type { ReactNode } from "react";

// Small uppercase sans label (year · status, "MY NOTE", citation lines).
export function Label({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`font-sans text-[11px] font-semibold uppercase tracking-[0.16em] ${className}`}
    >
      {children}
    </div>
  );
}

// Centered page title with the 2px ruleStrong underline, plus optional
// italic sub-line (used on the Garden page).
export function PageTitle({
  children,
  sub,
}: {
  children: ReactNode;
  sub?: string;
}) {
  return (
    <div className="border-b-2 border-rule-strong pb-7 text-center">
      <h1 className="m-0 font-serif text-[34px] font-normal leading-[0.95] tracking-[-0.03em] text-ink md:text-[58px]">
        {children}
      </h1>
      {sub && (
        <p className="mt-3 mb-0 font-serif text-[15px] italic text-muted md:text-[17px]">
          {sub}
        </p>
      )}
    </div>
  );
}

// Hashtag-style tags used on Journal and Garden rows.
export function Tags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-3">
      {[...new Set(tags)].map((t) => (
        <span
          key={t}
          className="font-sans text-[10.5px] uppercase tracking-[0.06em] text-muted"
        >
          #{t}
        </span>
      ))}
    </div>
  );
}

// Pill chips used for a project's tech stack on the Work page.
export function StackChips({ stack }: { stack: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {[...new Set(stack)].map((s) => (
        <span
          key={s}
          className="rounded-full border border-rule px-2.5 py-[3px] font-sans text-[11px] text-muted"
        >
          {s}
        </span>
      ))}
    </div>
  );
}
