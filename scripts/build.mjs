import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { root, core, catalog, publicId, externals, resolveAssets } from './catalog.mjs';
const require = createRequire(import.meta.url);
const ts = require('typescript');
const digest = value => createHash('sha256').update(value).digest('hex');
const integrity = {};
const write = (rel, text) => {
  const target = path.join(root, rel);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, text);
  if(rel.startsWith('dist/')) integrity[rel]=digest(text);
};
function toJs(file) { return file.replace(/\.(tsx?|jsx?|mjs|json)$/, '.js'); }
function compile(source, file) {
  const { outputText, diagnostics } = ts.transpileModule(source, {
    fileName: file, reportDiagnostics: true,
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, isolatedModules:true },
  });
  if (diagnostics?.some(d=>d.category===ts.DiagnosticCategory.Error)) throw Error('Falha ao compilar '+file);
  return outputText;
}
function esmImports(source, from, targets) {
  return source.replace(/(["'])(\.\.?\/[^"'\n]+)\1/g, (original, quote, spec) => {
    const [bare, query] = spec.split('?');
    const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(from), bare));
    const match = targets.find(t=>t===resolved || toJs(t)===resolved || t.replace(/\.(jsx?|tsx?|mjs)$/,'')===resolved || t.replace(/\/index\.(jsx?|tsx?)$/,'')===resolved);
    if(!match) return original;
    let rel = path.posix.relative(path.posix.dirname(from), toJs(match));
    if(!rel.startsWith('.'))rel='./'+rel;
    return quote+rel+(query?'?'+query:'')+quote;
  });
}
const manifestPath = path.join(root,'package.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath));
const exportsMap = { '.':'./dist/shared/index.js','./styles.css':'./src/styles.css','./catalog':'./catalog.json','./assets':'./assets/catalog.json' };
const srcDir=path.join(root,'src');
const shared=fs.readdirSync(srcDir).filter(f=>/\.[jt]sx?$/.test(f));
for(const f of shared){
  write('dist/shared/'+toJs(f), compile(esmImports(fs.readFileSync(path.join(srcDir,f),'utf8'), f, shared),f));
}
for(const [id,[file]] of Object.entries(core))exportsMap['./'+id]='./dist/shared/'+toJs(file);
for(const file of fs.readdirSync(path.join(srcDir,'types'))){
  write('dist/shared/'+file,fs.readFileSync(path.join(srcDir,'types',file)));
}
for(const [id,row] of Object.entries(catalog.modules)){
  if(row.external)continue;
  const raw=fs.readFileSync(path.join(root,'registry',id),'utf8');
  if(digest(raw)!==row.hash)throw Error('Hash divergente: '+id);
  if(externals(id).length || id.endsWith('.html'))continue;
  const profile=id.split('/')[0];
  const text=resolveAssets(raw,profile);
  const js=id.endsWith('.json')?'export default '+text.trim()+';\n':id.endsWith('.css')?text:compile(esmImports(text,id,row.imports),id);
  const output='dist/'+toJs(id);
  write(output,js);
  if(id.includes('/components/') && !id.endsWith('.css'))exportsMap['./'+publicId(id)]='./'+output;
}
for(const [profile,info] of Object.entries(catalog.profiles)){
  const imports=[];
  imports.push('@import "lenis/dist/lenis.css";');
  for(const {file,hash} of info.styles){
    const css=fs.readFileSync(path.join(root,'registry',profile,file),'utf8');
    if(digest(css)!==hash)throw Error('Hash CSS divergente: '+profile+'/'+file);
    const transformed=resolveAssets(css,profile);
    // Keep individual stylesheets so that CSS imports and Tailwind directives remain in their original cascade.
    let payload = transformed.replace(/^@source\s+[^;]+;/gm,'');
    if(file==='app/globals.css'||file.endsWith('/bklit.css')){
      let rel=path.posix.relative(path.posix.dirname('dist/themes/'+profile+'/'+file),'registry/'+profile+'/components');
      payload+='\n@source "'+rel+'";\n';
    }
    write('dist/themes/'+profile+'/'+file,payload);
    imports.push('@import "./'+profile+'/'+file+'";');
  }
  write('dist/themes/'+profile+'.css', imports.join('\n')+'\n');
  exportsMap['./'+profile+'.css']='./dist/themes/'+profile+'.css';
}
manifest.exports=exportsMap;
for(const file of ['src/styles.css',...fs.readdirSync(path.join(srcDir,'fonts')).map(name=>'src/fonts/'+name)]){
  integrity[file]=digest(fs.readFileSync(path.join(root,file)));
}
write('dist/integrity.json',JSON.stringify(integrity,null,2)+'\n');
write('package.json',JSON.stringify(manifest,null,2)+'\n');
console.log(Object.keys(exportsMap).length+' entradas do pacote.');
