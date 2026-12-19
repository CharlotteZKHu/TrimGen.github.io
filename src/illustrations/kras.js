// Vector views shared between the responsive page and review GIFs.
// All cell fields and tubes are conceptual. No patient measurements are plotted.
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>clamp(x)**2*(3-2*clamp(x));
const round=x=>Number(x.toFixed(2));
const palette=['#50f2d0','#79cbff','#c4aaff','#ffa4b7','#ffd879'];
const label=(x,y,s,size=20,fill='#e6f4ff',weight=500,align='middle')=>`<text x="${x}" y="${y}" text-anchor="${align}" font-size="${size}" font-weight="${weight}" fill="${fill}">${s}</text>`;
const point=(x,y,r,c,op=1)=>`<circle cx="${round(x)}" cy="${round(y)}" r="${r}" fill="${c}" opacity="${op}"/>`;
const defs=`<defs>
 <radialGradient id="cellB" cx=".33" cy=".28"><stop stop-color="#b6ebff"/><stop offset=".86" stop-color="#68adc9"/><stop offset="1" stop-color="#436d91"/></radialGradient>
 <radialGradient id="cellT" cx=".3" cy=".25"><stop stop-color="#ffe1de"/><stop offset=".9" stop-color="#fc929d"/><stop offset="1" stop-color="#c64d76"/></radialGradient>
 <radialGradient id="scopefield"><stop stop-color="#31526a"/><stop offset="1" stop-color="#172e45"/></radialGradient>
 <linearGradient id="steel" x2="0" y2="1"><stop stop-color="#8bacc1"/><stop offset=".27" stop-color="#effbff"/><stop offset=".6" stop-color="#85a5b8"/><stop offset="1" stop-color="#40596b"/></linearGradient>
 <clipPath id="tissue"><circle r="128"/></clipPath>
 <g id="tc"><ellipse rx="8.6" ry="7.8" fill="url(#cellT)" stroke="#f7b4b8" stroke-width=".75"/><ellipse cx=".8" cy=".1" rx="5" ry="4.5" fill="#9b335e"/><circle r="1.7" cx="2" cy="-1.3" fill="#eb8497"/></g>
 <g id="bc"><ellipse rx="8.1" ry="7.1" fill="url(#cellB)" stroke="#a4dcf7" stroke-width=".7"/><ellipse cx="1" cy="0" rx="3.6" ry="3" fill="#265075"/><circle r="1.1" cx="1" cy="-.4" fill="#648fb4"/></g></defs>`;
function cell(x,y,isTumor,angle,scale=1){
 return `<use xlink:href="#${isTumor?'tc':'bc'}" transform="translate(${round(x)} ${round(y)}) rotate(${round(angle)}) scale(${round(scale)})"/>`;
}
const inside=(x,y)=>((x+4)/77)**2+((y-8)/64)**2<1+.09*Math.sin(x*.13)+.1*Math.cos(y*.09)+.12*Math.sin((y-x)*.09);
function tissueField(){
 let state=349;
 const random=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296};
 let s=defs+'<g transform="translate(179 177)"><circle r="136" fill="#102a42" stroke="#54738e" stroke-width="1.5"/><circle r="128" fill="url(#scopefield)"/><g clip-path="url(#tissue)">';
 for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){
 const x=i*17+Math.abs(j%2)*8.5+3*(random()-.5),y=j*15.1+3*(random()-.5);
 if(x*x+y*y<139*139)s+=cell(x,y,inside(x,y),random()*180,.83+random()*.2);
 }
 s+='</g></g>';
 s+=label(179,24,'Needle biopsy',21,'#e1f2fc',600)+label(533,66,'Sampled tissue',21,'#c0d9eb',600);
 s+=`<path d="M326 169h28m-8-8 8 8-8 8" stroke="#92b7cf" stroke-width="2" fill="none" />
 <rect x="371" y="101" rx="33" width="323" height="76" stroke="#7d9db1" fill="#1b3c55"/>
 <path d="M36 336H684" stroke="#35546a"/>`;
 s+=cell(145,363,true,30,1.22)+label(164,370,'Tumor cells',20,'#ffd2d6',500,'start')+cell(403,363,false,15,1.22)+label(422,370,'Non-tumor cells',20,'#c1e7ff',500,'start');
 return s;
}
// Illustrative traces. Both use the visual progress of the needle, with
// independent vertical scales. No clinical conversions or cutoffs are modeled.
function traces(p){
 const coral='#ff909d',blue='#80cfff',base=564;
 let s=label(360,406,'SIMULATED READOUTS',16,'#b5cfdf',650);
 for(const sta of [false,true]){
   const x=sta?368:12,mid=x+170,alt=sta?x+115:mid;
   const strength=sta?81-24*p:46*(1-p**1.55)+1.3;
   s+=`<rect x="${x}" y="420" width="340" height="195" rx="15" stroke="${sta?'#3d877f':'#44627a'}" fill="#071d31"/>
   <rect x="${alt-18}" y="464" width="36" height="106" rx="7" fill="#ff929d" opacity=".10"/>
   <path d="M${x+17} ${base}h306" stroke="#547287"/>`;
   s+=label(mid,449,sta?'TrimGen STA™':'Sanger sequencing',23,sta?'#84f4d6':'#f0f6ff',600);
   const curve=(color,peaks,noise,seed,width=2.2)=>{
     let d='';
     for(let i=0;i<=306;i+=1.5){
       const j=i+seed;
       let v=noise*(1.2+.48*Math.sin(j*1.16)+.34*Math.cos(j*.67)+.29*Math.sin(j*2.49));
       for(const [at,h,w] of peaks)v+=h*Math.exp(-.5*((i+17-at)/w)**2);
       d+=(i?'L':'M')+(x+17+i)+' '+round(base-v);
     }
     return `<path d="${d}" stroke="${color}" fill="none" stroke-linejoin="round" stroke-width="${width}"/>`;
   };
   if(sta){
     s+=curve(blue,[[222,68,4.3]],.85,16);
     s+=curve(coral,[[115,strength,4.2]],1,8,3.2);
   }else{
     s+=curve('#72e6c3',[[44,76,9.6],[212,71,10.5]],1.7,2);
     s+=curve('#c3b1ff',[[87,87,9.7],[295,75,9.8]],1.6,4);
     s+=curve(blue,[[170,66+p*25,9.6],[254,80,9.8]],1.8,6);
     s+=curve(coral,[[128,81,9.4],[170,strength,8.9]],1.9,12,2.8);
   }
   // Indicator follows the minor peak, even when the peak blends into noise.
   s+=`<path transform="translate(${alt} ${round(base-strength-9)})" d="M-7 -10H7L0 0Z" fill="${coral}"/>`;
   s+=label(mid,599,sta||p<.65?'Distinct variant peak':p<.91?'Fading variant peak':'Near background',21,sta?'#80f2d6':'#ffbec6',600);
 }
 return s;
}
// Counterfactual equal portions for discussion only. No volume or DNA mass
// is inferred from the GP06 tube count.
function reserve(time){
 let s='<path d="M26 428H694" stroke="#3c5c70"/>';
 s+=label(360,461,'Specimen left for follow-up testing',24,'#ebf8ff',600);
 s+=label(360,489,'Five equal portions · one per test in this example',18,'#bcd5e4');
 for(const multi of [false,true]){
   const x=multi?549:177;
   let remaining=5;
   for(let i=0;i<5;i++){
     const used=multi?(i===0?ease((time-2.32)/.67):0):ease((time-.53-.185*i)/.48);
     if(used>=.5)remaining--;
     const dx=x+50*(i-2);
     s+=`<g transform="translate(${dx} 531)"><path d="M0-22C-3-14-16-3-16 5A16 16 0 1 0 16 5C16-3 3-14 0-22Z" stroke="${used>.5?'#67869e':'#9dffeb'}" fill="#58e7c9" fill-opacity="${round((1-used)*.86)}" stroke-width="2"/><path d="M-10 4Q-11 11-5 14" stroke="white" stroke-opacity="${round(.75*(1-used))}" stroke-width="3" stroke-linecap="round" fill="none"/></g>`;
   }
   s+=label(x,589,remaining?remaining+(remaining===1?' portion left':' portions left'):'No portions left',23,multi?'#80f3da':'#dbe9f6',600);
 }
 return s;
}
function biopsyLayer(time){
 const p=ease((time-1.55)/2.45),a=14-23*p,rad=a*Math.PI/180;
 let s=`<g transform="translate(179 177) rotate(${round(a)} -172 -36) translate(0 -36)">
 <path d="M-179 -9H-88L-71 9H-179Z" fill="url(#steel)" stroke="#e1f5ff" stroke-width=".9"/>
 <rect x="-84" y="-13" width="180" height="26" rx="10" fill="#081629" fill-opacity=".25" stroke="#092039" stroke-width="5"/>
 <rect x="-84" y="-13" width="180" height="26" rx="10" fill="none" stroke="#fff" stroke-width="2.6"/>
 <path d="M-84 -13H96L116 0 96 13H-84" fill="none" stroke="#efffff" stroke-width="1.5"/>
 </g>`;
 let n=0;
 for (let j=0;j<2;j++)for(let i=0;i<12;i++){
 const x=-77+14.6*i+3*j,y=j?6:-6;
 const tx=-172+(x+172)*Math.cos(rad)-y*Math.sin(rad);
 const ty=-36+(x+172)*Math.sin(rad)+y*Math.cos(rad);
 const z=inside(tx,ty);if(z)n++;
 s+=cell(395+24.6*i+4*j,128+j*22,z,(i*113+j*29)%170,1.39);
 }
 s+=label(533,226,n>12?'More tumor cells':n>6?'Mixed cell population':'Fewer tumor cells',27,n>12?'#ffb6bd':n>6?'#fff':'#86f5df',650);
 s+=label(533,263,n>12?'Higher tumor content':n>6?'Sampling site changes':'More non-tumor DNA can',19,'#c3ddeb')+label(533,288,n>12?'in this sample':n>6?'the mix of cells':'dilute the variant signal',19,'#c3ddeb');
 return s+traces(p);
}
function tube(x,y,size,c,weight){
 return `<g transform="translate(${x} ${y}) scale(${size})" stroke="none">
 <path d="M-36 4 L-34 76 Q-34 82 -31 87 L-8 130 Q0 141 8 130 L31 87 Q34 82 34 76 L36 4Z" fill="url(#glass)" stroke="#b4e9f6" stroke-width="1.8" stroke-opacity=".84"/>
 <g opacity="${weight}"><path d="M-31 68 L-30 81L-6 128 Q0 135 6 128 L30 81 L31 68Z" fill="${c}" opacity=".47"/>
 <ellipse cy="68" rx="31" ry="6" fill="${c}" opacity=".55"/>
 <path d="M-30 67 Q0 79 30 67" stroke="${c}" stroke-width="1.3" fill="none"/></g>
 <path d="M-29 13 L-27 77 L-6 121 M29 13 L27 77" stroke="#f5feff" stroke-width="3" stroke-opacity=".45" fill="none"/>
 <path d="M32 22h-12 M32 34h-8 M32 46h-12 M32 58h-8" stroke="#bdeaff" stroke-opacity=".8" stroke-width="1.5"/>
 <rect x="-41" y="-3" width="82" height="11" rx="4" fill="url(#glass)" stroke="#cbf1ff" stroke-width="2"/>
 <ellipse rx="40" ry="5" cy="-3" fill="#0b3547" stroke="#e3fcff" stroke-width="1.9"/>
 </g>`
}
const glass=`<defs><linearGradient id="glass"><stop stop-color="#addffc" stop-opacity=".47"/><stop offset=".21" stop-color="#96dff9" stop-opacity=".12"/><stop offset=".65" stop-color="#addfff" stop-opacity=".04"/><stop offset="1" stop-color="#ccefff" stop-opacity=".46"/></linearGradient>
 <radialGradient id="aura"><stop stop-color="#00edca" stop-opacity=".19"/><stop offset="1" stop-color="#009be1" stop-opacity="0"/></radialGradient></defs>`;
const targets=['Q61H','Q61R','Q61H','Q61L','Q61E'],codons=['CAT','CGA','CAC','CTA','GAA'];
const specimen=()=>`<g transform="translate(215 43) rotate(-13)">
 <rect x="-54" y="-24" rx="4" width="108" height="48" fill="#90def6" fill-opacity=".2" stroke="#bcf0ff" stroke-width="2"/>
 <rect x="-53" y="-23" width="23" height="46" rx="3" fill="#caeff7" opacity=".8"/>
 <path d="M-16 3Q-23-12-11-14C3-17 9-6 22-12S44-3 36 6Q32 20 19 14C5 5 2 24-16 3" fill="#f6b1c2" stroke="#e480a3" stroke-width="2"/>
 ${Array.from({length:29},(_,i)=>point(-11+i*1.52,Math.sin(i*1.7)*6,1.08+(i%3)*.36,'#853967',.88)).join('')}
 </g>`;
function tubeBase(){
 let s=glass+specimen()+label(294,39,'One limited specimen',23,'#fff',650,'start')+label(294,65,'Biopsy or tissue section',19,'#c1d9e5',500,'start');
 s+=`<ellipse cx="549" cy="246" rx="152" ry="137" fill="url(#aura)"/>
 <path d="M360 83v6C360 104 177 92 177 113M360 89C360 104 549 92 549 113" stroke="#7299ae" fill="none" stroke-width="2"/>
 <path d="M360 135V330" stroke="#426176" stroke-dasharray="4 5" />
 <circle cx="360" cy="232" r="22" fill="#163c53" stroke="#41607a"/>`;
 s+=label(360,238,'OR',15,'#d0e1eb',600)+label(177,139,'Singleplex PCR',22,'#dbe8f4',600)+label(549,139,'TrimGen GP06',22,'#85f3db',600)
 +label(177,165,'One target per tube',18,'#bdd0df')+label(549,165,'Five targets together',18,'#bdd0df');
 s+=label(177,320,'5 tubes',28,'#fff',650)+label(549,320,'1 detection tube',28,'#7ef5dc',650);
 s+='<path d="M26 344H694" stroke="#3c5c70"/>';
 for(let i=0;i<5;i++){
 const x=82+139*i;
 s+=point(x-38,373,5.5,palette[i])+label(x+6,380,targets[i],21,palette[i],600)+label(x+6,405,codons[i],18,'#c1d9e5');
 }
 return s;
}
function tubeLayer(time){
 let s='',dots='';
 const one=ease((time-2.4)/.65);
 s+=tube(549,186,.79,'#42f0c7',.17+.64*one);
 for(let i=0;i<5;i++){
 const c=palette[i],end=49+64*i,p=ease((time-.28-i*.065)/1.21),q=ease((time-1.65-i*.065)/1.15);
 s+=tube(end,214,.49,c,.15+.8*p);
 const x1=177+(end-177)*p,y1=177+64*p,x2=549+(i-2)*10.5*q,y2=178+(49+(i%2)*12)*q;
 s+=`<path d="M177 178L${end} 209" stroke="${c}" stroke-opacity=".42" stroke-dasharray="3 4" fill="none"/>`;
 for(const [x,y,t] of [[x1,y1,p],[x2,y2,q]]){
 if(t>0)dots+=point(x,y,9,c,.18)+`<circle cx="${round(x)}" cy="${round(y)}" r="4.7" fill="${c}" stroke="white" stroke-width=".8"/>`;
 }
 }
 return s+dots+reserve(time);
}
function graphic(kind,t){
 const isSample=kind==='sample',h=isSample?628:610;
 return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 720 ${h}" width="720" height="${h}" font-family="Arial,sans-serif" role="img" aria-label="${isSample?'A biopsy closer to the edge of a tumor can contain fewer tumor cells than a central sample. As the needle moves outward, the simulated Sanger variant peak fades into background while the STA peak remains distinct.':'One specimen compared across two alternative formats. Five separate detection tubes or one GP06 detection tube. Colored dots represent targets. In an illustrative equal-input example, four of five portions remain after the multiplex test.'}">${isSample?tissueField():tubeBase()}<g data-movable="">${isSample?biopsyLayer(t):tubeLayer(t)}</g></svg>`;
}
export {graphic,biopsyLayer,tubeLayer};
