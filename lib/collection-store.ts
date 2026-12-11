import { encodeCollection, parseCollection, toggleSlug } from "@/lib/collections";

export const collectionStorageKey = "satoshi-dreams.collection";

export function createCollectionStore() {
  let slugs: string[] = [];
  const listeners = new Set<() => void>();
  function read() {
    try { return parseCollection(window.localStorage.getItem(collectionStorageKey)); } catch { return slugs; }
  }
  function emit() { for (const listener of listeners) listener(); }
  function onStorage(event: StorageEvent) {
    if (event.key !== collectionStorageKey && event.key !== null) return;
    slugs = read();
    emit();
  }
  function subscribe(listener: () => void) {
    if (listeners.size === 0) {
      // Another tab may have changed storage while collection UI was unmounted.
      slugs = read();
      window.addEventListener("storage", onStorage);
    }
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) window.removeEventListener("storage", onStorage);
    };
  }
  function persist(next: string[]) {
    slugs = parseCollection(encodeCollection(next));
    try { window.localStorage.setItem(collectionStorageKey, encodeCollection(slugs)); } catch { /* Keep this tab usable when storage is blocked. */ }
    emit();
  }
  return {
    subscribe,
    getSnapshot: () => slugs,
    toggle: (slug: string) => persist(toggleSlug(slugs, slug)),
    add: (items: string[]) => persist([...new Set([...slugs, ...items])]),
  };
}
