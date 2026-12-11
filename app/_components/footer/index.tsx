"use client";

import { LocalizedLink as Link } from "@/ui/components/localized-link";
import { getNavItems } from "@/data/site";
import { experienceCopy } from "@/data/experience";
import { repositoryUrl } from "@/lib/site-config";
import { Container } from "@/ui/components/container";
import { useLanguage } from "../language-provider";
import { Logo } from "../header/logo";
import { priceCopy } from "@/data/price-copy";

export function Footer() {
  const { locale } = useLanguage();
  const text = experienceCopy[locale];
  return <footer className="pb-8 pt-8"><Container size="wide">
    <div className="grid gap-10 border-t border-line pt-8 md:grid-cols-[1.1fr_0.8fr_1.1fr]">
      <div><Logo /><p className="mt-5 max-w-sm text-sm leading-6 text-muted">{priceCopy[locale].privacy}</p></div>
      <nav aria-label={text.navigation}><h2 className="font-bold">{text.navigation}</h2><ul className="mt-4 space-y-3 text-sm">{getNavItems(locale).map(item => <li key={item.href}><Link className="hover:text-gold" href={item.href}>{item.label}</Link></li>)}</ul></nav>
      <nav aria-label={text.resources}><h2 className="font-bold">{text.resources}</h2><ul className="mt-4 space-y-3 text-sm">
        <li><Link href={repositoryUrl}>{text.source} ↗</Link></li>
        <li><Link href={`${repositoryUrl}/issues/new`}>{text.contribute} ↗</Link></li>
        <li><Link href="https://bitcoin.org/bitcoin.pdf">{text.whitepaper} ↗</Link></li>
      </ul></nav>
    </div>
    <p className="mt-8 max-w-4xl text-sm leading-6 text-muted">{text.disclaimer}</p>
    <p className="mt-4 text-xs text-muted">Satoshi Dreams · {text.license}</p>
  </Container></footer>;
}
