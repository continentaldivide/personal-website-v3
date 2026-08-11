import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { EmailLink } from "@/components/email-link";
import { site } from "@/content/site";

// Render a real <img> once a headshot is dropped in /public; until then show
// the empty surface slot from the design so the layout reads correctly.
function hasHeadshot(): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", site.headshot.src));
}

export default function AboutPage() {
  const headshotReady = hasHeadshot();

  return (
    <Container className="grid items-center gap-10 py-16 md:min-h-[calc(100vh-77px)] md:grid-cols-[1.12fr_0.88fr] md:gap-14 md:py-0">
      <div>
        <h1 className="m-0 mb-7 font-serif text-[40px] font-normal leading-[1.05] tracking-[-0.03em] text-ink md:text-[62px] md:leading-none">
          {site.hero.before}
          <em className="text-accent">{site.hero.emphasis}</em>
          {site.hero.after}
        </h1>
        <p className="m-0 mb-8 max-w-[560px] font-serif text-[19px] font-light leading-[1.62] text-muted">
          {site.bio}
        </p>
        <div className="flex flex-wrap items-center gap-6 font-serif text-[17px]">
          {site.contacts.map((c) => {
            const className = `border-b pb-0.5 transition-colors ${
              c.accent === "teal"
                ? "border-teal text-teal"
                : "border-rule text-ink hover:border-ink"
            }`;

            if (c.kind === "email") {
              return (
                <EmailLink
                  key="email"
                  user={c.user}
                  domain={c.domain}
                  className={className}
                />
              );
            }

            const external = c.href.startsWith("http");
            return (
              <Link
                key={c.label}
                href={c.href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={className}
                data-umami-event="Contact click"
                data-umami-event-label={c.label}
              >
                {c.label}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="relative h-[460px] w-full overflow-hidden rounded border border-rule-strong bg-surface">
        {headshotReady && (
          <Image
            src={site.headshot.src}
            alt={site.headshot.alt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover"
          />
        )}
      </div>
    </Container>
  );
}
