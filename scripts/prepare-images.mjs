import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const source = new URL('../public/images/optimized/', import.meta.url);
const destination = new URL('../public/images/webp/', import.meta.url);
const social = new URL('../public/images/social/', import.meta.url);
await mkdir(destination, { recursive: true });
await mkdir(social, { recursive: true });
const names = ['chambord', 'da-vinci', 'ferrari', 'gulfstream', 'hero', 'monaco', 'necker', 'pizza', 'satoshi-about'];
let after = 0;
for (const name of names) {
  const image = sharp(new URL(`${name}.png`, source).pathname);
  const output = await image.resize({ width: name === 'hero' ? 1600 : 1200, withoutEnlargement: true }).webp({ quality: 82 }).toFile(new URL(`${name}.webp`, destination).pathname);
  after += output.size;
}
for (const name of [...names, 'cover']) {
  await sharp(new URL(`${name}.png`, source).pathname).resize(1200, 630, { fit: 'contain', background: '#faf6ef' }).png({ compressionLevel: 9 }).toFile(new URL(`${name}.png`, social).pathname);
}
console.log(`Prepared ${names.length} WebP images (${Math.round(after / 1024)} KB total).`);
