"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/ui/components/container";
import { Icon } from "@/ui/components/icon";
import { Logo } from "../header/logo";
import type { FooterColumn } from "./types";

const defaultColumns: FooterColumn[] = [
  {
    title: "Navigation",
    links: [
      ["explore", "/"],
      ["collections", "/collections"],
      ["about", "/about"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["terms of use", "/about"],
      ["privacy policy", "/about"],
      ["cookies", "/about"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["blog", "/how-it-works"],
      ["press", "/about"],
      ["partners", "/collections"],
      ["contact", "/about"],
    ],
  },
];

const aboutColumns: FooterColumn[] = [
  {
    title: "Navigation",
    links: [
      ["explore", "/"],
      ["collections", "/collections"],
      ["about", "/about"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["blog", "/how-it-works"],
      ["guides", "/about"],
      ["tutorials", "/about"],
      ["research", "/about"],
    ],
  },
  {
    title: "Topics",
    links: [
      ["bitcoin", "/about"],
      ["blockchain", "/about"],
      ["defi & finance", "/about"],
      ["security", "/about"],
    ],
  },
];

export function Footer() {
  const pathname = usePathname();
  const isAbout = pathname === "/about";
  const columns = isAbout ? aboutColumns : defaultColumns;

  return (
    <footer className="bg-cream pb-8 pt-3">
      <Container size="wide">
        <div className="grid gap-10 border-t border-line pt-7 lg:grid-cols-[1.25fr_0.75fr_0.75fr_0.75fr_1.25fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-[170px] text-[14px] font-semibold leading-5 text-muted">
              1,000,000 BTC.
              <br />
              {isAbout ? "Infinite possibilities." : "Endless possibilities."}
            </p>
            <Link className="mt-5 inline-flex items-center gap-2 text-[14px] font-bold text-ink" href="https://github.com">
              <span className="grid size-7 place-items-center rounded-full border border-ink text-[12px]">GH</span>
              View on GitHub
              <span className="text-[11px]" aria-hidden="true">open</span>
            </Link>
          </div>

          {columns.map((column) => (
            <nav aria-label={`${column.title} footer links`} key={column.title}>
              <h2 className="text-[11px] font-bold uppercase text-ink">{column.title}</h2>
              <ul className="mt-5 space-y-3 text-[12px] font-semibold text-ink">
                {column.links.map(([label, href]) => (
                  <li key={`${label}-${href}`}>
                    <Link className="hover:text-gold" href={href}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="text-[11px] font-bold uppercase text-ink">Stay in the loop</h2>
            <p className="mt-5 max-w-[190px] text-[12px] font-semibold leading-5 text-ink">
              {isAbout ? "Get new ideas and exclusive content straight to your inbox." : "Get new crazy ideas straight to your inbox."}
            </p>
            <form className="mt-5 flex h-12 overflow-hidden rounded-lg border border-line bg-surface">
              <label className="sr-only" htmlFor="footer-email">
                Email
              </label>
              <input
                className="min-w-0 flex-1 bg-transparent px-4 text-[12px] outline-none placeholder:text-muted/70"
                id="footer-email"
                placeholder="your@email.com"
                type="email"
              />
              <button aria-label="Submit" className="grid w-12 place-items-center text-ink" type="button">
                <Icon name="arrowRight" size={18} />
              </button>
            </form>
          </div>
        </div>

        <p className="mt-8 text-center text-[12px] font-semibold text-muted">© 2024 Satoshi Dreams. All rights reserved.</p>
      </Container>
    </footer>
  );
}
