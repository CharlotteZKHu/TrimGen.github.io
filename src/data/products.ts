export type Category = 'oncology' | 'hematology' | 'pharmacogenetics' | 'sample-prep' | 'controls' | 'pathogen';
export type Platform = 'STA' | 'eQ-PCR' | 'WaxFree' | 'Controls';
export type Workflow = 'sta' | 'eq-pcr' | 'waxfree' | 'pgx';

export const categories: Record<Category, { label: string; blurb: string; color: string }> = {
  oncology: { label: 'Oncology', blurb: 'Somatic mutation analysis for solid tumors, including FFPE and FNA samples.', color: 'var(--dye-blue)' },
  hematology: { label: 'Hematology', blurb: 'Driver mutations in myeloproliferative neoplasms, leukemia and lymphoma.', color: 'var(--dye-red)' },
  pharmacogenetics: { label: 'Pharmacogenetics', blurb: 'Multiplex genotyping of CYP450 and VKORC1 variants that shape drug response.', color: 'var(--dye-green)' },
  'sample-prep': { label: 'Sample Preparation', blurb: 'High-yield DNA and RNA extraction from FFPE, FNA and buccal samples.', color: 'var(--accent)' },
  controls: { label: 'Core Reagents & Controls', blurb: 'Build your own STA panels and validate runs with quantified mutation controls.', color: 'var(--dye-yellow)' },
  pathogen: { label: 'Pathogen Detection', blurb: 'Closed-tube eQ-PCR™ kits for viral and bacterial targets in about an hour.', color: '#7c3aed' },
};

export const platforms: Record<Platform, { label: string; href?: string }> = {
  STA: { label: 'STA™ · capillary electrophoresis', href: '/technology/sta' },
  'eQ-PCR': { label: 'eQ-PCR™ · real-time PCR', href: '/technology/eq-pcr' },
  WaxFree: { label: 'WaxFree™ extraction', href: '/technology/waxfree' },
  Controls: { label: 'Recombinant DNA controls' },
};

export type OrderItem = { cat: string; name: string; targets: string; size?: string; docs?: string[] };
export type Figure = { file: string; caption: string };
export type Stat = { value: string; label: string };

export type Product = {
  slug: string;
  name: string;
  /** Short label for cards and chips (usually the gene). */
  short: string;
  category: Category;
  platforms: Platform[];
  tagline: string;
  summary: string;
  intro: string[];
  stats?: Stat[];
  highlights?: { title: string; text: string }[];
  specs?: [string, string][];
  targets?: { group: string; items: string[] }[];
  workflow?: Workflow;
  order: OrderItem[];
  orderColumns?: [string, string];
  orderNote?: string;
  figures?: Figure[];
  references?: string[];
  related?: string[];
};

const STA_INSTRUMENTS = 'Applied Biosystems® 3100, 3130, 3500 or 3700 Series Genetic Analyzer';

export const products: Product[] = [
  // ------------------------------------------------------------- oncology
  {
    slug: 'kras',
    name: 'KRAS Mutation Detection',
    short: 'KRAS',
    category: 'oncology',
    platforms: ['STA'],
    tagline: '17 KRAS mutations across codons 12, 13 and 61 — including the rare ones.',
    summary: 'Mutector™ reagents detect every possible substitution at the target codons, down to 1–2% mutant allele.',
    intro: [
      'KRAS mutations are implicated in the pathogenesis of many cancers and are particularly common in colorectal cancer, lung cancer, melanoma and pancreatic cancer.<sup>1,2</sup> Analysis of KRAS codons 12, 13 and 61 has proven valuable for optimizing anti-EGFR therapy, for example in metastatic colorectal cancer.<sup>3–5</sup>',
      'Built on the Shifted Termination Assay (STA™), Mutector™ reagents use special chemistry and a modified enzyme mixture to enrich the mutation signal, so low-level mutations are found even in small FFPE or fine-needle aspiration (FNA) samples.',
    ],
    stats: [
      { value: '17', label: 'mutations detected' },
      { value: '1–2%', label: 'mutant allele sensitivity' },
      { value: '20–160 ng', label: 'DNA input' },
      { value: '~3 h', label: 'to result' },
    ],
    highlights: [
      { title: 'More mutations', text: 'Detects all possible mutations in the target codon, including rare variants missed by hotspot assays.' },
      { title: 'Small samples', text: 'Works with limited clinical material such as FNA samples.' },
      { title: 'Double-confirmed calls', text: 'Every mutation is identified by both peak colour and fragment size.' },
    ],
    targets: [
      { group: 'Codon 12', items: ['G12A', 'G12C', 'G12D', 'G12R', 'G12S', 'G12V'] },
      { group: 'Codon 13', items: ['G13A', 'G13C', 'G13D', 'G13R', 'G13S', 'G13V'] },
      { group: 'Codon 61', items: ['Q61E', 'Q61H (CAT)', 'Q61H (CAC)', 'Q61L', 'Q61R'] },
    ],
    specs: [
      ['Assay method', 'Shifted Termination Assay (STA™)'],
      ['Assay platform', STA_INSTRUMENTS],
      ['Sensitivity', 'Detects 1–2% KRAS mutations'],
      ['Sample required', '20–160 ng DNA'],
    ],
    workflow: 'sta',
    order: [
      { cat: 'GP05-C3', name: 'KRAS mutation detection kit', targets: '12 KRAS mutations in codons 12 & 13', size: '32 rxn', docs: ['man-kras-12-13', 'fly-kras-12-13'] },
      { cat: 'GP06', name: 'KRAS codon 61 detection kit', targets: '5 KRAS mutations in codon 61', size: '32 rxn', docs: ['man-kras-61', 'fly-kras-61'] },
      { cat: 'GP06P', name: 'KRAS Plus', targets: 'Exons 3 & 4 — codons 61, 117, 146', size: '32 rxn', docs: ['da-kras-plus'] },
    ],
    figures: [
      { file: 'KRAS Codon 12 Controls.jpg', caption: 'All codon 12 control mutations detected simultaneously in one tube.' },
      { file: 'KRAS Codon 12 Examples.jpg', caption: 'Codon 12 results from FFPE samples.' },
      { file: 'KRAS Codon 13 Controls.jpg', caption: 'All codon 13 control mutations detected in one tube.' },
      { file: 'KRAS Codon 13 Examples.jpg', caption: 'Codon 13 results from FFPE samples.' },
      { file: 'KRAS Codon 61 Controls_0.jpg', caption: 'Five codon 61 kit controls detected in one tube.' },
      { file: 'KRAS Codon 61 Examples.jpg', caption: 'Codon 61 result from an FFPE sample.' },
    ],
    references: [
      'Schubbert S et al. (2007). Hyperactive Ras in developmental disorders and cancer. Nat Rev Cancer 7:295.',
      'Fernández-Medarde A et al. (2011). Ras in cancer and developmental diseases. Genes Cancer 2:344.',
      'Di Fiore F et al. (2010). Molecular determinants of anti-EGFR sensitivity and resistance in metastatic colorectal cancer. Br J Cancer 103:1765.',
      'De Roock W et al. (2011). KRAS, BRAF, PIK3CA, and PTEN mutations: implications for targeted therapies in metastatic colorectal cancer. Lancet Oncol 12:594.',
      'Imamura Y et al. (2014). Analyses of clinicopathological, molecular, and prognostic associations of KRAS codon 61 and codon 146 mutations in colorectal cancer. Mol Cancer 13:135.',
    ],
    related: ['nras', 'braf', 'waxfree-dna', 'truecopy-controls'],
  },
  {
    slug: 'nras',
    name: 'NRAS Mutation Detection',
    short: 'NRAS',
    category: 'oncology',
    platforms: ['STA'],
    tagline: '16 NRAS mutations in codons 12, 13 and 61 from a few nanograms of DNA.',
    summary: 'Detects all possible substitutions at codons 12, 13 and 61 with 20-fold signal enrichment.',
    intro: [
      'NRAS mutations are implicated in many cancers and are particularly common in melanoma, hepatocellular carcinoma, myeloid leukemia and thyroid carcinoma.<sup>1,2</sup> About 15–25% of cutaneous melanomas carry NRAS mutations, most of them missense mutations at codons 12, 13 or 61. NRAS analysis is used to categorize melanomas and to optimize their targeted therapy; for example, NRAS-mutant melanoma cells are more sensitive to pharmacologic c-Met inhibitors than those with BRAF mutations.<sup>3–5</sup>',
      'Mutector™ reagents enrich the mutation signal 20-fold and detect as little as 1% mutation in a wild-type background.',
    ],
    stats: [
      { value: '16', label: 'mutations detected' },
      { value: '1–2%', label: 'mutant allele sensitivity' },
      { value: '20-fold', label: 'signal enrichment' },
      { value: '20–160 ng', label: 'DNA input' },
    ],
    highlights: [
      { title: 'More mutations', text: 'Simultaneously detects 16 mutations, including rare variants: every possible change at the target codon.' },
      { title: 'Less sample', text: 'Works with small amounts of material such as FNA samples.' },
      { title: 'Sequencing-like accuracy', text: 'Each mutation is double-confirmed by peak colour and fragment size.' },
    ],
    targets: [
      { group: 'Codon 12', items: ['G12A', 'G12C', 'G12D', 'G12R', 'G12S', 'G12V'] },
      { group: 'Codon 13', items: ['G13A', 'G13C', 'G13D', 'G13R', 'G13S', 'G13V'] },
      { group: 'Codon 61', items: ['Q61K', 'Q61L', 'Q61P', 'Q61R'] },
    ],
    specs: [
      ['Assay method', 'Shifted Termination Assay (STA™)'],
      ['Assay platform', STA_INSTRUMENTS],
      ['Sensitivity', 'Detects 1–2% NRAS mutations'],
      ['Sample required', '20–160 ng DNA'],
    ],
    workflow: 'sta',
    order: [
      { cat: 'GP18', name: 'NRAS mutation detection kit', targets: '12 NRAS mutations in codons 12 & 13', size: '32 rxn', docs: ['man-nras-12-13', 'fly-nras'] },
      { cat: 'GP19', name: 'NRAS codon 61 detection kit', targets: '4 NRAS mutations in codon 61', size: '32 rxn', docs: ['man-nras-61', 'fly-nras'] },
      { cat: 'GP19P', name: 'NRAS Plus', targets: 'Exons 3 & 4 — codons 61, 117, 146', size: '32 rxn', docs: ['da-nras-plus'] },
    ],
    figures: [
      { file: 'NRAS codon 12 CTL.jpg', caption: 'Six codon 12 control mutations detected in a single tube.' },
      { file: 'NRAS codon 12 Individuals.jpg', caption: 'Codon 12 results from FFPE samples.' },
      { file: 'NRAS codon 13 CTL.jpg', caption: 'Six codon 13 control mutations detected in a single tube.' },
      { file: 'NRAS Codon 61 Mutector Controls.jpg', caption: 'Four codon 61 control mutations detected in a single tube.' },
      { file: 'NRAS Codon 61 Mutector Clinical FFPE Samples_0.jpg', caption: 'Codon 61 results from FFPE samples.' },
    ],
    references: [
      'Schubbert S et al. (2007). Hyperactive Ras in developmental disorders and cancer. Nat Rev Cancer 7:295.',
      'Fernández-Medarde A et al. (2011). Ras in cancer and developmental diseases. Genes Cancer 2:344.',
      'Jakob JA et al. (2012). NRAS mutation status is an independent prognostic factor in metastatic melanoma. Cancer 118:4014.',
      'Kelleher FC et al. (2012). Targeting NRAS in melanoma. Cancer J 18:132.',
      'Chattopadhyay C et al. (2012). Association of activated c-Met with NRAS-mutated human melanomas. Int J Cancer 131:E56.',
    ],
    related: ['kras', 'braf', 'waxfree-dna', 'truecopy-controls'],
  },
  {
    slug: 'braf',
    name: 'BRAF Mutation Detection',
    short: 'BRAF',
    category: 'oncology',
    platforms: ['STA', 'eQ-PCR'],
    tagline: 'Five V600 mutations on your sequencer, or V600E on any real-time PCR instrument.',
    summary: 'Two platforms: multiplex STA™ for five V600 variants, or single-tube eQ-PCR™ for V600E in under 1.5 hours.',
    intro: [
      'BRAF mutations are implicated in melanoma, colorectal cancer, non-small cell lung cancer, papillary thyroid cancer and ovarian cancer.<sup>1,2</sup> V600E, the most common BRAF mutation, has been shown to reduce the benefit of anti-EGFR therapy in metastatic colorectal cancer, while increasing sensitivity to BRAF kinase inhibitors in melanoma.<sup>3,4</sup>',
      'Choose the platform that fits your lab: the fragment-analysis kit for <strong>multiple V600 mutations</strong>, or the real-time PCR kit when you need <strong>V600E only</strong>.',
    ],
    stats: [
      { value: '5', label: 'V600 variants (STA™)' },
      { value: '1–2%', label: 'mutant allele sensitivity' },
      { value: '<1.5 h', label: 'eQ-PCR™ result' },
      { value: '1 tube', label: 'per test, either platform' },
    ],
    highlights: [
      { title: 'Mutector™ BRAF (STA™)', text: 'One tube detects V600E, V600K, V600R, V600A and V600G on a capillary sequencer. Results in under 4 hours.' },
      { title: 'eQ-PCR™ BRAF', text: 'One-tube V600E detection on any real-time PCR instrument, with unambiguous results in under 1.5 hours.' },
      { title: 'Built for FFPE', text: 'Both kits are validated on clinical FFPE samples, including small FNA specimens.' },
    ],
    targets: [{ group: 'Codon 600', items: ['V600E', 'V600K', 'V600R', 'V600A', 'V600G'] }],
    specs: [
      ['Assay format', 'One-tube test (both platforms)'],
      ['STA™ platform', STA_INSTRUMENTS],
      ['eQ-PCR™ platform', 'Any real-time PCR instrument'],
      ['Sensitivity', 'Detects 1–2% BRAF mutations'],
      ['Sample required', '20–160 ng DNA'],
    ],
    workflow: 'sta',
    order: [
      { cat: 'GP02-EK', name: 'Mutector™ BRAF mutation analysis (STA™)', targets: '5 BRAF mutations in codon 600', size: '32 rxn', docs: ['man-braf-sta'] },
      { cat: 'EP12', name: 'eQ-PCR™ BRAF mutation analysis', targets: 'BRAF V600E', size: '32 rxn', docs: ['man-braf-eq'] },
    ],
    figures: [
      { file: 'BRAF Mutector Controls.jpg', caption: 'STA™: five BRAF mutations detected simultaneously in one tube.' },
      { file: 'BRAF Mutector FFPE Examples.jpg', caption: 'STA™: results from FFPE samples.' },
      { file: 'BRAF eQPCRFFPE Examples.jpg', caption: 'eQ-PCR™: V600E results from clinical FFPE samples.' },
    ],
    references: [
      'Davies H et al. (2002). Mutations of the BRAF gene in human cancer. Nature 417:949.',
      'Di Nicolantonio F et al. (2008). Wild-type BRAF is required for response to panitumumab or cetuximab in metastatic colorectal cancer. J Clin Oncol 26:5705.',
      'De Roock W et al. (2011). KRAS, BRAF, PIK3CA, and PTEN mutations: implications for targeted therapies in metastatic colorectal cancer. Lancet Oncol 12:594.',
      'Chapman PB et al. (2011). Improved survival with vemurafenib in melanoma with BRAF V600E mutation. N Engl J Med 364:2507.',
    ],
    related: ['kras', 'nras', 'waxfree-dna', 'truecopy-controls'],
  },
  {
    slug: 'egfr',
    name: 'EGFR Mutation Analysis',
    short: 'EGFR',
    category: 'oncology',
    platforms: ['STA'],
    tagline: 'Point mutations and insertions/deletions in exons 18–21 in a single tube.',
    summary: 'STA™ Core Reagents with EGFR primers detect point mutations and insertions/deletions in exons 18, 19, 20 and 21.',
    intro: [
      'Non-small cell lung cancer (NSCLC) accounts for about 85% of lung cancer, the leading cause of cancer death and the second most common cancer among both men and women in the United States. In 2013 the CAP, IASLC and AMP published a molecular testing guideline for selecting lung cancer patients for EGFR and ALK tyrosine kinase inhibitors,<sup>1</sup> endorsed by ASCO in 2014.<sup>2</sup> The mutations most commonly associated with sensitivity to EGFR TKIs are exon 19 deletions and the L858R point mutation.<sup>3</sup>',
      'The assay combines STA™ Core Reagents A (point mutations) and C (insertions/deletions) with EGFR-specific primer sets GP07-01 and GP07-02.',
    ],
    stats: [
      { value: '1–5%', label: 'mutant allele sensitivity' },
      { value: '~2 h', label: 'to result' },
      { value: '10–100 ng', label: 'DNA input' },
      { value: '4', label: 'exons covered (18–21)' },
    ],
    highlights: [
      { title: 'Less sample', text: 'Works with small specimens such as fine-needle aspirates.' },
      { title: 'Low-level detection', text: 'Detects 1–5% mutant allele frequency in a wild-type background.' },
      { title: 'Two-step protocol', text: 'PCR followed by capillary electrophoresis, with sequencing-like accuracy.' },
    ],
    targets: [
      { group: 'Point mutations (Cor-A)', items: ['Exon 18', 'Exon 20', 'Exon 21'] },
      { group: 'Insertions / deletions (Cor-C)', items: ['120 deletions and insertions in exons 19 & 20'] },
    ],
    specs: [
      ['Assay format', 'One-tube test'],
      ['Workflow', 'PCR and capillary electrophoresis'],
      ['Assay platform', STA_INSTRUMENTS],
      ['Sensitivity', 'Detects 1–5% EGFR mutations in a wild-type background'],
      ['Sample required', '10–100 ng DNA'],
      ['Components', 'Core: Cor-A and Cor-C · Primers: GP07-01 and GP07-02'],
    ],
    workflow: 'sta',
    order: [
      { cat: 'Cor-A', name: 'STA™ Core Reagents A', targets: 'Universal reagents for point mutations', size: '32 rxn', docs: ['prot-egfr', 'fly-core'] },
      { cat: 'Cor-C', name: 'STA™ Core Reagents C', targets: 'Universal reagents for insertions/deletions', size: '32 rxn', docs: ['prot-egfr', 'fly-core'] },
    ],
    figures: [
      { file: 'EGFR Point Mutation CTL Results.jpg', caption: 'EGFR point-mutation controls.' },
      { file: 'EGFR Point Mutation Example Results.jpg', caption: 'Example results with FFPE samples.' },
    ],
    references: [
      'Lindeman NI et al. (2013). Molecular testing guideline for selection of lung cancer patients for EGFR and ALK tyrosine kinase inhibitors. J Mol Diagn 15:415.',
      'Leighl NB et al. (2014). Molecular testing for selection of patients with lung cancer for EGFR and ALK tyrosine kinase inhibitors: ASCO endorsement of the CAP/IASLC/AMP guideline. J Clin Oncol 32:3673.',
      'Jänne PA and Johnson BE (2006). Effect of EGFR tyrosine kinase domain mutations on the outcome of patients with NSCLC treated with EGFR tyrosine kinase inhibitors. Clin Cancer Res 12(14 Suppl):4416s.',
    ],
    related: ['sta-core-reagents', 'pik3ca', 'kras', 'waxfree-dna'],
  },
  {
    slug: 'pik3ca',
    name: 'PIK3CA Mutation Analysis',
    short: 'PIK3CA',
    category: 'oncology',
    platforms: ['STA'],
    tagline: 'Five hotspot mutations in exons 9 and 20 from one tube.',
    summary: 'Detects E542K, E545G, E545K, H1047L and H1047R, including mutations missed by sequencing.',
    intro: [
      'Phosphoinositide-3-kinase (PI3K) plays an important role in the EGFR signaling pathway. PIK3CA, which encodes the catalytic subunit of PI3K, is frequently mutated in colon cancer, gliomas, gastric, breast, endometrial and lung cancer.<sup>1,2</sup> PIK3CA mutations are associated with early recurrence, poor prognosis and drug resistance, and their analysis helps optimize anti-EGFR therapy.<sup>3–5</sup>',
      'Mutector™ reagents enrich the mutation signal 20-fold and detect as little as 1% mutation in a wild-type background.',
    ],
    stats: [
      { value: '5', label: 'hotspot mutations' },
      { value: '2', label: 'exons in one tube' },
      { value: '1–2%', label: 'mutant allele sensitivity' },
      { value: '20–160 ng', label: 'DNA input' },
    ],
    highlights: [
      { title: 'Two exons, one tube', text: 'Simultaneously detects five mutations and every possible change at the target codons.' },
      { title: 'Less sample', text: 'Works with small specimens such as fine-needle aspirates.' },
      { title: 'Finds what sequencing misses', text: 'Detects 1–2% mutations of total DNA, including some missed by Sanger sequencing.' },
    ],
    targets: [
      { group: 'Exon 9', items: ['E542K', 'E545G', 'E545K'] },
      { group: 'Exon 20', items: ['H1047L', 'H1047R'] },
    ],
    specs: [
      ['Assay format', 'One-tube test'],
      ['Assay platform', STA_INSTRUMENTS],
      ['Sensitivity', 'Detects 1–2% PIK3CA mutations'],
      ['Sample required', '20–160 ng DNA per reaction'],
      ['Components', 'Core: Cor-A · Primers: DP08 (not included in Cor-A)'],
    ],
    workflow: 'sta',
    order: [
      { cat: 'GP08', name: 'PIK3CA mutation detection kit', targets: '5 PIK3CA mutations in exons 9 & 20', size: '32 rxn', docs: ['man-pik3ca'] },
      { cat: 'Cor-A', name: 'STA™ Core Reagents A', targets: 'Universal reagents for point mutations', size: '32 rxn', docs: ['fly-core'] },
    ],
    figures: [{ file: 'PIK3CA Mutector Controls.jpg', caption: 'Five PIK3CA mutations detected simultaneously in the same tube.' }],
    references: [
      'Samuels Y et al. (2004). High frequency of mutations of the PIK3CA gene in human cancers. Science 304:554.',
      'Karakas B et al. (2006). Mutation of the PIK3CA oncogene in human cancers. Br J Cancer 94:455.',
      'Ligresti G et al. (2009). PIK3CA mutations in human solid tumors: role in sensitivity to various therapeutic approaches. Cell Cycle 8:1352.',
      'De Roock W et al. (2011). KRAS, BRAF, PIK3CA, and PTEN mutations: implications for targeted therapies in metastatic colorectal cancer. Lancet Oncol 12:594.',
      'Sequist LV et al. (2011). Genotypic and histological evolution of lung cancers acquiring resistance to EGFR inhibitors. Sci Transl Med 3:75ra26.',
    ],
    related: ['egfr', 'kras', 'sta-core-reagents', 'waxfree-dna'],
  },

  // ----------------------------------------------------------- hematology
  {
    slug: 'hematologic-assays',
    name: 'Hematologic Mutation Assays',
    short: 'Heme panel',
    category: 'hematology',
    platforms: ['STA'],
    tagline: 'JAK2, MPL, CALR, FLT3, NPM1, IDH1/2, ABL and MYD88 on one platform.',
    summary: 'STA™ kits and Core-reagent assays for the driver mutations of myeloid and lymphoid disorders.',
    intro: [
      'TrimGen offers mutation analysis for the key markers of hematopoietic disorders on a single STA™ platform. Dedicated kits include all reagents and primer sets; the remaining assays run on the universal STA™ Core Reagents with gene-specific primers.',
      'The STA™ assays provide results in 3 hours with PCR-like sensitivity and sequencing-like accuracy, on a standard capillary sequencer.',
    ],
    stats: [
      { value: '9', label: 'genes covered' },
      { value: '1', label: 'platform for the whole panel' },
      { value: '10–100 ng', label: 'DNA input' },
      { value: '~3 h', label: 'to result' },
    ],
    specs: [
      ['Assay method', 'Shifted Termination Assay (STA™)'],
      ['Assay platform', `Thermal cycler + ${STA_INSTRUMENTS}`],
      ['Sample required', '10–100 ng DNA'],
      ['Assay time', '~3 hours'],
    ],
    workflow: 'sta',
    order: [
      { cat: 'GP16', name: 'JAK2 V617F', targets: 'JAK2 V617F', docs: [] },
      { cat: 'GP17', name: 'JAK2 exon 12', targets: '24 deletions and insertions in exon 12' },
      { cat: 'GP31', name: 'MPL', targets: 'Exon 10: S505N, W515L, W515K, W515A, W515R, W515S' },
      { cat: 'GP20', name: 'CALR', targets: 'Exon 9 insertions/deletions (L367fs*46, K385fs*47 and others)' },
      { cat: 'GP26', name: 'MYD88', targets: 'L265P' },
      { cat: 'Cor-A', name: 'FLT3 (Core reagents)', targets: 'ITD and TKD D835/I836 mutations' },
      { cat: 'Cor-A', name: 'NPM1 (Core reagents)', targets: 'Exon 12 insertions' },
      { cat: 'Cor-A', name: 'IDH1 / IDH2 (Core reagents)', targets: 'IDH1 R132H, R132C, R132S, R132L, R132G; IDH2 mutations' },
      { cat: 'Cor-A', name: 'ABL kinase domain (Core reagents)', targets: 'M244V, Q252H, Y253F/H, E255K/V, T315I, M351T' },
    ],
    orderColumns: ['Assay', 'Targeted mutations'],
    orderNote: 'Core-reagent assays use STA™ Core Reagents with gene-specific primers. Contact us for primer sets and pricing.',
    figures: [{ file: 'JAK2 Mutector Controls.jpg', caption: 'JAK2 V617F mutation detection (single-tube test).' }],
    related: ['calr', 'myd88', 'sta-core-reagents', 'truecopy-controls'],
  },
  {
    slug: 'calr',
    name: 'CALR Mutation Analysis',
    short: 'CALR',
    category: 'hematology',
    platforms: ['STA'],
    tagline: 'Every insertion/deletion in codons 360–386 of CALR exon 9.',
    summary: 'One-tube detection of CALR exon 9 indels for JAK2/MPL-negative myeloproliferative neoplasms.',
    intro: [
      'Calreticulin, encoded by CALR, is a Ca<sup>2+</sup>-binding protein. CALR mutations, mainly insertions/deletions in exon 9, are found in the majority of essential thrombocythemia (ET) and primary myelofibrosis (PMF) patients without JAK2 or MPL mutations, but have not been reported in polycythemia vera.<sup>1,2</sup> CALR mutations are associated with lower leukocyte counts, higher platelet counts and better survival in ET and PMF.<sup>3–5</sup>',
      'CALR analysis therefore supports accurate classification of suspected myeloproliferative neoplasms and adds prognostic information.',
    ],
    stats: [
      { value: '27', label: 'codons covered (360–386)' },
      { value: '1–5%', label: 'mutant allele sensitivity' },
      { value: '~2 h', label: 'to result' },
      { value: '10–100 ng', label: 'DNA input' },
    ],
    highlights: [
      { title: 'Complete exon 9 coverage', text: 'Detects all insertions/deletions between codons 360 and 386, not only the two most common.' },
      { title: 'Low-level detection', text: 'Detects 1–5% CALR indels in a wild-type background.' },
      { title: 'Two-step protocol', text: 'PCR and capillary electrophoresis, with sequencing-like accuracy.' },
    ],
    targets: [
      { group: 'Most common deletion (type 1)', items: ['L367fs*46', 'c.1092_1143del52'] },
      { group: 'Most common insertion (type 2)', items: ['K385fs*47', 'c.1154_1155insTTGTC'] },
      { group: 'Also detected', items: ['All other indels, codons 360–386'] },
    ],
    specs: [
      ['Assay format', 'One-tube test'],
      ['Workflow', 'PCR and capillary electrophoresis'],
      ['Assay platform', STA_INSTRUMENTS],
      ['Sensitivity', 'Detects 1–5% CALR insertions/deletions in a wild-type background'],
      ['Sample required', '10–100 ng DNA'],
    ],
    workflow: 'sta',
    order: [{ cat: 'GP20', name: 'CALR mutation analysis reagents', targets: 'Insertions/deletions in exon 9', size: '32 rxn', docs: ['man-calr'] }],
    figures: [
      { file: 'CALR CTL Results.jpg', caption: 'CALR controls carrying the two most common exon 9 mutations.' },
      { file: 'CALR gDNA Titration.jpg', caption: 'Genomic DNA titration experiment.' },
    ],
    references: [
      'Klampfl T et al. (2013). Somatic mutation of calreticulin in myeloproliferative neoplasms. N Engl J Med 369:2379.',
      'Nangalia J et al. (2013). Somatic CALR mutations in myeloproliferative neoplasms with nonmutated JAK2. N Engl J Med 369:2391.',
      'Rumi E et al. (2014). JAK2 or CALR mutation status defines subtypes of essential thrombocythemia with substantially different clinical course and outcomes. Blood 123:1544.',
      'Rotunno G et al. (2014). Impact of calreticulin mutations on clinical and hematological phenotype and outcome in essential thrombocythemia. Blood 123:1552.',
      'Tefferi A et al. (2014). CALR vs JAK2 vs MPL-mutated or triple-negative myelofibrosis: clinical, cytogenetic and molecular comparisons. Leukemia 28:1472.',
    ],
    related: ['hematologic-assays', 'myd88', 'truecopy-controls'],
  },
  {
    slug: 'myd88',
    name: 'MYD88 L265P Detection',
    short: 'MYD88',
    category: 'hematology',
    platforms: ['eQ-PCR'],
    tagline: 'One-tube real-time PCR for MYD88 L265P, down to 1% mutant allele.',
    summary: 'eQ-PCR™ detection of the driver mutation found in >90% of Waldenström macroglobulinemia.',
    intro: [
      'MYD88 encodes a cytosolic adapter protein that transduces IL-1, IL-18 and Toll-like receptor signals and plays a central role in innate and adaptive immunity. The gain-of-function MYD88 L265P mutation is found in more than 90% of Waldenström macroglobulinemia (WM) / lymphoplasmacytic lymphoma (LPL) patients.<sup>1–3</sup>',
      'The kit runs on TrimGen’s eQ-PCR™ platform, a proprietary technology that detects mutations as low as 1% mutant allele frequency.',
    ],
    stats: [
      { value: '>90%', label: 'of WM/LPL carry L265P' },
      { value: '1–2%', label: 'mutant allele sensitivity' },
      { value: '<1.5 h', label: 'to result' },
      { value: '20–100 ng', label: 'DNA input' },
    ],
    highlights: [
      { title: 'Single tube', text: 'Simple procedure and clear results.' },
      { title: 'Fast', text: 'Results in less than 1.5 hours.' },
      { title: 'Any instrument', text: 'Works on any real-time PCR instrument.' },
    ],
    specs: [
      ['Assay format', 'One-tube test'],
      ['Assay platform', 'Any real-time PCR instrument'],
      ['Sensitivity', 'Detects 1–2% MYD88 L265P'],
      ['Sample required', '20–100 ng DNA'],
    ],
    workflow: 'eq-pcr',
    order: [
      { cat: 'EP14', name: 'eQ-PCR™ MYD88 mutation analysis', targets: 'MYD88 L265P', size: '32 rxn', docs: ['man-myd88'] },
      { cat: 'GP26', name: 'MYD88 mutation analysis (STA™)', targets: 'MYD88 L265P' },
    ],
    figures: [{ file: 'MYD CTL Mutation Titration.jpg', caption: 'Mutation titration of MYD88 L265P controls.' }],
    references: [
      'Landgren O & Tageja N (2014). MYD88 and beyond: novel opportunities for diagnosis, prognosis and treatment in Waldenström’s macroglobulinemia. Leukemia 28:1799.',
      'Treon SP et al. (2012). MYD88 L265P somatic mutation in Waldenström’s macroglobulinemia. N Engl J Med 367:826.',
      'Hamadeh F et al. (2015). MYD88 L265P mutation analysis helps define nodal lymphoplasmacytic lymphoma. Mod Pathol 28:564.',
    ],
    related: ['hematologic-assays', 'calr', 'braf'],
  },

  // ----------------------------------------------------- pharmacogenetics
  {
    slug: 'cyp2c19',
    name: 'CYP2C19 Genotyping',
    short: 'CYP2C19',
    category: 'pharmacogenetics',
    platforms: ['STA'],
    tagline: 'Eight alleles that determine clopidogrel (Plavix®) response, in two tubes.',
    summary: 'Identifies *2, *3, *4, *5, *6, *7, *8 and *17 from blood or buccal-swab DNA in 3–4 hours.',
    intro: [
      'CYP2C19 metabolizes a wide variety of drugs, including the antiplatelet prodrug clopidogrel (Plavix®), which it converts to its active form. Poor metabolizers convert clopidogrel inefficiently, lowering its protection against heart attack, stroke and cardiovascular death; the FDA added a boxed warning to the label.<sup>1</sup> An estimated 2–14% of people are poor metabolizers, depending on ancestry.',
      '<strong>*1</strong> is fully functional. <strong>*2</strong> and <strong>*3</strong> have no function and account for most poor-metabolizer alleles (85% in people of European and 99% of Asian descent). <strong>*4–*8</strong> may be absent or reduced-function but are rarer. <strong>*17</strong> marks possible enhanced metabolizers and has been linked to a higher bleeding risk on clopidogrel.<sup>2</sup>',
    ],
    stats: [
      { value: '8', label: 'alleles identified' },
      { value: '2', label: 'tubes' },
      { value: '3–4 h', label: 'to result' },
      { value: '100–200 ng', label: 'DNA input' },
    ],
    targets: [
      { group: 'Tube A', items: ['*2', '*3', '*4', '*5'] },
      { group: 'Tube B', items: ['*6', '*7', '*8', '*17'] },
    ],
    specs: [
      ['Assay format', 'Two-tube test'],
      ['Assay platform', STA_INSTRUMENTS],
      ['Sample required', '100–200 ng DNA from whole blood or buccal swab'],
      ['Assay time', '3–4 hours'],
    ],
    workflow: 'pgx',
    order: [{ cat: 'GP12', name: 'CYP2C19 genotyping kit', targets: 'CYP2C19 *2, *3, *4, *5, *6, *7, *8, *17', size: '32 rxn', docs: ['man-cyp2c19', 'fly-cyp2c19'] }],
    figures: [
      { file: 'CYP2C19 Control Allele DNA.jpg', caption: 'Tube A detects four CYP2C19 variants simultaneously.' },
      { file: 'CYP2C19 Control Allele DNA_B.jpg', caption: 'Tube B detects four CYP2C19 variants simultaneously.' },
    ],
    references: [
      'U.S. Food and Drug Administration. Drug safety communication: reduced effectiveness of Plavix (clopidogrel) in patients who are poor metabolizers of the drug.',
      'Sibbing D et al. (2010). Cytochrome 2C19*17 allelic variant, platelet aggregation, bleeding events, and stent thrombosis in clopidogrel-treated patients with coronary stent placement. Circulation 121:512.',
    ],
    related: ['cyp2d6', 'warfarin', 'buccal-quick'],
  },
  {
    slug: 'cyp2d6',
    name: 'CYP2D6 Genotyping',
    short: 'CYP2D6',
    category: 'pharmacogenetics',
    platforms: ['STA'],
    tagline: 'Ten variants of the enzyme behind ~25% of clinically used drugs — pseudogenes eliminated.',
    summary: 'Two-tube genotyping of *2, *3, *4, *5, *6, *9, *10, *17, *41 and 4180G>C in under 4 hours.',
    intro: [
      'CYP2D6 metabolizes and eliminates approximately 25% of clinically used drugs.<sup>1</sup> Its activity varies widely between people: a drug may lose efficacy if metabolized too quickly, or become toxic if metabolized too slowly.<sup>2</sup> Knowing a patient’s CYP2D6 variants helps adjust the dose for maximum efficacy and minimum toxicity.',
      'CYP2D6 has over 100 named alleles, and highly conserved pseudogenes with 90% similarity make it hard to genotype. TrimGen’s assay eliminates pseudogene interference completely.',
    ],
    stats: [
      { value: '10', label: 'variants identified' },
      { value: '~25%', label: 'of drugs metabolized by CYP2D6' },
      { value: '<4 h', label: 'to result' },
      { value: '100–200 ng', label: 'DNA input' },
    ],
    highlights: [
      { title: 'No pseudogene interference', text: 'The assay design completely eliminates pseudogene interference.' },
      { title: 'Double-confirmed alleles', text: 'Each allele is confirmed by peak colour and fragment size.' },
      { title: 'Gene deletion (*5)', text: 'Shown as no peaks (homozygous) or lower peaks (heterozygous).' },
    ],
    targets: [
      { group: 'Tube A', items: ['*2', '*3', '*4', '*41', '4180G>C'] },
      { group: 'Tube B', items: ['*6', '*9', '*10', '*17'] },
      { group: 'Gene deletion', items: ['*5'] },
    ],
    specs: [
      ['Assay format', 'Two-tube test'],
      ['Assay platform', STA_INSTRUMENTS],
      ['Sample required', '100–200 ng DNA from whole blood or buccal swab'],
      ['Assay time', 'Less than 4 hours'],
    ],
    workflow: 'pgx',
    order: [{ cat: 'GP11', name: 'CYP2D6 genotyping reagents', targets: 'CYP2D6 *2, *3, *4, *5, *6, *9, *10, *17, *41, 4180G>C', size: '32 rxn', docs: ['man-cyp2d6', 'fly-cyp2d6'] }],
    figures: [
      { file: 'CYP2D6 Control Allele DNA.jpg', caption: 'Tube A detects five CYP2D6 variations simultaneously.' },
      { file: 'CYP2D6 Control Allele DNA_B.jpg', caption: 'Tube B detects four CYP2D6 variations simultaneously.' },
      { file: 'CYP2D6 Clinical Examples_0.jpg', caption: 'Tube A results from buccal-swab DNA extracted with BuccalQuick™.' },
    ],
    references: [
      'Wang B et al. (2009). New insights into the structural characteristics and functional relevance of the human cytochrome P450 2D6 enzyme. Drug Metab Rev 41:573.',
      'Teh LK et al. (2012). Pharmacogenomics of CYP2D6: molecular genetics, interethnic differences and clinical importance. Drug Metab Pharmacokinet 27:55.',
      'Llerena A et al. (2009). Pharmacogenetics of debrisoquine and its use as a marker for CYP2D6 hydroxylation capacity. Pharmacogenomics 10:17.',
      'Lyon E et al. (2012). Laboratory testing of CYP2D6 alleles in relation to tamoxifen therapy. Genet Med 14:990.',
    ],
    related: ['cyp2c19', 'warfarin', 'buccal-quick'],
  },
  {
    slug: 'warfarin',
    name: 'Warfarin Sensitivity Genotyping',
    short: 'Warfarin',
    category: 'pharmacogenetics',
    platforms: ['STA'],
    tagline: 'CYP2C9 *2, *3 and VKORC1 −1639G>A in a single tube.',
    summary: 'Genotypes the variants that guide warfarin dosing, from blood or buccal-swab DNA in 3–4 hours.',
    intro: [
      'Warfarin (Coumadin®) is the most widely prescribed oral anticoagulant in North America.<sup>1</sup> It inhibits VKORC1, which is needed to activate the vitamin K-dependent clotting factors II, VII, IX and X.<sup>2,3</sup> Because of genetic variation, patients respond differently and can be under- or overdosed, and excessive bleeding can be life-threatening.',
      'Carriers of VKORC1 −1639G>A are more sensitive to warfarin and need lower doses. CYP2C9*2 and *3 reduce the enzyme’s ability to inactivate warfarin, so carriers also need a lower daily dose.',
    ],
    stats: [
      { value: '3', label: 'variants' },
      { value: '1', label: 'tube' },
      { value: '3–4 h', label: 'to result' },
      { value: '20–160 ng', label: 'DNA input' },
    ],
    targets: [
      { group: 'CYP2C9', items: ['*2', '*3'] },
      { group: 'VKORC1', items: ['−1639G>A'] },
    ],
    specs: [
      ['Assay format', 'One-tube test'],
      ['Assay platform', STA_INSTRUMENTS],
      ['Sample required', '20–160 ng DNA from whole blood or buccal swab'],
      ['Note', 'VKORC1 primer is not included in the kit'],
    ],
    workflow: 'pgx',
    order: [{ cat: 'GP03', name: 'Warfarin genotyping kit', targets: 'CYP2C9 *2, *3 · VKORC1 −1639G>A (primer not included)', size: '32 rxn', docs: ['man-warfarin'] }],
    orderNote: 'An FDA 510(k)-cleared eQ-PCR™ LC Warfarin genotyping kit and an eQ-PCR™ LC CYP2C9 *2/*3 kit for LightCycler® are also available. Contact us for details.',
    figures: [
      { file: 'Warfarin Sensitivity Control DNA.jpg', caption: 'One tube detects CYP2C9*2, CYP2C9*3 and VKORC1 −1639G>A simultaneously.' },
      { file: 'Warfarin Sensitivity Genotyping of A Clinical Sample.jpg', caption: 'Buccal-swab DNA extracted with BuccalQuick™.' },
    ],
    references: [
      'Holbrook AM et al. (2005). Systematic overview of warfarin and its drug and food interactions. Arch Intern Med 165:1095.',
      'Ansell J et al. (2008). Pharmacology and management of the vitamin K antagonists: ACCP evidence-based clinical practice guidelines (8th ed.). Chest 133(6 Suppl):160S.',
      'Moyer TP et al. (2009). Warfarin sensitivity genotyping: a review of the literature and summary of patient experience. Mayo Clin Proc 84:1079.',
    ],
    related: ['cyp2c19', 'cyp2d6', 'buccal-quick'],
  },

  // ----------------------------------------------------------- sample prep
  {
    slug: 'waxfree-dna',
    name: 'WaxFree™ FFPE DNA Extraction Kit',
    short: 'WaxFree DNA',
    category: 'sample-prep',
    platforms: ['WaxFree'],
    tagline: '5–10× higher DNA yield from FFPE and FNA samples, in one hour.',
    summary: 'Non-binding, non-elution extraction that keeps the short FFPE DNA other kits lose. Xylene-free.',
    intro: [
      'Bead and column kits bind, wash and elute DNA. FFPE DNA is short (about 200 bp on average) and binds poorly, so much of it is washed away or never released. WaxFree™ skips bind-wash-elute entirely: a special resin removes PCR inhibitors and the DNA stays in the extraction solution, ready for PCR.',
      'Deparaffinization uses a non-toxic Q-solution instead of xylene, which is safer for operators and the environment. WaxFree™ products have been used in clinical testing and research worldwide for over 10 years.',
    ],
    stats: [
      { value: '1.5–3.2 µg', label: 'DNA per section (vs 0.2–0.6 µg)' },
      { value: '200–300', label: 'PCR assays per extract' },
      { value: '>99%', label: 'PCR success rate' },
      { value: '1 h', label: 'two-step extraction' },
    ],
    highlights: [
      { title: 'Maximum recovery', text: 'No binding step, so short fragmented DNA is not lost.' },
      { title: 'NGS-ready', text: 'High yields give longer reads and more reads in next-generation sequencing.' },
      { title: 'Non-toxic', text: 'Q-solution replaces xylene for deparaffinization.' },
    ],
    specs: [
      ['Sample types', 'FFPE tissue, FNA slides, fresh or frozen tissue'],
      ['Extraction time', 'About 1 hour, two steps'],
      ['Final volume', '120 µl per FFPE section (60 µl for one FNA slide)'],
      ['Downstream', 'Validated for PCR amplification, RT-PCR and NGS'],
    ],
    workflow: 'waxfree',
    order: [
      { cat: 'WF-20', name: 'WaxFree™ DNA extraction kit', targets: 'FFPE / FNA / fresh or frozen tissue', size: '20 preps', docs: ['man-wf-dna', 'fly-wf-dna', 'qr-waxfree'] },
      { cat: 'WF-50', name: 'WaxFree™ DNA extraction kit', targets: 'FFPE / FNA / fresh or frozen tissue', size: '50 preps', docs: ['man-wf-dna', 'fly-wf-dna', 'qr-waxfree'] },
      { cat: 'WF-100', name: 'WaxFree™ DNA extraction kit', targets: 'FFPE / FNA / fresh or frozen tissue', size: '100 preps', docs: ['man-wf-dna', 'fly-wf-dna', 'qr-waxfree'] },
      { cat: 'GR060', name: 'Master Mix', targets: 'PCR enhancer formulation for FFPE DNA amplification', docs: [] },
    ],
    orderColumns: ['Product', 'Application'],
    figures: [
      { file: 'FFPE-PCR.png', caption: 'KRAS PCR (35 cycles): lanes 3–6 WaxFree™ DNA, lanes 7–10 a column-based vendor method, with half the input volume for WaxFree™.' },
      { file: 'Fine needle aspiration.png', caption: 'DNA from one FNA slide (60 µl) amplifies 250–495 bp KRAS amplicons — enough for at least 20 PCR assays.' },
      { file: 'WaxFree Technology_0.jpg', caption: 'WaxFree™ DNA extraction process and example results.' },
    ],
    references: [
      'Okello JB et al. (2010). Comparison of methods in the recovery of nucleic acids from archival formalin-fixed paraffin-embedded autopsy tissues. Anal Biochem 400:110.',
    ],
    related: ['waxfree-rna', 'kras', 'egfr', 'sta-core-reagents'],
  },
  {
    slug: 'waxfree-rna',
    name: 'WaxFree™ FFPE RNA Extraction Kit',
    short: 'WaxFree RNA',
    category: 'sample-prep',
    platforms: ['WaxFree'],
    tagline: 'Keep the 30–40% of RNA that column and bead kits lose.',
    summary: 'Non-binding, non-elution RNA extraction from FFPE, frozen tissue and FNA — enough for up to 15 RT-PCRs per section.',
    intro: [
      'The WaxFree™ RNA kit removes paraffin with a specially formulated, non-toxic Q-solution and extracts RNA with a non-binding, non-elution method. This avoids the RNA loss common to column and bead methods, which typically lose 30–40% of RNA through insufficient binding or incomplete elution.',
      'One FFPE section (1 × 1 cm, 10 µm thick) yields enough RNA for up to 15 RT-PCR reactions. A shorter protocol without deparaffinization and washing is available for fresh or frozen tissue and FNA samples.',
    ],
    stats: [
      { value: '15', label: 'RT-PCRs per FFPE section' },
      { value: '30–40%', label: 'RNA that column kits typically lose' },
      { value: '1 cm²', label: 'section is enough' },
      { value: 'Xylene-free', label: 'deparaffinization' },
    ],
    specs: [
      ['Sample types', 'FFPE tissue, fresh or frozen tissue, FNA'],
      ['Sample requirement', 'One FFPE section, 1 × 1 cm², 10 µm thick'],
      ['Downstream', 'Up to 15 RT-PCR reactions per FFPE section'],
    ],
    workflow: 'waxfree',
    order: [
      { cat: 'WR-20', name: 'WaxFree™ RNA extraction kit', targets: 'FFPE / FNA / fresh or frozen tissue', size: '20 preps', docs: ['man-wf-rna', 'fly-wf-rna', 'qr-waxfree'] },
      { cat: 'WR-50', name: 'WaxFree™ RNA extraction kit', targets: 'FFPE / FNA / fresh or frozen tissue', size: '50 preps', docs: ['man-wf-rna', 'fly-wf-rna', 'qr-waxfree'] },
    ],
    orderColumns: ['Product', 'Application'],
    figures: [
      { file: 'WaxFree RNA Kit-Image.jpg', caption: 'WaxFree™ RNA extraction kit.' },
      { file: 'WaxFree Technology_RNA_0.jpg', caption: 'WaxFree™ RNA extraction process and example results.' },
    ],
    related: ['waxfree-dna', 'kras', 'sta-core-reagents'],
  },
  {
    slug: 'buccal-quick',
    name: 'BuccalQuick™ DNA Extraction',
    short: 'BuccalQuick',
    category: 'sample-prep',
    platforms: [],
    tagline: 'High-yield DNA from buccal swabs in one hour.',
    summary: 'Buccal swab DNA extraction: high-yield DNA in 1 hour, 99% PCR success rate.',
    intro: [
      'BuccalQuick™ extracts high-yield DNA from buccal swabs in 1 hour, with a 99% PCR success rate. The example CYP2D6 and warfarin genotyping results on this site use DNA extracted from buccal swabs with BuccalQuick™.',
    ],
    stats: [
      { value: '1 h', label: 'extraction' },
      { value: '99%', label: 'PCR success rate' },
    ],
    order: [{ cat: '—', name: 'BuccalQuick™ buccal swab DNA extraction kit', targets: 'Buccal swabs', docs: ['fly-bq'] }],
    orderColumns: ['Product', 'Sample type'],
    related: ['cyp2c19', 'cyp2d6', 'warfarin'],
  },

  // ---------------------------------------------------- core reagents etc.
  {
    slug: 'sta-core-reagents',
    name: 'STA™ Core Reagents',
    short: 'STA Core',
    category: 'controls',
    platforms: ['STA'],
    tagline: 'Universal reagents: bring your primers, detect any mutation or SNP.',
    summary: 'Build custom panels for point mutations, insertions, deletions and translocations on the STA™ platform.',
    intro: [
      'STA™ Core Reagents contain the universal chemistry for labeling and enriching the mutation signal. Combine them with gene-specific primers to test any mutation or SNP — and assemble custom panels without changing your lab setup.',
      'Our scientists can help design an assay for your target. Applications include BRAF, CALR, EGFR, FLT3, IDH1, IDH2, JAK2, KRAS, MPL, NPM1, NRAS, PIK3CA, WT1, CYP2D6, CYP2C9, Factor II and Factor V.',
    ],
    stats: [
      { value: 'Any', label: 'gene or SNP' },
      { value: '3', label: 'possible substitutions per base, all detected' },
      { value: '2.5–3 h', label: 'assay time' },
      { value: 'Multiplex', label: 'fewer tubes, less DNA' },
    ],
    highlights: [
      { title: 'Flexible', text: 'Use the Core kit with your own primer sets to detect any mutation in a target gene.' },
      { title: 'Comprehensive', text: 'Detects every possible change at the target base — for example A to C, G or T.' },
      { title: '“See the peak, see the mutation”', text: 'Clear-cut results show only the wild-type and mutation peaks.' },
    ],
    targets: [
      { group: 'Kit contents', items: ['Master mix for DNA amplification', 'C-UP enzyme for PCR clean-up', 'C-UP buffer', 'ST reagent mix for the STA™ reaction', 'Sequencer loading buffer and size standard'] },
    ],
    specs: [
      ['Assay method', 'Shifted Termination Assay and fragment analysis'],
      ['Assay platform', STA_INSTRUMENTS],
      ['Assay time', '2.5–3 hours'],
    ],
    workflow: 'sta',
    order: [
      { cat: 'Cor-A', name: 'Mutector™ Core Reagents A', targets: 'Universal reagents for point mutations', size: '32 rxn', docs: ['fly-core'] },
      { cat: 'Cor-C', name: 'Mutector™ Core Reagents C', targets: 'Universal reagents for deletions, insertions and translocations', size: '32 rxn', docs: ['fly-core'] },
    ],
    figures: [
      { file: 'STA-core reagents.jpg', caption: 'STA™ Core Reagents.' },
      { file: 'BRAF Mutector FFPE Examples.jpg', caption: 'BRAF V600E detection from FFPE samples (single tube).' },
      { file: 'JAK2 Mutector Controls.jpg', caption: 'JAK2 V617F detection (single tube).' },
      { file: 'NRAS Codon 61 Mutector Clinical FFPE Samples_0.jpg', caption: 'KRAS/NRAS codon 61 detection from FFPE samples.' },
      { file: 'CYP2D6 Clinical Examples_0.jpg', caption: 'CYP2D6 genotyping from blood samples (single tube).' },
    ],
    related: ['egfr', 'pik3ca', 'hematologic-assays', 'truecopy-controls'],
  },
  {
    slug: 'truecopy-controls',
    name: 'TrueCopy™ Mutation Controls',
    short: 'TrueCopy',
    category: 'controls',
    platforms: ['Controls'],
    tagline: '28 quantified mutation controls at 10% allele frequency.',
    summary: 'Recombinant DNA with known mutant and wild-type amounts — tested on real-time PCR, primer extension, Sanger and NGS.',
    intro: [
      'TrueCopy™ Mutation Controls are recombinant DNA mixed with known amounts of mutant and wild-type DNA. They cover rare mutations and have been tested on the major testing platforms: real-time PCR, primer extension, Sanger sequencing and next-generation sequencing.',
      'Applications: validation of assay accuracy and sensitivity, and as a positive control for a test run.',
    ],
    stats: [
      { value: '28', label: 'controls' },
      { value: '10%', label: 'mutant allele fraction' },
      { value: '4', label: 'genes: BRAF, JAK2, KRAS, NRAS' },
      { value: '4', label: 'platforms tested' },
    ],
    order: [
      { cat: 'BF-01B', name: 'BRAF V600E (10%)', targets: 'GTG>GAG' },
      { cat: 'BF-02B', name: 'BRAF V600A (10%)', targets: 'GTG>GCG' },
      { cat: 'BF-03B', name: 'BRAF V600G (10%)', targets: 'GTG>GGG' },
      { cat: 'BF-04B', name: 'BRAF V600K (10%)', targets: 'GTG>AAG' },
      { cat: 'JK-01B', name: 'JAK2 V617F (10%)', targets: 'GTC>TTC' },
      { cat: 'KS12-01B', name: 'KRAS G12S (10%)', targets: 'GGT>AGT' },
      { cat: 'KS12-02B', name: 'KRAS G12R (10%)', targets: 'GGT>CGT' },
      { cat: 'KS12-03B', name: 'KRAS G12C (10%)', targets: 'GGT>TGT' },
      { cat: 'KS12-04B', name: 'KRAS G12D (10%)', targets: 'GGT>GAT' },
      { cat: 'KS12-05B', name: 'KRAS G12A (10%)', targets: 'GGT>GCT' },
      { cat: 'KS12-06B', name: 'KRAS G12V (10%)', targets: 'GGT>GTT' },
      { cat: 'KS13-01B', name: 'KRAS G13S (10%)', targets: 'GGC>AGC' },
      { cat: 'KS13-02B', name: 'KRAS G13R (10%)', targets: 'GGC>CGC' },
      { cat: 'KS13-03B', name: 'KRAS G13C (10%)', targets: 'GGC>TGC' },
      { cat: 'KS13-04B', name: 'KRAS G13D (10%)', targets: 'GGC>GAC' },
      { cat: 'KS13-05B', name: 'KRAS G13A (10%)', targets: 'GGC>GCC' },
      { cat: 'KS13-06B', name: 'KRAS G13V (10%)', targets: 'GGC>GTC' },
      { cat: 'KS61-01B', name: 'KRAS Q61H (10%)', targets: 'CAA>CAC' },
      { cat: 'KS61-02B', name: 'KRAS Q61L (10%)', targets: 'CAA>CTA' },
      { cat: 'KS61-03B', name: 'KRAS Q61R (10%)', targets: 'CAA>CGA' },
      { cat: 'KS61-04B', name: 'KRAS Q61K (10%)', targets: 'CAA>AAA' },
      { cat: 'NS12-01B', name: 'NRAS G12S (10%)', targets: 'GGT>AGT' },
      { cat: 'NS12-04B', name: 'NRAS G12D (10%)', targets: 'GGT>GAT' },
      { cat: 'NS13-01B', name: 'NRAS G13S (10%)', targets: 'GGT>AGT' },
      { cat: 'NS13-04B', name: 'NRAS G13D (10%)', targets: 'GGT>GAT' },
      { cat: 'NS61-01B', name: 'NRAS Q61R (10%)', targets: 'CAA>CGA' },
      { cat: 'NS61-02B', name: 'NRAS Q61K (10%)', targets: 'CAA>AAA' },
      { cat: 'NS61-03B', name: 'NRAS Q61L (10%)', targets: 'CAA>CTA' },
    ],
    orderColumns: ['Description', 'Nucleotide change'],
    related: ['kras', 'nras', 'braf', 'hematologic-assays'],
  },

  // -------------------------------------------------------------- pathogen
  {
    slug: 'pathogen-detection',
    name: 'Pathogen Detection Kits',
    short: 'Pathogens',
    category: 'pathogen',
    platforms: ['eQ-PCR'],
    tagline: 'Nine closed-tube eQ-PCR™ kits for viral and bacterial targets, most in about an hour.',
    summary: 'Enterovirus (incl. EV-D68), HSV-1/2, HBV cccDNA, JEV, WNV, Shiga toxins and C. difficile on any real-time PCR instrument.',
    intro: [
      'Pathogen detection kits are built on TrimGen’s eQ-PCR™ technology, which enhances the fluorescent signal of conventional real-time PCR to identify low copy numbers of target DNA.',
      'All kits are closed-tube, walk-away assays that prevent contamination. Procedures are simple and most tests finish in about an hour.',
    ],
    stats: [
      { value: '9', label: 'kits' },
      { value: '>72', label: 'enterovirus subtypes' },
      { value: '1–1.5 h', label: 'to result' },
      { value: 'Any', label: 'real-time PCR instrument' },
    ],
    specs: [
      ['Assay method', 'eQ-PCR™ technology'],
      ['Sample required', '10–100 ng DNA'],
      ['Assay time', '1–1.5 hours'],
      ['Instrument', 'Any real-time PCR instrument'],
    ],
    workflow: 'eq-pcr',
    order: [
      { cat: 'EP211', name: 'Enterovirus detection kit', targets: 'More than 72 subtypes, including EV-D68', size: '32 rxn', docs: ['man-env', 'fly-env', 'ref-env-list'] },
      { cat: 'EP209', name: 'HSV detection kit', targets: 'Herpes simplex virus types 1 and 2', size: '32 rxn', docs: ['fly-hsv'] },
      { cat: 'CM201', name: 'HSV–EnV differentiation kit', targets: 'Differentiates HSV DNA (types 1 & 2) and EnV RNA', size: '32 rxn', docs: ['fly-hsv-env'] },
      { cat: 'EP200', name: 'HBV detection kit', targets: 'Hepatitis B virus cccDNA', size: '32 rxn', docs: ['fly-hbv'] },
      { cat: 'EP204', name: 'JEV detection kit', targets: 'Japanese encephalitis virus', size: '32 rxn', docs: ['fly-jev'] },
      { cat: 'EP202', name: 'WNV detection kit', targets: 'West Nile virus', size: '32 rxn', docs: ['fly-wnv'] },
      { cat: 'EP300a', name: 'Shiga toxin-producing bacteria kit A', targets: 'Stx1', size: '32 rxn', docs: ['fly-stx1'] },
      { cat: 'EP300b', name: 'Shiga toxin-producing bacteria kit B', targets: 'Stx2', size: '32 rxn', docs: ['fly-stx2'] },
      { cat: 'EP510', name: 'Clostridium difficile detection kit', targets: 'C. difficile toxin B', size: '32 rxn', docs: ['fly-cdiff'] },
    ],
    related: ['myd88', 'braf'],
  },
];

export const productBySlug = Object.fromEntries(products.map((p) => [p.slug, p])) as Record<string, Product>;

export function productsIn(category: Category): Product[] {
  return products.filter((p) => p.category === category);
}

/** Assay menu for the gene × platform matrix on the catalog page. */
export const assayMenu: { gene: string; area: Category; sta?: string; eq?: string; slug?: string }[] = [
  { gene: 'KRAS', area: 'oncology', sta: 'GP05-C3 · GP06 · GP06P', slug: 'kras' },
  { gene: 'NRAS', area: 'oncology', sta: 'GP18 · GP19 · GP19P', slug: 'nras' },
  { gene: 'BRAF', area: 'oncology', sta: 'GP02-EK', eq: 'EP12', slug: 'braf' },
  { gene: 'EGFR', area: 'oncology', sta: 'Cor-A · Cor-C', slug: 'egfr' },
  { gene: 'PIK3CA', area: 'oncology', sta: 'GP08', slug: 'pik3ca' },
  { gene: 'POLE', area: 'oncology', sta: 'GP22' },
  { gene: 'JAK2', area: 'hematology', sta: 'GP16 · GP17', slug: 'hematologic-assays' },
  { gene: 'MPL', area: 'hematology', sta: 'GP31', slug: 'hematologic-assays' },
  { gene: 'CALR', area: 'hematology', sta: 'GP20', slug: 'calr' },
  { gene: 'MYD88', area: 'hematology', sta: 'GP26', eq: 'EP14', slug: 'myd88' },
  { gene: 'FLT3', area: 'hematology', sta: 'Cor-A', slug: 'hematologic-assays' },
  { gene: 'NPM1', area: 'hematology', sta: 'Cor-A', slug: 'hematologic-assays' },
  { gene: 'IDH1 / IDH2', area: 'hematology', sta: 'Cor-A', slug: 'hematologic-assays' },
  { gene: 'ABL', area: 'hematology', sta: 'Cor-A', slug: 'hematologic-assays' },
  { gene: 'CYP2C19', area: 'pharmacogenetics', sta: 'GP12', slug: 'cyp2c19' },
  { gene: 'CYP2D6', area: 'pharmacogenetics', sta: 'GP11', slug: 'cyp2d6' },
  { gene: 'CYP2C9 / VKORC1', area: 'pharmacogenetics', sta: 'GP03', eq: 'LC kits', slug: 'warfarin' },
  { gene: 'UGT1A1', area: 'pharmacogenetics', sta: 'Cor-C' },
];
