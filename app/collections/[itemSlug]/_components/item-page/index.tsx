"use client";

import { getLocalizedItem, getRelatedItems } from "@/data/catalog";
import { getItemDetailMeta, getItemGalleryCrops, getItemStatIcons } from "@/data/item-detail";
import { useLocalCollection } from "@/hooks/use-local-collection";
import { Container } from "@/ui/components/container";
import { useLanguage } from "@/app/_components/language-provider";
import { ItemBreadcrumb } from "../item-breadcrumb";
import { ItemGallery } from "../item-gallery";
import { ItemHero } from "../item-hero";
import { ItemStatistics } from "../item-statistics";
import { RelatedDreams } from "../related-dreams";
import type { ItemPageProps } from "./types";

export function ItemPage({ slug }: ItemPageProps) {
  const { copy, locale } = useLanguage();
  const item = getLocalizedItem(slug, locale);
  const related = getRelatedItems(slug, locale);
  const collection = useLocalCollection();

  if (!item) {
    return null;
  }

  const isSaved = collection.has(item.slug);
  const meta = getItemDetailMeta(item.slug, item.category);
  const galleryCrops = getItemGalleryCrops(item.slug);
  const statIcons = getItemStatIcons(item.slug);

  return (
    <main>
      <Container className="pb-7 pt-3" size="wide">
        <ItemBreadcrumb categoryLabel={meta.categoryLabel} exploreLabel={copy.nav.explore} item={item} />
      </Container>

      <ItemHero copy={copy} isSaved={isSaved} item={item} locale={locale} meta={meta} onToggleCollection={() => collection.toggle(item.slug)} />
      <ItemGallery crops={galleryCrops} image={item.image} />
      <ItemStatistics iconNames={statIcons} item={item} title={copy.item.statsTitle} />
      <RelatedDreams items={related} locale={locale} title={copy.item.relatedTitle} />
    </main>
  );
}
