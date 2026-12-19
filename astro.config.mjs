// @ts-check
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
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

/**
 * Preview builds served from a sub-path (GitHub Pages project site,
 * e.g. SITE_BASE=/TrimGen.github.io). Links in the source are root-relative,
 * so after the build every href/src/action="/…" and CSS url(/…) gets the prefix.
 * PREVIEW_NOINDEX=1 also tells search engines not to index the copy.
 * Leave both unset for the production build.
 */
const BASE = (process.env.SITE_BASE ?? '').replace(/\/$/, '');
const NOINDEX = process.env.PREVIEW_NOINDEX === '1';

/** @param {string} dir @returns {Promise<string[]>} */
async function listFiles(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await listFiles(p)));
    else out.push(p);
  }
  return out;
}

const previewBuild = {
  name: 'preview-build',
  hooks: {
    /** @param {{ dir: URL }} opts */
    'astro:build:done': async ({ dir }) => {
      const root = fileURLToPath(dir);
      if (BASE) {
        for (const f of await listFiles(root)) {
          if (!/\.(html|css)$/.test(f)) continue;
          const text = await readFile(f, 'utf8');
          const next = text
            .replace(/(\s(?:href|src|data-src|action)=")\/(?!\/)/g, `$1${BASE}/`)
            .replace(/url\(\/(?!\/)/g, `url(${BASE}/`);
          if (next !== text) await writeFile(f, next);
        }
      }
      if (NOINDEX) {
        await writeFile(join(root, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
        for (const f of await listFiles(root)) {
          if (!f.endsWith('.html')) continue;
          const text = await readFile(f, 'utf8');
          await writeFile(f, text.replace('<head>', '<head><meta name="robots" content="noindex, nofollow">'));
        }
      }
    },
  },
};

export default defineConfig({
  vite: { define: { 'import.meta.env.PUBLIC_LEGACY_ASSET_BASE': JSON.stringify(process.env.PUBLIC_LEGACY_ASSET_BASE ?? '') } },
  site: 'https://www.trimgen.com',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') }), legacyRedirects, previewBuild],
  devToolbar: { enabled: false },
});
