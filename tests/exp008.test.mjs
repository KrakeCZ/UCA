import test from 'node:test';import assert from 'node:assert/strict';import {graph,cka,benchmark} from '../lab/exp008.mjs';
test('equal degree and no self loops',()=>{for(const kind of ['ring','modular','null']){const g=graph(kind);assert.equal(g.length,24);const d=Array(24).fill(0);g.forEach((v,i)=>{assert.equal(new Set(v).size,4);assert.ok(!v.includes(i));v.forEach(j=>d[j]++)});assert.ok(d.every(x=>x===4))}});
test('alignment identity',()=>{const x=[[1,2],[3,4],[5,1]];assert.ok(Math.abs(cka(x,x)-1)<1e-12)});
test('finite deterministic benchmark',()=>{const r=benchmark(42,2);assert.deepEqual(r,benchmark(42,2));for(const m of Object.values(r.models))assert.ok([...m.nmse,...m.ablated].every(x=>Number.isFinite(x)&&x>=0));assert.throws(()=>benchmark(42,0))});
