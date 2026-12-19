# TrimGen V3.1 · Coverage and clinical utility

This version changes the broad-panel NGS section of the V3 homepage. The comparison is in src/components/PanelScope.astro. src/components/MethodChoices.astro handles the selector. Open index.html#ngs to start at the NGS comparison, or use the normal homepage to begin with Sanger sequencing.

The source data, catalog and research-use notice are unchanged. The readout and the singleplex comparison remain illustrations. The quote form is not connected to a live endpoint in this preview. External literature and policy links require internet access.

## Local preview

Use Node.js 22.12 or a compatible newer version. Run these commands from the extracted project.

```sh
npm ci
npm run check
PUBLIC_LEGACY_ASSET_BASE='' PREVIEW_NOINDEX=1 npm run build
node tools/local-preview.mjs
```

Open preview/index.html. Keep the whole preview directory together for offline navigation. Review payer terms, product labeling and the historical items in CONTENT-REVIEW.md before a public release.
