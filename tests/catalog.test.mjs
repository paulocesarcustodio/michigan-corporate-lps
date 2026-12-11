import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { catalog, closure, core, externals, publicId, resolveId, root } from '../scripts/catalog.mjs';

const read = name => fs.readFileSync(path.join(root,name));
const manifest = JSON.parse(read('package.json'));
const digest = value => createHash('sha256').update(value).digest('hex');

test('every catalog node resolves its dependencies, source, public path and signature', () => {
  for (const [id,row] of Object.entries(catalog.modules)) {
    assert.equal(resolveId(publicId(id)),id);
    assert.match(row.sourceHash,/^[a-f0-9]{64}$/);
    assert.ok(['working-tree','commit'].includes(row.snapshot));
    for (const dep of row.imports) assert.ok(catalog.modules[dep],id + ' → ' + dep);
    const file = path.join(root,'registry',id);
    if (row.external) {
      assert.ok(row.external.provider);
      assert.equal(fs.existsSync(file),false,'external source published: '+id);
    } else {
      assert.equal(digest(read('registry/'+id)),row.hash,id);
    }
    const key = './'+publicId(id);
    if (manifest.exports[key]) assert.deepEqual(externals(id),[],key);
    assert.ok(closure(id).includes(id));
  }
  for (const [profile,info] of Object.entries(catalog.profiles)) {
    for (const {file,hash} of info.styles) assert.equal(digest(read('registry/'+profile+'/'+file)),hash);
  }
});

test('all package exports and generated files exist and match the manifest', () => {
  const records=JSON.parse(read('dist/integrity.json'));
  for (const [file,hash] of Object.entries(records)) assert.equal(digest(read(file)),hash,file);
  for (const [id,entry] of Object.entries(manifest.exports)) {
    assert.ok(fs.statSync(path.join(root,entry)).isFile(),id);
    if(entry.startsWith('./dist/')) assert.ok(records[entry.slice(2)],entry);
  }
  for(const id of Object.keys(core)) assert.ok(manifest.exports['./'+id],id);
});

test('existing campaign images use the shared versioned Blob, with a verified source signature', () => {
  const assets=JSON.parse(read('assets/catalog.json'));
  for (const profile of Object.keys(catalog.profiles)) {
    const seen=new Set();
    for (const file of assets[profile]) {
      assert.ok(!seen.has(file.path),file.path);
      seen.add(file.path);
      assert.ok(file.bytes>0);
      assert.match(file.sha256,/^[a-f0-9]{64}$/);
      assert.ok(file.sourceUrl.startsWith(catalog.profiles[profile].assetOrigin+'/assets/'));
      if(file.kind==='image') assert.equal(file.url,catalog.profiles[profile].imageOrigin+file.path);
    }
  }
  assert.ok(assets.existingBlob.every(media=>new URL(media.url).hostname.endsWith('.public.blob.vercel-storage.com')));
});
