"use client";
import Image from "next/image";
import { useChallenge } from "@/app/_components/challenge-provider";
import { useLanguage } from "@/app/_components/language-provider";
import { challengeCopy } from "@/data/challenge-copy";
import { unitSats, satsPerBtc } from "@/lib/challenge";
import { LocalizedLink as Link } from "@/ui/components/localized-link";
import {
  formatBtc,
  formatPercent,
  getFortuneShare,
  getItemHref,
} from "@/lib/utils";
import { Icon } from "@/ui/components/icon";
import { PurchaseControls } from "@/ui/components/purchase-controls";
import type { DreamCardProps } from "./types";

export function DreamCard({ item, locale, priority = false }: DreamCardProps) {
  const c = useChallenge();
  const { copy } = useLanguage();
  const text = challengeCopy[locale];
  const price = unitSats(item.slug, c.quote) / satsPerBtc;
  const count = c.quantity(item.slug);
  return (
    <article className="dream-card group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-200 hover:-translate-y-1 hover:border-forest/35 hover:shadow-card">
      <Link
        className="relative block aspect-[1.25/1] overflow-hidden bg-[#eee9de]"
        href={getItemHref(item.slug)}
        aria-label={`${copy.actions.viewDetails}: ${item.name}`}
      >
        <Image
          alt=""
          className="artwork-image object-contain p-5 transition duration-300 group-hover:scale-[1.04]"
          fill
          priority={priority}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          src={item.image}
        />
        {count > 0 && (
          <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-forest px-3 py-1.5 text-xs font-extrabold text-cream">
            <Icon name="bag" size={13} />
            {new Intl.NumberFormat(locale, {
              notation: "compact",
              maximumFractionDigits: 1,
            }).format(count)}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[10px] font-extrabold uppercase tracking-[.13em] text-gold">
          {item.eyebrow}
        </p>
        <h3 className="mt-2 font-serif text-[25px] leading-[1.12]">
          <Link href={getItemHref(item.slug)}>{item.name}</Link>
        </h3>
        <p className="mt-3 line-clamp-2 text-[13px] leading-6 text-muted">
          {item.shortDescription}
        </p>
        <div className="mt-auto pt-5">
          <p className="break-words text-lg font-extrabold tracking-tight tabular-nums">
            {formatBtc(price, locale)}
          </p>
          <p className="mt-1 text-[11px] leading-5 text-muted">
            {formatPercent(getFortuneShare(price), locale)}%{" "}
            {text.shareOfBudget}
          </p>
          <div className="mt-4">
            <PurchaseControls slug={item.slug} name={item.name} />
          </div>
        </div>
      </div>
    </article>
  );
}
