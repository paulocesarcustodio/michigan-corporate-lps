import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const catalog = JSON.parse(readFileSync(path.join(root, 'catalog.json'), 'utf8'));
export const packageName = '@michigan/corporate-lps';
export const core = {
  navbar: ['navbar.jsx', 'Navbar'], footer: ['footer.tsx', 'MichiganFooter'],
  action: ['action.jsx', 'Action'], divider: ['divider.jsx', 'Divider'],
  ending: ['ending.jsx', 'ClosingSurface'], 'client-logos': ['client-logos.jsx', 'ClientLogos'],
  testimonials: ['testimonials.jsx', 'VideoTestimonials'],
  'testimonial-modal': ['testimonial-modal.jsx', 'default'],
  'professor/three-cs-diagram': ['three-cs.js', 'ThreeCsDiagram', 'threeCsChoices'],
  'smooth-scroll': ['smooth-scroll.jsx', 'SmoothScroll', 'useLenis'],
  'stage-transition': ['stage-transition.jsx', 'StageTransition'],
  'section-reveal': ['section-reveal.jsx', 'SectionReveal'],
};
export function closure(entry) {
  const seen = new Set();
  function visit(id) {
    if (seen.has(id)) return;
    const row = catalog.modules[id];
    if (!row) throw new Error('Módulo desconhecido: '+id);
    seen.add(id);
    if (!row.external) row.imports.forEach(visit);
  }
  visit(entry);
  return [...seen];
}
export const publicId = id => id.replace('/components/','/').replace(/\.(tsx?|jsx?|mjs|html)$/,'');
export const externals = entry => closure(entry).filter(id => catalog.modules[id].external);
export function resolveId(query) {
  const matches = Object.keys(catalog.modules).filter(id => id === query || publicId(id) === query);
  if (matches.length !== 1) throw new Error('Use o identificador completo exibido por corporate-lps list: '+query);
  return matches[0];
}
export function exactStack(id) {
  const profile = id.split('/')[0];
  const {versions} = catalog.profiles[profile];
  const dependencies = new Set(['react','react-dom']);
  for (const member of closure(id)) {
    for (const name of catalog.modules[member].packages) dependencies.add(name);
  }
  return Object.fromEntries([...dependencies].sort().filter(name=>versions[name]).map(name=>[name,versions[name]]));
}

// Images use immutable Blob URLs. Font and PDF resources retain their published origin.
export function resolveAssets(source, profile, imageOverride) {
  const {assetOrigin,imageOrigin}=catalog.profiles[profile];
  return source.replace(/(["'`(])\/assets\/(fonts\/|pdf\/)?/g, (_,prefix,fonts) =>
    prefix+(fonts?assetOrigin:(imageOverride??imageOrigin))+'/assets/'+(fonts??''));
}
