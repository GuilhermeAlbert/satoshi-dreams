"use client";
import { useState } from "react";
import Image from "next/image";
import { getLocalizedItem, getLocalizedItems } from "@/data/catalog";
import { challengeCopy } from "@/data/challenge-copy";
import { encodeChallenge, satsPerBtc, unitSats } from "@/lib/challenge";
import { basePath } from "@/lib/site-config";
import { localizedPath } from "@/lib/i18n";
import { downloadResultCard } from "@/lib/result-card";
import { formatBtc, formatPercent } from "@/lib/utils";
import { Icon } from "@/ui/components/icon";
import { Modal } from "@/ui/components/modal";
import { BudgetSummary } from "@/ui/components/budget-summary";
import { PurchaseControls } from "@/ui/components/purchase-controls";
import { LocalizedLink as Link } from "@/ui/components/localized-link";
import { ShareActions } from "@/ui/components/share-actions";
import { useLanguage } from "../language-provider";
import { useChallenge } from "../challenge-provider";

export function ShoppingCart() {
  const c = useChallenge();
  const { copy, locale } = useLanguage();
  const text = challengeCopy[locale];
  const [confirmReset, setConfirmReset] = useState(false);
  const [imageError, setImageError] = useState(false);
  const shareUrl = `${basePath}${localizedPath("/collections", locale)}?challenge=${encodeURIComponent(encodeChallenge(c.state))}`;
  const suggestions = getLocalizedItems(locale)
    .filter((item) => c.canAdd(item.slug) > 0)
    .sort((a, b) => b.priceUsd - a.priceUsd)
    .slice(0, 3);
  const noticeItem = c.notice ? getLocalizedItem(c.notice.slug, locale) : null;
  const milestone =
    c.remainingSats === 0
      ? text.zero
      : c.percent >= 95
        ? text.almost
        : c.percent >= 50
          ? text.milestone
          : "";
  function close() {
    c.setOpen(false);
    setConfirmReset(false);
  }
  const notice =
    c.notice && noticeItem ? (
      <div className="flex items-center gap-3 text-sm" role="status">
        <Icon name="check" size={17} />
        <span>
          {c.notice.removed ? text.removed : text.added}:{" "}
          <strong>{noticeItem.name}</strong>
        </span>
        {c.notice.removed && (
          <button
            className="ml-auto min-h-11 font-bold underline underline-offset-4"
            type="button"
            onClick={c.undo}
          >
            {text.undo}
          </button>
        )}
      </div>
    ) : null;
  return (
    <>
      {(c.state.items.length > 0 || c.notice?.removed) && (
        <div className="cart-dock">
          {!c.open && c.notice && (
            <div className="cart-toast rounded-2xl border border-line bg-surface p-4 text-ink shadow-card">
              {notice}
            </div>
          )}
          <button
            aria-label={`${text.cart}: ${formatBtc(c.remainingBtc, locale)} ${text.remaining}`}
            aria-haspopup="dialog"
            onClick={() => c.setOpen(true)}
            className="cart-launch w-full rounded-2xl bg-forest px-5 py-4 text-left text-cream shadow-button"
            type="button"
          >
            <span className="flex items-center justify-between gap-5">
              <span className="flex items-center gap-3">
                <span className="relative">
                  <Icon name="bag" size={24} />
                  <span
                    key={c.count}
                    className="cart-count absolute -right-2 -top-2 rounded-full bg-gold-soft px-1.5 text-[10px] font-extrabold text-ink"
                  >
                    {new Intl.NumberFormat(locale, {
                      notation: "compact",
                      maximumFractionDigits: 1,
                    }).format(c.count)}
                  </span>
                </span>
                <span className="text-sm font-bold">{text.collection}</span>
              </span>
              <Icon name="arrowRight" size={18} />
            </span>
            <span className="mt-3 block">
              <BudgetSummary compact />
            </span>
          </button>
        </div>
      )}
      <Modal
        open={c.open}
        onClose={close}
        labelId="cart-title"
        className="cart-dialog"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5 sm:px-8">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-gold">
              Satoshi Dreams
            </p>
            <h2 id="cart-title" className="mt-2 font-serif text-3xl">
              {c.state.finished ? text.result : text.collection}
            </h2>
          </div>
          <button
            aria-label={text.close}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line"
            type="button"
            onClick={close}
          >
            <Icon name="close" size={20} />
          </button>
        </div>
        <div className="cart-body overflow-y-auto overscroll-contain px-6 py-6 sm:px-8">
          <div className="rounded-2xl bg-forest p-5 text-cream">
            <BudgetSummary />
            {milestone && (
              <p className="mt-4 text-sm font-semibold" role="status">
                {milestone}
              </p>
            )}
          </div>
          {c.remainingSats < 0 && (
            <p
              role="alert"
              className="mt-4 rounded-xl bg-gold-soft p-4 text-sm leading-6"
            >
              {text.exceededText}
            </p>
          )}
          {c.state.finished && (
            <p className="mt-5 text-sm leading-7 text-muted">
              {text.resultText}
            </p>
          )}
          <div className="mt-4 min-h-6">{notice}</div>
          {!c.state.items.length ? (
            <div className="py-12 text-center">
              <Icon name="bag" className="mx-auto text-gold" size={38} />
              <p className="mt-5 font-serif text-3xl">{text.empty}</p>
              <p className="mt-4 leading-7 text-muted">{text.emptyText}</p>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {c.state.items.map((purchase) => {
                const item = getLocalizedItem(purchase.slug, locale);
                if (!item) return null;
                return (
                  <li key={item.slug} className="py-5">
                    <div className="flex gap-4">
                      <Link
                        href={`/collections/${item.slug}`}
                        onClick={close}
                        aria-label={`${copy.actions.viewDetails}: ${item.name}`}
                        className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-cream-deep sm:size-20"
                      >
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          sizes="80px"
                          className="artwork-image object-contain p-2"
                        />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <Link
                          onClick={close}
                          className="font-serif text-xl"
                          href={`/collections/${item.slug}`}
                        >
                          {item.name}
                        </Link>
                      </div>
                      <button
                        aria-label={`${text.remove}: ${item.name}`}
                        className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-gold-soft"
                        type="button"
                        onClick={() => c.remove(item.slug)}
                      >
                        <Icon name="trash" size={17} />
                      </button>
                    </div>
                    <div className="mt-3 min-w-0 break-words sm:ml-24">
                      <p className="text-sm font-bold tabular-nums">
                        {formatBtc(
                          (unitSats(item.slug, c.quote) * purchase.quantity) /
                            satsPerBtc,
                          locale,
                        )}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {formatBtc(
                          unitSats(item.slug, c.quote) / satsPerBtc,
                          locale,
                        )}{" "}
                        {text.unit}
                      </p>
                    </div>
                    {!c.state.finished && (
                      <div className="mt-4 sm:ml-24">
                        <PurchaseControls slug={item.slug} name={item.name} />
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
          {c.state.items.length > 0 &&
            !c.state.finished &&
            c.percent >= 90 &&
            suggestions.length > 0 && (
              <section className="mt-6 rounded-xl border border-line p-4">
                <h3 className="font-serif text-xl">{text.fitSuggestions}</h3>
                {suggestions.map((item) => (
                  <button
                    className="flex min-h-12 w-full items-center justify-between gap-3 border-b border-line py-3 text-left text-sm last:border-0"
                    type="button"
                    key={item.slug}
                    onClick={() => c.add(item.slug)}
                  >
                    <span>
                      {item.name}
                      <span className="mt-1 block text-xs text-muted">
                        {formatBtc(
                          unitSats(item.slug, c.quote) / satsPerBtc,
                          locale,
                        )}
                      </span>
                    </span>
                    <Icon name="plus" size={18} />
                  </button>
                ))}
              </section>
            )}
          {c.state.items.length > 0 && (
            <section className="mt-7 border-t border-line pt-6">
              <ShareActions
                label={text.share}
                copiedLabel={copy.actions.copied}
                copyLabel={copy.actions.copyLink}
                shareLabel={copy.actions.share}
                sharedLabel={copy.actions.shared}
                title="Satoshi Dreams"
                text={`${formatBtc(c.spentBtc, locale)} ${text.resultShare} (${formatPercent(c.percent, locale)}%).`}
                url={shareUrl}
              />
              <button
                className="mt-5 min-h-11 text-sm font-bold underline underline-offset-4"
                type="button"
                onClick={async () => {
                  try {
                    await downloadResultCard(c.state, c.quote, locale);
                    setImageError(false);
                  } catch {
                    setImageError(true);
                  }
                }}
              >
                {text.download} ↗
              </button>
              {imageError && (
                <p role="alert" className="text-sm text-muted">
                  {text.imageFailed}
                </p>
              )}
            </section>
          )}
          <p className="mt-6 text-xs leading-6 text-muted">
            {text.safe}
            <br />
            {c.state.quote ? text.frozen : text.previewQuote}:{" "}
            <time dateTime={c.quote.fetchedAt}>
              {new Date(c.quote.fetchedAt).toLocaleString(locale, {
                timeZone: "UTC",
              })}{" "}
              UTC
            </time>
          </p>
        </div>
        <div className="cart-footer border-t border-line bg-surface px-6 py-5 sm:px-8">
          {confirmReset ? (
            <div>
              <h3 className="font-serif text-xl">{text.resetTitle}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {text.resetText}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  className="rounded-full bg-ink px-5 py-3 text-sm font-bold text-cream"
                  type="button"
                  onClick={() => {
                    c.reset();
                    setConfirmReset(false);
                  }}
                >
                  {text.confirmReset}
                </button>
                <button
                  className="rounded-full border border-line px-5 py-3 text-sm font-bold"
                  type="button"
                  onClick={() => setConfirmReset(false)}
                >
                  {text.cancel}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              {c.state.items.length > 0 && (
                <>
                  <button
                    className="flex-1 rounded-full bg-forest px-5 py-3.5 text-sm font-bold text-cream disabled:opacity-40"
                    disabled={c.remainingSats < 0}
                    type="button"
                    onClick={() => (c.state.finished ? c.resume() : c.finish())}
                  >
                    {c.state.finished ? text.continue : text.finish}
                  </button>
                  <button
                    className="min-h-11 px-3 text-sm font-bold"
                    type="button"
                    onClick={() => setConfirmReset(true)}
                  >
                    {text.reset}
                  </button>
                </>
              )}
              <Link
                onClick={close}
                className="w-full py-2 text-center text-sm font-bold underline underline-offset-4"
                href="/collections"
              >
                {text.viewAll}
              </Link>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}
