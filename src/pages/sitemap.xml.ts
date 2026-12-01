import type { APIRoute } from "astro";
import type { Lang } from "../i18n/ui";
import { getProjects } from "../lib/projects";
import { href } from "../lib/url";

export const prerender = true;

const langs: Lang[] = ["en", "es"];

export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL("https://example.com");
  const paths: string[] = [];

  for (const lang of langs) {
    paths.push(href(lang, "/"), href(lang, "/projects/"), href(lang, "/about/"));
    const projects = await getProjects(lang);
    for (const project of projects) {
      paths.push(href(lang, `/projects/${project.data.slug}/`));
    }
  }

  const urls = paths.map(
    (path) => `  <url><loc>${new URL(path, origin).href}</loc></url>`,
  );

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
