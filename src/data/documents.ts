import { legacyFile } from './site';

export type DocType = 'Manual' | 'Protocol' | 'Product flyer' | 'Publications' | 'Data analysis' | 'Reference';

export type Doc = {
  id: string;
  title: string;
  type: DocType;
  /** File name under /sites/default/files/upload/ on the legacy site. Omit when the file is not online. */
  file?: string;
  /** Product slugs this document belongs to. */
  products: string[];
};

/**
 * Every downloadable file the old site linked to. Files that returned 404 on the
 * old site (Dec 2026) have no `file`: the page shows "available on request".
 */
export const documents: Doc[] = [
  // Publications
  { id: 'pub-sta', title: 'Selected STA / Mutector™ publications', type: 'Publications', file: 'Selected STA_Mutector Publications.pdf', products: ['kras', 'nras', 'braf', 'pik3ca', 'sta-core-reagents'] },
  { id: 'pub-waxfree', title: 'Selected WaxFree™ FFPE publications', type: 'Publications', file: 'Selected WaxFree_FFPE Publications 2.pdf', products: ['waxfree-dna', 'waxfree-rna'] },

  // Oncology
  { id: 'man-kras-12-13', title: 'KRAS codon 12/13 kit (GP05-C3) manual', type: 'Manual', products: ['kras'] },
  { id: 'fly-kras-12-13', title: 'KRAS codon 12/13 product flyer', type: 'Product flyer', file: 'kras-flyer-codon 12_13_0.pdf', products: ['kras'] },
  { id: 'man-kras-61', title: 'KRAS codon 61 kit (GP06) manual v1.4', type: 'Manual', file: 'GP06 KRAS 61 Manual V1.4.pdf', products: ['kras'] },
  { id: 'fly-kras-61', title: 'KRAS codon 61 product flyer', type: 'Product flyer', file: 'kras-flyer-codon 61.pdf', products: ['kras'] },
  { id: 'da-kras-plus', title: 'KRAS Plus (GP06P) data analysis guide', type: 'Data analysis', file: 'KRAS plus data analysis-1.pdf', products: ['kras'] },
  { id: 'man-nras-12-13', title: 'NRAS codon 12/13 kit (GP18) manual v1.1', type: 'Manual', file: 'GP18 NRAS Codon 12-13 Manual_1.1.pdf', products: ['nras'] },
  { id: 'man-nras-61', title: 'NRAS codon 61 kit (GP19) manual v1.1', type: 'Manual', file: 'GP19 NRAS Codon 61 Manual_1.1.pdf', products: ['nras'] },
  { id: 'fly-nras', title: 'NRAS product flyer', type: 'Product flyer', file: 'Product Flyer_NRAS.pdf', products: ['nras'] },
  { id: 'da-nras-plus', title: 'NRAS Plus (GP19P) data analysis guide', type: 'Data analysis', file: 'NRAS plus data analysis-1.pdf', products: ['nras'] },
  { id: 'man-braf-sta', title: 'BRAF Mutector™ kit (GP02-EK) manual v1.6', type: 'Manual', file: 'GP02-EK manual v1.6.pdf', products: ['braf'] },
  { id: 'man-braf-eq', title: 'BRAF eQ-PCR™ kit (EP12) manual v2', type: 'Manual', file: 'Manual-eQPCR-BRAF-v2.pdf', products: ['braf'] },
  { id: 'man-pik3ca', title: 'PIK3CA assay (GP08) protocol v1.5', type: 'Protocol', file: 'GP08 manual v1.5.pdf', products: ['pik3ca'] },
  { id: 'prot-egfr', title: 'EGFR assay protocol v3.6', type: 'Protocol', products: ['egfr'] },
  { id: 'fly-core', title: 'STA Core Reagents product flyer', type: 'Product flyer', file: 'Product Flyer_Core Reagents.pdf', products: ['sta-core-reagents', 'egfr', 'pik3ca', 'hematologic-assays'] },

  // Hematology
  { id: 'man-calr', title: 'CALR mutation analysis (GP20) manual v1.2', type: 'Manual', file: 'GP20  CALR Manual V1.2_0.pdf', products: ['calr'] },
  { id: 'man-myd88', title: 'MYD88 L265P eQ-PCR™ kit (EP14) manual v1.2', type: 'Manual', file: 'EP14-MYD88 manual v1.2.pdf', products: ['myd88'] },

  // Pharmacogenetics
  { id: 'man-cyp2c19', title: 'CYP2C19 genotyping kit (GP12) manual v1.3', type: 'Manual', products: ['cyp2c19'] },
  { id: 'fly-cyp2c19', title: 'CYP2C19 product flyer', type: 'Product flyer', file: 'Product Flyer_CYP2C19.pdf', products: ['cyp2c19'] },
  { id: 'man-cyp2d6', title: 'CYP2D6 genotyping kit (GP11) manual v1.3', type: 'Manual', products: ['cyp2d6'] },
  { id: 'fly-cyp2d6', title: 'CYP2D6 product flyer', type: 'Product flyer', file: 'Product Flyer_CYP2D6.pdf', products: ['cyp2d6'] },
  { id: 'man-warfarin', title: 'Warfarin genotyping kit (GP03) manual v2.0', type: 'Manual', file: 'GP03 manual v2.0.pdf', products: ['warfarin'] },
  { id: 'fly-bq', title: 'BuccalQuick™ buccal swab DNA extraction flyer', type: 'Product flyer', file: 'BQ-Flyer.PDF', products: ['buccal-quick', 'cyp2c19', 'cyp2d6', 'warfarin'] },

  // Sample prep
  { id: 'man-wf-dna', title: 'WaxFree™ DNA extraction kit manual v2.2', type: 'Manual', file: 'Manual-WF-DNA-V2.2.pdf', products: ['waxfree-dna'] },
  { id: 'fly-wf-dna', title: 'WaxFree™ DNA product flyer', type: 'Product flyer', file: 'WaxFree DNA Flyer.pdf', products: ['waxfree-dna'] },
  { id: 'man-wf-rna', title: 'WaxFree™ RNA extraction kit manual v2', type: 'Manual', file: 'Manual-WaxFree-RNA-V2 90522.pdf', products: ['waxfree-rna'] },
  { id: 'fly-wf-rna', title: 'WaxFree™ RNA product flyer', type: 'Product flyer', file: 'WaxFree RNA Flyer.pdf', products: ['waxfree-rna'] },
  { id: 'qr-waxfree', title: 'WaxFree™ quick reference card', type: 'Reference', file: 'Quick Ref.pdf', products: ['waxfree-dna', 'waxfree-rna'] },

  // Pathogen detection
  { id: 'man-env', title: 'Enterovirus detection kit (EP211) manual v3', type: 'Manual', file: 'Manual-EP211T-ENV-v3.pdf', products: ['pathogen-detection'] },
  { id: 'ref-env-list', title: 'Enterovirus subtypes detected (list)', type: 'Reference', file: 'EnV-pathogen detection list.pdf', products: ['pathogen-detection'] },
  { id: 'fly-env', title: 'Enterovirus detection kit flyer', type: 'Product flyer', file: 'Flier-EnV.pdf', products: ['pathogen-detection'] },
  { id: 'fly-hsv', title: 'HSV detection kit flyer', type: 'Product flyer', file: 'Flier-HSV.pdf', products: ['pathogen-detection'] },
  { id: 'fly-hsv-env', title: 'HSV–EnV differentiation kit flyer', type: 'Product flyer', file: 'Flier-HSV+EnV.pdf', products: ['pathogen-detection'] },
  { id: 'fly-hbv', title: 'HBV detection kit flyer', type: 'Product flyer', file: 'Flier-HBV.pdf', products: ['pathogen-detection'] },
  { id: 'fly-jev', title: 'JEV detection kit flyer', type: 'Product flyer', file: 'Flier-JEV.pdf', products: ['pathogen-detection'] },
  { id: 'fly-wnv', title: 'WNV detection kit flyer', type: 'Product flyer', file: 'Flier-WNV.pdf', products: ['pathogen-detection'] },
  { id: 'fly-stx1', title: 'Shiga toxin Stx1 detection kit flyer', type: 'Product flyer', file: 'STX1-110712-Web.pdf', products: ['pathogen-detection'] },
  { id: 'fly-stx2', title: 'Shiga toxin Stx2 detection kit flyer', type: 'Product flyer', file: 'STX2-110712-Web.pdf', products: ['pathogen-detection'] },
  { id: 'fly-cdiff', title: 'C. difficile detection kit flyer', type: 'Product flyer', file: 'CDiff-110712-Web.pdf', products: ['pathogen-detection'] },
];

export const docById = Object.fromEntries(documents.map((d) => [d.id, d])) as Record<string, Doc>;

export function docHref(d: Doc): string | undefined {
  return d.file ? legacyFile(d.file) : undefined;
}

export function docsFor(slug: string): Doc[] {
  return documents.filter((d) => d.products.includes(slug));
}
