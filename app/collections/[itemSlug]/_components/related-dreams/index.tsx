import { DreamCard } from "@/ui/components/dream-card";
import { Container } from "@/ui/components/container";
import type { RelatedDreamsProps } from "./types";
export function RelatedDreams({items,locale,title}: RelatedDreamsProps) {
  return <section className="pb-14"><Container size="wide"><div className="rounded-2xl bg-sage p-6 sm:p-8"><h2 className="max-w-2xl font-serif text-3xl">{title}</h2><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">{items.map(item => <DreamCard key={item.slug} item={item} locale={locale} />)}</div></div></Container></section>;
}
