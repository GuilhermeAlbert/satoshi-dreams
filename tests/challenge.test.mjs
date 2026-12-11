import test from "node:test";
import assert from "node:assert/strict";
import {
  emptyChallenge,
  setPurchaseQuantity,
  challengeTotals,
  maxAdditional,
  parseChallenge,
  encodeChallenge,
  unitSats,
  budgetSats,
} from "../lib/challenge.ts";
import {
  createChallengeStore,
  challengeStorageKey,
} from "../lib/challenge-store.ts";
const quote = { usd: 73000, fetchedAt: "2026-01-01T00:00:00.000Z" };

test("purchases accumulate using one fixed quote, even if the live quote changes", () => {
  let state = setPurchaseQuantity(
    emptyChallenge,
    "ferrari-collection",
    2,
    quote,
  );
  state = setPurchaseQuantity(state, "necker-island", 1, {
    ...quote,
    usd: 100000,
  });
  assert.equal(challengeTotals(state, quote).spentBtc, 4780 * 2 + 78000);
  assert.deepEqual(state.quote, quote);
});
test("integer-satoshi spending cannot exceed the budget", () => {
  const count = maxAdditional(emptyChallenge, "ferrari-collection", quote);
  const state = setPurchaseQuantity(
    emptyChallenge,
    "ferrari-collection",
    count,
    quote,
  );
  assert.equal(
    setPurchaseQuantity(state, "ferrari-collection", count + 1, quote),
    state,
  );
  assert.equal(
    setPurchaseQuantity(emptyChallenge, "monaco", 1, quote),
    emptyChallenge,
  );
  assert.ok(challengeTotals(state, quote).spentSats <= budgetSats);
  assert.equal(unitSats("ferrari-collection", quote), 4780 * 100000000);
});
test("quantities reject fractions, negative values, infinities and unknown items", () => {
  for (const quantity of [-1, 1.5, Infinity, NaN, 1e20])
    assert.equal(
      setPurchaseQuantity(
        emptyChallenge,
        "ferrari-collection",
        quantity,
        quote,
      ),
      emptyChallenge,
    );
  assert.equal(
    setPurchaseQuantity(emptyChallenge, "unknown", 1, quote),
    emptyChallenge,
  );
});
test("share round trips preserve quantities, quote and completion; hostile data is rejected", () => {
  const state = {
    ...setPurchaseQuantity(emptyChallenge, "necker-island", 3, quote),
    finished: true,
  };
  assert.deepEqual(parseChallenge(encodeChallenge(state)), state);
  for (const item of [
    { slug: "unknown", quantity: 1 },
    { slug: "necker-island", quantity: -1 },
    { slug: "necker-island", quantity: 1e20 },
  ])
    assert.equal(
      parseChallenge(JSON.stringify({ ...state, items: [item] })),
      null,
    );
  assert.equal(
    parseChallenge(
      JSON.stringify({ ...state, items: [...state.items, ...state.items] }),
    ),
    null,
  );
  assert.equal(parseChallenge("garbage"), null);
  assert.equal(
    parseChallenge(JSON.stringify({ ...state, quote: { ...quote, usd: 0 } })),
    null,
  );
});
test("a price update may exceed the budget but purchases can still be reduced", () => {
  let state = setPurchaseQuantity(emptyChallenge, "necker-island", 12, quote);
  state = { ...state, quote: { ...quote, usd: 10000 } };
  assert.ok(challengeTotals(state, quote).remainingSats < 0);
  assert.equal(maxAdditional(state, "ferrari-collection", quote), 0);
  state = setPurchaseQuantity(state, "necker-island", 1, quote);
  assert.ok(challengeTotals(state, quote).remainingSats > 0);
});
test("store migrates bookmarks, persists edits and an unfrozen reset, and supports undo", () => {
  const values = new Map([
    ["satoshi-dreams.collection", '["ferrari-collection"]'],
  ]);
  const previous = globalThis.window;
  globalThis.window = {
    localStorage: {
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
    },
    addEventListener() {},
    removeEventListener() {},
  };
  try {
    const store = createChallengeStore();
    const stop = store.subscribe(() => {});
    assert.equal(store.getSnapshot().items[0].quantity, 1);
    store.setQuantity("ferrari-collection", 3, quote);
    store.setQuantity("ferrari-collection", 0, quote);
    store.undo();
    assert.equal(store.getSnapshot().items[0].quantity, 3);
    store.reset();
    stop();
    const returned = createChallengeStore();
    const unsub = returned.subscribe(() => {});
    assert.deepEqual(returned.getSnapshot(), emptyChallenge);
    assert.equal(JSON.parse(values.get(challengeStorageKey)).quote, null);
    unsub();
  } finally {
    globalThis.window = previous;
  }
});
test("blocked storage preserves this tab, and another tab updates the subscribed store", () => {
  const previous = globalThis.window;
  let handler;
  let raw = null;
  let blocked = true;
  globalThis.window = {
    localStorage: {
      getItem() {
        if (blocked) throw Error("blocked");
        return raw;
      },
      setItem(key, value) {
        if (blocked) throw Error("blocked");
        raw = value;
      },
    },
    addEventListener(name, callback) {
      handler = callback;
    },
    removeEventListener() {},
  };
  try {
    const store = createChallengeStore();
    let stop = store.subscribe(() => {});
    store.setQuantity("ferrari-collection", 2, quote);
    stop();
    stop = store.subscribe(() => {});
    assert.equal(store.getSnapshot().items[0].quantity, 2);
    blocked = false;
    raw = encodeChallenge({
      ...emptyChallenge,
      quote,
      items: [{ slug: "necker-island", quantity: 2 }],
    });
    handler({ key: challengeStorageKey });
    assert.equal(store.getSnapshot().items[0].slug, "necker-island");
    stop();
  } finally {
    globalThis.window = previous;
  }
});
