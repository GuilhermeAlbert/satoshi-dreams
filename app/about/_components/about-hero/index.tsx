"use client";

import Image from "next/image";
import Link from "next/link";
import { aboutImage } from "@/data/catalog";
import { Container } from "@/ui/components/container";
import { Icon } from "@/ui/components/icon";
import { useLanguage } from "@/app/_components/language-provider";

export function AboutHero() {
  const { copy } = useLanguage();

  return (
    <section className="pb-11">
      <Container size="wide">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-4 text-[13px] font-semibold text-muted">
          <Link className="transition hover:text-ink" href="/">
            {copy.nav.explore}
          </Link>
          <Icon className="text-muted/70" name="arrowRight" size={14} />
          <span>about satoshi</span>
        </nav>

        <div className="mt-12 grid gap-8 xl:grid-cols-[0.84fr_1.16fr] xl:items-center">
          <div>
            <p className="text-[13px] font-bold uppercase text-gold">{copy.about.eyebrow}</p>
            <h1 className="mt-7 max-w-[640px] font-serif text-[44px] leading-[1.02] text-ink sm:text-[46px] xl:text-[56px]">
              <span className="block whitespace-nowrap">Who is Satoshi?</span>
              <span className="block whitespace-nowrap">Maybe no one knows.</span>
            </h1>
            <div className="mt-8 max-w-[520px] space-y-7 text-[15px] font-semibold leading-7 text-muted">
              <p>{copy.about.intro}</p>
              {copy.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="relative min-h-[390px] xl:-ml-16 xl:min-h-[610px]">
            <Image
              alt=""
              className="artwork-image object-contain object-center"
              fill
              priority
              sizes="(min-width: 1280px) 760px, 100vw"
              src={aboutImage}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
