"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getNavItems } from "@/data/site";
import { ButtonLink } from "@/ui/components/button";
import { Icon } from "@/ui/components/icon";
import { useLanguage } from "../language-provider";
import { Logo } from "./logo";
import type { HeaderLinkState } from "./types";
import type { Locale } from "@/types";

const localeCycle: Locale[] = ["en", "pt-br", "es"];

export function Header() {
  const pathname = usePathname();
  const { copy, locale, setLocale } = useLanguage();
  const navItems: HeaderLinkState[] = getNavItems(locale)
    .filter((item) => item.href !== "/how-it-works")
    .map((item) => ({
      ...item,
      isActive:
        pathname === item.href ||
        (item.href === "/" && pathname.startsWith("/collections/")),
    }));

  function cycleLocale() {
    const nextLocale = localeCycle[(localeCycle.indexOf(locale) + 1) % localeCycle.length];
    setLocale(nextLocale);
  }

  return (
    <header className="relative z-40 bg-transparent">
      <div className="mx-auto grid h-[92px] w-full max-w-[1380px] grid-cols-[auto_1fr_auto] items-center gap-4 px-5 sm:px-8 lg:h-[112px] lg:px-12">
        <Link
          aria-label="Satoshi Dreams"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40"
          href="/"
        >
          <Logo />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center justify-center gap-14 text-[13px] font-semibold lg:flex">
          {navItems.map((item) => (
            <Link
              aria-current={item.isActive ? "page" : undefined}
              className="relative rounded-sm py-3 text-ink transition hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40"
              href={item.href}
              key={item.href}
            >
              {item.label}
              {item.isActive ? <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-ink" /> : null}
            </Link>
          ))}
        </nav>

        <div className="flex min-w-0 items-center justify-end gap-5">
          <button
            aria-label={copy.actions.changeLanguage}
            className="hidden h-12 items-center gap-2 rounded-full border border-line bg-surface/70 px-4 text-ink transition hover:border-ink/20 sm:flex"
            onClick={cycleLocale}
            type="button"
          >
            <Icon name="globe" size={20} />
            <Icon name="chevronDown" size={14} />
          </button>
          <ButtonLink className="hidden h-[52px] whitespace-nowrap px-7 text-[13px] text-cream xl:inline-flex" href="/collections" size="md">
            {copy.actions.startExploring}
          </ButtonLink>
        </div>
      </div>

      <nav className="flex gap-6 overflow-x-auto border-t border-line/60 px-5 py-3 text-sm font-semibold lg:hidden" aria-label="Mobile navigation">
        {navItems.map((item) => (
          <Link className="shrink-0 text-muted hover:text-ink" href={item.href} key={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
