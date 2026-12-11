import test from "node:test";
import assert from "node:assert/strict";
import { dreamItems } from "../data/catalog.ts";
import { challengeTotals, emptyChallenge, satsPerBtc, unitSats } from "../lib/challenge.ts";
import { buildCollectionReceipt, layoutCollectionReceipt, containImage, wrapReceiptText } from "../lib/collection-receipt.ts";

const quote = { usd: 73000, fetchedAt: "2026-12-10T12:34:56.000Z", source: "reference" };
const measure = (text) => Array.from(text).length * 13;

test("the receipt preserves every purchase, its quantity, illustration and frozen cost", () => {
  const state = {
    ...emptyChallenge,
    quote,
    items: dreamItems.map((item, index) => ({ slug: item.slug, quantity: index + 1 })),
  };
  const receipt = buildCollectionReceipt(state, { ...quote, usd: 999999 }, "pt-br");
  assert.equal(receipt.items.length, dreamItems.length);
  assert.deepEqual(receipt.items.map((item) => item.slug), state.items.map((item) => item.slug));
  for (const [index, item] of receipt.items.entries()) {
    assert.equal(item.name, dreamItems[index].name["pt-br"]);
    assert.equal(item.image, dreamItems[index].image);
    assert.equal(item.quantity, index + 1);
    assert.equal(item.totalBtc, unitSats(item.slug, quote) * item.quantity / satsPerBtc);
  }
  assert.equal(receipt.totals.spentBtc, challengeTotals(state, quote).spentBtc);
  assert.deepEqual(receipt.totals.quote, quote);
});

test("a 50-item receipt grows to include the last row and footer without overlap", () => {
  const items = Array.from({ length: 50 }, (_, index) => ({ name: `Collection purchase number ${index + 1}`, slug: String(index) }));
  const layout = layoutCollectionReceipt(items, measure);
  assert.equal(layout.items.length, 50);
  assert.ok(layout.height > layoutCollectionReceipt(items.slice(0, 2), measure).height);
  assert.ok(layout.width * layout.height <= 16_000_000);
  assert.ok(layout.height <= 8192);
  for (const item of layout.items) {
    assert.ok(item.x >= 0 && item.x + item.width <= layout.width);
    assert.ok(item.y + item.height < layout.footerY);
    assert.equal(item.nameLines.join(" "), items[Number(item.slug)].name);
  }
  for (let index = 2; index < layout.items.length; index++) {
    assert.ok(layout.items[index].y >= layout.items[index - 2].y + layout.items[index - 2].height);
  }
});

test("wrapping keeps the complete name, including words wider than the text box", () => {
  const value = "Uma coleção extraordinariamentecompridíssima para compartilhar";
  const lines = wrapReceiptText(value, 120, (text) => Array.from(text).length * 10);
  assert.equal(lines.join("").replaceAll(" ", ""), value.replaceAll(" ", ""));
  assert.ok(lines.every((line) => Array.from(line).length <= 12));
  const layout = layoutCollectionReceipt([{ slug: "long", name: value.repeat(3) }], measure);
  assert.ok(layout.items[0].height > 180);
  assert.ok(layout.items[0].y + layout.items[0].height < layout.footerY);
});

test("artwork is contained without stretching or cropping portrait and landscape images", () => {
  assert.deepEqual(containImage(400, 200, { x: 10, y: 20, width: 100, height: 100 }), { x: 10, y: 45, width: 100, height: 50 });
  assert.deepEqual(containImage(100, 400, { x: 10, y: 20, width: 100, height: 100 }), { x: 47.5, y: 20, width: 25, height: 100 });
});

test("invalid or excessive purchases fail explicitly instead of disappearing from the image", () => {
  assert.throws(() => buildCollectionReceipt({ ...emptyChallenge, items: [{ slug: "missing", quantity: 1 }] }, quote, "en"), /purchase/i);
  assert.throws(() => layoutCollectionReceipt(Array.from({ length: 51 }, () => ({ slug: "x", name: "x" })), measure), /50/);
  assert.throws(() => containImage(0, 100, { x: 0, y: 0, width: 100, height: 100 }), /dimensions/i);
});
