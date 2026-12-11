import { getLocalizedItem } from "@/data/catalog";
import { challengeTotals, satsPerBtc, unitSats, type Challenge } from "@/lib/challenge";
import type { BitcoinQuote } from "@/lib/bitcoin-price";
import type { Locale } from "@/types";

export const maxReceiptItems = 50;
export const receiptGeometry = {
  width: 1080,
  margin: 48,
  gap: 16,
  startY: 556,
  nameWidth: 292,
  nameLineHeight: 29,
  footerHeight: 210,
} as const;

export function buildCollectionReceipt(state: Challenge, fallback: BitcoinQuote, locale: Locale) {
  if (!state.items.length || state.items.length > maxReceiptItems) {
    throw new Error(`A receipt needs between 1 and ${maxReceiptItems} purchases`);
  }
  const totals = challengeTotals(state, fallback);
  const seen = new Set<string>();
  const items = state.items.map((purchase) => {
    const item = getLocalizedItem(purchase.slug, locale);
    if (!item || seen.has(purchase.slug) || !Number.isSafeInteger(purchase.quantity) || purchase.quantity < 1) {
      throw new Error("Invalid collection purchase");
    }
    seen.add(purchase.slug);
    const unitBtc = unitSats(purchase.slug, totals.quote) / satsPerBtc;
    return {
      slug: item.slug,
      name: item.name,
      image: item.image,
      quantity: purchase.quantity,
      unitBtc,
      totalBtc: (unitSats(purchase.slug, totals.quote) * purchase.quantity) / satsPerBtc,
    };
  });
  return { items, totals };
}

/** Preserve the full text, splitting an oversized word rather than clipping it. */
export function wrapReceiptText(text: string, width: number, measure: (value: string) => number) {
  if (!(width > 0)) throw new Error("Invalid text width");
  const lines: string[] = [];
  let current = "";
  for (const word of text.trim().split(/\s+/u)) {
    if (!word) continue;
    const candidate = current ? `${current} ${word}` : word;
    if (measure(candidate) <= width) {
      current = candidate;
      continue;
    }
    if (current) lines.push(current);
    current = "";
    for (const character of Array.from(word)) {
      if (current && measure(current + character) > width) {
        lines.push(current);
        current = "";
      }
      current += character;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function layoutCollectionReceipt<T extends { slug: string; name: string }>(items: T[], measure: (value: string) => number) {
  if (items.length > maxReceiptItems) throw new Error(`A receipt supports at most ${maxReceiptItems} purchases`);
  const { width, margin, gap, startY, nameWidth, nameLineHeight, footerHeight } = receiptGeometry;
  const columnWidth = (width - margin * 2 - gap) / 2;
  const entries = items.map((item) => {
    const nameLines = wrapReceiptText(item.name, nameWidth, measure);
    return { ...item, nameLines, x: 0, y: 0, width: columnWidth, height: Math.max(172, 96 + nameLines.length * nameLineHeight) };
  });
  let y = startY;
  for (let index = 0; index < entries.length; index += 2) {
    const rowHeight = Math.max(entries[index].height, entries[index + 1]?.height ?? 0);
    for (let column = 0; column < 2 && index + column < entries.length; column++) {
      entries[index + column].x = margin + column * (columnWidth + gap);
      entries[index + column].y = y;
      entries[index + column].height = rowHeight;
    }
    y += rowHeight + gap;
  }
  const footerY = y + 20;
  const height = footerY + footerHeight;
  if (height > 8192 || width * height > 16_000_000) throw new Error("Collection image exceeds safe canvas dimensions");
  return { width, height, footerY, items: entries };
}

export function containImage(sourceWidth: number, sourceHeight: number, box: { x: number; y: number; width: number; height: number }) {
  if (!(sourceWidth > 0 && sourceHeight > 0 && box.width > 0 && box.height > 0)) throw new Error("Invalid image dimensions");
  const scale = Math.min(box.width / sourceWidth, box.height / sourceHeight);
  const width = sourceWidth * scale;
  const height = sourceHeight * scale;
  return { x: box.x + (box.width - width) / 2, y: box.y + (box.height - height) / 2, width, height };
}
