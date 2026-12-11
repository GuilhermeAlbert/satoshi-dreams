"use client";
import { getLocalizedCategories, getLocalizedItems } from "@/data/catalog";
import { getItemDetailMeta } from "@/data/item-detail";
import { experienceCopy } from "@/data/experience";
import { challengeCopy } from "@/data/challenge-copy";
import { Container } from "@/ui/components/container";
import { DreamCard } from "@/ui/components/dream-card";
import { Icon } from "@/ui/components/icon";
import { LocalizedLink as Link } from "@/ui/components/localized-link";
import { useLanguage } from "../../language-provider";
import { ClosingBanner } from "../closing-banner";
import { FortuneScale } from "../fortune-scale";
import { Hero } from "../hero";
export function HomePage() {
  const { locale, copy } = useLanguage();
  const text = challengeCopy[locale];
  const categories = getLocalizedCategories(locale).filter(
    (category) => category.itemCount > 0,
  );
  const items = getLocalizedItems(locale);
  const highlights = items
    .filter((item) => item.priceUsd >= 100000000)
    .slice(0, 8);
  const small = items.filter((item) => item.priceUsd <= 500);
  return (
    <main id="main-content">
      <Hero />
      <section className="border-y border-line bg-surface/50 py-6">
        <Container size="wide">
          <div className="grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => (
              <Link
                className="group flex items-center gap-3"
                key={category.id}
                href={`/collections?category=${category.id}#catalog`}
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-forest transition group-hover:border-forest group-hover:bg-sage">
                  <Icon
                    name={getItemDetailMeta("", category.id).icon}
                    size={20}
                  />
                </span>
                <span>
                  <span className="block text-xs font-extrabold leading-5">
                    {category.title}
                  </span>
                  <span className="mt-1 block text-[10px] text-muted">
                    {category.itemCount}{" "}
                    {category.itemCount === 1
                      ? experienceCopy[locale].count.slice(0, -1)
                      : experienceCopy[locale].count}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <section className="py-14 sm:py-20">
        <Container size="wide">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.18em] text-gold">
                {copy.home.categoriesTitle}
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
                {copy.home.highlightsTitle}
              </h2>
            </div>
            <Link
              className="min-h-11 content-center text-sm font-bold underline decoration-line underline-offset-4"
              href="/collections"
            >
              {text.viewAll} ↗
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {highlights.map((item) => (
              <DreamCard item={item} key={item.slug} locale={locale} />
            ))}
          </div>
        </Container>
      </section>
      <section className="border-y border-line bg-sage/25 py-14 sm:py-16">
        <Container size="wide">
          <p className="text-[10px] font-bold uppercase tracking-[.18em] text-forest">
            {text.smallLabel}
          </p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">{text.tiny}</h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted">
            {text.tinyText}
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {small.map((item) => (
              <DreamCard item={item} key={item.slug} locale={locale} />
            ))}
          </div>
        </Container>
      </section>
      <FortuneScale />
      <ClosingBanner />
    </main>
  );
}
