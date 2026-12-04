// @ts-check
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { redirectsFile } from './src/data/redirects.mjs';

/** Writes dist/_redirects so old Drupal URLs answer with a 301. */
const legacyRedirects = {
  name: 'legacy-redirects',
  hooks: {
    /** @param {{ dir: URL }} opts */
    'astro:build:done': async ({ dir }) => {
      await writeFile(fileURLToPath(new URL('_redirects', dir)), redirectsFile());
    },
  },
};

export default defineConfig({
  site: 'https://www.trimgen.com',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') }), legacyRedirects],
  devToolbar: { enabled: false },
});
