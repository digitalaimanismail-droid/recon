import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import site from './src/site.config.mjs';
import fs from 'node:fs';

// lastmod sitemap ikut tarikh kemaskini/terbit artikel
const tarikh = {};
for (const f of fs.readdirSync('./src/content/artikel').filter((x) => x.endsWith('.md'))) {
  const s = fs.readFileSync('./src/content/artikel/' + f, 'utf8');
  const t = (s.match(/^kemaskini:\s*(\S+)/m) || s.match(/^terbit:\s*(\S+)/m) || [])[1];
  if (t) tarikh[`/panduan/${f.replace(/\.md$/, '')}/`] = new Date(t).toISOString();
}

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  image: { layout: 'constrained' },
  integrations: [sitemap({
    filter: (p) => !p.includes('-contoh/'),
    serialize: (item) => { const t = tarikh[new URL(item.url).pathname]; if (t) item.lastmod = t; return item; },
  })],
});
