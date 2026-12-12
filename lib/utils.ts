import type { Locale, LocalizedDreamItem } from "@/types";

function normalizeSearch(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[\p{P}\p{S}]/gu, "")
    .trim();
}

export function matchesCatalogSearch(
  item: Pick<LocalizedDreamItem, "name" | "shortDescription" | "eyebrow">,
  query: string,
) {
  const content = normalizeSearch(`${item.name} ${item.shortDescription} ${item.eyebrow}`);
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
  // Keep short terms together: "wi fi" must not match "with" and "final".
  if (terms.some(term => term.length < 3)) {
    return content.replace(/\s+/g, "").includes(terms.join(""));
  }
  return terms.every(term => content.includes(term));
}

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function isLocale(value: string): value is Locale {
  return value === "en" || value === "pt-br" || value === "es";
}

export function getItemHref(slug: string) {
  return `/collections/${slug}`;
}

export function formatBtc(value: number, locale: Locale) {
  const localeMap: Record<Locale, string> = {
    en: "en-US",
    "pt-br": "pt-BR",
    es: "es-ES",
  };

  return `${new Intl.NumberFormat(localeMap[locale], {
    maximumFractionDigits: 8,
  }).format(value)} BTC`;
}

export function formatUsd(value: number, locale: Locale) {
  const units = {
    en: {
      billion: "billion USD",
      million: "million USD",
    },
    "pt-br": {
      billion: "bilhões USD",
      million: "milhões USD",
    },
    es: {
      billion: "mil millones USD",
      million: "millones USD",
    },
  };

  if (value < 1_000_000) {
    return `≈ ${new Intl.NumberFormat(locale === "en" ? "en-US" : locale === "pt-br" ? "pt-BR" : "es-ES", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(value)}`;
  }
  const divisor = value >= 1_000_000_000 ? 1_000_000_000 : 1_000_000;
  const unit =
    value >= 1_000_000_000 ? units[locale].billion : units[locale].million;
  const amount = value / divisor;
  const formatted = new Intl.NumberFormat(
    locale === "en" ? "en-US" : locale === "pt-br" ? "pt-BR" : "es-ES",
    {
      maximumFractionDigits: amount < 10 ? 2 : 0,
      minimumFractionDigits: amount < 10 ? 2 : 0,
    },
  ).format(amount);

  return `≈ $${formatted} ${unit}`;
}

export function getFortuneShare(priceBtc: number) {
  return (priceBtc / 1_000_000) * 100;
}

export function formatPercent(value: number, locale: Locale) {
  if (value > 0 && value < 0.000001)
    return `< ${new Intl.NumberFormat(locale, { maximumFractionDigits: 6 }).format(0.000001)}`;
  return new Intl.NumberFormat(
    locale === "en" ? "en-US" : locale === "pt-br" ? "pt-BR" : "es-ES",
    {
      maximumFractionDigits:
        (value > 0 && value < 0.1) || (value > 99.9 && value < 100) ? 6 : 1,
    },
  ).format(value);
}
