"use client";

import { getLocalizedCategories, getLocalizedItems } from "@/data/catalog";
import { experienceCopy } from "@/data/experience";
import { Container } from "@/ui/components/container";
import { DreamCard } from "@/ui/components/dream-card";
import { LocalizedLink as Link } from "@/ui/components/localized-link";
import { useLanguage } from "../../language-provider";
import { ClosingBanner } from "../closing-banner";
import { FortuneScale } from "../fortune-scale";
import { Hero } from "../hero";

export function HomePage() {
  const { locale, copy } = useLanguage();
  const categories = getLocalizedCategories(locale).filter(category => category.itemCount > 0);
  return <main id="main-content">
    <Hero />
    <section className="py-10"><Container size="wide">
      <h2 className="text-sm font-bold uppercase text-ink">{copy.home.categoriesTitle}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{categories.map(category => <Link className="rounded-xl border border-line bg-surface p-5 transition hover:-translate-y-1 hover:border-gold" key={category.id} href={`/collections?category=${category.id}`}>
        <span className="block font-serif text-xl">{category.title}</span><span className="mt-2 block text-sm text-muted">{category.itemCount} {category.itemCount === 1 ? experienceCopy[locale].count.slice(0, -1) : experienceCopy[locale].count}</span>
      </Link>)}</div>
    </Container></section>
    <section className="py-10"><Container size="wide">
      <h2 className="font-serif text-4xl">{copy.home.highlightsTitle}</h2>
      <p className="mt-4 max-w-xl leading-7 text-muted">{copy.home.featureText}</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{getLocalizedItems(locale).map(item => <DreamCard item={item} key={item.slug} locale={locale} />)}</div>
    </Container></section>
    <FortuneScale />
    <ClosingBanner />
  </main>;
}
