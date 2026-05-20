"use client";

import Image from "next/image";
import { aboutImage, heroImage } from "@/data/catalog";
import { ButtonLink } from "@/ui/components/button";
import { Container } from "@/ui/components/container";
import { Icon } from "@/ui/components/icon";
import { useLanguage } from "@/app/_components/language-provider";

export function AboutCta() {
  const { copy } = useLanguage();

  return (
    <section className="pb-7">
      <Container size="wide">
        <div className="relative min-h-[250px] overflow-hidden rounded-[20px] border border-line bg-[#f1e8db] shadow-[0_18px_54px_rgba(13,28,47,0.06)]">
          <Image
            alt=""
            className="artwork-image absolute bottom-[-42px] left-[-16px] h-[310px] w-[43%] object-contain object-left-bottom opacity-55"
            height={330}
            src={aboutImage}
            width={600}
          />
          <Image
            alt=""
            className="artwork-image absolute bottom-[-72px] right-[-120px] hidden h-[290px] w-[40%] object-contain object-right-bottom opacity-28 md:block"
            height={320}
            src={heroImage}
            width={620}
          />

          <div className="relative z-10 mx-auto flex min-h-[250px] max-w-[520px] flex-col justify-center px-8 py-8">
            <p className="text-[12px] font-bold uppercase text-gold">And what would you do?</p>
            <h2 className="mt-4 font-serif text-[34px] leading-tight text-ink">{copy.home.closingTitle}</h2>
            <ButtonLink className="mt-5 h-11 w-fit px-5 text-[13px] text-cream" href="/collections" icon={<Icon name="arrowRight" size={18} />} size="sm">
              {copy.actions.startExploring}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
