import { getLocalizedItem } from "@/data/catalog";
import { challengeCopy } from "@/data/challenge-copy";
import { challengeTotals, type Challenge } from "@/lib/challenge";
import { type BitcoinQuote } from "@/lib/bitcoin-price";
import { assetPath, siteUrl } from "@/lib/site-config";
import { formatBtc, formatPercent } from "@/lib/utils";
import type { Locale } from "@/types";

export async function downloadResultCard(
  state: Challenge,
  fallback: BitcoinQuote,
  locale: Locale,
) {
  await document.fonts.ready;
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 800;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw Error("Canvas unavailable");
  const text = challengeCopy[locale];
  const totals = challengeTotals(state, fallback);
  const body =
    getComputedStyle(document.body).getPropertyValue("--font-body").trim() ||
    "sans-serif";
  const display =
    getComputedStyle(document.body).getPropertyValue("--font-display").trim() ||
    "serif";
  ctx.fillStyle = "#faf6ef";
  ctx.fillRect(0, 0, 1200, 800);
  ctx.fillStyle = "#284c3b";
  ctx.fillRect(0, 0, 1200, 12);
  const mark = new Image();
  mark.src = assetPath("/favicon.svg");
  await mark.decode();
  ctx.drawImage(mark, 64, 48, 52, 59);
  ctx.fillStyle = "#0d1c2f";
  ctx.font = `700 28px ${display}`;
  ctx.fillText("satoshi dreams.", 130, 88);
  ctx.font = `700 50px ${display}`;
  ctx.fillText(text.result, 64, 180, 1072);
  ctx.fillStyle = "#284c3b";
  ctx.font = `800 76px ${body}`;
  ctx.fillText(`${formatPercent(totals.percent, locale)}%`, 64, 282);
  ctx.fillStyle = "#5d6879";
  ctx.font = `500 23px ${body}`;
  ctx.fillText(text.used, 64, 322);
  ctx.fillStyle = "#dfd9ce";
  ctx.fillRect(64, 350, 1072, 10);
  ctx.fillStyle = "#966018";
  ctx.fillRect(
    64,
    350,
    1072 * Math.min(1, Math.max(0, totals.percent / 100)),
    10,
  );
  ctx.fillStyle = "#5d6879";
  ctx.font = `500 20px ${body}`;
  ctx.fillText(text.spent, 64, 409);
  ctx.fillText(text.remaining, 620, 409);
  ctx.fillStyle = "#0d1c2f";
  ctx.font = `800 30px ${body}`;
  ctx.fillText(formatBtc(totals.spentBtc, locale), 64, 453, 530);
  ctx.fillText(formatBtc(totals.remainingBtc, locale), 620, 453, 516);
  ctx.strokeStyle = "#ddd5c7";
  ctx.beginPath();
  ctx.moveTo(64, 490);
  ctx.lineTo(1136, 490);
  ctx.stroke();
  ctx.font = `600 23px ${body}`;
  state.items.slice(0, 4).forEach((purchase, i) => {
    const item = getLocalizedItem(purchase.slug, locale);
    if (item)
      ctx.fillText(
        `${new Intl.NumberFormat(locale).format(purchase.quantity)} × ${item.name}`,
        64,
        536 + i * 39,
        1072,
      );
  });
  ctx.fillStyle = "#5d6879";
  ctx.font = `400 17px ${body}`;
  if (state.items.length > 4)
    ctx.fillText(`+ ${state.items.length - 4} ${text.purchases}`, 64, 700);
  ctx.fillText(
    `${text.quote}: $${totals.quote.usd.toLocaleString(locale)} / BTC · ${totals.quote.fetchedAt.slice(0, 10)}`,
    64,
    741,
  );
  ctx.fillText(siteUrl.replace("https://", ""), 64, 774);
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/png"),
  );
  if (!blob) throw Error("Export failed");
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "satoshi-dreams.png";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
