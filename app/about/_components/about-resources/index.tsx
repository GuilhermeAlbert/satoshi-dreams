import { aboutResources } from "@/data/about";
import { ButtonLink } from "@/ui/components/button";
import { Container } from "@/ui/components/container";
import { Icon } from "@/ui/components/icon";
import { AboutVisualCard } from "../about-visual-card";

export function AboutResources() {
  return (
    <section className="py-7">
      <Container size="wide">
        <p className="text-[12px] font-bold uppercase text-gold">Resources</p>
        <h2 className="mt-4 text-[20px] font-bold leading-tight text-ink">Learn, explore and expand your mind.</h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {aboutResources.map((resource) => (
            <AboutVisualCard item={resource} key={resource.title} />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <ButtonLink href="/collections" icon={<Icon name="arrowRight" size={18} />} size="md" variant="secondary">
            view all resources
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
