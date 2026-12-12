import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url),m=JSON.parse(readFileSync(new URL('research/archive/snapshot-2026-12-12.json',root),'utf8'));
test('historical manifest has unique paths and every original path is present',()=>{assert.equal(m.files.length,m.fileCount);assert.equal(new Set(m.files.map(f=>f.path)).size,m.fileCount);for(const f of m.files){assert.match(f.gitBlobSha,/^[0-9a-f]{40}$/);assert.ok(existsSync(new URL(f.path,root)),f.path)}});
test('original research data archives are byte-identical to snapshot',()=>{for(const path of m.protectedData){const f=m.files.find(f=>f.path===path);assert.ok(f,path);const bytes=readFileSync(new URL(path,root));const hash=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');assert.equal(bytes.length,f.size,path);assert.equal(hash,f.gitBlobSha,path)}});
test('project register, origins and forecast plan are present',()=>{for(const path of ['research/PROJECT-REGISTER.md','research/archive/ORIGINS.md','research/EXP-010.md','research/archive/RECOVERY.md'])assert.ok(existsSync(new URL(path,root)),path)});
