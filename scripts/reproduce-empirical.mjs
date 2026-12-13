import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {gitBlobHash} from './verify-registry.mjs';
import {analyzeWhite} from '../analysis/exp009-structure.mjs';
import {overlapAnalysis} from '../analysis/exp009b-functional.mjs';
import {forecast} from '../analysis/exp010-forecast.mjs';
const read=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const [id,mode,...args]=process.argv.slice(2);
async function input(s,index){let b;if(mode==='--fetch'){const r=await fetch('https://raw.githubusercontent.com/'+s.repository+'/'+s.revision+'/'+s.path);if(!r.ok)throw Error('Source download failed '+r.status);b=Buffer.from(await r.arrayBuffer())}else if(mode==='--files'&&args[index])b=readFileSync(args[index]);else throw Error('Use --fetch or --files with pinned local inputs');assert.equal(gitBlobHash(b),s.gitBlobSha,'Upstream hash mismatch: '+s.path);return b.toString('utf8')}
function equal(a,b,path=''){if(typeof a==='number'&&typeof b==='number'){assert.ok(Math.abs(a-b)<=1e-10*Math.max(1,Math.abs(a),Math.abs(b)),path);return}if(a&&b&&typeof a==='object'&&typeof b==='object'){assert.deepEqual(Object.keys(a).sort(),Object.keys(b).sort(),path);for(const k of Object.keys(a))equal(a[k],b[k],path+'/'+k);return}assert.equal(a,b,path)}
let result,arch;
if(id==='009A'){arch=read('research/results/exp009-structure.json');result={...analyzeWhite(await input(arch.source,0),arch.config),source:arch.source}}
else if(id==='009B'){arch=read('research/results/exp009b-functional.json');result={...overlapAnalysis(await input(arch.sources[0],0),JSON.parse(await input(arch.sources[1],1)),arch.config),sources:arch.sources}}
else if(id==='010'){arch=read('research/results/exp010-forecast.json');const results=['70m','160m'].flatMap(m=>forecast(read('research/data/pythia-'+m+'-eval.json'))),macroMAE=Object.fromEntries(['last','logTrend','saturation'].map(k=>[k,results.reduce((s,r)=>s+r.metrics[k].mae,0)/results.length]));result={...arch,results,macroMAE}}
else throw Error('Use 009A --fetch, 009B --files WHITE.csv FUNCTION.json, or 010');
equal(result,arch);process.stdout.write(JSON.stringify(result,null,2)+'\n');
