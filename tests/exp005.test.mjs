import test from 'node:test';
import assert from 'node:assert/strict';
import {predict,experiment} from '../lab/exp005.mjs';
const config={tau:15,b:.3,stop:40,sigma:.15,seed:42};
test('passive observation cannot distinguish the mechanisms',()=>{
 const r=experiment(config,32);
 assert.deepEqual(r.passive.external,r.passive.internal);
 assert.equal(r.passive.distanceSquared,0);
 assert.equal(r.passive.accuracy,.5);
 assert.equal(r.passive.expectedAccuracy,.5);
 assert.equal(r.passive.klNats,0);
});
test('intervention is continuous and separates predictions',()=>{
 for(const t of [0,20,40])assert.equal(predict(t,'external',config,true),predict(t,'internal',config,true));
 assert.ok(predict(100,'external',config,true)<predict(100,'internal',config,true));
});
test('reference result, analytic accuracy and Monte Carlo reproducibility',()=>{
 const r=experiment(config);
 assert.deepEqual(r,experiment(config));
 assert.equal(r.intervention.trials,1024);
 assert.equal(r.intervention.accuracy,.9873046875);
 assert.ok(Math.abs(r.intervention.expectedAccuracy-.9807884441252207)<1e-10);
 assert.ok(Math.abs(r.intervention.klNats-8.572374053925792)<1e-10);
 assert.ok(Math.abs(r.intervention.accuracy-r.intervention.expectedAccuracy)<.04);
});
test('zero maintained input or late intervention gives no discrimination',()=>{
 for(const c of [{...config,b:0},{...config,stop:100}]){
 const r=experiment(c,8);assert.equal(r.intervention.accuracy,.5);assert.equal(r.intervention.expectedAccuracy,.5);
 }
});
test('noiseless distinguishable models give perfect classification',()=>{
 const r=experiment({...config,sigma:0},8);
 assert.equal(r.intervention.accuracy,1);
 assert.equal(r.intervention.expectedAccuracy,1);
 assert.equal(r.intervention.klNats,null);
});
test('invalid inputs rejected',()=>{
 for(const c of [{...config,tau:0},{...config,b:2},{...config,sigma:-1},{...config,stop:101},{...config,seed:.5},{...config,tau:NaN}])assert.throws(()=>experiment(c));
 assert.throws(()=>experiment(config,0));assert.throws(()=>experiment(config,2049));
});
