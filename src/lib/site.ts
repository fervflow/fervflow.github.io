/**
 * Site identity. Proper nouns and URLs only — every sentence lives in
 * src/i18n/ui.ts so nothing has to be translated twice.
 *
 * TODO(content): replace the placeholders below.
 */
export const SITE = {
  name: "Your Name",
  handle: "you",
  email: "you@example.com",
  location: "La Paz, Bolivia",
  github: "https://github.com/you",
  linkedin: "https://linkedin.com/in/you",
  /** Leave empty until the CV is published; the shell reacts accordingly. */
  cvUrl: "",
  availability: "open" as "open" | "closed",
  /** Replace with your real stack; not translated (proper nouns). */
  stack: ["TypeScript", "Node.js", "Astro", "PostgreSQL", "Docker", "Linux"],
} as const;

export type SiteConfig = typeof SITE;
