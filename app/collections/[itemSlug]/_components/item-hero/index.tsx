"use client";

import Image from "next/image";
import { formatBtc, formatUsd } from "@/lib/utils";
import { Button } from "@/ui/components/button";
import { Icon } from "@/ui/components/icon";
import { ShareActions } from "@/ui/components/share-actions";
import type { ItemHeroProps } from "./types";

export function ItemHero({ copy, isSaved, item, locale, meta, onToggleCollection }: ItemHeroProps) {
  return (
    <section className="pb-9">
      <div className="mx-auto grid w-full max-w-[1308px] gap-8 px-5 sm:px-8 xl:grid-cols-[330px_minmax(0,1fr)] xl:px-10">
        <div className="relative z-10 xl:pt-10">
          <div className="inline-flex items-center gap-4 text-[14px] font-bold uppercase text-muted">
            <Icon className="text-muted" name={meta.icon} size={36} />
            {meta.categoryLabel}
          </div>

          <h1 className="mt-7 max-w-[360px] font-serif text-[56px] leading-[0.95] text-ink sm:text-[72px] xl:text-[80px]">
            {item.name}
          </h1>

          <p className="mt-6 max-w-[350px] text-[18px] font-semibold leading-8 text-muted">{item.shortDescription}</p>

          <div className="mt-8 max-w-[310px] rounded-[16px] border border-line/60 bg-surface/80 p-6 shadow-[0_14px_42px_rgba(13,28,47,0.04)]">
            <p className="text-[12px] font-bold uppercase text-muted">{copy.common.estimatedPrice}</p>
            <p className="mt-4 font-serif text-[42px] leading-none text-ink">{formatBtc(item.priceBtc, locale)}</p>
            <p className="mt-4 text-[15px] font-semibold text-muted">{formatUsd(item.priceUsd, locale)}</p>
          </div>

          <Button
            aria-pressed={isSaved}
            className="mt-7 h-[72px] w-full max-w-[330px] justify-between px-9 text-[16px] text-cream"
            icon={<Icon name={isSaved ? "check" : "bookmark"} size={24} />}
            onClick={onToggleCollection}
            size="lg"
          >
            {isSaved ? copy.actions.addedToCollection : copy.actions.addToCollection}
          </Button>

          <div className="mt-8">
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

        <div className="relative min-h-[360px] overflow-hidden sm:min-h-[500px] xl:-ml-12 xl:min-h-[640px]">
          <Image
            alt={item.alt}
            className={`artwork-image ${meta.heroImageClassName}`}
            fill
            priority
            sizes="(min-width: 1280px) 980px, 100vw"
            src={item.image}
          />
        </div>
      </div>
    </section>
  );
}
