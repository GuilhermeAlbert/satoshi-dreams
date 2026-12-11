"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/ui/components/icon";
import { useLanguage } from "@/app/_components/language-provider";
import { experienceCopy } from "@/data/experience";
import type { ShareActionsProps } from "./types";

export function ShareActions({ copiedLabel, copyLabel, label, shareLabel, sharedLabel, text, title, url, nativeShare = true }: ShareActionsProps) {
  const { locale } = useLanguage();
  const extra = experienceCopy[locale];
  const [status, setStatus] = useState<"idle" | "copied" | "shared" | "error">("idle");
  const [fallbackUrl, setFallbackUrl] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  function currentUrl() { return url ? new URL(url, window.location.origin).href : window.location.href; }
  function done(value: "copied" | "shared") {
    if (timer.current) clearTimeout(timer.current);
    setStatus(value);
    timer.current = setTimeout(() => setStatus("idle"), 2000);
  }
  async function copy() {
    try { await navigator.clipboard.writeText(currentUrl()); done("copied"); }
    catch { setFallbackUrl(currentUrl()); setStatus("error"); }
  }
  async function share() {
    if (!navigator.share) { await copy(); return; }
    try { await navigator.share({title,text,url:currentUrl()}); done("shared"); }
    catch (error) { if (!(error instanceof DOMException && error.name === "AbortError")) { setFallbackUrl(currentUrl()); setStatus("error"); } }
  }
  function social(kind: "twitter" | "whatsapp") {
    const content = `${title}. ${text} ${currentUrl()}`;
    window.open(kind === "twitter" ? `https://twitter.com/intent/tweet?text=${encodeURIComponent(content)}` : `https://wa.me/?text=${encodeURIComponent(content)}`, "_blank", "noopener,noreferrer");
  }
  const buttonClass = "grid size-11 shrink-0 place-items-center rounded-full border border-line bg-surface text-ink hover:border-gold";
  return <div>
    <div className="flex flex-wrap items-center gap-3"><span className="w-full text-sm font-bold sm:w-auto">{label}</span>
      <button aria-label={copyLabel} className={buttonClass} type="button" onClick={copy}><Icon name="link" size={20} /></button>
      {nativeShare && <button aria-label={shareLabel} className={buttonClass} type="button" onClick={share}><Icon name="share" size={20} /></button>}
      <button aria-label={`${shareLabel}: X`} className={buttonClass} type="button" onClick={() => social("twitter")}><Icon name="twitter" size={20} /></button>
      <button aria-label={`${shareLabel}: WhatsApp`} className={buttonClass} type="button" onClick={() => social("whatsapp")}><Icon name="whatsapp" size={20} /></button>
      <span className="text-xs font-bold text-gold" role="status">{status === "copied" ? copiedLabel : status === "shared" ? sharedLabel : ""}</span>
    </div>
    {status === "error" ? <label className="mt-4 block text-sm text-muted">{extra.copyFailed}<input aria-label={extra.link} className="mt-2 block w-full rounded border border-line bg-surface p-3" readOnly value={fallbackUrl} onFocus={event => event.target.select()} /></label> : null}
  </div>;
}
