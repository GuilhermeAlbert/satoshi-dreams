"use client";

import { dreamMetrics } from "@/data/home";
import { Container } from "@/ui/components/container";
import { Icon } from "@/ui/components/icon";

export function DreamMetricsStrip() {
  return (
    <section className="py-8">
      <Container size="wide">
        <div className="grid overflow-hidden rounded-[18px] border border-line bg-surface px-6 py-6 shadow-[0_14px_42px_rgba(13,28,47,0.05)] sm:grid-cols-2 lg:grid-cols-4">
          {dreamMetrics.map((metric) => (
            <article
              className="flex min-h-[86px] items-center gap-5 px-5 py-3 lg:border-l lg:border-line first:lg:border-l-0"
              key={metric.title}
            >
              <span className="grid size-[58px] shrink-0 place-items-center text-gold">
                <Icon name={metric.icon} size={42} />
              </span>
              <span>
                <span className="block font-serif text-[20px] leading-tight text-ink">{metric.title}</span>
                <span className="mt-1 block text-[13px] font-semibold text-muted">{metric.label}</span>
              </span>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
