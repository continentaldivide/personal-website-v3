import Link from "next/link";
import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[calc(100vh-77px)] flex-col items-center justify-center gap-6 text-center">
      <h1 className="m-0 font-serif text-[58px] font-normal leading-none tracking-[-0.03em] text-ink">
        Not <em className="text-accent">here</em>.
      </h1>
      <p className="m-0 font-serif text-[18px] text-muted">
        That page wandered off. Try one of these instead.
      </p>
      <div className="flex gap-6 font-serif text-[17px]">
        <Link
          href="/"
          className="border-b border-rule pb-0.5 text-ink transition-colors hover:border-ink"
        >
          About
        </Link>
        <Link
          href="/work"
          className="border-b border-rule pb-0.5 text-ink transition-colors hover:border-ink"
        >
          Work
        </Link>
        <Link
          href="/journal"
          className="border-b border-rule pb-0.5 text-ink transition-colors hover:border-ink"
        >
          Journal
        </Link>
        <Link
          href="/garden"
          className="border-b border-rule pb-0.5 text-ink transition-colors hover:border-ink"
        >
          Garden
        </Link>
      </div>
    </Container>
  );
}
