"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  getLocalizedCategories,
  getLocalizedItems,
  getLocalizedItem,
} from "@/data/catalog";
import { experienceCopy } from "@/data/experience";
import { challengeCopy } from "@/data/challenge-copy";
import { useChallenge } from "@/app/_components/challenge-provider";
import {
  challengeTotals,
  emptyChallenge,
  parseChallenge,
} from "@/lib/challenge";
import { parseCollection } from "@/lib/collections";
import { basePath } from "@/lib/site-config";
import { cx, formatBtc, formatPercent } from "@/lib/utils";
import { Container } from "@/ui/components/container";
import { DreamCard } from "@/ui/components/dream-card";
import { BudgetSummary } from "@/ui/components/budget-summary";
import { Icon } from "@/ui/components/icon";
import { useLanguage } from "@/app/_components/language-provider";
function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function CollectionsPage() {
  const { copy, locale } = useLanguage();
  const text = challengeCopy[locale];
  const c = useChallenge();
  const categories = getLocalizedCategories(locale).filter(
    (entry) => entry.itemCount > 0,
  );
  const items = getLocalizedItems(locale);
  const params = useSearchParams();
  const pathname = usePathname();
  const searchInput = useRef<HTMLInputElement>(null);
  const [confirmImport, setConfirmImport] = useState(false);
  const requestedCategory = params.get("category");
  const category = categories.some((entry) => entry.id === requestedCategory)
    ? requestedCategory
    : "all";
  const query = params.get("q") ?? "";
  const saved = params.get("saved") === "1";
  const affordable = params.get("affordable") === "1";
  const sort = params.get("sort") ?? "featured";
  const raw = params.get("challenge");
  const legacy = params.get("dreams");
  const isShared = raw !== null || legacy !== null;
  const shared = useMemo(
    () =>
      raw !== null
        ? parseChallenge(raw)
        : legacy
          ? {
              ...emptyChallenge,
              quote: c.quote,
              items: parseCollection(legacy).map((slug) => ({
                slug,
                quantity: 1,
              })),
            }
          : null,
    [raw, legacy, c.quote],
  );
  const sharedTotals = shared ? challengeTotals(shared, c.quote) : null;
  useEffect(() => {
    if (searchInput.current && document.activeElement !== searchInput.current)
      searchInput.current.value = query;
  }, [query]);
  const filtered = items
    .filter(
      (item) =>
        (category === "all" || item.category === category) &&
        (!saved || c.quantity(item.slug) > 0) &&
        (!affordable || c.canAdd(item.slug) > 0) &&
        normalize(
          `${item.name} ${item.shortDescription} ${item.eyebrow}`,
        ).includes(normalize(query)),
    )
    .sort((a, b) =>
      sort === "low"
        ? a.priceUsd - b.priceUsd
        : sort === "high"
          ? b.priceUsd - a.priceUsd
          : 0,
    );
  function update(key: string, value: string | null) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    window.history.replaceState(
      null,
      "",
      `${basePath}${pathname}${next.size ? `?${next}` : ""}`,
    );
  }
  const pill = (active: boolean) =>
    cx(
      "min-h-11 rounded-full border px-4 py-2.5 text-xs font-bold transition",
      active
        ? "border-forest bg-forest text-cream"
        : "border-line bg-surface hover:border-forest/40",
    );
  return (
    <main id="main-content">
      <section className="border-b border-line pb-9 pt-10 sm:py-12">
        <Container
          size="wide"
          className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr]"
        >
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[.17em] text-gold">
              {formatBtc(1000000, locale)} · Satoshi Dreams
            </p>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.06] sm:text-5xl">
              {text.catalog}
            </h1>
            <p className="mt-4 text-base leading-7 text-muted">
              {text.catalogIntro}
            </p>
          </div>
          <div className="rounded-2xl border border-forest/15 bg-sage/50 p-5 sm:p-6">
            <BudgetSummary />
            <button
              className="mt-4 min-h-11 text-sm font-bold underline underline-offset-4"
              type="button"
              onClick={() => c.setOpen(true)}
            >
              {text.collection} ({new Intl.NumberFormat(locale).format(c.count)}
              ) ↗
            </button>
          </div>
        </Container>
      </section>
      {isShared && (
        <section className="pt-8">
          <Container size="wide">
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <h2 className="font-serif text-3xl">{text.shareTitle}</h2>
              {shared && shared.items.length > 0 && sharedTotals ? (
                <>
                  <p className="mt-4 font-bold tabular-nums">
                    {formatPercent(sharedTotals.percent, locale)}% {text.used} ·{" "}
                    {formatBtc(sharedTotals.spentBtc, locale)}
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    {text.remaining}:{" "}
                    {formatBtc(sharedTotals.remainingBtc, locale)}
                  </p>
                  <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                    {shared.items.map((p) => (
                      <li key={p.slug}>
                        {new Intl.NumberFormat(locale).format(p.quantity)} ×{" "}
                        {getLocalizedItem(p.slug, locale)?.name}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs leading-6 text-muted">
                    {text.frozen}: $
                    {sharedTotals.quote.usd.toLocaleString(locale)} / BTC ·{" "}
                    {sharedTotals.quote.fetchedAt.slice(0, 10)}
                  </p>
                  {confirmImport ? (
                    <div className="mt-5">
                      <p className="font-bold">{text.importTitle}</p>
                      <p className="mt-2 text-sm leading-6 text-muted">
                        {text.importText}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <button
                          className="rounded-full bg-forest px-5 py-3 text-sm font-bold text-cream"
                          type="button"
                          onClick={() => {
                            c.replace({ ...shared, finished: false });
                            setConfirmImport(false);
                            c.setOpen(true);
                          }}
                        >
                          {text.import}
                        </button>
                        <button
                          className="min-h-11 px-4 text-sm font-bold"
                          type="button"
                          onClick={() => setConfirmImport(false)}
                        >
                          {text.cancel}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      className="mt-5 rounded-full bg-forest px-5 py-3 text-sm font-bold text-cream"
                      type="button"
                      onClick={() => {
                        if (c.state.items.length) setConfirmImport(true);
                        else {
                          c.replace({ ...shared, finished: false });
                          c.setOpen(true);
                        }
                      }}
                    >
                      {text.import}
                    </button>
                  )}
                </>
              ) : (
                <p className="mt-4 text-muted" role="status">
                  {text.invalid}
                </p>
              )}
              <button
                className="ml-4 mt-5 min-h-11 text-sm font-bold underline underline-offset-4"
                type="button"
                onClick={() => {
                  const next = new URLSearchParams(params.toString());
                  next.delete("challenge");
                  next.delete("dreams");
                  window.history.replaceState(
                    null,
                    "",
                    `${basePath}${pathname}${next.size ? `?${next}` : ""}`,
                  );
                }}
              >
                {text.viewAll}
              </button>
            </div>
          </Container>
        </section>
      )}
      <section id="catalog" className="py-8 sm:py-10">
        <Container size="wide">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif text-3xl">{text.all}</h2>
            <label className="w-full sm:max-w-sm">
              <span className="sr-only">{copy.common.searchPlaceholder}</span>
              <input
                type="search"
                className="h-12 w-full rounded-full border border-line bg-surface px-5 text-sm"
                ref={searchInput}
                defaultValue={query}
                placeholder={copy.common.searchPlaceholder}
                onChange={(event) => update("q", event.target.value)}
              />
            </label>
          </div>
          <div
            className="mt-6 flex flex-wrap gap-2"
            aria-label={copy.home.categoriesTitle}
          >
            {[
              { id: "all", title: copy.common.allCategories },
              ...categories,
            ].map((entry) => (
              <button
                aria-pressed={category === entry.id}
                className={pill(category === entry.id)}
                key={entry.id}
                type="button"
                onClick={() =>
                  update("category", entry.id === "all" ? null : entry.id)
                }
              >
                {entry.title}
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 border-b border-line pb-6">
            <button
              aria-pressed={affordable}
              className={pill(affordable)}
              type="button"
              onClick={() => update("affordable", affordable ? null : "1")}
            >
              <span className="flex items-center gap-2">
                <Icon name="wallet" size={15} />
                {text.affordable}
              </span>
            </button>
            <button
              aria-pressed={saved}
              className={pill(saved)}
              type="button"
              onClick={() => update("saved", saved ? null : "1")}
            >
              {text.saved} ({c.state.items.length})
            </button>
            <label className="ml-auto flex items-center gap-2 text-xs font-semibold">
              <span>{text.sort}</span>
              <select
                value={sort}
                onChange={(event) =>
                  update(
                    "sort",
                    event.target.value === "featured"
                      ? null
                      : event.target.value,
                  )
                }
                className="min-h-11 rounded-full border border-line bg-surface px-3"
              >
                <option value="featured">{text.featured}</option>
                <option value="low">{text.low}</option>
                <option value="high">{text.high}</option>
              </select>
            </label>
          </div>
          <p className="mt-6 text-xs text-muted" role="status">
            {filtered.length}{" "}
            {filtered.length === 1
              ? experienceCopy[locale].count.slice(0, -1)
              : experienceCopy[locale].count}
          </p>
          {filtered.length ? (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((item) => (
                <DreamCard item={item} key={item.slug} locale={locale} />
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border border-line bg-surface p-10 text-center">
              <p className="font-serif text-2xl">
                {saved ? copy.common.savedEmpty : copy.common.noResults}
              </p>
              <button
                className="mt-5 min-h-11 font-bold underline underline-offset-4"
                onClick={() => {
                  if (searchInput.current) searchInput.current.value = "";
                  window.history.replaceState(
                    null,
                    "",
                    `${basePath}${pathname}`,
                  );
                }}
                type="button"
              >
                {experienceCopy[locale].clearFilters}
              </button>
            </div>
          )}
        </Container>
      </section>
    </main>
  );
}
