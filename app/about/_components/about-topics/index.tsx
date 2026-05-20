import { aboutTopics } from "@/data/about";
import { ButtonLink } from "@/ui/components/button";
import { Container } from "@/ui/components/container";
import { Icon } from "@/ui/components/icon";
import { AboutVisualCard } from "../about-visual-card";

export function AboutTopics() {
  return (
    <section className="py-7">
      <Container size="wide">
        <p className="text-[12px] font-bold uppercase text-gold">Explore topics</p>
        <h2 className="mt-4 text-[20px] font-bold leading-tight text-ink">Dive into the subjects that shape the future.</h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {aboutTopics.map((topic) => (
            <AboutVisualCard item={topic} key={topic.title} variant="topic" />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <ButtonLink href="/collections" icon={<Icon name="arrowRight" size={18} />} size="md" variant="secondary">
            view all topics
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
