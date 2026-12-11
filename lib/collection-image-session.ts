export type PreparedCollectionImage<T> = T & { key: string; url: string };
export type CollectionImageState<T> =
  | { kind: "idle" }
  | { kind: "preparing" | "error"; key: string }
  | { kind: "ready"; image: PreparedCollectionImage<T> };

/** Own the latest preview request and its URL independently of React renders. */
export function createCollectionImageSession<T extends object>(options: {
  createUrl: (image: T) => string;
  revokeUrl: (url: string) => void;
  onChange: (state: CollectionImageState<T>) => void;
}) {
  let request = 0;
  let prepared: PreparedCollectionImage<T> | null = null;
  let pending: { key: string; promise: Promise<T> } | null = null;

  function release() {
    request++;
    if (prepared) options.revokeUrl(prepared.url);
    prepared = null;
  }

  return {
    current(key: string) {
      return prepared?.key === key ? prepared : null;
    },
    clear(notify = true) {
      release();
      if (notify) options.onChange({ kind: "idle" });
    },
    async prepare(key: string, generate: () => Promise<T>) {
      if (prepared?.key === key) {
        options.onChange({ kind: "ready", image: prepared });
        return;
      }
      release();
      const id = request;
      options.onChange({ kind: "preparing", key });
      let task: typeof pending = null;
      try {
        // A quick close and reopen can reuse work without accepting stale results.
        task = pending?.key === key ? pending : { key, promise: generate() };
        pending = task;
        const image = await task.promise;
        if (request !== id) return;
        prepared = { ...image, key, url: options.createUrl(image) };
        options.onChange({ kind: "ready", image: prepared });
      } catch {
        if (request === id) options.onChange({ kind: "error", key });
      } finally {
        if (pending === task) pending = null;
      }
    },
  };
}
