import { type Product } from './data/products';

// Presentation copy only. Keep original catalog, specifications and order records intact.
const labels: Record<string,string> = {
  kras:'Select a kit for codons 12 and 13, codon 61, or codons 61, 117 and 146.',
  nras:'Select a kit by target codon for NRAS variant detection by capillary electrophoresis.',
  braf:'Five V600 variants by STA™ or V600E by real-time PCR.',
  egfr:'Targeted analysis of point mutations and insertions or deletions in exons 18–21.',
  pik3ca:'Targeted detection of five PIK3CA hotspot variants.',
  'hematologic-assays':'Assays for JAK2, MPL, CALR, FLT3, NPM1, IDH1, IDH2, ABL and MYD88.',
  calr:'Analysis of CALR exon 9 insertions and deletions in codons 360–386.',
  myd88:'Detection of the MYD88 L265P variant. Select the catalog number by platform.',
  cyp2c19:'Genotyping of eight CYP2C19 alleles from blood or buccal swab DNA.',
  cyp2d6:'Targeted genotyping of ten CYP2D6 variants.',
  'waxfree-dna':'DNA extraction from FFPE tissue and fine-needle aspirates.',
  'waxfree-rna':'RNA extraction from FFPE tissue, frozen tissue and fine-needle aspirates.',
  'sta-core-reagents':'Core reagents for targeted assays with gene-specific primers.',
};
export const description=(p:Product)=>labels[p.slug]??p.tagline;
export const searchIndex=(p:Product)=>[
  p.name,p.short,p.tagline,description(p),p.platforms.join(' '),
  ...p.order.map(o=>[o.cat,o.name,o.targets].join(' ')),
  ...(p.targets??[]).map(t=>[t.group,...t.items].join(' ')),
].join(' ').toLowerCase();
export function presentation(p:Product):Product {
 const ras=p.slug==='kras'||p.slug==='nras';
 const platformTime=ras||p.slug==='hematologic-assays';
 const stats=p.stats?.filter(s=>!(platformTime && s.value==='~3 h')).map(s=>{
  if(s.label==='mutant allele sensitivity')return {...s,label:'reported mutant allele fraction'};
  if(ras&&s.label==='mutations detected')return {...s,label:'variants across codons 12, 13 and 61 in separate kits'};
  return s;
 });
 if(p.slug==='kras')stats?.push({value:'5',label:'codon 61 variants in one detection tube (GP06)'});
 const specs=p.specs?.filter(([label])=>!(platformTime&&label==='Assay time')).map(([k,v]):[string,string]=>{
   if(k==='Sensitivity'&&ras)return ['Reported level','1–2% mutant allele fraction (product family)'];
   return [k,v];
 });
 const result={...p,stats,specs,tagline:description(p)};
 if(p.slug==='hematologic-assays')result.intro=[p.intro[0],'The STA™ assays use a thermal cycler and a compatible capillary genetic analyzer.'];
 if(ras){
   const gene=p.short;
   result.summary=`Mutector™ ${gene} assays use primer extension and capillary electrophoresis to distinguish targeted variants.`;
   result.highlights=[
     {title:'Target coverage',text:`${p.order[0].cat} covers codons 12 and 13. ${p.order[1].cat} covers codon 61. See the ordering table for ${gene} Plus.`},
     {title:'Reported detection level',text:'The product family lists 1–2% mutant allele fraction. Ask for the validation data for your variant and specimen type.'},
     {title:'Fragment analysis',text:'Variants are distinguished by fragment size and fluorescence color.'},
   ];
 }
 return result;
}
