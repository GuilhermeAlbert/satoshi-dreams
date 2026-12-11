import type { Metadata } from "next";
import localFont from "next/font/local";

const displayFont = localFont({ src: "./fonts/fraunces.ttf", variable: "--font-display", weight: "600 800", display: "swap" });
const bodyFont = localFont({ src: "./fonts/manrope.ttf", variable: "--font-body", weight: "400 800", display: "swap" });
import { siteCopy } from "@/data/site";
import { siteUrl, assetPath } from "@/lib/site-config";
import "./globals.css";

export const metadata: Metadata = { metadataBase: new URL(siteUrl), title: "Satoshi Dreams", description: siteCopy.en.description, icons: { icon: assetPath("/favicon.svg") } };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${displayFont.variable} ${bodyFont.variable}`}>{children}</body></html>;
}
