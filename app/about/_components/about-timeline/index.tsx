import { aboutTimeline } from "@/data/about";
import { Container } from "@/ui/components/container";
import { Icon } from "@/ui/components/icon";

export function AboutTimeline() {
  return (
    <section className="pb-11 pt-7">
      <Container size="wide">
        <p className="text-[12px] font-bold uppercase text-gold">The journey so far</p>
        <h2 className="mt-4 text-[20px] font-bold leading-tight text-ink">From an idea to a global movement.</h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-4">
          {aboutTimeline.map((item, index) => (
            <article className="relative flex items-center gap-5" key={item.title}>
              {index < aboutTimeline.length - 1 ? (
                <span className="absolute left-[88px] right-[-22px] top-1/2 hidden border-t border-dashed border-gold/70 lg:block" />
              ) : null}
              <span className="relative z-10 grid size-[70px] shrink-0 place-items-center rounded-full border border-line bg-surface text-gold">
                <Icon name={item.icon} size={34} />
              </span>
              <span className="relative z-10">
                <span className="block font-serif text-[20px] font-bold leading-tight text-ink">{item.title}</span>
                <span className="mt-2 block max-w-[210px] text-[13px] font-semibold leading-5 text-muted">{item.description}</span>
              </span>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
