import {estimate,defaults,integer,duration,dollars} from '../src/illustrations/costs.js';
import fs from 'node:fs';
import sharp from 'sharp';
import {graphic} from '../src/illustrations/kras.js';
const frames=process.argv.includes('--full');
for(const kind of ['sample','tubes']){
 const sample=kind==='sample',ht=sample?628:610,H=ht+192;
 const folder='frames/'+kind;
 fs.mkdirSync(folder,{recursive:true});
 const heading=sample?'Limited sample. More answers.':'Five variants. One detection tube.';
 const note=sample?['Simulated traces on independent scales. Arrows mark the variant.','Tumor cell fraction and variant allele fraction are distinct measures.']:['Colors show variant coverage. Each singleplex test covers one target.','Equal inputs are hypothetical. Tube counts alone cannot predict DNA use.'];
 for(const i of frames?Array.from({length:65},(_,i)=>i):[0,32,64]){
 const scene=graphic(kind,i/15).replace('<svg ', '<svg x="22" y="101" ');
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="764" height="${H}" font-family="Arial,sans-serif">
 <rect width="764" height="${H}" fill="#072338"/>
 <g text-anchor="middle"><text x="382" y="30" fill="#88f7df" font-size="17" font-weight="bold" letter-spacing="2">TrimGen  /  ${sample?'KRAS  ·  ANALYTICAL SENSITIVITY':'KRAS CODON 61  ·  GP06'}</text>
 <text x="382" y="77" fill="white" font-size="34" font-weight="bold">${heading}</text></g>${scene}
 <g fill="#b8d7e6" font-size="17" text-anchor="middle"><text x="382" y="${H-48}">${note[0]}</text><text x="382" y="${H-21}">${note[1]}</text></g></svg>`;
 await sharp(Buffer.from(svg)).png().toFile(folder+'/'+String(i).padStart(3,'0')+'.png');
 }}
fs.mkdirSync('frames/batch',{recursive:true});
const text=(x,y,s,size,color='#fff',weight=600)=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="middle">${s}</text>`;
const volumes=[100,1000,5000,10000];
const colors=['#5ce7cb','#7dbcff','#ffd68e'];
for(let i=0;i<=60;i++){
 const index=Math.min(2,Math.floor(i/20));
 const t=Math.min(1,Math.max(0,((i-20*index)-5)/15));
 const fraction=t*t*(3-2*t);
 const samples=Math.round((volumes[index]+fraction*(volumes[index+1]-volumes[index]))/10)*10;
 const {fewer,components,gross,hours}=estimate({...defaults,samples});
 let s=`<svg xmlns="http://www.w3.org/2000/svg" width="764" height="670" font-family="Arial, sans-serif"><rect width="764" height="670" fill="#072338"/>`;
 s+=text(382,39,'TrimGen   /   KRAS CODON 61   /   GP06',18,'#83f4de')+text(382,94,'Five targets. One detection tube.',36);
 s+=text(382,148,integer(samples)+' samples per year',26,'#d8eaf7');
 const offset=43+678*samples/10000;
 s+=`<path d="M43 176H721" stroke="#345972" stroke-width="7" stroke-linecap="round"/><path d="M43 176H${offset}" stroke="#69ecd2" stroke-width="7" stroke-linecap="round"/><circle cx="${offset}" cy="176" r="10" fill="#6dedcf" stroke="white" stroke-width="3"/>`;
 s+=text(382,219,integer(samples*5)+' singleplex tubes   →   '+integer(samples)+' GP06 detection tubes',21,'#cfdfec',400);
 s+='<rect x="32" y="247" rx="16" width="700" height="297" fill="#10344d"/>';
 s+=text(382,285,'Annual value of fewer setups at singleplex rates',21,'#cde2ef',500)+text(382,353,dollars(gross),56,'#7df2d7')+text(382,394,integer(fewer)+' fewer tubes   ·   '+duration(hours)+' of setup time',21);
 let x=62;
 for(let c=0;c<3;c++){
 const w=640*components[c]/gross;
 s+=`<rect x="${x}" y="422" width="${w}" height="11" fill="${colors[c]}"/>`;
 x+=w;
 s+=text(158+c*224,472,['Reagents','Labor','Tubes'][c],19,colors[c])+text(158+c*224,511,dollars(components[c]),26);
 }
 s+=text(382,583,'Illustration per singleplex setup',18,'#dbf0ff')+text(382,612,'$0.568 master mix  +  $0.064 tube  +  15 sec at $30.26/hour',18,'#c8dfec',400)+text(382,643,'Gross value only. Net savings require GP06 pricing and workflow costs.',17,'#c8dfec',400);
 await sharp(Buffer.from(s+'</svg>')).png().toFile('frames/batch/'+String(i).padStart(3,'0')+'.png')
}
