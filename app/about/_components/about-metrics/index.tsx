import { aboutMetrics } from "@/data/about";
import { Container } from "@/ui/components/container";
import { Icon } from "@/ui/components/icon";

export function AboutMetrics() {
  return (
    <section className="pb-14">
      <Container size="wide">
        <div className="grid overflow-hidden rounded-[18px] border border-line bg-surface/86 px-6 py-6 shadow-[0_16px_45px_rgba(13,28,47,0.04)] sm:grid-cols-2 xl:grid-cols-4">
          {aboutMetrics.map((metric) => (
            <article className="flex min-h-[86px] items-center gap-5 px-5 py-3 xl:border-l xl:border-line first:xl:border-l-0" key={metric.value}>
              <span className={metric.tone === "solid" ? "grid size-[64px] shrink-0 place-items-center rounded-full bg-[#f5821f] text-cream" : "grid size-[64px] shrink-0 place-items-center rounded-full border border-line bg-cream text-gold"}>
                <Icon name={metric.icon} size={38} />
              </span>
              <span>
                <span className="block font-serif text-[20px] font-bold leading-tight text-ink">{metric.value}</span>
                <span className="mt-1 block text-[13px] font-semibold text-muted">{metric.label}</span>
              </span>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
