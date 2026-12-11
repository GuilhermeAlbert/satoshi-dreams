import test from 'node:test';
import assert from 'node:assert/strict';
import { fetchBitcoinQuote, parseStoredQuote, toBtc } from '../lib/bitcoin-price.ts';

test('a USD estimate buys half as much BTC when the exchange rate doubles', () => {
  assert.equal(toBtc(100000, 50000), 2);
  assert.equal(toBtc(100000, 100000), 1);
  assert.throws(() => toBtc(100, 0));
});

test('public Coinbase spot data is validated before being used as a quote', async () => {
  const quote = await fetchBitcoinQuote(async () => new Response(JSON.stringify({ data: { base: 'BTC', currency: 'USD', amount: '50123.45' } })));
  assert.equal(quote.usd, 50123.45);
  assert.ok(Number.isFinite(Date.parse(quote.fetchedAt)));
  for (const amount of ['NaN', '0', '-2', '', 'Infinity']) {
    await assert.rejects(fetchBitcoinQuote(async () => new Response(JSON.stringify({ data: { base: 'BTC', currency: 'USD', amount } }))));
  }
  await assert.rejects(fetchBitcoinQuote(async () => new Response('{}', { status: 429 })));
  await assert.rejects(fetchBitcoinQuote(async () => { throw new Error('offline'); }));
});

test('cached quotes reject corruption, future timestamps and invalid currencies', () => {
  const valid = { usd: 50000, fetchedAt: '2026-01-01T00:00:00.000Z' };
  assert.deepEqual(parseStoredQuote(JSON.stringify(valid)), valid);
  for (const value of [null, '{broken', '{}', 'null', JSON.stringify({ ...valid, usd: 0 }), JSON.stringify({ ...valid, fetchedAt: '2099-01-01' })]) {
    assert.equal(parseStoredQuote(value), null);
  }
});
