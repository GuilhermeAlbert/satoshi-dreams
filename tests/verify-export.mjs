import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dreamItems } from '../data/catalog.ts';
import { locales } from '../types/index.ts';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const root = new URL('../out/', import.meta.url);
let checked = 0;
for (const locale of locales) {
  const routes = ['', 'collections', 'about', 'how-it-works', ...dreamItems.map(item => `collections/${item.slug}`)];
  for (const route of routes) {
    const path = `${locale}/${route ? `${route}/` : ''}index.html`;
    const html = readFileSync(new URL(path, root), 'utf8');
    assert.ok(html.includes('<title>') && html.includes('rel="canonical"'), `Missing metadata: ${path}`);
    assert.ok(html.includes(`href="${basePath}/${locale}/`), `Missing localized navigation: ${path}`);
    for (const [, raw] of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
      if (!raw.startsWith('/') || raw.startsWith('//')) continue;
      const url = new URL(raw.replaceAll('&amp;', '&'), 'https://example.com');
      assert.ok(!basePath || url.pathname.startsWith(`${basePath}/`), `Escaped base path: ${path} -> ${raw}`);
      let local = decodeURIComponent(url.pathname.slice(basePath.length)).replace(/^\//, '');
      if (!local || local.endsWith('/')) local += 'index.html';
      assert.ok(existsSync(new URL(local, root)), `Broken export link: ${path} -> ${raw}`);
    }
    for (const [, value] of html.matchAll(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/g)) {
      const url = new URL(value);
      assert.ok(existsSync(new URL(url.pathname.slice(basePath.length).replace(/^\//, ''), root)), `Missing social image: ${value}`);
    }
    checked += 1;
  }
}
for (const path of ['index.html', '404.html', 'robots.txt', 'sitemap.xml']) assert.ok(existsSync(new URL(path, root)), `Missing ${path}`);
console.log(`Verified ${checked} localized pages, their internal links, images and social previews.`);
