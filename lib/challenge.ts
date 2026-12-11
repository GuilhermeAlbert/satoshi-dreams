import { dreamItems } from "@/data/catalog";
import { parseStoredQuote, type BitcoinQuote } from "@/lib/bitcoin-price";
import { fortuneBtc } from "@/lib/site-config";

export const satsPerBtc = 100_000_000;
export const budgetSats = fortuneBtc * satsPerBtc;
export type Purchase = { slug: string; quantity: number };
export type Challenge = {
  version: 2;
  items: Purchase[];
  quote: BitcoinQuote | null;
  finished: boolean;
};
export const emptyChallenge: Challenge = {
  version: 2,
  items: [],
  quote: null,
  finished: false,
};
const catalog = new Map(dreamItems.map((item) => [item.slug, item]));

export function unitSats(slug: string, quote: BitcoinQuote) {
  const item = catalog.get(slug);
  return item
    ? Math.max(1, Math.round((item.priceUsd / quote.usd) * satsPerBtc))
    : 0;
}

export function challengeTotals(challenge: Challenge, fallback: BitcoinQuote) {
  const quote = challenge.quote ?? fallback;
  const spentSats = challenge.items.reduce(
    (total, item) => total + unitSats(item.slug, quote) * item.quantity,
    0,
  );
  const remainingSats = budgetSats - spentSats;
  return {
    quote,
    spentSats,
    remainingSats,
    spentBtc: spentSats / satsPerBtc,
    remainingBtc: remainingSats / satsPerBtc,
    percent: (spentSats / budgetSats) * 100,
    count: challenge.items.reduce((total, item) => total + item.quantity, 0),
  };
}

export function maxAdditional(
  challenge: Challenge,
  slug: string,
  fallback: BitcoinQuote,
) {
  const { quote, remainingSats } = challengeTotals(challenge, fallback);
  const cost = unitSats(slug, quote);
  return cost ? Math.max(0, Math.floor(remainingSats / cost)) : 0;
}

export function setPurchaseQuantity(
  challenge: Challenge,
  slug: string,
  quantity: number,
  quote: BitcoinQuote,
): Challenge {
  if (!catalog.has(slug) || !Number.isSafeInteger(quantity) || quantity < 0)
    return challenge;
  const current =
    challenge.items.find((item) => item.slug === slug)?.quantity ?? 0;
  if (
    quantity === current ||
    (quantity > current &&
      quantity - current > maxAdditional(challenge, slug, quote))
  )
    return challenge;
  const items = challenge.items.filter((item) => item.slug !== slug);
  if (quantity) items.push({ slug, quantity });
  return {
    version: 2,
    items,
    quote: challenge.quote ?? quote,
    finished: false,
  };
}

export function parseChallenge(raw: string | null): Challenge | null {
  if (!raw || raw.length > 16_000) return null;
  try {
    const value = JSON.parse(raw);
    if (
      value?.version !== 2 ||
      !Array.isArray(value.items) ||
      value.items.length > catalog.size
    )
      return null;
    const quote = parseStoredQuote(JSON.stringify(value.quote));
    if (!quote && value.items.length === 0 && value.quote === null)
      return { ...emptyChallenge };
    if (!quote || quote.usd < 0.01 || quote.usd > 1e12) return null;
    const seen = new Set<string>();
    const items: Purchase[] = [];
    let total = 0;
    for (const item of value.items) {
      if (
        !item ||
        !catalog.has(item.slug) ||
        seen.has(item.slug) ||
        !Number.isSafeInteger(item.quantity) ||
        item.quantity < 1
      )
        return null;
      seen.add(item.slug);
      total += unitSats(item.slug, quote) * item.quantity;
      if (!Number.isSafeInteger(total)) return null;
      items.push({ slug: item.slug, quantity: item.quantity });
    }
    return { version: 2, items, quote, finished: value.finished === true };
  } catch {
    return null;
  }
}

export function encodeChallenge(challenge: Challenge) {
  return JSON.stringify(challenge);
}
