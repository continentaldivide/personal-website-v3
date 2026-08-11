"use client";

import type { MouseEvent } from "react";

// Umami's tracker attaches this global once its script loads; undefined in dev
// and until the afterInteractive script runs, so calls are optional-chained.
declare global {
  interface Window {
    umami?: {
      track: (event: string, data?: Record<string, unknown>) => void;
    };
  }
}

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
    window.umami?.track("Email click");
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
