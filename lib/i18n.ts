import type { Locale } from "@/types";

export function localeFromPath(path: string): Locale | null {
  return path.split(/[/?#]/).find((part): part is Locale => part === "en" || part === "pt-br" || part === "es") ?? null;
}

export function localizedPath(path: string, locale: Locale) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const [, pathname = "/", suffix = ""] = path.match(/^([^?#]*)(.*)$/) ?? [];
  const stripped = pathname.replace(/^\/(en|pt-br|es)(?=\/|$)/, "").replace(/\/$/, "");
  return `/${locale}${stripped}/` + suffix;
}

export function resolveLocale(stored: string | null, languages: readonly string[]): Locale {
  if (stored === "en" || stored === "pt-br" || stored === "es") return stored;
  for (const language of languages) {
    if (/^pt(?:-|$)/i.test(language)) return "pt-br";
    if (/^es(?:-|$)/i.test(language)) return "es";
    if (/^en(?:-|$)/i.test(language)) return "en";
  }
  return "en";
}
