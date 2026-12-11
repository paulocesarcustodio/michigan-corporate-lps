import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { applicationImports } from '../scripts/imports.mjs';
import { root,packageName } from '../scripts/catalog.mjs';

const ts = createRequire(import.meta.url)('typescript');
function app(t) {
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'corporate-lps-test-'));
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
  return {dir, write(name,content){
    const target=path.join(dir,name);
    fs.mkdirSync(path.dirname(target),{recursive:true});
    fs.writeFileSync(target,content);
  }};
}
function run(dir,...argv){
  const output=path.join(dir,'cli.stdout');
  const errors=path.join(dir,'cli.stderr');
  const out=fs.openSync(output,'w');
  const err=fs.openSync(errors,'w');
  try{
    const result=spawnSync(process.execPath,[path.join(root,'bin/corporate-lps.mjs'),...argv],{cwd:dir,stdio:['ignore',out,err]});
    if(result.error)throw result.error;
    return {status:result.status,stdout:fs.readFileSync(output,'utf8'),stderr:fs.readFileSync(errors,'utf8')};
  }finally{fs.closeSync(out);fs.closeSync(err);}
}

test('imports follow the selected re-export and ignore unused, type-only and comment references', t=>{
  const {dir,write}=app(t);
  write('app/page.tsx',`import { Nav } from '@/parts';
import type { Action } from '@michigan/corporate-lps/action';
import { Divider } from '@michigan/corporate-lps/divider';
// import { ClientLogos } from '@michigan/corporate-lps/client-logos';
export default function Page(){return <Nav/>}`);
  write('src/parts.tsx',`export { Navbar as Nav } from '@michigan/corporate-lps/navbar'; export { MichiganFooter } from '@michigan/corporate-lps/footer';`);
  write('app/layout.jsx',`import "./globals.css"; export default function Layout({children}){return children}`);
  write('app/globals.css',`@import "@michigan/corporate-lps/styles.css";`);
  const {imports}=applicationImports(ts,['app/page.tsx','app/layout.jsx'],dir);
  assert.ok(imports.has(packageName+'/styles.css'));
  assert.ok(imports.has(packageName+'/navbar'));
  for(const name of ['footer','action','divider','client-logos']) assert.ok(!imports.has(packageName+'/'+name));
});

test('barrel and namespace imports identify the actual public symbol',t=>{
  const {dir,write}=app(t);
  write('page.jsx',`import { VideoTestimonialModal as Modal } from '@michigan/corporate-lps'; import * as Kit from '@michigan/corporate-lps'; export default function Page(){return <><Modal item={null} onClose={()=>{}}/><Kit.Divider/></>}`);
  const {imports}=applicationImports(ts,['page.jsx'],dir);
  assert.ok(imports.has(packageName+'/testimonial-modal'));
  assert.ok(imports.has(packageName+'/divider'));
  assert.ok(!imports.has(packageName+'/navbar'));
});

test('a local lookalike fails check, while a genuine import and its stylesheet pass',t=>{
  const {dir,write}=app(t);
  write('package.json','{"private":true}');
  for(const dep of ['react','react-dom'])write('node_modules/'+dep+'/package.json','{"version":"19.3.0"}');
  fs.mkdirSync(path.join(dir,'node_modules/@michigan'),{recursive:true});
  fs.symlinkSync(root,path.join(dir,'node_modules/@michigan/corporate-lps'),'dir');
  write('corporate-lps.config.json',JSON.stringify({pages:[{entries:['page.jsx'],items:['action']}]}));
  write('page.jsx',`import '@michigan/corporate-lps/styles.css'; const Action=()=> <button/>; export default function Page(){return <Action/>}`);
  assert.match(run(dir,'check').stderr,/não importa a peça canônica/);
  write('page.jsx',`import { Action } from '@michigan/corporate-lps/action'; export default function Page(){return <Action>Contato</Action>}`);
  assert.match(run(dir,'check').stderr,/CSS canônico ausente/);
  write('page.jsx',`import '@michigan/corporate-lps/styles.css'; import { Action } from '@michigan/corporate-lps/action'; export default function Page(){return <Action>Contato</Action>}`);
  const result=run(dir,'check');assert.equal(result.status,0,result.stderr);
  write('node_modules/react/package.json','{"version":"18.0.0"}');
  assert.match(run(dir,'check').stderr,/react esperado/);
});

test('native 3Cs composes reproducibly, resolves images and protects local edits',t=>{
  const {dir}=app(t);
  const id='professor/static/3Cs';
  const target=path.join(dir,'corporate-lps/professor/static/3Cs.html');
  const first=run(dir,'compose',id);assert.equal(first.status,0,first.stderr);
  const html=fs.readFileSync(target,'utf8');
  assert.ok(html.includes('.public.blob.vercel-storage.com/corporate-lps/'));
  assert.ok(html.includes('--corporate-section-navy'));
  assert.deepEqual(JSON.parse(run(dir,'info',id).stdout).stack,{});
  assert.equal(run(dir,'compose',id).status,0);
  fs.appendFileSync(target,'<!-- local change -->');
  assert.match(run(dir,'compose',id).stderr,/Conflito/);
  assert.ok(fs.readFileSync(target,'utf8').endsWith('<!-- local change -->'));
});

test('a composition requiring the gallery fails before creating partial files',t=>{
  const {dir,write}=app(t);
  const id='webinar/VideoTestimonials';
  assert.match(run(dir,'compose',id).stderr,/Falta a implementação.*TestimonialAccordion/);
  assert.equal(fs.existsSync(path.join(dir,'corporate-lps')),false);
  write('components/gallery.jsx','export default function Gallery() {}');
  write('corporate-lps.config.json',JSON.stringify({bindings:{'webinar/components/reactbits/TestimonialAccordion.jsx':'components/gallery.jsx'}}));
  assert.match(run(dir,'compose',id).stderr,/diferente da referência/);
});
