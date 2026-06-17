"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "./container";

const NAV = [
  { label: "About", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Journal", href: "/journal" },
  { label: "Garden", href: "/garden" },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  // Keep the section active on nested routes, e.g. /journal/[slug].
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="border-b-2 border-rule-strong">
      <Container className="flex items-center justify-between py-[22px]">
        <Link
          href="/"
          className="font-sans text-base font-bold uppercase tracking-[0.24em] text-ink"
        >
          Andrew Smith
        </Link>
        <nav className="flex gap-5 sm:gap-7">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`font-sans text-[11px] font-medium uppercase tracking-[0.14em] transition-colors hover:text-ink ${
                isActive(pathname, item.href) ? "text-accent" : "text-muted"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
