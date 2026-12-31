import fs from 'node:fs';
import sharp from 'sharp';
import {graphic} from '../src/illustrations/kras.js';
const frames=process.argv.includes('--full');
for(const kind of ['sample','tubes']){
 const sample=kind==='sample',ht=sample?628:610,H=ht+192;
 const folder='frames/'+kind;
 fs.mkdirSync(folder,{recursive:true});
 const heading=sample?'Limited sample. More answers.':'Five variants. One detection tube.';
 const note=sample?['Simulated traces on independent scales. Arrows mark the variant.','Tumor cell fraction and variant allele fraction are distinct measures.']:['Concept illustration. Actual specimen needs depend on DNA yield and assay input.','Dollar signs follow the number of tubes and are not prices.'];
 for(const i of frames?Array.from({length:65},(_,i)=>i):[0,32,64]){
 const scene=graphic(kind,i/15).replace('<svg ', '<svg x="22" y="101" ');
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="764" height="${H}" font-family="Arial,sans-serif">
 <rect width="764" height="${H}" fill="#072338"/>
 <g text-anchor="middle"><text x="382" y="30" fill="#88f7df" font-size="17" font-weight="bold" letter-spacing="2">TrimGen  /  ${sample?'KRAS  ·  ANALYTICAL SENSITIVITY':'KRAS CODON 61  ·  GP06'}</text>
 <text x="382" y="77" fill="white" font-size="34" font-weight="bold">${heading}</text></g>${scene}
 <g fill="#b8d7e6" font-size="17" text-anchor="middle"><text x="382" y="${H-48}">${note[0]}</text><text x="382" y="${H-21}">${note[1]}</text></g></svg>`;
 await sharp(Buffer.from(svg)).png().toFile(folder+'/'+String(i).padStart(3,'0')+'.png');
 }}
