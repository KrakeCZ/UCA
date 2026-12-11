import test from 'node:test';
import assert from 'node:assert/strict';
import {theory,riskAt,run,ensemble} from '../lab/exp003.mjs';
test('unit invariance',()=>{const a=theory(.2,1,1),b=theory(200,1000,1);assert.ok(Math.abs(a.rho-b.rho)<1e-12);assert.ok(Math.abs(a.alpha-b.alpha)<1e-12)});
test('perfect observation needs no historical memory',()=>{const t=theory(.2,1,0);assert.equal(t.alpha,1);assert.equal(t.rho,0);assert.ok(Math.abs(riskAt(t.a,0,1).risk-t.Q)<1e-12)});
test('Kalman reference equals stationary analytic optimum',()=>{for(const h of [.01,.02,.2,1,2,10])for(const noise of [0,.01,1,9,100]){const t=theory(h,1,noise),r=riskAt(t.a,noise,t.alpha);assert.ok(Math.abs(r.risk-t.P)<1e-10);for(const alpha of [.001,.01,.1,.5,1])assert.ok(r.risk<=riskAt(t.a,noise,alpha).risk+1e-10)}});
test('determinism and finite losses',()=>{const c={dt:.2,environment:1,noise:1,n:256,seed:42},a=run(c);assert.deepEqual(a,run(c));for(const v of Object.values(a.test))assert.ok(Number.isFinite(v));assert.ok(a.test.current>=0&&a.test.memory>=0&&a.test.oracle>=0)});
test('ensemble bounds and repeatability',()=>{const c={dt:.2,environment:1,noise:1,n:256,seed:42},a=ensemble(c,4);assert.deepEqual(a,ensemble(c,4));assert.equal(a.results.length,4);assert.ok(a.winRate>=0&&a.winRate<=1)});
test('invalid inputs',()=>{assert.throws(()=>theory(0,1,1));assert.throws(()=>theory(.2,1,-1));assert.throws(()=>run({dt:.2,environment:1,noise:1,n:10,seed:42}));assert.throws(()=>riskAt(1,1,.5))});
