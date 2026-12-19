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
for(let i=0;i<=50;i++){
 const n=Math.min(10,1+Math.floor(i/5)),fraction=Math.min(1,(i%5+1)/4);
 let s=`<svg xmlns="http://www.w3.org/2000/svg" width="764" height="560" font-family="Arial, sans-serif"><rect width="764" height="560" fill="#072338"/>`;
 s+=text(382,37,'TrimGen   /   KRAS CODON 61   /   GP06',18,'#83f4de')+text(382,91,'Five targets per specimen',37)+text(382,132,n+(n===1?' patient sample':' patient samples'),25,'#aecde3');
 s+=text(200,184,'Singleplex PCR',24)+text(564,184,'TrimGen GP06',24,'#83f4de');
 s+=text(200,219,'One tube per target',18,'#b7d8e8',400)+text(564,219,'One tube per sample',18,'#b7d8e8',400);
 for(const [x,c,count] of [[200,'#96bcd4',5],[564,'#67efcf',1]]){
 for(let j=0;j<n;j++)for(let k=0;k<count;k++){
 const a=x-130+65*(j%5)+(k-(count-1)/2)*10,b=250+Math.floor(j/5)*50;
 const w=j===n-1&&i<50?fraction:1;
 s+=`<g transform="translate(${a} ${b-8*(1-w)})" opacity="${w}"><path d="M-4 0H4V3H3V23L0 30L-3 23V3H-4Z" fill="${c}"/></g>`;
 }
 s+=text(x,383,(count*n)+(count*n===1?' tube':' tubes'),32,c);
 }
 s+='<path d="M382 170V395M46 411H718" stroke="#315872"/>';
 s+=text(382,459,(4*n)+' fewer detection tubes',31,'#84f3da')+text(382,505,'Illustrative model for one specimen per patient. Detection step only.',18,'#c9dfed',400)+text(382,531,'Controls, replicates and other steps are excluded.',18,'#c9dfed',400);
 await sharp(Buffer.from(s+'</svg>')).png().toFile('frames/batch/'+String(i).padStart(3,'0')+'.png')
}
