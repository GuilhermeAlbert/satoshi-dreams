"use client";

import { getLocalizedItems } from "@/data/catalog";
import { experienceCopy } from "@/data/experience";

import { Container } from "@/ui/components/container";
import { LocalizedLink as Link } from "@/ui/components/localized-link";
import { useLanguage } from "../../language-provider";
import { useChallenge } from "../../challenge-provider";


export function FortuneScale() {
  const { locale } = useLanguage();
  const text = experienceCopy[locale];
  const challenge = useChallenge();
  const items = getLocalizedItems(locale).filter(item => ["gulfstream-g650er", "necker-island", "ferrari-collection", "monaco"].includes(item.slug));
  return <section className="py-10"><Container size="wide"><div className="rounded-2xl border border-line bg-surface p-7 sm:p-10">
    <h2 className="font-serif text-3xl">{text.scale}</h2><p className="mt-4 max-w-2xl leading-7 text-muted">{text.scaleText}</p>
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{items.map(item => {
      const count = challenge.canAdd(item.slug);
      return <Link key={item.slug} href={`/collections/${item.slug}`} className="rounded-xl border border-line p-5 hover:border-gold"><span className="block font-serif text-4xl">{count > 0 ? count : "0"}</span><span className="mt-3 block font-bold">{item.name}</span><span className="mt-2 block text-xs text-muted">{count > 0 ? text.units : text.zero}</span></Link>;
    })}</div>
  </div></Container></section>;
}
