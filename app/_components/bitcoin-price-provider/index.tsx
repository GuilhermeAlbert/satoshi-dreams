"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { bitcoinQuote } from "@/data/bitcoin-quote";
import {
  fetchBitcoinQuote,
  parseStoredQuote,
  quoteStorageKey,
  type BitcoinQuote,
} from "@/lib/bitcoin-price";

const BitcoinPriceContext = createContext({
  quote: bitcoinQuote,
  live: false,
  refresh: async (): Promise<BitcoinQuote | null> => null,
});

export function BitcoinPriceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, setState] = useState({ quote: bitcoinQuote, live: false });
  const latest = useRef<BitcoinQuote>(bitcoinQuote);
  const mounted = useRef(false);
  const pending = useRef<Promise<BitcoinQuote | null> | null>(null);
  const refresh = useCallback(() => {
    if (pending.current) return pending.current;
    pending.current = (async () => {
      try {
        const quote = await fetchBitcoinQuote();
        latest.current = quote;
        if (mounted.current) {
          setState({ quote, live: true });
          try {
            localStorage.setItem(quoteStorageKey, JSON.stringify(quote));
          } catch {
            /* In-memory fallback remains available. */
          }
        }
        return quote;
      } catch {
        if (mounted.current) setState({ quote: latest.current, live: false });
        return null;
      } finally {
        pending.current = null;
      }
    })();
    return pending.current;
  }, []);
  useEffect(() => {
    mounted.current = true;
    try {
      const stored = parseStoredQuote(localStorage.getItem(quoteStorageKey));
      if (
        stored &&
        Date.parse(stored.fetchedAt) > Date.parse(latest.current.fetchedAt)
      )
        latest.current = stored;
    } catch {
      /* Build quote is always available. */
    }
    const start = setTimeout(() => {
      setState({ quote: latest.current, live: false });
      void refresh();
    }, 0);
    const timer = setInterval(() => {
      void refresh();
    }, 300_000);
    return () => {
      mounted.current = false;
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [refresh]);
  return (
    <BitcoinPriceContext.Provider value={{ ...state, refresh }}>
      {children}
    </BitcoinPriceContext.Provider>
  );
}
export function useBitcoinPrice() {
  return useContext(BitcoinPriceContext);
}
