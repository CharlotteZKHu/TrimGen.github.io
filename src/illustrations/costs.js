// One singleplex detection setup per target versus a single GP06 detection tube.
// Monetary results stay unrounded until display. The gross scenario does not
// assume a GP06 price. Additional costs can be entered for either workflow.
const defaults={samples:1000,mix:0.568,tube:0.064,wage:30.26,seconds:15,usable:32,extraPCR:0,extraGP:0};
function estimate({samples,mix,tube,wage,seconds,kit,usable,gpSeconds,extraPCR,extraGP}){
  const fewer=samples*4;
  const hours=fewer*seconds/3600;
  const components=[fewer*mix,hours*wage,fewer*tube];
  const gross=components.reduce((a,b)=>a+b,0);
  const pcrUnit=5*(mix+tube+seconds*wage/3600)+extraPCR;
  const gpUnit=kit==null||gpSeconds==null?null:kit/usable+tube+gpSeconds*wage/3600+extraGP;
  return {fewer,hours,components,gross,pcrTotal:samples*pcrUnit,
    gpTotal:gpUnit===null?null:samples*gpUnit,
    difference:gpUnit===null?null:samples*(pcrUnit-gpUnit)};
}
const usd=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
const dollars=x=>usd.format(x);
const integer=x=>x.toLocaleString('en-US');
function duration(h){
  const value=h>=1?h:h>=1/60?h*60:h*3600;
  const suffix=h>=1?'h':h>=1/60?'min':'sec';
  return value.toLocaleString('en-US',{maximumFractionDigits:1})+' '+suffix;
}
export {defaults,estimate,dollars,integer,duration};
