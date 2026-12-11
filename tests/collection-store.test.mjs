import test from 'node:test';
import assert from 'node:assert/strict';
import { createCollectionStore, collectionStorageKey } from '../lib/collection-store.ts';

test('returning to collections refreshes changes made in another tab', () => {
  const values = new Map();
  const previous = globalThis.window;
  globalThis.window = { localStorage: { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) }, addEventListener() {}, removeEventListener() {} };
  try {
    const store = createCollectionStore();
    const unsubscribe = store.subscribe(() => {});
    store.toggle('monaco');
    unsubscribe();
    values.set(collectionStorageKey, '["monaco","necker-island"]');
    const stop = store.subscribe(() => {});
    assert.deepEqual(store.getSnapshot(), ['monaco', 'necker-island']);
    store.toggle('gulfstream-g650er');
    assert.deepEqual(JSON.parse(values.get(collectionStorageKey)), ['monaco', 'necker-island', 'gulfstream-g650er']);
    stop();
  } finally { globalThis.window = previous; }
});

test('blocked browser storage keeps the current tab collection when returning', () => {
  const previous = globalThis.window;
  globalThis.window = { localStorage: { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } }, addEventListener() {}, removeEventListener() {} };
  try {
    const store = createCollectionStore();
    const unsubscribe = store.subscribe(() => {});
    store.toggle('monaco');
    unsubscribe();
    const stop = store.subscribe(() => {});
    assert.deepEqual(store.getSnapshot(), ['monaco']);
    stop();
  } finally { globalThis.window = previous; }
});
