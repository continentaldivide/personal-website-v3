"use client";

import type { MouseEvent } from "react";

// Renders the contact email without it being HTML-scrapable. The address is assembled client-side on interaction.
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
