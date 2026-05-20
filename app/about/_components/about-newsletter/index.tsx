import { Container } from "@/ui/components/container";
import { Icon } from "@/ui/components/icon";

export function AboutNewsletter() {
  return (
    <section className="pb-7 pt-1">
      <Container size="wide">
        <div className="grid gap-5 rounded-[14px] border border-line bg-surface px-7 py-5 shadow-[0_12px_34px_rgba(13,28,47,0.04)] lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="flex items-center gap-5">
            <span className="grid size-12 place-items-center text-muted">
              <Icon name="mail" size={42} />
            </span>
            <p className="text-[14px] font-bold leading-5 text-ink">
              Get new ideas and exclusive content
              <br />
              straight to your inbox.
            </p>
          </div>
          <form className="ml-auto flex h-12 w-full max-w-[360px] overflow-hidden rounded-lg border border-line bg-cream">
            <label className="sr-only" htmlFor="about-email">
              Email
            </label>
            <input
              className="min-w-0 flex-1 bg-transparent px-5 text-sm outline-none placeholder:text-muted/70"
              id="about-email"
              placeholder="your@email.com"
              type="email"
            />
            <button aria-label="Submit" className="grid w-14 place-items-center bg-ink text-cream" type="button">
              <Icon name="arrowRight" size={20} />
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}
