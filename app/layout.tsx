import type { Metadata } from "next";
import { siteCopy } from "@/data/site";
import { siteUrl, assetPath } from "@/lib/site-config";
import "./globals.css";

export const metadata: Metadata = { metadataBase: new URL(siteUrl), title: "Satoshi Dreams", description: siteCopy.en.description, icons: { icon: assetPath("/favicon.svg") } };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
