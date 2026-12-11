import type { Metadata } from "next";
import { siteCopy } from "@/data/site";
import { siteUrl, assetPath } from "@/lib/site-config";
import { localizedPath } from "@/lib/i18n";
import { locales, type Locale } from "@/types";

export function pageMetadata(locale: Locale, path: string, title: string, description?: string, image = assetPath("/images/social/cover.png")): Metadata {
  const copy = siteCopy[locale];
  const canonical = `${siteUrl}${localizedPath(path, locale)}`;
  const imageUrl = new URL(image.replace(/^\//, ""), `${new URL(siteUrl).origin}/`).href;
  return {
    title: title === copy.title ? title : `${title} | ${copy.title}`,
    description: description ?? copy.description,
    alternates: { canonical, languages: Object.fromEntries([...locales.map(value => [value === "pt-br" ? "pt-BR" : value, `${siteUrl}${localizedPath(path,value)}`]), ["x-default",`${siteUrl}${localizedPath(path,"en")}`]]) },
    openGraph: { title, description: description ?? copy.description, type: "website", siteName: copy.title, url: canonical, locale: locale === "pt-br" ? "pt_BR" : locale === "es" ? "es_ES" : "en_US", images: [{ url: imageUrl, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description: description ?? copy.description, images: [imageUrl] },
  };
}
