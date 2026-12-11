"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { localizedPath, resolveLocale } from "@/lib/i18n";
import { locales } from "@/types";
import { localeNames } from "@/data/site";
import { languageStorageKey } from "./language-provider";
import { Logo } from "./header/logo";

export function LocaleRedirect({ path = "/" }: { path?: string }) {
  const router = useRouter();
  useEffect(() => {
    let stored: string | null = null;
    try { stored = window.localStorage.getItem(languageStorageKey); } catch { /* Use browser language. */ }
    const locale = resolveLocale(stored, navigator.languages ?? [navigator.language]);
    router.replace(localizedPath(path + window.location.search + window.location.hash, locale));
  }, [path, router]);
  return <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-8 px-6">
    <Logo />
    <h1 className="font-serif text-4xl">What could Satoshi buy?</h1>
    <nav aria-label="Choose language" className="flex flex-wrap gap-5">
      {locales.map((locale) => <Link className="rounded-full border border-line px-5 py-3 font-bold hover:bg-gold-soft" key={locale} href={localizedPath(path, locale)}>{localeNames[locale]}</Link>)}
    </nav>
  </main>;
}
