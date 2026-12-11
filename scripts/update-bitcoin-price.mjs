import { writeFile } from 'node:fs/promises';
import { fetchBitcoinQuote } from '../lib/bitcoin-price.ts';

try {
  const quote = await fetchBitcoinQuote();
  await writeFile(new URL('../data/bitcoin-quote.ts', import.meta.url), `// Last successful public Coinbase spot quote. Refreshed before production builds.\nexport const bitcoinQuote = ${JSON.stringify(quote)};\n`);
  console.log(`BTC/USD snapshot refreshed: ${quote.usd} at ${quote.fetchedAt}`);
} catch {
  console.log('Quote unavailable. Keeping the dated, last successful build snapshot.');
}
