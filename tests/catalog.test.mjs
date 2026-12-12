import test from 'node:test';
import assert from 'node:assert/strict';
import { categories, dreamItems, getLocalizedItems, getLocalizedCategories } from '../data/catalog.ts';
import { formatUsd, getFortuneShare, formatPercent, matchesCatalogSearch } from '../lib/utils.ts';

const originalSlugs = [
  'gulfstream-g650er', 'monaco', 'necker-island', 'chateau-de-chambord',
  'da-vinci-masterpieces', 'ferrari-collection', 'falcon-9-launches', 'one-billion-pizzas',
  'one-coffee', 'one-pizza', 'hardware-wallet', 'bitcoin-node', 'one-sports-car',
  'ocean-yacht', 'football-stadium',
];

const newPackSizes = {
  'musk-podcast-shirts': 1000000,
  'rubber-duck-armada': 10000000,
  'inflatable-dinosaur-army': 100000,
  'banana-duct-tape': 1,
  'gold-toilet': 1,
  'pigeon-penthouse': 1,
  'stadium-bouncy-castle': 1,
  'lunar-golf-cart': 1,
  'yacht-carrier': 1,
  'goat-gardening-army': 100000,
  'everest-wifi': 1,
  'premium-air-cans': 1000000000,
  'colossal-self-statue': 1,
  'f-key-keyboards': 1000000,
  'million-seat-lan': 1,
  'vuvuzela-orchestra': 10000000,
  'karting-bunker': 1,
  'pet-rock-dynasty': 1000000,
  'capybara-spa': 1,
  'cheese-wheel-vault': 1000000,
  'moon-cheese-hotel': 1,
  'noodle-pool': 1,
  'golden-shopping-cart': 1,
  'diamond-flip-flops': 1000000,
  'sock-orphanage': 1,
  'cat-cardboard-castle': 1,
  'laser-cats': 1000000,
  'disco-satellite': 1,
  'wifi-throne': 1,
  'giant-pink-flamingos': 100000,
  'bowling-giraffes': 1,
  'mayonnaise-tanker': 1,
  'pigeon-wifi-backpacks': 1000000,
  'gold-rubber-stamp': 1,
  'goose-security': 10000,
};

test('the expanded catalog keeps the original fifteen and adds thirty-five distinct dreams', () => {
  assert.equal(dreamItems.length, 50);
  assert.equal(new Set(dreamItems.map(item => item.slug)).size, dreamItems.length);
  for (const slug of [...originalSlugs, ...Object.keys(newPackSizes)]) {
    assert.ok(dreamItems.some(item => item.slug === slug), slug);
  }
});

test('new purchases state the whole pack quantity in every language', () => {
  const packLabels = { en: /per pack$/, 'pt-br': /por pacote$/, es: /por paquete$/ };
  for (const locale of ['en', 'pt-br', 'es']) {
    const items = getLocalizedItems(locale);
    for (const [slug, units] of Object.entries(newPackSizes)) {
      const item = items.find(item => item.slug === slug);
      assert.ok(item, `${locale}: ${slug}`);
      assert.match(item.stats[0].label, packLabels[locale], `${locale}: ${slug}`);
      assert.equal(Number(item.stats[0].value.replaceAll(' ', '')), units, `${locale}: ${slug}`);
      for (const field of ['name', 'alt', 'eyebrow', 'shortDescription', 'description']) {
        assert.ok(item[field].trim().length > 3, `${locale}: ${slug}.${field}`);
        assert.doesNotMatch(item[field], /—/, `${locale}: ${slug}.${field}`);
      }
      assert.match(item.trivia[0], /fictional|fictício|ficticio/i, `${locale}: ${slug}`);
    }
  }
});

test('new fictional purchases fit the initial budget and use matching illustration paths', () => {
  for (const slug of Object.keys(newPackSizes)) {
    const item = dreamItems.find(item => item.slug === slug);
    assert.ok(item, slug);
    assert.ok(item.priceUsd > 0 && item.priceUsd <= 30000000000, slug);
    assert.ok(item.priceBtc < 1000000, slug);
    assert.ok(item.image.endsWith(`/images/webp/art-${slug}.webp`), slug);
  }
});

test('every fictional USD estimate uses the same 73000 USD reference per BTC', () => {
  for (const item of dreamItems) assert.ok(Math.abs(item.priceUsd - item.priceBtc * 73000) < 0.001, item.slug);
});

test('category counts describe the actual catalog in all three languages', () => {
  for (const category of categories) {
    assert.equal(category.itemCount, dreamItems.filter(item => item.category === category.id).length);
  }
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

function searchSlugs(query, locale = 'pt-br') {
  return getLocalizedItems(locale).filter(item => matchesCatalogSearch(item, query)).map(item => item.slug).sort();
}

test('Wi-Fi products are found with common spacing and hyphen variants in every language', () => {
  const expected = ['everest-wifi', 'pigeon-wifi-backpacks'];
  for (const locale of ['en', 'pt-br', 'es']) {
    for (const query of ['wifi', 'Wi-Fi', 'WI‑FI', 'wi fi']) {
      assert.deepEqual(searchSlugs(query, locale), expected, `${locale}: ${query}`);
    }
  }
});

test('the dinosaur costumes can be found with spaces or hyphens', () => {
  for (const locale of ['en', 'pt-br', 'es']) {
    for (const query of ['t rex', 't-rex', 't‑rex']) {
      assert.deepEqual(searchSlugs(query, locale), ['inflatable-dinosaur-army'], `${locale}: ${query}`);
    }
  }
});

test('search terms can be entered in a different order', () => {
  assert.deepEqual(searchSlugs('ouro vaso'), ['gold-toilet']);
  assert.deepEqual(searchSlugs('gold toilet', 'en'), ['gold-toilet']);
});

test('search still handles accents, capitalization and empty input', () => {
  assert.deepEqual(searchSlugs('  CAFE  '), ['one-coffee']);
  assert.deepEqual(searchSlugs('café'), ['one-coffee']);
  assert.equal(searchSlugs('   ').length, 50);
});

test('every search term must match instead of returning unrelated items', () => {
  assert.deepEqual(searchSlugs('wifi banana'), []);
  assert.deepEqual(searchSlugs('produto-inexistente-123'), []);
});
