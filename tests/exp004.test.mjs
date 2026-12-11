import test from 'node:test';
import assert from 'node:assert/strict';
import {response,fit,run,ensemble} from '../lab/exp004.mjs';
test('recover noiseless generating families',()=>{for(const kind of ['single','mixture','plateau']){const r=run({kind,window:'wide',sigma:0,seed:42});assert.ok(r.models[kind].testLoss<1e-20);assert.ok(r.train.every(d=>d.t<r.test[0].t));for(const m of Object.values(r.models))assert.ok(m.w>=0&&m.w<=1)}});
test('determinism',()=>{const c={kind:'mixture',window:'early',sigma:.03,seed:42};assert.deepEqual(run(c),run(c));assert.deepEqual(ensemble(c,4),ensemble(c,4))});
test('response endpoints',()=>{assert.equal(response(0,{kind:'mixture',tau1:3,tau2:48,w:.7}),1);assert.ok(Math.abs(response(10000,{kind:'plateau',tau1:3,tau2:3,w:.7})-.3)<1e-12)});
test('reject invalid data',()=>{assert.throws(()=>fit([]));assert.throws(()=>run({sigma:-1}));assert.throws(()=>ensemble({},0))});
