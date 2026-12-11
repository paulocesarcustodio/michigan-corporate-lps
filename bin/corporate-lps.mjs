#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { applicationImports } from '../scripts/imports.mjs';
import { createHash, randomUUID } from 'node:crypto';
import { catalog, root, packageName, core, publicId, closure, exactStack, resolveId, externals, resolveAssets } from '../scripts/catalog.mjs';

const manifest=JSON.parse(fs.readFileSync(path.join(root,'package.json')));
const app=process.cwd();
const hash=data=>createHash('sha256').update(data).digest('hex');
const relativeImport=(dir,target)=>{
  const rel=path.relative(dir,target).split(path.sep).join('/');
  return rel.startsWith('.')?rel:'./'+rel;
};
function stackFor(id) {
  if(core[id]){
    const versions={react:manifest.peerDependencies.react,'react-dom':manifest.peerDependencies['react-dom']};
    if(['navbar','testimonials','testimonial-modal','stage-transition','professor/three-cs-diagram'].includes(id))versions.motion=manifest.dependencies.motion;
    if(id==='smooth-scroll')versions.lenis=manifest.dependencies.lenis;
    return versions;
  }
  const key=resolveId(id),profile=key.split('/')[0],versions=catalog.profiles[profile].versions;
  if(key.startsWith('professor/static/'))return {};
  const stack=exactStack(key);
  // Include the style entry's imports and the correct compiler for that route.
  const cssDeps=profile==='professor'?['tailwindcss','@tailwindcss/postcss','shadcn','tw-animate-css','lenis']:profile==='roi'?['tailwindcss','@tailwindcss/postcss','lenis']:['lenis'];
  for(const n of cssDeps)stack[n]=versions[n];
  if(profile==='professor'){stack.vinext=versions.vinext;stack.vite=versions.vite;}
  else stack.next=versions.next;
  return stack;
}
function lookup(id){
  if(core[id]){
    const [,symbol,...additional]=core[id];
    const css=id==='smooth-scroll'?'lenis/dist/lenis.css':packageName+'/styles.css';
    return {id,import:packageName+'/'+id,symbol,...(additional.length?{symbols:[symbol,...additional]}:{}),css,stack:stackFor(id)};
  }
  const key=resolveId(id),row=catalog.modules[key],p=key.split('/')[0],name=publicId(key);
  const sources=catalog.profiles[p];
  const result={id:name,symbols:row.exports,source:sources.repository+'/blob/'+sources.commit+'/'+sources.sourceRoot+(row.sourceFile??key.slice(p.length+1)),snapshot:row.snapshot,referenceSha256:row.sourceHash,css:packageName+'/'+p+'.css',stack:stackFor(id)};
  if(key.startsWith('professor/static/'))result.css=null;
  if(manifest.exports['./'+name])result.import=packageName+'/'+name;
  else result.compose=key;
  result.appProvided=externals(key).map(k=>({id:k,...catalog.modules[k].external}));
  return result;
}
function installed(name) {
  let dir=app;
  while(true){
    const file=path.join(dir,'node_modules',name,'package.json');
    if(fs.existsSync(file))return JSON.parse(fs.readFileSync(file)).version;
    const parent=path.dirname(dir);if(parent===dir)break;dir=parent;
  }
  // A strict node_modules layout can keep runtime dependencies beside the installed library.
  if(!Object.hasOwn(manifest.dependencies??{},name))return null;
  try{
    const appRequire=createRequire(path.join(app,'package.json'));
    const libraryRequire=createRequire(appRequire.resolve(packageName));
    let directory=path.dirname(libraryRequire.resolve(name));
    while(directory!==path.dirname(directory)){
      const file=path.join(directory,'package.json');
      if(fs.existsSync(file)){
        const metadata=JSON.parse(fs.readFileSync(file));
        if(metadata.name===name)return metadata.version;
      }
      directory=path.dirname(directory);
    }
    return null;
  }catch{return null;}
}
function verifyStack(stack) {
  const problems=[];
  for(const [name,want] of Object.entries(stack)){
    const got=installed(name);
    if(!want.split(' || ').includes(got))problems.push(name+' esperado '+want+', instalado '+(got??'nenhum'));
  }
  return problems;
}
let packageIssues;
function verifyPackage(appRequire){
  if(packageIssues)return packageIssues;
  packageIssues=[];
  const records=JSON.parse(fs.readFileSync(path.join(root,'dist/integrity.json')));
  try{
    const installedRoot=path.dirname(path.dirname(path.dirname(appRequire.resolve(packageName))));
    for(const [name,expected] of Object.entries(records)){
      const file=path.join(installedRoot,name);
      if(!fs.existsSync(file)||hash(fs.readFileSync(file))!==expected)
        packageIssues.push('Arquivo instalado divergente: '+name);
    }
  }catch{packageIssues.push('Pacote ausente ou inacessível no aplicativo.');}
  return packageIssues;
}
const configPath=path.join(app,'corporate-lps.config.json');
const config=()=>fs.existsSync(configPath)?JSON.parse(fs.readFileSync(configPath)):{};
function safeTarget(base,relative){
  const dest=path.resolve(base,relative);
  if(!dest.startsWith(base+path.sep))throw Error('Caminho fora do projeto: '+relative);
  let cursor=dest;
  while(cursor!==base){
    if(fs.lstatSync(cursor,{throwIfNoEntry:false})?.isSymbolicLink())throw Error('Destino com link simbólico: '+relative);
    cursor=path.dirname(cursor);
  }
  return dest;
}
function stableWrite(file,content){
  const same=()=>fs.readFileSync(file,'utf8')===content;
  if(fs.existsSync(file)){if(!same())throw Error('Arquivo local divergente: '+file);return;}
  fs.mkdirSync(path.dirname(file),{recursive:true});
  const tmp=file+'.'+randomUUID()+'.tmp';
  fs.writeFileSync(tmp,content,{flag:'wx'});
  try{fs.linkSync(tmp,file)}catch(error){if(error.code!=='EEXIST'||!same())throw error}finally{fs.unlinkSync(tmp)}
}
function materialize(id,conf){
  const key=resolveId(id),profile=key.split('/')[0];
  const destFolder='corporate-lps';
  const files=new Map();
  for(const member of closure(key)){
    const row=catalog.modules[member];
    const file=safeTarget(app,path.join(destFolder,member));
    if(row.external){
      const binding=conf.bindings?.[member];
      if(!binding)throw Error('Falta a implementação da aplicação para '+member+' ('+row.external.provider+'). Consulte info e configure bindings em corporate-lps.config.json.');
      const actual=safeTarget(app,binding);
      if(actual.startsWith(path.join(app,destFolder)+path.sep))throw Error('O vínculo deve apontar para o original na aplicação: '+member);
      if(!fs.statSync(actual).isFile())throw Error('Vínculo inválido: '+binding);
      // The host module keeps its own imports, styles and provider terms.
      if(!row.external.provider.includes('campanha') && hash(fs.readFileSync(actual))!==row.sourceHash)throw Error('Implementação diferente da referência aprovada: '+binding);
      let styleImport='';
      if(row.external.styles){
        const styleBinding=conf.bindingStyles?.[member];
        if(!styleBinding)throw Error('Informe bindingStyles para '+member+': '+row.external.styles);
        const stylesheet=safeTarget(app,styleBinding);
        if(!fs.statSync(stylesheet).isFile()||!stylesheet.endsWith('.css'))throw Error('CSS da aplicação inválido: '+styleBinding);
        if(row.external.styleHash && hash(fs.readFileSync(stylesheet))!==row.external.styleHash)
          throw Error('CSS diferente da referência aprovada: '+row.external.styles);
        styleImport='import '+JSON.stringify(relativeImport(path.dirname(file),stylesheet))+';\n';
      }
      const spec=JSON.stringify(relativeImport(path.dirname(file),actual).replace(/\.(tsx?|jsx?)$/,''));
      if(member.endsWith('.css'))files.set(file,'@import '+JSON.stringify(relativeImport(path.dirname(file),actual))+';\n');
      else files.set(file,styleImport+(row.exports.includes('default')?'export { default } from '+spec+';\n':'')+'export * from '+spec+';\n');
    }else{
      const content=fs.readFileSync(path.join(root,'registry',member),'utf8');
      if(hash(content)!==row.hash)throw Error('Fonte publicada divergente: '+member);
      const origin=conf.assetOrigins?.[profile]??catalog.profiles[profile].imageOrigin;
      const url=new URL(origin);
      if(url.protocol!=='https:'||url.username||url.password||url.search||url.hash)throw Error('Use uma origem HTTPS de mídia: '+profile);
      const base=url.href.replace(/\/$/,'');
      files.set(file,resolveAssets(content,profile,base));
    }
  }
  return files;
}
function receipt(id){return safeTarget(app,'corporate-lps/.receipts/'+encodeURIComponent(resolveId(id))+'.json')}
function compose(id){
  const files=materialize(id,config());
  const state=JSON.stringify({version:catalog.version,item:resolveId(id)},null,2)+'\n';
  files.set(receipt(id),state);
  // Preflight the entire graph. Receipts are installed last, and a retry reuses identical files.
  for(const [file,content] of files){
    if(fs.existsSync(file)&&fs.readFileSync(file,'utf8')!==content)throw Error('Conflito com arquivo existente: '+file);
  }
  for(const [file,content] of files)stableWrite(file,content);
  console.log('Instalado em corporate-lps/'+resolveId(id));
  const css=lookup(id).css;
  if(css)console.log('CSS da rota: '+css);
}
function verify(id,entries){
  const item=lookup(id),issues=verifyStack(item.stack);
  if(!entries.length)throw Error('Indique a rota e o layout que carregam a peça e o CSS: verify <peça> <rota> [layout].');
  const appRequire=createRequire(path.join(app,'package.json'));
  const load=createRequire(import.meta.url);
  const result=applicationImports(load('typescript'),entries,app);
  issues.push(...verifyPackage(appRequire));
  if(installed(packageName)!==catalog.version)issues.push('Instale a versão '+catalog.version+' de '+packageName+' no aplicativo.');
  const usedPackage=item.import&&result.imports.has(item.import);
  const usedSource=!core[id]&&result.visited.has(path.join(app,'corporate-lps',resolveId(id)));
  if(usedPackage){
    try {
      const installedFile=appRequire.resolve(item.import);
      const shippedFile=path.resolve(root,manifest.exports['./'+item.id]);
      if(hash(fs.readFileSync(installedFile))!==hash(fs.readFileSync(shippedFile)))issues.push('Implementação instalada diferente da versão da biblioteca');
    }catch{issues.push('O import não resolve para a biblioteca instalada');}
  }
  if(!usedPackage&&!usedSource)issues.push('A rota não importa a peça canônica '+id);
  if(usedSource){
    for(const [file,expected] of materialize(id,config()))if(!fs.existsSync(file)||fs.readFileSync(file,'utf8')!==expected)issues.push('Fonte alterada ou ausente: '+path.relative(app,file));
    if(!fs.existsSync(receipt(id)))issues.push('Instalação sem recibo do catálogo');
  }
  const profileSuppliesCss=item.css==='lenis/dist/lenis.css' &&
    Object.keys(catalog.profiles).some(profile=>result.imports.has(packageName+'/'+profile+'.css'));
  if(item.css&&!result.imports.has(item.css)&&!profileSuppliesCss)issues.push('CSS canônico ausente: '+item.css);
  if(issues.length)throw Error(issues.join('\n'));
  console.log('Import, CSS e versões conferidos: '+id);
}
function check(){
  const pages=config().pages;
  if(!Array.isArray(pages)||!pages.length)throw Error('Cadastre as rotas em pages no corporate-lps.config.json.');
  for(const page of pages){
    if(!Array.isArray(page.entries)||!page.entries.length||!Array.isArray(page.items)||!page.items.length)
      throw Error('Cada rota precisa de entries e items com pelo menos um valor.');
    for(const item of page.items)verify(item,page.entries);
  }
}
try {
  const [cmd,id,...entries]=process.argv.slice(2);
  if(cmd==='list'){
    for(const key of Object.keys(core))console.log(key+' · pacote');
    for(const [key,row] of Object.entries(catalog.modules)){
      if(!key.includes('/components/')&&!key.endsWith('.html'))continue;
      const name=publicId(key);
      console.log(name+' · '+(manifest.exports['./'+name]?'pacote':row.external?'fornecedor na aplicação':'composição'));
    }
  }else if(cmd==='info'&&id)console.log(JSON.stringify(lookup(id),null,2));
  else if(cmd==='compose'&&id)compose(id);
  else if(cmd==='verify'&&id)verify(id,entries);
  else if(cmd==='check')check();
  else throw Error('Use corporate-lps list | info <peça> | compose <peça> | verify <peça> <rota> [layout] | check.');
}catch(error){console.error(error.message);process.exitCode=1}
