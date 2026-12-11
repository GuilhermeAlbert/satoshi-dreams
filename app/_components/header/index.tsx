"use client";

import { LocalizedLink as Link } from "@/ui/components/localized-link";
import { usePathname } from "next/navigation";
import { getNavItems } from "@/data/site";
import { experienceCopy } from "@/data/experience";
import { localizedPath } from "@/lib/i18n";
import { useLanguage } from "../language-provider";
import { challengeCopy } from "@/data/challenge-copy";
import { Icon } from "@/ui/components/icon";
import { useChallenge } from "../challenge-provider";
import { Logo } from "./logo";
import { LanguageControl } from "./language-control";
import { ThemeControl } from "./theme-control";

export function Header() {
  const pathname = usePathname();
  const challenge = useChallenge();
  const { locale } = useLanguage();
  const extra = experienceCopy[locale];
  const links = getNavItems(locale);
  function active(href: string) {
    const target = localizedPath(href, locale);
    return pathname.replace(/[/]$/, "") === target.replace(/[/]$/, "") || (href === "/collections" && pathname.includes("/collections/"));
  }
  return <header className="site-header relative z-40">
    <a className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-2 focus:z-50 focus:rounded focus:bg-ink focus:p-3 focus:text-cream" href="#main-content">{extra.skip}</a>
    <div className="mx-auto grid min-h-[88px] max-w-[1380px] grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2 gap-y-1 px-5 py-4 sm:px-8 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-x-6 lg:px-12">
      <Link className="site-brand w-fit shrink-0" aria-label="Satoshi Dreams" href="/"><Logo /></Link>
      <nav aria-label={extra.navigation} className="col-span-2 row-start-2 flex min-w-0 gap-3 overflow-x-auto py-2 text-xs font-semibold min-[360px]:gap-5 min-[360px]:text-sm lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:justify-center">
        {links.map(item => <Link aria-current={active(item.href) ? "page" : undefined} className={`inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center pb-2 ${active(item.href) ? "border-b-2 border-gold text-ink" : "text-muted hover:text-ink"}`} key={item.href} href={item.href}>{item.label}</Link>)}
      </nav>
      <div className="col-start-2 row-start-1 flex items-center justify-self-end gap-1 sm:gap-2 lg:col-start-3">
        <ThemeControl />
        <button aria-label={challengeCopy[locale].cart} className="header-control relative size-11" type="button" onClick={() => challenge.setOpen(true)}><Icon name="bag" size={19} />{challenge.state.items.length > 0 && <span className="header-cart-indicator absolute right-0 top-0 size-2.5 rounded-full border-2" />}</button>
        <LanguageControl />
      </div>
    </div>
  </header>;
}
