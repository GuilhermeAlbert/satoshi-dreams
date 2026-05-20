"use client";

import Link from "next/link";
import { fortuneMetrics } from "@/data/home";
import { Container } from "@/ui/components/container";
import { HomeVisual } from "../home-visual";

export function FortuneScale() {
  return (
    <section className="py-9">
      <Container size="wide">
        <div className="grid gap-8 rounded-[20px] border border-line bg-surface px-7 py-8 shadow-[0_18px_60px_rgba(13,28,47,0.06)] xl:grid-cols-[0.75fr_1.25fr] xl:items-center">
          <div>
            <p className="text-[12px] font-bold uppercase text-gold">The fortune dimension</p>
            <h2 className="mt-6 font-serif text-[34px] leading-tight text-ink">To get an idea...</h2>
            <p className="mt-4 max-w-[330px] text-[14px] font-semibold leading-6 text-muted">
              With 1 million BTC, Satoshi could buy all of this — and still have more.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {fortuneMetrics.map((metric) => (
              <Link
                className="relative flex min-h-[112px] items-center gap-4 rounded-[12px] border border-line bg-surface px-4 py-4 transition hover:-translate-y-1 hover:border-ink/20"
                href={metric.href}
                key={metric.title}
              >
                <span className="relative grid size-[70px] shrink-0 place-items-center overflow-hidden rounded-md bg-cream">
                  <HomeVisual {...metric} />
                </span>
                <span>
                  <span className="block font-serif text-[30px] leading-none text-ink">{metric.title}</span>
                  <span className="mt-2 block text-[12px] font-bold leading-4 text-ink">{metric.label}</span>
                </span>
                <span className="absolute bottom-3 right-3 grid size-4 place-items-center rounded-full border border-line text-[10px] text-muted">
                  ?
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
