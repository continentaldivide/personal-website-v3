/** "teal" gets the metallic underline (email); others use the rule colour. */
type ContactAccent = "teal";

export type ContactLink =
  | {
      label: string;
      href: string;
      accent?: ContactAccent;
    }
  | {
      kind: "email";
      user: string;
      domain: string;
      accent?: ContactAccent;
    };

export const site = {
  name: "Andrew Smith",
  role: "Software developer",
  url: "https://andrewsmith.org",

  hero: {
    before: "A junior dev who sweats the ",
    emphasis: "small",
    after: " stuff.",
  },

  bio: "Frontend developer with a focus on React, Next.js and TypeScript. Can never resist popping the hood to see how the thing works. Excited to build the next cool thing, and to learn from the people who built the last one.",

  // Short description for metadata / social cards.
  blurb:
    "Frontend-focused software developer with a focus on React, Next.js and TypeScript.",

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
