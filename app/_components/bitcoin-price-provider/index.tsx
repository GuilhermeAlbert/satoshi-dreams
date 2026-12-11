"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { bitcoinQuote } from "@/data/bitcoin-quote";
import { fetchBitcoinQuote, parseStoredQuote, quoteStorageKey, type BitcoinQuote } from "@/lib/bitcoin-price";

const BitcoinPriceContext = createContext({ quote: bitcoinQuote, live: false });

export function BitcoinPriceProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState({ quote: bitcoinQuote, live: false });

  useEffect(() => {
    let active = true;
    let pending = false;
    let latest: BitcoinQuote = bitcoinQuote;
    try {
      const stored = parseStoredQuote(localStorage.getItem(quoteStorageKey));
      if (stored && Date.parse(stored.fetchedAt) > Date.parse(latest.fetchedAt)) latest = stored;
    } catch { /* The build snapshot works when browser storage is disabled. */ }

    async function refresh() {
      if (pending) return;
      pending = true;
      try {
        const quote = await fetchBitcoinQuote();
        latest = quote;
        if (active) {
          setState({ quote, live: true });
          try { localStorage.setItem(quoteStorageKey, JSON.stringify(quote)); } catch { /* Keep the in-memory quote. */ }
        }
      } catch {
        if (active) setState({ quote: latest, live: false });
      } finally {
        pending = false;
      }
    }

    // Defer the initial cache read/render to avoid synchronous effect state updates.
    const start = setTimeout(() => { setState({ quote: latest, live: false }); void refresh(); }, 0);
    const timer = setInterval(() => { void refresh(); }, 300_000);
    return () => { active = false; clearTimeout(start); clearInterval(timer); };
  }, []);

  return <BitcoinPriceContext.Provider value={state}>{children}</BitcoinPriceContext.Provider>;
}

export function useBitcoinPrice() { return useContext(BitcoinPriceContext); }
