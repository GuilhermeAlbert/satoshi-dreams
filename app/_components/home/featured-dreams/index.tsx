"use client";

import { LocalizedLink as Link } from "@/ui/components/localized-link";
import { curatedCollections } from "@/data/home";
import { ButtonLink } from "@/ui/components/button";
import { Container } from "@/ui/components/container";
import { Icon } from "@/ui/components/icon";
import { HomeVisual } from "../home-visual";

export function FeaturedDreams() {
  return (
    <section className="py-8">
      <Container size="wide">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[12px] font-bold uppercase text-gold">Curated collections</p>
            <h2 className="mt-5 font-serif text-[36px] leading-tight text-ink">Organized dreams</h2>
            <p className="mt-4 max-w-[330px] text-[14px] font-semibold leading-6 text-muted">
              Thematic explorations to help you get lost in possibilities.
            </p>
          </div>
          <ButtonLink href="/collections" icon={<Icon name="arrowRight" size={18} />} size="md" variant="secondary">
            view all collections
          </ButtonLink>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {curatedCollections.map((collection) => (
            <article
              className="group overflow-hidden rounded-[10px] border border-line bg-surface shadow-[0_14px_40px_rgba(13,28,47,0.05)] transition hover:-translate-y-1 hover:border-ink/20"
              key={collection.title}
            >
              <Link className="block" href={collection.href}>
                <span className="relative block h-[160px] overflow-hidden bg-cream-deep">
                  <HomeVisual {...collection} />
                </span>
                <span className="flex min-h-[96px] items-end justify-between gap-4 p-4">
                  <span>
                    <span className="block font-serif text-[18px] leading-tight text-ink">{collection.title}</span>
                    <span className="mt-4 block text-[12px] font-semibold text-muted">{collection.itemCount}</span>
                  </span>
                  <Icon className="mb-1 shrink-0 text-ink transition group-hover:translate-x-1" name="arrowRight" size={16} />
                </span>
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
