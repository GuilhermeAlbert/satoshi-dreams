import { Icon } from "@/ui/components/icon";
import type { ItemStatisticsProps } from "./types";

export function ItemStatistics({ iconNames, item, title }: ItemStatisticsProps) {
  return (
    <section className="pb-12">
      <div className="mx-auto w-full max-w-[1308px] px-5 sm:px-8 lg:px-10">
        <div className="rounded-[20px] border border-line bg-surface/88 p-8 shadow-[0_18px_54px_rgba(13,28,47,0.06)]">
          <h2 className="font-serif text-[28px] leading-tight text-ink">{title}</h2>

          <div className="mt-8 grid gap-0 sm:grid-cols-2 xl:grid-cols-4">
            {item.stats.map((stat, index) => (
              <article
                className="flex min-h-[88px] items-center gap-5 border-b border-line py-4 last:border-b-0 sm:px-6 sm:[&:nth-child(odd)]:border-r xl:border-b-0 xl:border-r xl:last:border-r-0"
                key={stat.label}
              >
                <span className="grid size-[66px] shrink-0 place-items-center rounded-full border border-line bg-cream text-gold">
                  <Icon name={iconNames[index] ?? "spark"} size={32} />
                </span>
                <span>
                  <span className="block text-[12px] font-bold uppercase text-muted">{stat.label}</span>
                  <span className="mt-2 block font-serif text-[22px] leading-tight text-ink">{stat.value}</span>
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
