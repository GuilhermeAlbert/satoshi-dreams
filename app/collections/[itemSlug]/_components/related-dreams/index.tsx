import Image from "next/image";
import Link from "next/link";
import { formatBtc, getItemHref } from "@/lib/utils";
import { Icon } from "@/ui/components/icon";
import type { RelatedDreamsProps } from "./types";

function getRelatedPriceLabel(item: RelatedDreamsProps["items"][number], locale: RelatedDreamsProps["locale"]) {
  if (item.slug === "one-billion-pizzas") {
    return "0,0003 BTC each";
  }

  return formatBtc(item.priceBtc, locale);
}

export function RelatedDreams({ items, locale, title }: RelatedDreamsProps) {
  return (
    <section className="pb-16">
      <div className="mx-auto w-full max-w-[1308px] px-5 sm:px-8 lg:px-10">
        <div className="rounded-[20px] bg-[#eef3e8] p-8 shadow-[0_16px_46px_rgba(13,28,47,0.04)]">
          <div className="flex items-start justify-between gap-6">
            <h2 className="max-w-[360px] font-serif text-[32px] leading-tight text-ink">{title}</h2>
            <div className="hidden items-center gap-3 sm:flex">
              <button aria-label="Previous related item" className="grid size-12 place-items-center rounded-full border border-line bg-surface text-muted" type="button">
                <span className="rotate-180">
                  <Icon name="arrowRight" size={18} />
                </span>
              </button>
              <button aria-label="Next related item" className="grid size-12 place-items-center rounded-full border border-line bg-surface text-muted" type="button">
                <Icon name="arrowRight" size={18} />
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {items.map((item) => (
              <article className="group overflow-hidden rounded-[18px] border border-line bg-surface shadow-[0_14px_34px_rgba(13,28,47,0.05)] transition hover:-translate-y-1 hover:border-ink/20" key={item.slug}>
                <Link className="block p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40" href={getItemHref(item.slug)}>
                  <span className="relative block h-[142px] overflow-hidden rounded-[12px] bg-cream">
                    <Image
                      alt=""
                      className="artwork-image object-contain p-2 transition duration-300 group-hover:scale-[1.03]"
                      fill
                      sizes="(min-width: 1280px) 190px, (min-width: 640px) 33vw, 100vw"
                      src={item.image}
                    />
                  </span>
                  <span className="mt-5 block min-h-[50px] text-[17px] font-bold leading-tight text-ink">{item.name}</span>
                  <span className="mt-3 block text-[15px] font-semibold text-ink">{getRelatedPriceLabel(item, locale)}</span>
                  <span className="mt-5 flex justify-end">
                    <span className="grid size-11 place-items-center rounded-full border border-line bg-surface text-ink transition group-hover:translate-x-1">
                      <Icon name="arrowRight" size={18} />
                    </span>
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
