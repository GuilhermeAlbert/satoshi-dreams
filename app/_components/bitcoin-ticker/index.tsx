"use client";

import { priceCopy } from "@/data/price-copy";
import { fortuneBtc } from "@/lib/site-config";
import { useLanguage } from "../language-provider";
import { useBitcoinPrice } from "../bitcoin-price-provider";
import { Container } from "@/ui/components/container";

export function BitcoinTicker() {
  const { locale } = useLanguage();
  const { quote, live } = useBitcoinPrice();
  const text = priceCopy[locale];
  const currency = new Intl.NumberFormat(locale, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  return <section className="border-y border-line bg-surface/70 py-6" aria-label={text.quote}>
    <Container size="wide" className="grid items-center gap-6 md:grid-cols-[1fr_1fr_auto]">
      <div><p className="text-xs font-bold uppercase tracking-wide text-muted">{text.quote}</p><p className="mt-2 font-serif text-3xl">1 BTC = {currency.format(quote.usd)}</p></div>
      <div><p className="text-xs font-bold uppercase tracking-wide text-muted">{text.budget}</p><p className="mt-2 font-serif text-3xl">{currency.format(quote.usd * fortuneBtc)}</p></div>
      <div className="text-xs leading-6 text-muted"><p className="font-bold text-ink" role="status"><span aria-hidden="true" className={`mr-2 inline-block size-2 rounded-full ${live ? "bg-emerald-700" : "bg-gold"}`} />{live ? text.live : text.cached}</p><p>{text.updated} <time dateTime={quote.fetchedAt}>{quote.fetchedAt.replace("T", " ").slice(0, 16)} UTC</time></p><a className="underline underline-offset-4" href="https://www.coinbase.com/price/bitcoin" target="_blank" rel="noreferrer">{text.source} ↗</a></div>
    </Container>
  </section>;
}
