import { notFound } from "next/navigation";
import { locales } from "@/types";
import { isLocale } from "@/lib/utils";
import { LanguageProvider } from "@/app/_components/language-provider";
import { Header } from "@/app/_components/header";
import { Footer } from "@/app/_components/footer";
import { BitcoinPriceProvider } from "@/app/_components/bitcoin-price-provider";
import { ChallengeProvider } from "@/app/_components/challenge-provider";
import { ShoppingCart } from "@/app/_components/shopping-cart";
import { BitcoinTicker } from "@/app/_components/bitcoin-ticker";

export const dynamicParams = false;
export function generateStaticParams() { return locales.map(locale => ({locale})); }
export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <LanguageProvider initialLocale={locale}><BitcoinPriceProvider><ChallengeProvider><div lang={locale} className="page-with-cart min-h-screen bg-cream text-ink"><Header /><BitcoinTicker />{children}<Footer /><ShoppingCart /></div></ChallengeProvider></BitcoinPriceProvider></LanguageProvider>;
}
