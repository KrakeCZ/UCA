import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
const root=new URL('../',import.meta.url);
export function gitBlobHash(bytes){return createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex')}
export function verifyRegistry(rootURL=root){
 const read=p=>readFileSync(new URL(p,rootURL));
 const rows=read('research/datasets/registry.jsonl').toString('utf8').trim().split(/\r?\n/).map(x=>JSON.parse(x));
 const ids=new Set(),allowed=['analyzed-local','analyzed-derived-only','registered-not-downloaded'];
 const localPath=p=>typeof p==='string'&&p.startsWith('research/')&&!p.split('/').includes('..')&&!p.includes('\\');
 for(const d of rows){assert.match(d.id,/^[a-z0-9-]+$/);assert.ok(!ids.has(d.id),d.id);ids.add(d.id);for(const k of ['title','domain','notes'])assert.equal(typeof d[k],'string');assert.ok(Array.isArray(d.modality)&&d.modality.length&&d.modality.every(x=>typeof x==='string'));assert.ok(d.source&&typeof d.source.url==='string');assert.ok(d.source.revision===null||typeof d.source.revision==='string');assert.ok(d.access&&typeof d.access.mode==='string'&&(d.access.license===null||typeof d.access.license==='string'));assert.ok(allowed.includes(d.analysis_status));for(const k of ['local','upstream','outputs'])assert.ok(Array.isArray(d[k]),d.id+':'+k);for(const f of [...d.local,...d.upstream]){assert.equal(typeof f.path,'string');assert.match(f.gitBlobSha,/^[0-9a-f]{40}$/);if(f.sha256!=null)assert.match(f.sha256,/^[0-9a-f]{64}$/)}for(const f of d.local){assert.ok(localPath(f.path));assert.equal(gitBlobHash(read(f.path)),f.gitBlobSha,f.path)}for(const p of d.outputs){assert.ok(localPath(p));assert.ok(existsSync(new URL(p,rootURL)),p)}if(d.analysis_status==='registered-not-downloaded')assert.equal(d.local.length+d.upstream.length+d.outputs.length,0,d.id);else {assert.ok(d.source.revision);assert.ok(d.upstream.length&&d.outputs.length,d.id)}}
 return {datasets:rows.length,analyzed:rows.filter(x=>x.analysis_status!=='registered-not-downloaded').length};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)console.log(JSON.stringify(verifyRegistry()));
