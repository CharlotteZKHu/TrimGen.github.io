/**
 * Old Drupal URLs (www.trimgen.com before the rebuild) → new pages.
 * Keys are decoded paths exactly as the old site used them, spaces included.
 * Used by astro.config.mjs to write dist/_redirects (301s on Cloudflare Pages
 * or Netlify). Keep links from search engines, flyers and partner sites alive.
 */
export const legacyRedirects = {
  // Products
  '/mutation detection analysis reagents kit oncology': '/products?area=oncology',
  '/oncology-mutation-analysis': '/products?area=oncology',
  '/Oncology mutation analysis STA capillary sequencing': '/products#assay-menu',
  '/products/kras-mutation-detection-reagent-kit': '/products/kras',
  '/products/nras-mutation-detection-reagent-kit': '/products/nras',
  '/products/braf-mutation-detection-reagent-kit': '/products/braf',
  '/products/braf-mutation-detection-reagent-kit-fragment analysis': '/products/braf',
  '/products/braf-mutation-detection-reagent-kit-real-time-PCR': '/products/braf',
  '/products/EGFR_results_core_reagents': '/products/egfr',
  '/products/pik3ca-mutation-detection-result-core-reagent-A': '/products/pik3ca',
  '/products/pik3ca-mutation-detection-reagent-kit': '/products/pik3ca',
  '/products/calr-mutation-detection-reagent-kit': '/products/calr',
  '/products/myd88-L265P-mutation-detection-reagent-kit': '/products/myd88',
  '/pharmacogenetics-genotyping': '/products?area=pharmacogenetics',
  '/CYP2C19-Genotyping': '/products/cyp2c19',
  '/products/CYP2C19-Genotyping': '/products/cyp2c19',
  '/products/CYP2D6-Genotyping': '/products/cyp2d6',
  '/products/Warfarin Sensitivity -Genotyping': '/products/warfarin',
  '/products/ FFPE-DNA-RNA-Extraction-Kits': '/products/waxfree-dna',
  '/ffpe-nucleic-acids-extraction': '/products/waxfree-dna',
  '/products/waxfree-FFPE-DNA-extraction-kit': '/products/waxfree-dna',
  '/products/waxfree-FFPE-RNA-extraction-kit': '/products/waxfree-rna',
  '/mutation_detection_analysis_reagents_Kit_STA_core': '/products/sta-core-reagents',
  '/node/221': '/products/sta-core-reagents',
  '/TrueCopy': '/products/truecopy-controls',
  '/products/pathogen-detection-reagent-kit': '/products/pathogen-detection',
  '/http://www.trimgen.com/products': '/products',
  '/node/216': '/products',

  // Technology
  '/mutation detection kits reagents STA technology': '/technology/sta',
  '/shifted-termination-assay-sta': '/technology/sta',
  '/enhanced-real-time-pcr-eq-pcr': '/technology/eq-pcr',
  '/waxfree-nucleic-acids-extraction': '/technology/waxfree',
};

/** Lines for a Cloudflare Pages / Netlify `_redirects` file. */
export function redirectsFile() {
  const enc = (p) => encodeURI(p).replace(/:/g, '%3A');
  return (
    Object.entries(legacyRedirects)
      .map(([from, to]) => `${enc(from)} ${to} 301`)
      .join('\n') + '\n'
  );
}
