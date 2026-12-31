// Standalone review versions of the appeals data in PanelScope.
import sharp from 'sharp';
import {mkdir,writeFile} from 'node:fs/promises';
await mkdir('review-coverage',{recursive:true});
const path='review-coverage/Appeals';
const tween=t=>1-(1-Math.min(1,Math.max(0,t)))**3;
const txt=(x,y,s,size,c='#f4faff',w=500,a='middle')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${c}" text-anchor="${a}">${s}</text>`;
function draw(i){
 let s=`<svg xmlns="http://www.w3.org/2000/svg" width="804" height="222" viewBox="0 512 804 222" font-family="Arial, sans-serif">
 <rect y="512" width="804" height="222" fill="#f1f6f9"/>`;
 const bar=tween((i-4)/18)*732;
 s+=txt(36,554,'XiFin  ·  Molecular and genomic testing',21,'#143551',600,'start')+txt(768,554,'May–Sep 2026',18,'#425e75',500,'end');
 s+=txt(35,619,'≈87%',54,'#9b4526',700,'start')+txt(201,615,'of appeals were unsuccessful',29,'#102f4c',600,'start');
 s+=`<rect x="36" y="643" width="732" height="13" rx="5" fill="#d2dee6"/>
 <rect x="36" y="643" width="${Math.min(bar,732*.87)}" height="13" rx="3" fill="#c96435"/>
 <rect x="${36+732*.87}" y="643" width="${Math.max(0,bar-732*.87)}" height="13" rx="3" fill="#008477"/>`;
 s+=txt(36,690,'Estimate based on XiFin’s reported appeal success rate of approximately 13%.',18,'#214b63',500,'start');
 return s+txt(36,717,'Separate analysis of appeals. These figures do not measure the NGS claim denial rate.',17,'#425e75',500,'start')+'</svg>';
}
const frames=Array.from({length:23},(_,i)=>Buffer.from(draw(i)));
await writeFile(path+'.svg',frames.at(-1));
await sharp(frames.at(-1),{density:144}).png().toFile(path+'.png');
await sharp(frames,{join:{animated:true}}).gif({delay:frames.map((_,i)=>i===22?4400:50),loop:0,dither:0}).toFile(path+'.gif');
