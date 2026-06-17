"use client";

import type { MouseEvent } from "react";

// Renders the contact email without ever shipping the address as a contiguous
// string. The mailto: target is assembled only on click, so it's absent from
// the server-rendered HTML; the visible label is split across separate text
// nodes so the raw HTML doesn't contain a regex-matchable address either.
// Trade-off: the link does nothing with JavaScript disabled.
export function EmailLink({
  user,
  domain,
  className,
}: {
  user: string;
  domain: string;
  className?: string;
}) {
  function reveal(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    window.location.href = `mailto:${user}@${domain}`;
  }

  return (
    <a href="#" onClick={reveal} className={className}>
      {user}
      <span aria-hidden="true">@</span>
      {domain}
    </a>
  );
}
