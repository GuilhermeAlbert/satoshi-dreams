export type BitcoinQuote = { usd: number; fetchedAt: string };

export const bitcoinPriceUrl = "https://api.coinbase.com/v2/prices/BTC-USD/spot";
export const quoteStorageKey = "satoshi-dreams.bitcoin-quote.v1";

export function toBtc(priceUsd: number, usdPerBtc: number) {
  if (!Number.isFinite(usdPerBtc) || usdPerBtc <= 0) throw new Error("Invalid BTC/USD rate");
  return priceUsd / usdPerBtc;
}

export function parseStoredQuote(raw: string | null): BitcoinQuote | null {
  try {
    const value = JSON.parse(raw ?? "null");
    if (!value || typeof value.usd !== "number" || !Number.isFinite(value.usd) || value.usd <= 0) return null;
    if (typeof value.fetchedAt !== "string") return null;
    const time = Date.parse(value.fetchedAt);
    if (!Number.isFinite(time) || time > Date.now() + 300_000) return null;
    return { usd: value.usd, fetchedAt: value.fetchedAt };
  } catch {
    return null;
  }
}

export async function fetchBitcoinQuote(fetcher: typeof fetch = fetch): Promise<BitcoinQuote> {
  const response = await fetcher(bitcoinPriceUrl, { signal: AbortSignal.timeout(8_000), cache: "no-store" });
  if (!response.ok) throw new Error(`Quote request failed: ${response.status}`);
  const { data } = await response.json();
  const usd = Number(data?.amount);
  if (data?.base !== "BTC" || data?.currency !== "USD" || !Number.isFinite(usd) || usd <= 0) {
    throw new Error("Invalid Coinbase spot quote");
  }
  return { usd, fetchedAt: new Date().toISOString() };
}
