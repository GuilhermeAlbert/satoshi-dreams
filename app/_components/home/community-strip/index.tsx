"use client";

import { LocalizedLink as Link } from "@/ui/components/localized-link";
import { communityDiscoveries } from "@/data/home";
import { Container } from "@/ui/components/container";
import { Icon } from "@/ui/components/icon";
import { HomeVisual } from "../home-visual";

export function CommunityStrip() {
  return (
    <section className="py-7">
      <Container className="grid gap-6 lg:grid-cols-[0.22fr_0.78fr] lg:items-center" size="wide">
        <h2 className="text-[18px] font-bold uppercase leading-7 text-ink">
          What the community
          <br />
          is exploring
        </h2>

        <div className="flex min-h-[72px] items-center gap-4 overflow-x-auto">
          {communityDiscoveries.map((item) => (
            <Link
              className="grid min-w-[188px] grid-cols-[48px_1fr] items-center gap-3 rounded-[10px] border border-line bg-surface px-3 py-2 shadow-[0_10px_26px_rgba(13,28,47,0.04)] transition hover:-translate-y-1 hover:border-ink/20"
              href={item.href}
              key={item.title}
            >
              <span className="relative size-12 overflow-hidden rounded-md bg-cream">
                <HomeVisual {...item} />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[12px] font-bold text-ink">{item.title}</span>
                <span className="mt-1 block truncate text-[10px] font-semibold text-muted">{item.label}</span>
                <span className="mt-1 block text-[10px] font-semibold text-muted">{item.price}</span>
              </span>
            </Link>
          ))}
          <div className="ml-auto hidden shrink-0 gap-2 md:flex">
            <button aria-label="Previous discoveries" className="grid size-10 place-items-center rounded-full border border-line bg-surface text-ink" type="button">
              <span className="rotate-180">
                <Icon name="arrowRight" size={16} />
              </span>
            </button>
            <button aria-label="Next discoveries" className="grid size-10 place-items-center rounded-full border border-line bg-surface text-ink" type="button">
              <Icon name="arrowRight" size={16} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
