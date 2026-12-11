import { notFound } from "next/navigation";
import { dreamItems, getLocalizedItem } from "@/data/catalog";
import { pageMetadata } from "@/lib/metadata";
import { assetPath } from "@/lib/site-config";
import { formatUsd } from "@/lib/utils";
import { ItemPage } from "@/app/collections/[itemSlug]/_components/item-page";
import type { Locale } from "@/types";

type Props = { params: Promise<{ locale: Locale; itemSlug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return dreamItems.map(item => ({itemSlug:item.slug})); }
export async function generateMetadata({ params }: Props) {
  const {locale,itemSlug} = await params;
  const item = getLocalizedItem(itemSlug,locale);
  if (!item) notFound();
  const socialImage = item.image.endsWith(".svg") ? assetPath("/images/social/cover.png") : item.image.replace("/images/webp/", "/images/social/").replace(/\.webp$/, ".png");
  return pageMetadata(locale,`/collections/${item.slug}`,item.name,`${item.shortDescription} ${formatUsd(item.priceUsd,locale)}.`,socialImage);
}
export default async function Page({params}: Props) {
  const {itemSlug} = await params;
  if (!dreamItems.some(item => item.slug === itemSlug)) notFound();
  return <ItemPage slug={itemSlug} />;
}
