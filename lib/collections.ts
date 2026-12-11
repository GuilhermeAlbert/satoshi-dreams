import { dreamItems } from "@/data/catalog";

const knownSlugs = new Set(dreamItems.map((item) => item.slug));

export function parseCollection(raw: string | null): string[] {
  try {
    const value: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(value)) return [];
    return [...new Set(value.filter((slug): slug is string => typeof slug === "string" && knownSlugs.has(slug)))];
  } catch {
    return [];
  }
}

export function encodeCollection(slugs: string[]) {
  return JSON.stringify(slugs.filter((slug) => knownSlugs.has(slug)));
}

export function toggleSlug(slugs: string[], slug: string) {
  if (!knownSlugs.has(slug)) return slugs;
  return slugs.includes(slug) ? slugs.filter((entry) => entry !== slug) : [...slugs, slug];
}
