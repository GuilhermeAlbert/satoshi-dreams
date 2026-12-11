import test from 'node:test';
import assert from 'node:assert/strict';
import { dreamItems, getLocalizedItems, getLocalizedCategories } from '../data/catalog.ts';
import { formatUsd, getFortuneShare, formatPercent } from '../lib/utils.ts';

test('every fictional USD estimate uses the same 73000 USD reference per BTC', () => {
  for (const item of dreamItems) assert.ok(Math.abs(item.priceUsd - item.priceBtc * 73000) < 0.001, item.slug);
});

test('category counts describe the actual catalog in all three languages', () => {
  for (const locale of ['en', 'pt-br', 'es']) {
    for (const category of getLocalizedCategories(locale)) {
      assert.equal(category.itemCount, dreamItems.filter(item => item.category === category.id).length);
    }
    assert.equal(getLocalizedItems(locale).length, dreamItems.length);
  }
});

test('USD formatting retains small amounts and Portuguese billion plurals', () => {
  assert.match(formatUsd(15, 'en'), /15/);
  assert.doesNotMatch(formatUsd(15, 'en'), /million/);
  assert.match(formatUsd(5700000000, 'pt-br'), /bilhões/);
});

test('fortune proportions retain purchases that exceed the entire budget', () => {
  assert.equal(getFortuneShare(4200000), 420);
});

test("small purchases are never presented as spending zero percent", () => {
  assert.match(formatPercent(0.00000001, "en"), /^< /);
  assert.match(formatPercent(0.00000001, "pt-br"), /0,000001/);
});
