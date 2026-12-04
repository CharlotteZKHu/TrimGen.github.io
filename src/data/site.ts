export const company = {
  name: 'TrimGen',
  legalName: 'TrimGen Corporation',
  tagline: 'Genetic Diagnostics',
  founded: 1999,
  address: {
    street: '34 Loveton Circle, Suite 210',
    city: 'Sparks',
    region: 'Maryland',
    postal: '21152',
    country: 'United States',
  },
  phone: '+1 (410) 472-1100',
  phoneHref: 'tel:+14104721100',
  tollFree: '+1 (888) 825-6005',
  tollFreeHref: 'tel:+18888256005',
  fax: '+1 (410) 472-1303',
  hours: '8:30 am – 5:30 pm EST',
  privacyEmail: 'privacy@trimgen.com',
  mission:
    'To develop advanced genetic tests for predictive, preventative and affordable personalized medicine.',
};

export const RUO_NOTICE = 'For research use only. Not for use in diagnostic procedures.';

/**
 * Files (PDF manuals, flyers, data figures) still live under the Drupal path
 * /sites/default/files/upload/. Until they are copied into public/, they are
 * served from the current site. See .env.example.
 */
const LEGACY_BASE: string = (import.meta.env.PUBLIC_LEGACY_ASSET_BASE ?? 'https://www.trimgen.com').replace(/\/$/, '');

export function legacyFile(name: string): string {
  return `${LEGACY_BASE}/sites/default/files/upload/${encodeURIComponent(name)}`;
}

export type NavLink = { label: string; href: string; description?: string };
export type NavGroup = { label: string; href: string; columns?: { title: string; links: NavLink[] }[]; links?: NavLink[] };

export const nav: NavGroup[] = [
  {
    label: 'Products',
    href: '/products',
    columns: [
      {
        title: 'Oncology',
        links: [
          { label: 'KRAS Mutation Detection', href: '/products/kras' },
          { label: 'NRAS Mutation Detection', href: '/products/nras' },
          { label: 'BRAF Mutation Detection', href: '/products/braf' },
          { label: 'EGFR Mutation Analysis', href: '/products/egfr' },
          { label: 'PIK3CA Mutation Analysis', href: '/products/pik3ca' },
        ],
      },
      {
        title: 'Hematology',
        links: [
          { label: 'Hematologic Mutation Assays', href: '/products/hematologic-assays' },
          { label: 'CALR Mutation Analysis', href: '/products/calr' },
          { label: 'MYD88 L265P Detection', href: '/products/myd88' },
        ],
      },
      {
        title: 'Pharmacogenetics',
        links: [
          { label: 'CYP2C19 Genotyping', href: '/products/cyp2c19' },
          { label: 'CYP2D6 Genotyping', href: '/products/cyp2d6' },
          { label: 'Warfarin Sensitivity Genotyping', href: '/products/warfarin' },
        ],
      },
      {
        title: 'Sample prep, controls & more',
        links: [
          { label: 'WaxFree™ FFPE DNA Extraction', href: '/products/waxfree-dna' },
          { label: 'WaxFree™ FFPE RNA Extraction', href: '/products/waxfree-rna' },
          { label: 'STA Core Reagents', href: '/products/sta-core-reagents' },
          { label: 'TrueCopy™ Mutation Controls', href: '/products/truecopy-controls' },
          { label: 'Pathogen Detection (eQ-PCR)', href: '/products/pathogen-detection' },
        ],
      },
    ],
  },
  {
    label: 'Technology',
    href: '/technology',
    links: [
      { label: 'STA™ — Shifted Termination Assay', href: '/technology/sta', description: 'Multiplex mutation detection on your capillary sequencer.' },
      { label: 'eQ-PCR™ — Enhanced Real-time PCR', href: '/technology/eq-pcr', description: 'Stronger signal, earlier Ct, as few as 2 copies.' },
      { label: 'WaxFree™ Extraction', href: '/technology/waxfree', description: 'Non-binding FFPE extraction with maximum recovery.' },
    ],
  },
  { label: 'Resources', href: '/resources' },
  {
    label: 'Company',
    href: '/company',
    links: [
      { label: 'About TrimGen', href: '/company' },
      { label: 'Distributors', href: '/distributors' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];
