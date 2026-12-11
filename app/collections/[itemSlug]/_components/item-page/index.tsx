"use client";

import { getLocalizedItem, getRelatedItems } from "@/data/catalog";
import { getItemDetailMeta, getItemStatIcons } from "@/data/item-detail";

import { Container } from "@/ui/components/container";
import { useLanguage } from "@/app/_components/language-provider";
import { ItemBreadcrumb } from "../item-breadcrumb";
import { experienceCopy } from "@/data/experience";
import { getFortuneShare, formatPercent } from "@/lib/utils";
import { ItemHero } from "../item-hero";
import { ItemStatistics } from "../item-statistics";
import { RelatedDreams } from "../related-dreams";
import type { ItemPageProps } from "./types";
import { useChallenge } from "@/app/_components/challenge-provider";
import { priceDreamItem } from "@/lib/pricing";
import { priceCopy } from "@/data/price-copy";

export function ItemPage({ slug }: ItemPageProps) {
  const { copy, locale } = useLanguage();
  const item = getLocalizedItem(slug, locale);
  const related = getRelatedItems(slug, locale);
  const { quote } = useChallenge();

  if (!item) {
    return null;
  }

  const meta = { ...getItemDetailMeta(item.slug, item.category), categoryLabel: item.eyebrow };
  const text = experienceCopy[locale];
  const statIcons = getItemStatIcons(item.slug);
  const pricedItem = priceDreamItem(item, quote.usd, locale);

  return (
    <main id="main-content">
      <Container className="pb-7 pt-3" size="wide">
        <ItemBreadcrumb categoryLabel={meta.categoryLabel} exploreLabel={copy.nav.explore} item={item} />
      </Container>

      <ItemHero copy={copy} item={pricedItem} locale={locale} meta={meta} />
      <section className="py-10" id="details"><Container size="wide"><div className="grid gap-10 rounded-2xl border border-line bg-surface p-7 lg:grid-cols-[1.4fr_1fr] sm:p-10"><div><h2 className="font-serif text-3xl">{text.story}</h2><p className="mt-5 text-lg leading-8 text-muted">{item.description}</p><h3 className="mt-8 font-serif text-2xl">{text.trivia}</h3><ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-muted">{item.trivia.map(entry => <li key={entry}>{entry}</li>)}</ul></div><aside><p className="font-serif text-4xl">{formatPercent(getFortuneShare(pricedItem.priceBtc),locale)}%</p><p className="mt-3 leading-7 text-muted">{text.fortune}</p>{pricedItem.priceBtc > 1000000 ? <p className="mt-4 font-bold">{text.budgetExceeded}</p> : null}<p className="mt-6 text-sm leading-7 text-muted">{priceCopy[locale].reference}</p></aside></div></Container></section>
      <ItemStatistics iconNames={statIcons} item={pricedItem} title={copy.item.statsTitle} />
      <RelatedDreams items={related} locale={locale} title={copy.item.relatedTitle} />
    </main>
  );
}
