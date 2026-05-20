"use client";

import { useState } from "react";
import { Icon } from "@/ui/components/icon";
import type { ShareActionsProps } from "./types";

export function ShareActions({ copiedLabel, copyLabel, label, shareLabel, sharedLabel, text, title }: ShareActionsProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "shared">("idle");

  async function copyCurrentUrl() {
    if (!navigator.clipboard) {
      return;
    }

    await navigator.clipboard.writeText(window.location.href);
    setStatus("copied");
    window.setTimeout(() => setStatus("idle"), 1600);
  }

  function openShareUrl(kind: "twitter" | "whatsapp") {
    const url = window.location.href;
    const params = new URLSearchParams({
      text: `${title} — ${text}`,
      url,
    });
    const target =
      kind === "twitter"
        ? `https://twitter.com/intent/tweet?${params.toString()}`
        : `https://wa.me/?text=${encodeURIComponent(`${title} — ${text} ${url}`)}`;

    window.open(target, "_blank", "noopener,noreferrer");
    setStatus("shared");
    window.setTimeout(() => setStatus("idle"), 1600);
  }

  return (
    <div className="flex items-center gap-4">
      <span className="text-[15px] font-bold lowercase text-ink">{label}</span>
      <button
        aria-label={`${shareLabel}: Twitter`}
        className="grid size-12 place-items-center rounded-full border border-line bg-surface text-muted transition hover:border-ink/20 hover:text-ink"
        onClick={() => openShareUrl("twitter")}
        type="button"
      >
        <Icon name="twitter" size={21} />
      </button>
      <button
        aria-label={copyLabel}
        className="grid size-12 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-ink/20"
        onClick={copyCurrentUrl}
        type="button"
      >
        <Icon name="link" size={21} />
      </button>
      <button
        aria-label={`${shareLabel}: WhatsApp`}
        className="grid size-12 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-ink/20"
        onClick={() => openShareUrl("whatsapp")}
        type="button"
      >
        <Icon name="whatsapp" size={21} />
      </button>
      <span className="min-w-14 text-xs font-bold uppercase text-gold">
        {status === "copied" ? copiedLabel : status === "shared" ? sharedLabel : ""}
      </span>
    </div>
  );
}
