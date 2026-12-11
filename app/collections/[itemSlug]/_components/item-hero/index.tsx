"use client";
import Image from "next/image";
import {
  formatBtc,
  formatUsd,
  formatPercent,
  getFortuneShare,
} from "@/lib/utils";
import { Icon } from "@/ui/components/icon";
import { PurchaseControls } from "@/ui/components/purchase-controls";
import { ShareActions } from "@/ui/components/share-actions";
import { challengeCopy } from "@/data/challenge-copy";
import type { ItemHeroProps } from "./types";
export function ItemHero({ copy, item, locale, meta }: ItemHeroProps) {
  const text = challengeCopy[locale];
  return (
    <section className="pb-9">
      <div className="mx-auto grid w-full max-w-[1308px] gap-8 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr] xl:px-10">
        <div className="relative z-10 pt-5">
          <div className="inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-wider text-gold">
            <Icon name={meta.icon} size={23} />
            {meta.categoryLabel}
          </div>
          <h1 className="mt-5 max-w-xl font-serif text-5xl leading-[1.02] sm:text-6xl xl:text-7xl">
            {item.name}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-8 text-muted">
            {item.shortDescription}
          </p>
          <div className="mt-7 max-w-[420px] rounded-2xl border border-line bg-surface p-6">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
              {copy.common.estimatedPrice} · {text.unit}
            </p>
            <p className="mt-3 break-words text-3xl font-extrabold tracking-tight tabular-nums">
              {formatBtc(item.priceBtc, locale)}
            </p>
            <p className="mt-2 text-sm text-muted">
              {formatUsd(item.priceUsd, locale)}
            </p>
            <p className="mt-3 text-xs text-muted">
              {formatPercent(getFortuneShare(item.priceBtc), locale)}%{" "}
              {text.shareOfBudget}
            </p>
            <div className="mt-6">
              <PurchaseControls slug={item.slug} name={item.name} detail />
            </div>
          </div>
          <div className="mt-7">
            <ShareActions
              copiedLabel={copy.actions.copied}
              copyLabel={copy.actions.copyLink}
              label={copy.actions.share}
              shareLabel={copy.actions.share}
              sharedLabel={copy.actions.shared}
              text={copy.item.shareText}
              title={item.name}
            />
          </div>
        </div>
        <div className="relative row-start-1 min-h-[300px] overflow-hidden sm:min-h-[430px] lg:col-start-2 lg:row-start-auto lg:min-h-[600px]">
          <Image
            alt={item.alt}
            className="artwork-image object-contain p-4"
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            src={item.image}
          />
        </div>
      </div>
    </section>
  );
}
