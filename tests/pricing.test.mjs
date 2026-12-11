import test from 'node:test';
import assert from 'node:assert/strict';
import { getLocalizedItem } from '../data/catalog.ts';
import { priceDreamItem } from '../lib/pricing.ts';

test('item budget statistics use the same current quote as the item price', () => {
  const item = getLocalizedItem('necker-island', 'en');
  const priced = priceDreamItem(item, 50000, 'en');
  assert.equal(priced.priceBtc, item.priceUsd / 50000);
  assert.equal(priced.stats.at(-1).value, '11.4%');
  assert.equal(item.stats.at(-1).value, '7.8%');
});

test('localized item statistics do not leave English words on Portuguese or Spanish pages', () => {
  assert.equal(getLocalizedItem('gulfstream-g650er', 'pt-br').stats[2].value, 'até 19 passageiros');
  assert.equal(getLocalizedItem('monaco', 'es').stats[2].value, 'Francés');
});
