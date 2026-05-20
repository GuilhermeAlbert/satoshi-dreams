"use client";

import Image from "next/image";
import { heroImage } from "@/data/catalog";
import { ButtonLink } from "@/ui/components/button";
import { Container } from "@/ui/components/container";
import { Icon } from "@/ui/components/icon";
import { useLanguage } from "../../language-provider";

export function Hero() {
  const { copy } = useLanguage();

  return (
    <section className="relative overflow-hidden">
      <Container className="grid min-h-[610px] items-center gap-8 pb-8 pt-12 xl:grid-cols-[540px_minmax(0,1fr)] xl:pb-6 xl:pt-2" size="wide">
        <div className="relative z-10 lg:pl-2">
          <p className="text-[13px] font-bold uppercase text-gold">{copy.home.eyebrow}</p>
          <h1 className="mt-8 max-w-[560px] font-serif text-[56px] leading-[0.98] text-ink sm:text-[72px] xl:text-[76px] 2xl:text-[82px]">
            {copy.home.title}
          </h1>
          <p className="mt-7 max-w-[360px] text-[19px] font-semibold leading-8 text-muted">{copy.home.subtitle}</p>
          <ButtonLink className="mt-8 h-[60px] px-8 text-[14px] text-cream" href="/collections" icon={<Icon name="arrowRight" size={22} />} size="lg">
            {copy.actions.startExploring}
          </ButtonLink>
        </div>

        <div className="relative min-h-[380px] xl:-mt-16 xl:min-h-[610px]">
          <Image
            alt=""
            className="artwork-image object-contain object-center"
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            src={heroImage}
          />
        </div>
      </Container>
    </section>
  );
}
