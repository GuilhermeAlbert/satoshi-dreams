import { bitcoinQuote } from "@/data/bitcoin-quote";
import { type BitcoinQuote } from "@/lib/bitcoin-price";
import { parseCollection } from "@/lib/collections";
import {
  emptyChallenge,
  parseChallenge,
  setPurchaseQuantity,
  type Challenge,
} from "@/lib/challenge";

export const challengeStorageKey = "satoshi-dreams.challenge.v2";
export function createChallengeStore() {
  let state = emptyChallenge;
  let previous: Challenge | null = null;
  const listeners = new Set<() => void>();
  function read() {
    try {
      const raw = window.localStorage.getItem(challengeStorageKey);
      if (raw) return parseChallenge(raw) ?? emptyChallenge;
      const legacy = parseCollection(
        window.localStorage.getItem("satoshi-dreams.collection"),
      );
      return legacy.length
        ? {
            ...emptyChallenge,
            quote: bitcoinQuote,
            items: legacy.map((slug) => ({ slug, quantity: 1 })),
          }
        : emptyChallenge;
    } catch {
      return state;
    }
  }
  function emit() {
    listeners.forEach((listener) => listener());
  }
  function persist(next: Challenge, remember = true) {
    if (next === state) return false;
    if (remember) previous = state;
    state = next;
    try {
      window.localStorage.setItem(challengeStorageKey, JSON.stringify(state));
    } catch {
      /* Memory works when storage is unavailable. */
    }
    emit();
    return true;
  }
  function onStorage(event: StorageEvent) {
    if (event.key !== challengeStorageKey && event.key !== null) return;
    state = read();
    previous = null;
    emit();
  }
  return {
    getSnapshot: () => state,
    subscribe(listener: () => void) {
      if (!listeners.size) {
        state = read();
        window.addEventListener("storage", onStorage);
      }
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (!listeners.size) window.removeEventListener("storage", onStorage);
      };
    },
    setQuantity: (slug: string, quantity: number, quote: BitcoinQuote) =>
      persist(setPurchaseQuantity(state, slug, quantity, quote)),
    reset: () => persist({ ...emptyChallenge }),
    finish: () => persist({ ...state, finished: true }),
    resume: () => persist({ ...state, finished: false }),
    replace: (next: Challenge) => persist(next),
    reprice: (quote: BitcoinQuote) =>
      persist({ ...state, quote, finished: false }),
    undo() {
      if (previous) {
        const next = previous;
        previous = null;
        persist(next, false);
      }
    },
  };
}
