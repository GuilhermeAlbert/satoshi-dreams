"use client";
import { useState } from "react";
import { challengeCopy } from "@/data/challenge-copy";
import { priceCopy } from "@/data/price-copy";
import { useLanguage } from "../language-provider";
import { useBitcoinPrice } from "../bitcoin-price-provider";
import { useChallenge } from "../challenge-provider";
import { Container } from "@/ui/components/container";
import { Icon } from "@/ui/components/icon";
import { Modal } from "@/ui/components/modal";

export function BitcoinTicker() {
  const { locale } = useLanguage();
  const c = useChallenge();
  const price = useBitcoinPrice();
  const text = challengeCopy[locale];
  const p = priceCopy[locale];
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const currency = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  });
  const fixed = Boolean(c.state.quote);
  return (
    <section
      className="border-y border-line bg-surface/70 py-3"
      aria-label={p.quote}
    >
      <Container
        size="wide"
        className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 text-xs"
      >
        <p className="flex items-center gap-2">
          <Icon name="bitcoin" className="text-gold" size={16} />
          <strong className="tabular-nums">
            1 BTC = {currency.format(c.quote.usd)}
          </strong>
          <span className="hidden text-muted sm:inline">
            · {fixed ? text.frozen : price.live ? p.live : p.cached}
          </span>
        </p>
        <button
          className="min-h-8 font-semibold underline decoration-line underline-offset-4"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
          type="button"
        >
          {text.quoteDetails} ↗
        </button>
      </Container>
      <Modal open={open} onClose={() => setOpen(false)} labelId="quote-title">
        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 id="quote-title" className="font-serif text-3xl">
              {text.quoteDetails}
            </h2>
            <button
              type="button"
              aria-label={text.close}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-line"
              onClick={() => setOpen(false)}
            >
              <Icon name="close" />
            </button>
          </div>
          <p className="mt-6 text-xs font-bold uppercase tracking-wider text-gold">
            {fixed ? text.frozen : text.previewQuote}
          </p>
          <p className="mt-3 text-2xl font-extrabold tabular-nums">
            1 BTC = {currency.format(c.quote.usd)}
          </p>
          <p className="mt-3 text-sm leading-6 text-muted">
            {text.quoteDate}{" "}
            <time dateTime={c.quote.fetchedAt}>
              {new Date(c.quote.fetchedAt).toLocaleString(locale, {
                timeZone: "UTC",
              })}{" "}
              UTC
            </time>
          </p>
          <p className="mt-6 text-sm leading-7 text-muted">
            {fixed ? text.refreshExplain : text.locked}
          </p>
          <p className="mt-3 text-sm leading-7 text-muted">{p.reference}</p>
          <button
            className="mt-6 min-h-12 rounded-full bg-forest px-6 py-3 text-sm font-bold text-cream disabled:opacity-50"
            type="button"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              setMessage("");
              const ok = await c.refreshQuote();
              setMessage(ok ? text.updated : text.refreshFailed);
              setBusy(false);
            }}
          >
            {busy ? text.updating : fixed ? text.refreshConfirm : text.refresh}
          </button>
          <p role="status" className="mt-4 text-sm leading-6">
            {message}
          </p>
          <a
            className="mt-5 inline-block min-h-11 text-xs font-bold underline underline-offset-4"
            href="https://www.coinbase.com/price/bitcoin"
            target="_blank"
            rel="noreferrer"
          >
            {p.source} ↗
          </a>
        </div>
      </Modal>
    </section>
  );
}
