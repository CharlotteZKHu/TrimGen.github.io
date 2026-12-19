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
