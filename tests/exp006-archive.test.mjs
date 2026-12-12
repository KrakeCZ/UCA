import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compare} from '../lab/exp006.mjs';
test('archived EXP-006 results reproduce from original parameters',()=>{
 const archive=JSON.parse(readFileSync(new URL('../research/exp006-results.json',import.meta.url),'utf8'));
 assert.equal(archive.length,3);
 function near(a,b,path=''){
  if(typeof a==='number'){assert.equal(typeof b,'number',path);assert.ok(Math.abs(a-b)<=1e-10*Math.max(1,Math.abs(a),Math.abs(b)),path);return}
  if(a&&typeof a==='object'){assert.deepEqual(Object.keys(a),Object.keys(b),path);for(const k of Object.keys(a))near(a[k],b[k],path+'/'+k);return}
  assert.equal(a,b,path);
 }
 for(const [i,scenario] of ['grid','offgrid','shift'].entries())near(archive[i],compare({budget:20,scale:.15,seed:42,scenario},256),scenario);
});
