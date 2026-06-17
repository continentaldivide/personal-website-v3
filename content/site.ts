/** "teal" gets the metallic underline (email); others use the rule colour. */
type ContactAccent = "teal";

export type ContactLink =
  | {
      label: string;
      href: string;
      accent?: ContactAccent;
    }
  | {
      /** Email is stored in pieces so the address never appears as a
       * contiguous string in the source or rendered HTML — it's assembled
       * client-side on interaction. See components/email-link.tsx. */
      kind: "email";
      user: string;
      domain: string;
      accent?: ContactAccent;
    };

export const site = {
  name: "Andrew Smith",
  role: "Software developer",
  // Used for absolute URLs in metadata / RSS / sitemap. Swap to your domain.
  url: "https://andrewsmith.org",

  // About page hero. The emphasised word is rendered italic + accent.
  hero: {
    before: "Hero ",
    emphasis: "statement",
    after: ".",
  },

  bio: "Bio NYI",

  // Short description for metadata / social cards.
  blurb:
    "Frontend-focused software developer working with React, Next.js and TypeScript.",

  // Contact links row on the About page.
  contacts: [
    { kind: "email", user: "hello", domain: "andrewsmith.org", accent: "teal" },
    { label: "GitHub", href: "https://github.com/continentaldivide" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/andrewsmithunc" },
  ] satisfies ContactLink[],

  headshot: {
    src: "/headshot.png",
    alt: "Portrait of Andrew",
  },
} as const;
