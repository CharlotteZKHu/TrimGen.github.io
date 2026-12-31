# TrimGen V3.9 · One specimen, five variants

Open index.html in the review package. The home page supports #biopsy, #multiplex and #ngs to select a comparison. The comparison cards identify the TrimGen product, its capability and the comparison method. The NGS panel features XiFin's appeals analysis and a cost, time and Medicare coverage comparison. Product records, original assets and the other comparisons are unchanged.

## Claims data

The appeals graphic calculates an estimated 87% unsuccessful share from the approximately 13% appeal success rate reported in [XiFin’s May–September 2026 analysis](https://www.xifin.com/resource/blog-post/ccla-2026-key-takeaways-shaping-laboratory-reimbursement-in-2027/). It covers molecular and genomic testing appeals rather than all claims or NGS alone. The Florida Medicaid graphic from V3.5 was removed in V3.8.

## NGS cost, time and coverage

- **Cost.** 2026 Medicare Clinical Laboratory Fee Schedule: $2,919.60 for CPT 81455 (51+ genes) and $193.25 for CPT 81275 (KRAS exon 2), about 15 to 1. These are payment rates, not laboratory costs or kit prices. CMS resets rates each January and has posted preliminary 2027 rates, so update `rates` and the matching note in `src/components/PanelScope.astro`.
- **Time.** 32 days is the 2024 median from specimen collection to report across a 271,574-sample study ([Fox et al., JCO Oncology Practice 2026](https://doi.org/10.1200/OP-25-01191)). About 3 hours is TrimGen’s STA™ assay time for the laboratory step only. The page labels both scopes because they are not like for like.
- **Coverage.** The four conditions come from MolDX [LCD L38119](https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?lcdId=38119) (Noridian); [L38158](https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?lcdId=38158) (WPS) uses the same criteria. No LCD reviewed states a preference for targeted tests, so the page does not claim one.

Control data links open in a pop-up (`src/components/ImagePopup.astro`).

Company copy reflects [TrimGen’s clinical laboratory customers](https://www.trimgen.com/company). Each product’s labeling governs its intended use. The original product ordering notices and product manuals remain unchanged.

The needle, tissue sample, variant markers and tube counts are illustrations. GP06 coverage and the single detection tube format follow the TrimGen GP06 v1.4 manual, page 4. Two of the five nucleotide variants encode Q61H. The KRAS 1–2% figure is manufacturer-reported at family level. It is not a clinical accuracy rate or a GP06-specific 95% limit of detection. The clinical literature and manufacturer sources are linked in the page.

## One specimen, five variants

The tube graphic (index.html#multiplex) shows that a limited specimen may run out before five separate reactions are set up. Three of five is an example, not a measured limit. Dollar signs follow the tube count and are not prices. The annual cost calculator from V3.4 was removed in V3.9 so the site makes no savings estimate.

The readout animation uses separate illustrative scales, with no quantitative mapping from needle position or tumor content to variant allele fraction. No DNA savings have been measured here.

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

Run `node tools/render-coverage.mjs` for the standalone appeals graphic in SVG, PNG and GIF formats.
