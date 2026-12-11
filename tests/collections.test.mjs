import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCollection, encodeCollection, toggleSlug } from '../lib/collections.ts';
import { localizedPath, localeFromPath, resolveLocale } from '../lib/i18n.ts';

test('collection input discards unknown, duplicate and non-string entries', () => {
  assert.deepEqual(parseCollection('["monaco","monaco",42,"bogus","necker-island"]'), ['monaco', 'necker-island']);
  assert.deepEqual(parseCollection('{broken'), []);
  assert.deepEqual(parseCollection('{}'), []);
});

test('collection links round-trip without accepting injected slugs', () => {
  assert.deepEqual(parseCollection(encodeCollection(['monaco', 'bogus', 'necker-island'])), ['monaco', 'necker-island']);
});

test('saving and removing operate on the current collection', () => {
  assert.deepEqual(toggleSlug(['monaco'], 'necker-island'), ['monaco', 'necker-island']);
  assert.deepEqual(toggleSlug(['monaco', 'necker-island'], 'monaco'), ['necker-island']);
});

test('language switches preserve item, filters and hash without duplicating prefixes', () => {
  assert.equal(localizedPath('/en/collections/monaco/?dreams=monaco#details', 'pt-br'), '/pt-br/collections/monaco/?dreams=monaco#details');
  assert.equal(localizedPath('/collections?category=art', 'es'), '/es/collections/?category=art');
  assert.equal(localeFromPath('/satoshi-dreams/pt-br/collections/'), 'pt-br');
  assert.equal(localizedPath('https://bitcoin.org/bitcoin.pdf', 'es'), 'https://bitcoin.org/bitcoin.pdf');
});

test('explicit choice wins, browser language is detected, unknown languages use English', () => {
  assert.equal(resolveLocale('es', ['pt-BR']), 'es');
  assert.equal(resolveLocale(null, ['pt-PT']), 'pt-br');
  assert.equal(resolveLocale('bogus', ['es-AR']), 'es');
  assert.equal(resolveLocale(null, ['fr-FR']), 'en');
});
