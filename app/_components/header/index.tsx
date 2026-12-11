"use client";

import { LocalizedLink as Link } from "@/ui/components/localized-link";
import { usePathname } from "next/navigation";
import { getNavItems, localeNames } from "@/data/site";
import { experienceCopy } from "@/data/experience";
import { localizedPath } from "@/lib/i18n";
import { locales, type Locale } from "@/types";
import { useLanguage } from "../language-provider";
import { challengeCopy } from "@/data/challenge-copy";
import { Icon } from "@/ui/components/icon";
import { useChallenge } from "../challenge-provider";
import { Logo } from "./logo";

export function Header() {
  const pathname = usePathname();
  const challenge = useChallenge();
  const { locale, setLocale } = useLanguage();
  const extra = experienceCopy[locale];
  const links = getNavItems(locale);
  function active(href: string) {
    const target = localizedPath(href, locale);
    return pathname.replace(/[/]$/, "") === target.replace(/[/]$/, "") || (href === "/collections" && pathname.includes("/collections/"));
  }
  return <header className="relative z-40">
    <a className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-2 focus:z-50 focus:rounded focus:bg-ink focus:p-3 focus:text-cream" href="#main-content">{extra.skip}</a>
    <div className="mx-auto flex min-h-[88px] max-w-[1380px] flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8 lg:px-12">
      <Link aria-label="Satoshi Dreams" href="/"><Logo /></Link>
      <nav aria-label={extra.navigation} className="order-3 flex w-full gap-3 overflow-x-auto py-2 text-xs font-semibold min-[360px]:gap-5 min-[360px]:text-sm lg:order-none lg:w-auto">
        {links.map(item => <Link aria-current={active(item.href) ? "page" : undefined} className={`inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center pb-2 ${active(item.href) ? "border-b-2 border-gold text-ink" : "text-muted hover:text-ink"}`} key={item.href} href={item.href}>{item.label}</Link>)}
      </nav>
      <div className="flex items-center gap-2"><button aria-label={challengeCopy[locale].cart} className="relative grid size-11 place-items-center rounded-full border border-line" type="button" onClick={() => challenge.setOpen(true)}><Icon name="bag" size={19} />{challenge.state.items.length > 0 && <span className="absolute -right-1 -top-1 size-3 rounded-full border-2 border-cream bg-forest" />}</button><label className="flex items-center gap-2 text-xs font-semibold"><span className="sr-only">{extra.language}</span>
        <select aria-label={extra.language} className="max-w-[150px] rounded-full border border-line bg-surface px-3 py-3 text-ink" value={locale} onChange={event => setLocale(event.target.value as Locale)}>
          {locales.map(value => <option key={value} value={value}>{localeNames[value]}</option>)}
        </select>
      </label></div>
    </div>
  </header>;
}
