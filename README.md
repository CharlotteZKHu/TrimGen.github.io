# TrimGen V3.7 · Claims and appeals

Open index.html in the review package. The home page supports #biopsy, #multiplex and #ngs to select a comparison. The comparison cards identify the TrimGen product, its capability and the comparison method. The NGS panel features independent Florida Medicaid and XiFin analyses. Product records, original assets and the other comparisons are unchanged.

## Claims data

The first graphic shows an approximate share of initial denials among biomarker claims. The second shows the share of those denials attributed to missing prior authorization. Both use FY 2023–24 plan survey data. Neither measures the rate of final nonpayment, the rate for NGS alone, or relative reimbursement by assay platform. The 2025 AHCA report links point to PDF pages 4 and 11 (Table 6). The chart animation honors reduced-motion preferences. Prior evidence and links remain in the expandable sections.

The separate appeals graphic calculates an estimated 87% unsuccessful share from the approximately 13% appeal success rate reported in [XiFin’s May–September 2026 analysis](https://www.xifin.com/resource/blog-post/ccla-2026-key-takeaways-shaping-laboratory-reimbursement-in-2027/). It covers molecular and genomic testing appeals rather than all claims. These appeals are independent of the Florida survey.

Company copy reflects [TrimGen’s clinical laboratory customers](https://www.trimgen.com/company). Each product’s labeling governs its intended use. The original product ordering notices and product manuals remain unchanged.

The needle, tissue sample, variant markers and tube counts are illustrations. GP06 coverage and the single detection tube format follow the TrimGen GP06 v1.4 manual, page 4. Two of the five nucleotide variants encode Q61H. The KRAS 1–2% figure is manufacturer-reported at family level. It is not a clinical accuracy rate or a GP06-specific 95% limit of detection. The clinical literature and manufacturer sources are linked in the page.

## Annual setup comparison

Open index.html#multiplex and scroll to the calculator. Annual volume defaults to 1,000 samples. The singleplex example uses five separate detection reactions per specimen and GP06 uses one detection tube. Four fewer setups are valued using singleplex rates only. This figure excludes the GP06 price and cannot establish net savings.

The U.S. assumptions, retrieved December 18, 2026, are $0.568 per reaction for NEB M3004L ($284 for 500), $0.064 per empty tube (rounded mean of $62.15 and $66 per thousand), and $30.26 per hour (BLS May 2025 occupational median). The assumed 15 seconds of staff time per setup is illustrative. Supplier links and exclusions appear in the calculator. Tune all inputs to the lab's own purchases and workflow.

For a second, independent cost comparison, enter a GP06 quote per kit and the lab’s GP06 handling time. The 32-reaction pack defaults to full utilization. Adjust usable samples and non-overlapping additional costs for each method. The comparison prorates costs and can show either method as less expensive. It does not model whole-kit purchasing, instruments, controls, or other steps unless included by the user. Inputs stay in the browser.

Run node --test tools/costs.test.mjs to check the cost model.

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

Run `node tools/render-coverage.mjs` for the standalone claims and appeals graphic in SVG, PNG and GIF formats.
