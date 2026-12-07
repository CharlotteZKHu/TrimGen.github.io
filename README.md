# TrimGen website

Rebuild of www.trimgen.com as a static site (Astro). No CMS, no server: content
lives in TypeScript data files and the build outputs plain HTML/CSS/JS.

## Run

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # → dist/
npm run check      # type check
```

Node 22+.

## Where things are

| Path | What |
|---|---|
| `src/data/products.ts` | Every product: text, stats, targets, specs, catalog numbers, figures, references. Product pages are generated from it. |
| `src/data/documents.ts` | All manuals, flyers, protocols and publication lists, and which products they belong to. |
| `src/data/site.ts` | Company details, navigation, research-use notice. |
| `src/data/distributors.ts` | Distributor countries by region. |
| `src/data/redirects.mjs` | Old Drupal URL → new page. Written to `dist/_redirects` at build. |
| `src/components/viz/` | Data visuals: hero electropherogram, sensitivity explorer, amplification curves, WaxFree yield chart, workflows, coverage maps. |
| `src/pages/` | One file per page; `products/[slug].astro` is the product template. |

To add a product: add an entry to `products` (and its documents to
`documents`), optionally add it to `nav` in `site.ts` and to `assayMenu`.

## Logo

The official artwork is `src/assets/brand/trimgen-logo.png` (transparent PNG).
`python3 tools/brand-assets.py` (needs Pillow) builds the files the site serves:
`public/brand/trimgen-logo.png` (colour, for light backgrounds),
`public/brand/trimgen-logo-reverse.png` (navy turned white, for dark backgrounds),
`public/favicon.png` and `public/apple-touch-icon.png` (the helix mark).
Run it again if the artwork changes.

## Before launch

1. **Files from the old site.** PDFs and data figures are still loaded from
   `https://www.trimgen.com/sites/default/files/upload/`. Before switching DNS,
   copy that folder from the Drupal server into
   `public/sites/default/files/upload/` and set `PUBLIC_LEGACY_ASSET_BASE=` (empty)
   so they are served from the new site at the same paths.
2. **Contact form.** Set `PUBLIC_CONTACT_ENDPOINT` to a form backend that
   accepts a JSON POST (for example Formspree, Basin, or a small function).
   Without it the form asks visitors to phone instead.
3. **Missing documents.** These were linked on the old site but return 404 there,
   so the new site shows "available on request": CYP2C19 manual (GP12),
   CYP2D6 manual (GP11), KRAS codon 12/13 manual (GP05-C3), EGFR protocol v3.6.
   Upload them and add `file:` in `documents.ts`.
4. **Content review** by the scientific team (see `CONTENT-REVIEW.md`).
5. **Review preview (GitHub Pages).** `.github/workflows/deploy-pages.yml` builds
   on every push to `main` and publishes to
   `https://<user>.github.io/<repo>/`. One-time setup: repo **Settings → Pages →
   Source: GitHub Actions**. The preview build sets `SITE_BASE=/<repo>` (prefixes
   every link) and `PREVIEW_NOINDEX=1` (noindex + `Disallow: /`). The production
   build leaves both unset. GitHub Pages ignores `_redirects`, and the contact form
   has no endpoint there.
6. **Hosting.** Any static host. `dist/_redirects` gives 301s on Cloudflare Pages
   and Netlify; on other hosts, configure the same rules from `redirects.mjs`.
