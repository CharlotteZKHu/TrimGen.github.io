import {test} from 'node:test';
import assert from 'node:assert/strict';
import {defaults,estimate,dollars,duration} from '../src/illustrations/costs.js';
test('singleplex setup value at 1,000 samples, with no assumed quote',()=>{
 const r=estimate(defaults);
 assert.equal(r.fewer,4000);
 assert.equal(duration(r.hours),'16.7 h');
 assert.deepEqual(r.components.map(dollars),['$2,272.00','$504.33','$256.00']);
 assert.equal(dollars(r.gross),'$3,032.33');
 assert.equal(r.difference,null);
 assert.equal(estimate({...defaults,kit:32}).difference,null);
 assert.equal(estimate({...defaults,gpSeconds:40}).difference,null);
});
test('annual range and editable rates',()=>{
 for(const samples of [1,10,24,149,1500,5000,10000]){
  const r=estimate({...defaults,samples,wage:36,tube:0.1,mix:0.4,seconds:25});
  assert.equal(r.fewer,samples*4);
  assert.equal(dollars(r.gross),dollars(samples*3));
 }
 assert.equal(estimate({...defaults,wage:0,tube:0,mix:0}).gross,0);
});
test('quote accounting allows both cost directions and equal cost',()=>{
 const v={...defaults,samples:1000,seconds:0,wage:36,tube:0.1,mix:0.9,kit:32,usable:16,gpSeconds:40,extraGP:0.5,extraPCR:1};
 const r=estimate(v);
 assert.equal(r.pcrTotal,6000);
 assert.equal(r.gpTotal,3000);
 assert.equal(r.difference,3000);
 assert.equal(estimate({...v,kit:80}).difference,0);
 assert.equal(estimate({...v,kit:96}).difference,-1000);
});
