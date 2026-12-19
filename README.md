# TrimGen V3.3 · KRAS comparison

Open index.html in the review package. The home page supports #biopsy, #multiplex and #ngs to select a comparison. The prior NGS section, catalog and research-use notice are unchanged.

The needle, tissue sample, variant markers and tube counts are illustrations. GP06 coverage and the single detection tube format follow the TrimGen GP06 v1.4 manual, page 4. Two of the five nucleotide variants encode Q61H. The KRAS 1–2% figure is manufacturer-reported at family level. It is not a clinical accuracy rate or a GP06-specific 95% limit of detection. The clinical literature and manufacturer sources are linked in the page.

The alternative singleplex model assumes one target per detection tube, one specimen per patient and no replicates. Tube material cost uses one adjustable price for both formats. Actual starting material, residual DNA, time, labor, reagent cost and total testing cost are not estimated.

The default empty tube price is $0.064, rounded from the mean of $62.15 and $66.00 per thousand. Links to the listings are in the PCR comparison. Update the input default and associated copy together when refreshing prices.

The readout animation uses separate illustrative scales, with no quantitative mapping from needle position or tumor content to variant allele fraction. The droplets model an equal-input hypothetical only. No DNA savings have been measured here.

## Development

Use Node.js 22.12 or a compatible newer version. From the project directory run the following commands.

```sh
npm ci
npm run check
PUBLIC_LEGACY_ASSET_BASE='' PREVIEW_NOINDEX=1 npm run build
node tools/local-preview.mjs
```

Keep the preview folder intact. Literature and external policy links require internet access. The quote form is not connected to a live endpoint.

The two animation panels are in src/components/KrasStories.astro. The vector drawings in src/illustrations/kras.js are shared with the GIF renderer. To regenerate the presentation GIFs, use node tools/render-review.mjs --full and then run python3 tools/review-gifs.py with Pillow available. The renderer uses sharp from Astro's dependency tree. Generated frames are stored in frames/ and animations in review-gifs/.
