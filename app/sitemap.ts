import type { MetadataRoute } from "next";
import { dreamItems } from "@/data/catalog";
import { siteUrl } from "@/lib/site-config";
import { localizedPath } from "@/lib/i18n";
import { locales } from "@/types";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap(locale => ["/","/collections","/about","/how-it-works",...dreamItems.map(item => `/collections/${item.slug}`)].map(path => ({url:`${siteUrl}${localizedPath(path,locale)}`,alternates:{languages:Object.fromEntries(locales.map(value => [value,`${siteUrl}${localizedPath(path,value)}`]))}})));
}
