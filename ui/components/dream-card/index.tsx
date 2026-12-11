"use client";

import { useLocalCollection } from "@/hooks/use-local-collection";
import { useLanguage } from "@/app/_components/language-provider";
import { useBitcoinPrice } from "@/app/_components/bitcoin-price-provider";
import { toBtc } from "@/lib/bitcoin-price";
import Image from "next/image";
import { LocalizedLink as Link } from "@/ui/components/localized-link";
import { formatBtc, getItemHref } from "@/lib/utils";
import { Icon } from "@/ui/components/icon";
import type { DreamCardProps } from "./types";

export function DreamCard({ item, locale, priority = false }: DreamCardProps) {
  const collection = useLocalCollection();
  const { copy } = useLanguage();
  const { quote } = useBitcoinPrice();
  return (
    <article className="group overflow-hidden rounded-lg border border-line bg-surface shadow-card transition duration-200 hover:-translate-y-1 hover:border-ink/20 hover:shadow-card-hover">
      <Link className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40" href={getItemHref(item.slug)}>
        <span className="relative block aspect-[1.2/1] overflow-hidden bg-cream-deep">
          <Image
            alt=""
            className="artwork-image h-full w-full object-contain p-4 transition duration-300 group-hover:scale-[1.03]"
            fill
            priority={priority}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            src={item.image}
          />
        </span>
        <span className="block p-5">
          <span className="block text-xs font-semibold uppercase text-gold">{item.eyebrow}</span>
          <span className="mt-2 block min-h-14 font-serif text-2xl leading-tight text-ink">{item.name}</span>
          <span className="mt-3 line-clamp-2 block text-sm leading-6 text-muted">{item.shortDescription}</span>
          <span className="mt-5 flex items-center justify-between gap-3 text-sm font-semibold text-ink">
            {formatBtc(toBtc(item.priceUsd, quote.usd), locale)}
            <span className="grid size-8 place-items-center rounded-full bg-cream text-ink transition group-hover:translate-x-1">
              <Icon name="arrowRight" size={15} />
            </span>
          </span>
        </span>
      </Link>
      <button aria-label={`${collection.has(item.slug) ? copy.actions.addedToCollection : copy.actions.addToCollection}: ${item.name}`} aria-pressed={collection.has(item.slug)} onClick={() => collection.toggle(item.slug)} className="mx-5 mb-5 flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-bold hover:border-gold" type="button"><Icon name={collection.has(item.slug) ? "check" : "bookmark"} size={16} />{collection.has(item.slug) ? copy.actions.addedToCollection : copy.actions.addToCollection}</button>
    </article>
  );
}
