import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/site.ts';

// Read the last edit date of each post, so the sitemap can show it
const edited = {};
for (const dir of readdirSync('src/content/posts', { withFileTypes: true })) {
  if (!dir.isDirectory() || dir.name.startsWith('_')) continue;
  const text = readFileSync(`src/content/posts/${dir.name}/index.md`, 'utf8');
  const date = text.match(/^updatedDate:\s*["']?([\d-]+)/m) ?? text.match(/^pubDate:\s*["']?([\d-]+)/m);
  if (date) edited[`/posts/${dir.name}/`] = new Date(date[1]).toISOString();
}

export default defineConfig({
  site: SITE.url,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Tag and search pages are marked noindex, so they stay out of the sitemap
      filter: (page) => !/\/(tags|search)\//.test(page),
      serialize(item) {
        const date = edited[new URL(item.url).pathname];
        return date ? { ...item, lastmod: date } : item;
      },
    }),
  ],
});
