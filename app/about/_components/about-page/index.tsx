"use client";

import { experienceCopy } from "@/data/experience";
import { repositoryUrl } from "@/lib/site-config";
import { Container } from "@/ui/components/container";
import { LocalizedLink as Link } from "@/ui/components/localized-link";
import { useLanguage } from "@/app/_components/language-provider";
import { AboutHero } from "../about-hero";
import { AboutCta } from "../about-cta";

export function AboutPage() {
  const { locale } = useLanguage();
  const text = experienceCopy[locale];
  const links = [[text.whitepaper,"https://bitcoin.org/bitcoin.pdf"],["Bitcoin Developer Guide","https://developer.bitcoin.org/devguide/"],[text.source,repositoryUrl],[text.methodology,"/how-it-works"]];
  return <main id="main-content"><AboutHero />
    <section className="py-8"><Container size="wide"><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{text.aboutMetrics.map(([value,label]) => <div className="rounded-xl border border-line bg-surface p-6" key={label}><p className="font-serif text-2xl">{value}</p><p className="mt-3 text-sm text-muted">{label}</p></div>)}</div></Container></section>
    <section className="py-12"><Container size="wide"><h2 className="font-serif text-3xl">{text.aboutResources}</h2><p className="mt-4 max-w-2xl leading-7 text-muted">{text.aboutResourcesText}</p><div className="mt-7 grid gap-5 sm:grid-cols-2">{links.map(([label,href]) => <Link key={href} href={href} className="rounded-xl border border-line bg-surface p-6 font-bold hover:border-gold">{label} ↗</Link>)}</div><p className="mt-8 max-w-3xl text-sm leading-7 text-muted">{text.disclaimer}</p></Container></section>
    <AboutCta />
  </main>;
}
