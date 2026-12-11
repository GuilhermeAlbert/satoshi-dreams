"use client";

import { createContext, useCallback, useContext, useEffect, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getSiteCopy } from "@/data/site";
import { localizedPath } from "@/lib/i18n";
import type { Locale } from "@/types";
import type { LanguageContextValue, LanguageProviderProps } from "./types";

export const languageStorageKey = "satoshi-dreams.locale.v2";
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children, initialLocale = "en" }: LanguageProviderProps & { initialLocale?: Locale }) {
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.lang = initialLocale;
  }, [initialLocale]);

  const setLocale = useCallback((locale: Locale) => {
    try { window.localStorage.setItem(languageStorageKey, locale); } catch { /* Navigation works without browser storage. */ }
    router.push(localizedPath(pathname + window.location.search + window.location.hash, locale));
  }, [pathname, router]);

  const value = useMemo(() => ({ copy: getSiteCopy(initialLocale), locale: initialLocale, setLocale }), [initialLocale, setLocale]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
