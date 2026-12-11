"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Challenge } from "@/lib/challenge";
import type { BitcoinQuote } from "@/lib/bitcoin-price";
import { createCollectionImageSession, type CollectionImageState } from "@/lib/collection-image-session";
import { canShareCollectionImage, isCancelledShare } from "@/lib/collection-sharing";
import { createCollectionImage, downloadCollectionImage, type CollectionImage } from "@/lib/result-card";
import type { Locale } from "@/types";

export type ImageShareStatus = "idle" | "sharing" | "shared" | "downloaded" | "fallback" | "shareFailed";

export function useCollectionImage(challenge: Challenge, quote: BitcoinQuote, locale: Locale, enabled: boolean) {
  const [state, setState] = useState<CollectionImageState<CollectionImage>>({ kind: "idle" });
  const [feedback, setFeedback] = useState<{ key: string; value: ImageShareStatus } | null>(null);
  const [isSharing, setIsSharing] = useState(false);
  const sharing = useRef(false);
  const [session] = useState(() => createCollectionImageSession<CollectionImage>({
    createUrl: (image) => URL.createObjectURL(image.blob),
    revokeUrl: (url) => URL.revokeObjectURL(url),
    onChange: setState,
  }));
  const key = JSON.stringify([challenge, quote, locale]);

  useEffect(() => () => { session.clear(false); }, [session]);

  const clear = useCallback(() => {
    session.clear();
    setFeedback(null);
  }, [session]);

  const prepare = useCallback((nextChallenge: Challenge, nextQuote: BitcoinQuote, nextLocale: Locale) => {
    const nextKey = JSON.stringify([nextChallenge, nextQuote, nextLocale]);
    return session.prepare(nextKey, () => createCollectionImage(nextChallenge, nextQuote, nextLocale));
  }, [session]);

  // Synchronize before paint when another tab changes the live collection.
  useLayoutEffect(() => {
    if (enabled) void prepare(challenge, quote, locale);
  }, [challenge, quote, locale, enabled, prepare]);

  // A render with new inputs must never expose an old PNG, even before effects run.
  const stateKey = state.kind === "ready" ? state.image.key : state.kind === "idle" ? null : state.key;
  const currentState: CollectionImageState<CollectionImage> = enabled && stateKey !== key ? { kind: "preparing", key } : state;
  const currentStatus = stateKey === key && feedback?.key === key ? feedback.value : "idle";
  function setStatus(value: ImageShareStatus) {
    setFeedback({ key, value });
  }

  function download() {
    const image = session.current(key);
    if (!enabled || !image || sharing.current) return;
    try {
      downloadCollectionImage(image.url, image.file.name);
      setStatus("downloaded");
    } catch {
      setStatus("shareFailed");
    }
  }

  function share() {
    const image = session.current(key);
    if (!enabled || !image || sharing.current) return;
    if (!canShareCollectionImage(image.file, navigator)) {
      try {
        downloadCollectionImage(image.url, image.file.name);
        setStatus("fallback");
      } catch {
        setStatus("shareFailed");
      }
      return;
    }
    sharing.current = true;
    setIsSharing(true);
    setStatus("sharing");
    // Invoke immediately in this click, before awaiting any asynchronous work.
    try {
      const result = navigator.share({ files: [image.file], title: "Satoshi Dreams" });
      void result.then(() => {
        if (session.current(key) === image) setStatus("shared");
      }).catch((error: unknown) => {
        if (session.current(key) === image) setStatus(isCancelledShare(error) ? "idle" : "shareFailed");
      }).finally(() => {
        sharing.current = false;
        setIsSharing(false);
      });
    } catch (error) {
      sharing.current = false;
      setIsSharing(false);
      if (session.current(key) === image) setStatus(isCancelledShare(error) ? "idle" : "shareFailed");
    }
  }

  return { state: currentState, status: currentStatus, isSharing, prepare, clear, download, share };
}
