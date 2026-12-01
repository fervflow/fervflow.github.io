import { defaultLang, ui, type Lang, type UiKey } from "./ui";

type Vars = Record<string, string | number>;

export function interpolate(template: string, vars?: Vars): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match,
  );
}

/**
 * const t = useTranslations(lang);
 * t('hero.hint')
 * t('shell.unknown', { cmd })
 */
export function useTranslations(lang: Lang) {
  const dict = ui[lang] ?? ui[defaultLang];
  return (key: UiKey, vars?: Vars): string =>
    interpolate(dict[key] ?? ui[defaultLang][key] ?? key, vars);
}

export function otherLang(lang: Lang): Lang {
  return lang === "en" ? "es" : "en";
}

export function isLang(value: string | undefined): value is Lang {
  return value === "en" || value === "es";
}
