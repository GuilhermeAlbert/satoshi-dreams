import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD, PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { mkdir, readdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { fetchBitcoinQuote } from "./lib/bitcoin-price";

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  trailingSlash: true,
  images: { unoptimized: true },
};

async function prepareArtwork() {
  const source = new URL("./public/images/optimized/", import.meta.url);
  const destination = new URL("./public/images/webp/", import.meta.url);
  const social = new URL("./public/images/social/", import.meta.url);
  await mkdir(destination, { recursive: true });
  await mkdir(social, { recursive: true });
  const illustrations = (await readdir(source))
    .filter((name) => name.startsWith("art-") && name.endsWith(".png"))
    .map((name) => name.slice(0, -4));
  const names = ["chambord", "da-vinci", "ferrari", "gulfstream", "hero", "monaco", "necker", "pizza", "satoshi-about", ...illustrations];
  for (const name of names) {
    await sharp(new URL(`${name}.png`, source).pathname).resize({ width: name === "hero" || name === "art-satoshi-about" ? 2000 : 1200, withoutEnlargement: true }).webp({ quality: name === "art-satoshi-about" ? 90 : 82 }).toFile(new URL(`${name}.webp`, destination).pathname);
  }
  for (const name of [...names, "cover"]) {
    await sharp(new URL(`${name}.png`, source).pathname).resize(1200, 630, { fit: "contain", background: "#faf6ef" }).png({ compressionLevel: 9 }).toFile(new URL(`${name}.png`, social).pathname);
  }
}

export default async function config(phase: string): Promise<NextConfig> {
  if (process.env.SATOSHI_BUILD_ASSETS_PREPARED === "1") return nextConfig;
  process.env.SATOSHI_BUILD_ASSETS_PREPARED = "1";
  if (phase === PHASE_PRODUCTION_BUILD || phase === PHASE_DEVELOPMENT_SERVER) await prepareArtwork();
  if (phase === PHASE_PRODUCTION_BUILD) {
    try {
      const quote = await fetchBitcoinQuote();
      await writeFile(new URL("./data/bitcoin-quote.ts", import.meta.url), `// Last successful public Coinbase spot quote. Refreshed before production builds.\nexport const bitcoinQuote = ${JSON.stringify(quote)};\n`);
    } catch { console.log("Quote unavailable. Keeping the dated build snapshot."); }
  }
  return nextConfig;
}
