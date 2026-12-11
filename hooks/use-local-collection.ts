"use client";

import { useSyncExternalStore } from "react";
import { createCollectionStore } from "@/lib/collection-store";

const store = createCollectionStore();
const empty: string[] = [];
const getServerSnapshot = () => empty;

export function useLocalCollection() {
  const current = useSyncExternalStore(store.subscribe, store.getSnapshot, getServerSnapshot);
  return {
    slugs: current,
    has: (slug: string) => current.includes(slug),
    toggle: store.toggle,
    add: store.add,
  };
}
