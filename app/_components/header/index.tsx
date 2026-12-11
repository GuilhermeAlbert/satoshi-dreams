"use client";

import { LocalizedLink as Link } from "@/ui/components/localized-link";
import { usePathname } from "next/navigation";
import { getNavItems, localeNames } from "@/data/site";
import { experienceCopy } from "@/data/experience";
import { localizedPath } from "@/lib/i18n";
import { locales, type Locale } from "@/types";
import { useLanguage } from "../language-provider";
import { Logo } from "./logo";

export function Header() {
  const pathname = usePathname();
  const { locale, setLocale } = useLanguage();
  const extra = experienceCopy[locale];
  const links = getNavItems(locale);
  function active(href: string) {
    const target = localizedPath(href, locale);
    return pathname.replace(/\/$/, "") === target.replace(/\/$/, "") || (href === "/collections" && pathname.includes("/collections/"));
  }
  return <header className="relative z-40">
    <a className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-2 focus:z-50 focus:rounded focus:bg-ink focus:p-3 focus:text-cream" href="#main-content">{extra.skip}</a>
    <div className="mx-auto flex min-h-[100px] max-w-[1380px] flex-wrap items-center justify-between gap-5 px-5 py-5 sm:px-8 lg:px-12">
      <Link aria-label="Satoshi Dreams" href="/"><Logo /></Link>
      <nav aria-label={extra.navigation} className="order-3 flex w-full gap-5 overflow-x-auto py-2 text-sm font-semibold lg:order-none lg:w-auto">
        {links.map(item => <Link aria-current={active(item.href) ? "page" : undefined} className={active(item.href) ? "shrink-0 border-b-2 border-gold pb-2 text-ink" : "shrink-0 pb-2 text-muted hover:text-ink"} key={item.href} href={item.href}>{item.label}</Link>)}
      </nav>
      <label className="flex items-center gap-2 text-sm font-semibold"><span className="sr-only">{extra.language}</span>
        <select aria-label={extra.language} className="max-w-[150px] rounded-full border border-line bg-surface px-4 py-3 text-ink" value={locale} onChange={event => setLocale(event.target.value as Locale)}>
          {locales.map(value => <option key={value} value={value}>{localeNames[value]}</option>)}
        </select>
      </label>
    </div>
  </header>;
}
