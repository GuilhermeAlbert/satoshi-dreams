import { sharingCopy } from "@/data/sharing-copy";
import { type Challenge } from "@/lib/challenge";
import { type BitcoinQuote } from "@/lib/bitcoin-price";
import { buildCollectionReceipt, containImage, layoutCollectionReceipt, wrapReceiptText } from "@/lib/collection-receipt";
import { assetPath, siteUrl } from "@/lib/site-config";
import { formatBtc, formatPercent } from "@/lib/utils";
import type { Locale } from "@/types";

export type CollectionImage = {
  blob: Blob;
  file: File;
  width: number;
  height: number;
};

async function loadIllustration(path: string) {
  const url = new URL(path, window.location.href);
  if (url.origin !== window.location.origin) throw new Error("Collection illustrations must use the same origin");
  const image = new Image();
  image.decoding = "async";
  image.src = url.href;
  await image.decode();
  if (!image.naturalWidth || !image.naturalHeight) throw new Error("Collection illustration is empty");
  // Keep a small decoded copy, so a full collection does not retain 50 large bitmaps.
  const thumbnail = document.createElement("canvas");
  const scale = Math.min(1, 384 / Math.max(image.naturalWidth, image.naturalHeight));
  thumbnail.width = Math.max(1, Math.round(image.naturalWidth * scale));
  thumbnail.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = thumbnail.getContext("2d");
  if (!context) throw new Error("Canvas unavailable");
  context.imageSmoothingQuality = "high";
  context.drawImage(image, 0, 0, thumbnail.width, thumbnail.height);
  image.src = "";
  return thumbnail;
}

async function loadIllustrations(paths: string[]) {
  const images: HTMLCanvasElement[] = new Array(paths.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(4, paths.length) }, async () => {
    while (next < paths.length) {
      const index = next++;
      images[index] = await loadIllustration(paths[index]);
    }
  }));
  return images;
}

function drawContained(ctx: CanvasRenderingContext2D, image: HTMLCanvasElement, x: number, y: number, width: number, height: number) {
  const box = containImage(image.width, image.height, { x, y, width, height });
  ctx.drawImage(image, box.x, box.y, box.width, box.height);
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fill();
}

/** Prepare a complete PNG before the click that invokes native file sharing. */
export async function createCollectionImage(state: Challenge, fallback: BitcoinQuote, locale: Locale): Promise<CollectionImage> {
  const receipt = buildCollectionReceipt(state, fallback, locale);
  await document.fonts.ready;
  const style = getComputedStyle(document.body);
  const body = style.getPropertyValue("--font-body").trim() || "sans-serif";
  const display = style.getPropertyValue("--font-display").trim() || "Georgia, serif";
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  const nameFont = `650 24px ${display}`;
  ctx.font = nameFont;
  const layout = layoutCollectionReceipt(receipt.items, (value) => ctx.measureText(value).width);
  const [hood, ...illustrations] = await loadIllustrations([
    assetPath("/images/optimized/satoshi-hood.png"),
    ...receipt.items.map((item) => item.image),
  ]);
  canvas.width = layout.width;
  canvas.height = layout.height;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  const text = sharingCopy[locale];
  const { totals } = receipt;
  const ink = "#172e28";
  const forest = "#284c3b";
  const ivory = "#faf6ed";
  const muted = "#657266";
  const gold = "#b68a43";
  ctx.fillStyle = ivory;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = forest;
  ctx.fillRect(0, 0, canvas.width, 10);
  drawContained(ctx, hood, 48, 37, 68, 76);
  ctx.fillStyle = ink;
  ctx.font = `700 31px ${display}`;
  ctx.fillText("satoshi dreams.", 132, 85);
  ctx.fillStyle = gold;
  ctx.font = `800 17px ${body}`;
  ctx.textAlign = "right";
  ctx.fillText("1,000,000 BTC", 1032, 82);
  ctx.textAlign = "left";
  ctx.fillStyle = "#ded8c8";
  ctx.fillRect(48, 135, 984, 1);

  ctx.fillStyle = ink;
  ctx.font = `700 46px ${display}`;
  const titleLines = wrapReceiptText(text.cardTitle, 984, (value) => ctx.measureText(value).width);
  titleLines.forEach((line, index) => ctx.fillText(line, 48, 198 + index * 50));
  ctx.fillStyle = muted;
  ctx.font = `500 21px ${body}`;
  ctx.fillText(text.cardSubtitle, 48, titleLines.length > 1 ? 280 : 239);

  const summaryY = titleLines.length > 1 ? 306 : 274;
  const summaryHeight = titleLines.length > 1 ? 176 : 208;
  roundRect(ctx, 48, summaryY, 984, summaryHeight, 22, forest);
  ctx.fillStyle = ivory;
  ctx.font = `800 63px ${body}`;
  ctx.fillText(`${formatPercent(totals.percent, locale)}%`, 76, summaryY + 78, 414);
  ctx.fillStyle = "#d9e1d5";
  ctx.font = `500 18px ${body}`;
  ctx.fillText(text.used, 78, summaryY + 112);
  roundRect(ctx, 78, summaryY + 137, 382, 8, 4, "#4c6c56");
  roundRect(ctx, 78, summaryY + 137, 382 * Math.min(1, Math.max(0, totals.percent / 100)), 8, 4, "#ddbf7c");
  ctx.fillStyle = "#d9e1d5";
  ctx.font = `600 17px ${body}`;
  ctx.fillText(text.spent, 548, summaryY + 36);
  ctx.fillText(text.remaining, 548, summaryY + 109);
  ctx.fillStyle = ivory;
  ctx.font = `800 28px ${body}`;
  ctx.fillText(formatBtc(totals.spentBtc, locale), 548, summaryY + 72, 450);
  ctx.fillText(formatBtc(totals.remainingBtc, locale), 548, summaryY + 145, 450);

  ctx.fillStyle = ink;
  ctx.font = `700 28px ${display}`;
  ctx.fillText(text.cardItems, 48, 529);
  ctx.fillStyle = muted;
  ctx.font = `500 16px ${body}`;
  ctx.textAlign = "right";
  ctx.fillText(text.cardDetails, 1032, 527);
  ctx.textAlign = "left";

  layout.items.forEach((item, index) => {
    const { x, y, width, height } = item;
    roundRect(ctx, x, y, width, height, 16, "#f0ecdf");
    roundRect(ctx, x + 12, y + 12, 130, height - 24, 11, "#e7e5d6");
    drawContained(ctx, illustrations[index], x + 18, y + 24, 118, height - 48);
    const textX = x + 158;
    ctx.fillStyle = muted;
    ctx.font = `700 15px ${body}`;
    ctx.fillText(`${text.quantity} × ${new Intl.NumberFormat(locale).format(item.quantity)}`, textX, y + 31);
    ctx.fillStyle = ink;
    ctx.font = nameFont;
    item.nameLines.forEach((line, lineIndex) => ctx.fillText(line, textX, y + 64 + lineIndex * 29));
    ctx.fillStyle = forest;
    ctx.font = `800 20px ${body}`;
    ctx.fillText(formatBtc(item.totalBtc, locale), textX, y + height - 23, width - 176);
  });

  ctx.fillStyle = "#d6cfbd";
  ctx.fillRect(48, layout.footerY, 984, 1);
  ctx.fillStyle = forest;
  ctx.font = `700 17px ${body}`;
  const usd = new Intl.NumberFormat(locale, { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(totals.quote.usd);
  ctx.fillText(`${text.quote}: ${usd} / BTC`, 48, layout.footerY + 40);
  ctx.fillStyle = muted;
  ctx.font = `500 16px ${body}`;
  const quoteDate = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }).format(new Date(totals.quote.fetchedAt));
  ctx.fillText(`${quoteDate} UTC`, 48, layout.footerY + 70);
  ctx.fillText(text.simulation, 48, layout.footerY + 103);
  ctx.fillStyle = ink;
  ctx.font = `700 23px ${display}`;
  ctx.fillText("satoshi dreams.", 48, layout.footerY + 161);
  ctx.textAlign = "right";
  ctx.fillStyle = forest;
  ctx.font = `700 17px ${body}`;
  ctx.fillText(siteUrl.replace(/^https?:\/\//u, "").replace(/\/$/u, ""), 1032, layout.footerY + 159, 700);

  const blob = await new Promise<Blob>((resolve, reject) => {
    try {
      canvas.toBlob((value) => value && value.size ? resolve(value) : reject(new Error("PNG export returned an empty image")), "image/png");
    } catch (error) {
      reject(error);
    }
  });
  const file = new File([blob], `satoshi-dreams-${locale}.png`, { type: "image/png" });
  return { blob, file, width: layout.width, height: layout.height };
}

export function downloadCollectionImage(url: string, fileName: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

/** Kept for callers that only need a direct download. */
export async function downloadResultCard(state: Challenge, fallback: BitcoinQuote, locale: Locale) {
  const image = await createCollectionImage(state, fallback, locale);
  const url = URL.createObjectURL(image.blob);
  try {
    downloadCollectionImage(url, image.file.name);
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
