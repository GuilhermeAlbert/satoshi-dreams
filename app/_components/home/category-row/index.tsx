"use client";

import { LocalizedLink as Link } from "@/ui/components/localized-link";
import { homeCategories } from "@/data/home";
import { Container } from "@/ui/components/container";
import { HomeVisual } from "../home-visual";

export function CategoryRow() {
  return (
    <section className="pb-8 pt-2">
      <Container size="wide">
        <h2 className="text-[14px] font-bold uppercase text-ink">Explore by category</h2>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 xl:grid-cols-9">
          {homeCategories.map((category) => (
            <Link className="group text-center" href={category.href} key={category.label}>
              <span className="relative block aspect-square overflow-hidden rounded-[10px] border border-line bg-surface shadow-[0_10px_28px_rgba(13,28,47,0.04)] transition group-hover:-translate-y-1 group-hover:border-ink/20">
                <HomeVisual {...category} />
              </span>
              <span className="mt-4 block text-[13px] font-bold text-ink">{category.label}</span>
            </Link>
          ))}
        </div>

        <div className="mt-9 flex items-center gap-4 text-[13px] font-semibold text-muted">
          <span className="relative grid h-10 w-5 place-items-start rounded-full border border-muted/70 bg-surface p-[5px]">
            <span className="h-1.5 w-1 rounded-full bg-gold" />
            <span className="absolute -bottom-3 left-1/2 size-1 -translate-x-1/2 rounded-full bg-gold" />
          </span>
          scroll to discover
        </div>
      </Container>
    </section>
  );
}
