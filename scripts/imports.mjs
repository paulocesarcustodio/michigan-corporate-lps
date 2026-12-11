import fs from 'node:fs';
import path from 'node:path';
import { core, packageName } from './catalog.mjs';

const extensions = ['', '.tsx', '.ts', '.jsx', '.js', '.mjs', '/index.ts', '/index.tsx', '/index.jsx', '/index.js'];
const sharedNames = new Map(Object.entries(core).map(([id, [, symbol]]) => [symbol, id]));
sharedNames.set('VideoTestimonialModal', 'testimonial-modal');
sharedNames.delete('default');

export function applicationImports(ts, entries, cwd) {
  const visited = new Set();
  const requests = new Map();
  const imports = new Set();

  function visit(file, requested = ['*']) {
    const full = path.resolve(cwd, file);
    const previous = requests.get(full) ?? new Set();
    if (previous.has('*') || requested.every(name => previous.has(name))) return;
    requested.forEach(name => previous.add(name));
    requests.set(full, previous);
    visited.add(full);
    const source = fs.readFileSync(full, 'utf8');

    function follow(spec, names = ['*']) {
      if (spec.startsWith(packageName + '/')) {
        const item = core[spec.slice(packageName.length + 1)];
        if (item && !names.includes('*') && !names.includes(item[1])) return;
      }
      if (spec === packageName) {
        for (const name of names) {
          if (sharedNames.has(name)) imports.add(packageName + '/' + sharedNames.get(name));
        }
      }
      imports.add(spec);
      if (!spec.startsWith('.') && !spec.startsWith('@/')) return;
      const stems = spec.startsWith('@/')
        ? [path.join(cwd, 'src', spec.slice(2)), path.join(cwd, spec.slice(2))]
        : [path.resolve(path.dirname(full), spec)];
      for (const stem of stems) {
        const target = extensions.map(ext => stem + ext).find(candidate =>
          /\.(?:[cm]?[jt]sx?|css|html)$/.test(candidate) && fs.statSync(candidate, {throwIfNoEntry:false})?.isFile());
        if (target) { visit(target, names); return; }
      }
    }

    if (full.endsWith('.css')) {
      const css = source.replace(/\/\*[\s\S]*?\*\//g, '');
      for (const match of css.matchAll(/@import\s+(?:url\(\s*)?["']([^"']+)["']/g)) follow(match[1]);
      return;
    }
    if (full.endsWith('.html')) return;
    const ast = ts.createSourceFile(full, source, ts.ScriptTarget.Latest, true);
    const used = new Set();
    const members = new Map();
    function scan(node) {
      if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node) || ts.isTypeNode(node) ||
          ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) return;
      if (ts.isIdentifier(node)) used.add(node.text);
      if (ts.isPropertyAccessExpression(node) && ts.isIdentifier(node.expression)) {
        const names = members.get(node.expression.text) ?? new Set();
        names.add(node.name.text);
        members.set(node.expression.text, names);
      }
      if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword &&
          node.arguments[0] && ts.isStringLiteral(node.arguments[0])) follow(node.arguments[0].text);
      ts.forEachChild(node, scan);
    }
    scan(ast);
    const requestedName = name => requested.includes('*') || requested.includes(name);
    for (const statement of ast.statements) {
      if (!ts.isExportDeclaration(statement) || statement.isTypeOnly) continue;
      const spec = statement.moduleSpecifier?.text;
      const elements = statement.exportClause?.elements;
      if (!elements) { if (spec) follow(spec, requested); continue; }
      const forwarded = elements.filter(el => !el.isTypeOnly && requestedName(el.name.text))
        .map(el => (el.propertyName ?? el.name).text);
      if (spec) { if (forwarded.length) follow(spec, forwarded); }
      else forwarded.forEach(name => used.add(name));
    }
    for (const statement of ast.statements) {
      if (!ts.isImportDeclaration(statement)) continue;
      const spec = statement.moduleSpecifier.text;
      const clause = statement.importClause;
      if (!clause) {
        if (!spec.startsWith(packageName + '/') || spec.endsWith('.css')) follow(spec);
        continue;
      }
      if (clause.isTypeOnly) continue;
      const names = [];
      if (clause.name && used.has(clause.name.text)) names.push('default');
      const named = clause.namedBindings;
      if (named && ts.isNamespaceImport(named) && used.has(named.name.text))
        names.push(...(members.get(named.name.text) ?? ['*']));
      for (const el of named?.elements ?? []) {
        if (!el.isTypeOnly && used.has(el.name.text)) names.push((el.propertyName ?? el.name).text);
      }
      if (names.length) follow(spec, names);
    }
  }

  entries.forEach(file => visit(file));
  return {visited, imports};
}
