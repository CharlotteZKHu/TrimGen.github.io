// Standalone review versions of the distinct claims and appeals datasets in PanelScope.
import sharp from 'sharp';
import {mkdir,writeFile} from 'node:fs/promises';
await mkdir('review-coverage',{recursive:true});
const path='review-coverage/Claims-and-appeals';
const tween=t=>1-(1-Math.min(1,Math.max(0,t)))**3;
const txt=(x,y,s,size,c='#f4faff',w=500,a='middle')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${c}" text-anchor="${a}">${s}</text>`;
function draw(i){
 let s=`<svg xmlns="http://www.w3.org/2000/svg" width="804" height="734" viewBox="0 0 804 734" font-family="Arial, sans-serif">
 <defs><linearGradient id="bg" x2="1" y2=".25"><stop stop-color="#062337"/><stop offset="1" stop-color="#103852"/></linearGradient></defs>
 <rect width="804" height="512" fill="url(#bg)"/>
 <path d="M34 116H770 M34 420H770" stroke="#416077"/>`;
 s+=txt(36,42,'Florida Medicaid  ·  Managed care',20,'#a9d4e9',600,'start')+txt(768,42,'FY 2023–24',18,'#bfdeec',500,'end');
 s+=txt(36,91,'Claim denials &amp; appeals',36,'#ffffff',600,'start');
 const f=tween((i-10)/10);
 s+=`<path d="M354 231H450M437 219L450 231L437 243" stroke="#9ec1d8" stroke-width="3" stroke-linecap="round" fill="none" opacity="${f}"/>`;
 for(const [x,v,c,j,title,reason] of [[210,46,'#7cebd4',0,'of biomarker claims were','initially denied'],[594,31,'#ffcc81',15,'of those denials involved','missing prior authorization']]){
   const p=tween((i-j)/18);
   const dash=(2*Math.PI*82*(v/100)*p).toFixed(3);
   s+=`<g fill="none" stroke-width="15" transform="translate(${x} 231) rotate(-90)"><circle r="82" stroke="#36546c"/><circle r="82" stroke="${c}" stroke-dasharray="${dash} 550"/></g>`;
   s+=txt(x,248,(j?'':'≈')+v+'%',j?52:46,c,700)+txt(x,359,title,21,'#e0ecf4')+txt(x,389,reason,22,c,600);
 }
 const bar=tween((i-28)/18)*732;
 s+=txt(402,456,'The Florida survey covers biomarker claims overall, including multiple test types.',18,'#d8e6f0')+txt(402,486,'Florida AHCA  ·  2025 Biomarker Implementation Report  ·  PDF pp. 4 and 11, Table 6',17,'#adcfdf');
 s+=`<rect y="512" width="804" height="222" fill="#f1f6f9"/>`;
 s+=txt(36,554,'XiFin  ·  Molecular and genomic testing',21,'#143551',600,'start')+txt(768,554,'May–Sep 2026',18,'#425e75',500,'end');
 s+=txt(35,619,'≈87%',54,'#9b4526',700,'start')+txt(201,615,'of appeals were unsuccessful',29,'#102f4c',600,'start');
 s+=`<rect x="36" y="643" width="732" height="13" rx="5" fill="#d2dee6"/>
 <rect x="36" y="643" width="${Math.min(bar,732*.87)}" height="13" rx="3" fill="#c96435"/>
 <rect x="${36+732*.87}" y="643" width="${Math.max(0,bar-732*.87)}" height="13" rx="3" fill="#008477"/>`;
 s+=txt(36,690,'Estimate based on XiFin’s reported appeal success rate of approximately 13%.',18,'#214b63',500,'start');
 return s+txt(36,717,'Separate analysis of appeals. These figures do not measure the NGS claim denial rate.',17,'#425e75',500,'start')+'</svg>';
}
const frames=Array.from({length:47},(_,i)=>Buffer.from(draw(i)));
await writeFile(path+'.svg',frames.at(-1));
await sharp(frames.at(-1),{density:144}).png().toFile(path+'.png');
await sharp(frames,{join:{animated:true}}).gif({delay:frames.map((_,i)=>i===46?4400:50),loop:0,dither:0}).toFile(path+'.gif');
