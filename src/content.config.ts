import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * One entry per language, linked by `translationKey`.
 * File naming: <translationKey>.<locale>.md
 */
const projects = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/projects",
    // The default id generator uses the `slug` frontmatter, which is shared by
    // the EN/ES pair. Prefix with the locale so both entries survive.
    generateId: ({ data }) => `${String(data.locale)}/${String(data.slug)}`,
  }),
  schema: z.object({
    translationKey: z.string(),
    locale: z.enum(["en", "es"]),
    slug: z.string(),
    title: z.string(),
    summary: z.string(),
    year: z.number().int(),
    status: z.enum(["shipped", "wip", "archived"]),
    stack: z.array(z.string()).default([]),
    links: z
      .object({
        live: z.string().optional(),
        repo: z.string().optional(),
      })
      .default({}),
    order: z.number().default(99),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
