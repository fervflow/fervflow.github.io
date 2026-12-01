import type { Lang } from "../i18n/ui";
import { defaultLang } from "../i18n/ui";

/**
 * GitHub Pages can serve the site from a sub-path
 * (https://user.github.io/repo/), so every internal URL has to go through
 * here. `BASE_URL` comes from `base` in astro.config.mjs.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, "");

/** Prefix a public asset path with the deploy base. */
export function withBase(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE}${clean}`;
}

/** Localized, base-aware internal link. Always pass a trailing slash. */
export function href(lang: Lang, path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  const localized =
    lang === defaultLang
      ? clean
      : clean === "/"
        ? `/${lang}/`
        : `/${lang}${clean}`;
  return withBase(localized);
}

/** Same page, other language. */
export function altHref(lang: Lang, path: string): string {
  return href(lang === "en" ? "es" : "en", path);
}

/** Absolute URL, for canonicals, RSS and OG tags. */
export function absolute(path: string, site: URL | string): string {
  const base = typeof site === "string" ? site : site.href;
  return new URL(path, base.endsWith("/") ? base : `${base}/`).href;
}
