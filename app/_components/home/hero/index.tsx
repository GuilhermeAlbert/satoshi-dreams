"use client";
import Image from "next/image";
import { heroImage } from "@/data/catalog";
import { challengeCopy } from "@/data/challenge-copy";
import { ButtonLink } from "@/ui/components/button";
import { Container } from "@/ui/components/container";
import { Icon } from "@/ui/components/icon";
import { LocalizedLink as Link } from "@/ui/components/localized-link";
import { formatBtc } from "@/lib/utils";
import { useLanguage } from "../../language-provider";
import { useChallenge } from "../../challenge-provider";

export function Hero() {
  const { copy, locale } = useLanguage();
  const text = challengeCopy[locale];
  const c = useChallenge();
  return (
    <section className="relative overflow-hidden">
      <Container
        className="grid items-center gap-3 pb-8 pt-12 sm:pt-16 lg:min-h-[600px] lg:grid-cols-[.95fr_1.05fr] lg:gap-0 lg:py-8"
        size="wide"
      >
        <div className="relative z-10">
          <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-gold sm:text-xs">
            {text.eyebrow}
          </p>
          <h1 className="mt-6 max-w-[600px] font-serif text-[52px] leading-[1.02] text-ink sm:text-[68px] xl:text-[78px]">
            {text.hero}
          </h1>
          <p className="mt-6 max-w-[410px] text-base leading-8 text-muted sm:text-lg">
            {text.intro}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink
              className="min-h-14 bg-forest px-7 text-cream hover:bg-ink"
              href="/collections#catalog"
              icon={<Icon name="arrowRight" size={18} />}
              size="lg"
            >
              {c.count ? text.continue : text.start}
            </ButtonLink>
            <Link
              className="min-h-11 content-center text-sm font-bold underline decoration-line underline-offset-4"
              href="/how-it-works"
            >
              {copy.nav.howItWorks} ↗
            </Link>
          </div>
          <div className="mt-8 flex items-center gap-3 border-t border-line pt-5 text-xs text-muted">
            <Icon name="wallet" size={17} />
            <span>
              {text.remaining}:{" "}
              <strong className="ml-1 font-extrabold text-ink tabular-nums">
                {formatBtc(c.remainingBtc, locale)}
              </strong>
            </span>
          </div>
        </div>
        <div className="relative -mx-4 min-h-[330px] sm:min-h-[460px] lg:-mr-12 lg:ml-0 lg:min-h-[570px]">
          <Image
            alt=""
            className="artwork-image object-contain object-center"
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            src={heroImage}
          />
        </div>
      </Container>
    </section>
  );
}
