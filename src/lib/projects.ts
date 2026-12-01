import { getCollection, type CollectionEntry } from "astro:content";
import type { Lang } from "../i18n/ui";
import { href } from "./url";

export type Project = CollectionEntry<"projects">;

/** Published projects for one language, in display order. */
export async function getProjects(lang: Lang): Promise<Project[]> {
  const entries = await getCollection(
    "projects",
    ({ data }) => data.locale === lang && !data.draft,
  );
  return entries.sort(
    (a, b) => a.data.order - b.data.order || b.data.year - a.data.year,
  );
}

export function projectHref(lang: Lang, slug: string): string {
  return href(lang, `/projects/${slug}/`);
}

export function statusKey(
  status: Project["data"]["status"],
): "status.shipped" | "status.wip" | "status.archived" {
  return `status.${status}`;
}
