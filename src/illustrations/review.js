const reduce=matchMedia('(prefers-reduced-motion: reduce)');
for(const figure of document.querySelectorAll('[data-scene]')){
  const sample=figure.dataset.scene==='sample';
  const paint=sample?biopsyLayer:tubeLayer;
  const slider=figure.querySelector('input');
  const part=figure.querySelector('[data-movable]');
  const replay=figure.querySelector('[data-replay]');
  let frame=0,started=false;
  function setScene(t,update=true){
    part.innerHTML=paint(t);
    if(slider){
      if(update)slider.value=String(Math.round(100*clamp((t-1.55)/2.45)));
      slider.setAttribute('aria-valuetext',t<=1.55?'Tumor center':t>=4?'Tumor edge':'Between center and edge');
    }
  }
  function play(){
    started=true;
    cancelAnimationFrame(frame);
    const start=performance.now();
    let prev=-100;
    function step(now){
      const t=(now-start)/(sample?1350:1150);
      if(now-prev>=33 || t>=4.05){
        setScene(t);
        prev=now;
      }
      if(t<4.05)frame=requestAnimationFrame(step);
    }
    setScene(0);
    frame=requestAnimationFrame(step);
  }
  replay.addEventListener('click',play);
  slider?.addEventListener('input',()=>{
    started=true;
    cancelAnimationFrame(frame);
    setScene(1.55+Number(slider.value)*.0245,false);
  });
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){
        if(entry.intersectionRatio>=.56&&!started&&!reduce.matches)play();
      }else{
        cancelAnimationFrame(frame);
        started=false;
        setScene(4.2);
      }
    },{threshold:[0,.56]});
    observer.observe(figure);
  }
}
const batch=document.querySelector('[data-batch]');
const price=batch.querySelector('[data-price]');
const fmt=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
let patients=10;
function cost(){
  const v=price.valueAsNumber;
  const valid=price.validity.valid&&Number.isFinite(v)&&v>=0&&Number.isFinite(v*5*patients);
  batch.querySelector('[data-cost]').textContent=valid?fmt.format(4*patients*v)+(v?' less in tube costs':' cost difference'):'';
  batch.querySelector('[data-breakdown]').textContent=valid?'Singleplex model '+fmt.format(5*patients*v)+'  ·  GP06 '+fmt.format(patients*v):price.value||price.validity.badInput?'Enter a valid, nonnegative price.':'Enter your lab’s price to compare costs.';
}
function update(){
  for(const b of batch.querySelectorAll('[data-n]'))b.setAttribute('aria-pressed',String(Number(b.dataset.n)===patients));
  batch.querySelectorAll('[data-total]').forEach((node,i)=>{
    const count=i?1:5;
    node.textContent=count*patients+(count*patients===1?' tube':' tubes');
    node.nextElementSibling.innerHTML=('<span>'+'<i></i>'.repeat(count)+'</span>').repeat(patients);
  });
  batch.querySelector('[data-saved]').textContent=(4*patients)+' fewer detection tubes';
  cost();
}
batch.querySelectorAll('[data-n]').forEach(b=>b.addEventListener('click',()=>{patients=Number(b.dataset.n);update()}));
price.addEventListener('input',cost);
batch.querySelector('[data-reset]').addEventListener('click',()=>{price.value=price.defaultValue;cost()});
update();
