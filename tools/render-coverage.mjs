// Standalone review versions of the two sequential claims metrics in PanelScope.
import sharp from 'sharp';
import {mkdir,writeFile} from 'node:fs/promises';
await mkdir('review-coverage',{recursive:true});
const path='review-coverage/Florida-Medicaid';
const tween=t=>1-(1-Math.min(1,Math.max(0,t)))**3;
const txt=(x,y,s,size,c='#f4faff',w=500,a='middle')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${c}" text-anchor="${a}">${s}</text>`;
function draw(i){
 let s=`<svg xmlns="http://www.w3.org/2000/svg" width="804" height="512" viewBox="0 0 804 512" font-family="Arial, sans-serif">
 <defs><linearGradient id="bg" x2="1" y2=".25"><stop stop-color="#062337"/><stop offset="1" stop-color="#103852"/></linearGradient></defs>
 <rect width="804" height="512" fill="url(#bg)"/>
 <path d="M34 116H770 M34 420H770" stroke="#416077"/>`;
 s+=txt(36,42,'Florida Medicaid  ·  Managed care',20,'#a9d4e9',600,'start')+txt(768,42,'FY 2023–24',18,'#bfdeec',500,'end');
 s+=txt(36,91,'Why check prior authorization?',36,'#ffffff',600,'start');
 const f=tween((i-10)/10);
 s+=`<path d="M354 231H450M437 219L450 231L437 243" stroke="#9ec1d8" stroke-width="3" stroke-linecap="round" fill="none" opacity="${f}"/>`;
 for(const [x,v,c,j,title,reason] of [[210,46,'#7cebd4',0,'of biomarker claims were','initially denied'],[594,31,'#ffcc81',15,'of those denials involved','missing prior authorization']]){
   const p=tween((i-j)/18);
   const dash=(2*Math.PI*82*(v/100)*p).toFixed(3);
   s+=`<g fill="none" stroke-width="15" transform="translate(${x} 231) rotate(-90)"><circle r="82" stroke="#36546c"/><circle r="82" stroke="${c}" stroke-dasharray="${dash} 550"/></g>`;
   s+=txt(x,248,(j?'':'≈')+v+'%',j?52:46,c,700)+txt(x,359,title,21,'#e0ecf4')+txt(x,389,reason,22,c,600);
 }
 return s+txt(402,457,'These figures cover biomarker claims overall. NGS-specific rates may differ.',19,'#d8e6f0')+txt(402,488,'Florida AHCA  ·  2025 Biomarker Implementation Report  ·  PDF pp. 4 and 11, Table 6',17,'#adcfdf')+'</svg>';
}
const frames=Array.from({length:34},(_,i)=>Buffer.from(draw(i)));
await writeFile(path+'.svg',frames.at(-1));
await sharp(frames.at(-1),{density:144}).png().toFile(path+'.png');
await sharp(frames,{join:{animated:true}}).gif({delay:frames.map((_,i)=>i===33?3800:50),loop:0,dither:0}).toFile(path+'.gif');
