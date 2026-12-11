"use client";

import {
  createContext,
  useContext,
  useRef,
  useState,
  useSyncExternalStore,
  useEffect,
} from "react";
import {
  challengeTotals,
  emptyChallenge,
  maxAdditional,
} from "@/lib/challenge";
import { createChallengeStore } from "@/lib/challenge-store";
import { useBitcoinPrice } from "../bitcoin-price-provider";

const store = createChallengeStore();
const getServerSnapshot = () => emptyChallenge;

function useChallengeState() {
  const state = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    getServerSnapshot,
  );
  const price = useBitcoinPrice();
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState<{
    slug: string;
    removed: boolean;
    id: number;
  } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const totals = challengeTotals(state, price.quote);
  function setQuantity(slug: string, quantity: number) {
    const before =
      state.items.find((item) => item.slug === slug)?.quantity ?? 0;
    if (store.setQuantity(slug, quantity, price.quote)) {
      if (timer.current) clearTimeout(timer.current);
      setNotice({ slug, removed: quantity < before, id: Date.now() });
      timer.current = setTimeout(() => setNotice(null), 3500);
    }
  }
  return {
    state,
    ...totals,
    open,
    setOpen,
    notice,
    quantity: (slug: string) =>
      state.items.find((item) => item.slug === slug)?.quantity ?? 0,
    canAdd: (slug: string) => maxAdditional(state, slug, price.quote),
    setQuantity,
    add: (slug: string) =>
      setQuantity(
        slug,
        (state.items.find((item) => item.slug === slug)?.quantity ?? 0) + 1,
      ),
    remove: (slug: string) => setQuantity(slug, 0),
    reset: () => {
      store.reset();
      setNotice(null);
    },
    finish: () => {
      store.finish();
      setNotice(null);
    },
    resume: () => {
      store.resume();
      setNotice(null);
    },
    replace: (next: typeof state) => {
      store.replace(next);
      setNotice(null);
    },
    undo: () => {
      store.undo();
      setNotice(null);
    },
    async refreshQuote() {
      const quote = await price.refresh();
      if (quote) {
        store.reprice(quote);
        setNotice(null);
      }
      return Boolean(quote);
    },
  };
}
type ChallengeContextValue = ReturnType<typeof useChallengeState>;
const ChallengeContext = createContext<ChallengeContextValue | null>(null);
export function ChallengeProvider({ children }: { children: React.ReactNode }) {
  const value = useChallengeState();
  return (
    <ChallengeContext.Provider value={value}>
      {children}
    </ChallengeContext.Provider>
  );
}
export function useChallenge() {
  const value = useContext(ChallengeContext);
  if (!value) throw new Error("useChallenge requires ChallengeProvider");
  return value;
}
