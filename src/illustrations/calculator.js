const panel=document.querySelector('[data-budget]');
const find=selector=>panel.querySelector(selector);
const numberFields=[...panel.querySelectorAll('input[type=number]')];
const range=find('[type=range]');
const volume=find('[name=samples]');
const setText=(key,text)=>{find('[data-out="'+key+'"]').textContent=text};
const presets=[...panel.querySelectorAll('[data-volume]')];
function render(){
 const v={};
 let invalid=false,invalidQuote=false;
 for(const field of numberFields){
   const bad=!field.validity.valid || !Number.isFinite(field.valueAsNumber);
   if(bad){
     if(field.closest('[data-quote]')) invalidQuote=true;
     else invalid=true;
   }
   field.setAttribute('aria-invalid',String(bad&&(field.value!==''||field.validity.badInput||!['kit','gpSeconds'].includes(field.name))));
   v[field.name]=bad?null:field.valueAsNumber;
 }
 if(v.samples!==null)range.value=String(v.samples);
 const fill=100*(range.valueAsNumber-1)/(Number(range.max)-1);
 range.style.setProperty('--fill',fill+'%');
 for(const button of presets)button.setAttribute('aria-pressed',String(Number(button.dataset.volume)===v.samples));
 const r=invalid?null:estimate(v);
 find('[data-error]').hidden=!invalid;
 setText('single',r?integer(v.samples*5):'—');
 setText('multi',r?integer(v.samples):'—');
 setText('gross',r?dollars(r.gross):'—');
 setText('count',r?integer(r.fewer):'—');
 setText('time',r?duration(r.hours):'—');
 panel.querySelectorAll('[data-part]').forEach((el,i)=>{
   const amount=r?.components[i];
   el.textContent=r?dollars(amount):'—';
   find('[data-segment="'+i+'"]').style.width=(r?.gross?100*amount/r.gross:0)+'%';
 });
 const quoted=r&&!invalidQuote&&r.difference!==null;
 find('[data-note]').hidden=Boolean(quoted);
 find('[data-results]').hidden=!quoted;
 if(quoted){
   const delta=Math.abs(r.difference);
   setText('pcr',dollars(r.pcrTotal));
   setText('gp',dollars(r.gpTotal));
   const equal=delta<.005;
   setText('net',equal?'Modeled costs are equal to the nearest cent.':'GP06 costs '+dollars(delta)+(r.difference>0?' less':' more')+' per year in this scenario.');
   find('[data-results]').classList.toggle('higher',!equal&&r.difference<0);
 }
}
panel.addEventListener('input',event=>{
 if(event.target===range)volume.value=range.value;
 render();
});
for(const b of presets)b.addEventListener('click',()=>{volume.value=b.dataset.volume;render()});
find('[data-reset]').addEventListener('click',()=>{
 for(const field of numberFields)field.value=field.defaultValue;
 render();
});
render();
