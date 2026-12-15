// Indexation audit over the prerendered build. Exit code 1 when any page has an error.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROUTES } from '../src/seo/routes.js';
import { auditSite, auditPage } from './audit-lib.mjs';

const fileFor = (path) => (path === '/' ? join('dist', 'index.html') : join('dist', path.slice(1), 'index.html'));

const missing = ROUTES.filter(({ path }) => !existsSync(fileFor(path))).map(({ path }) => `${path} — niet gebouwd`);
const pages = ROUTES.filter(({ path }) => existsSync(fileFor(path))).map(({ path }) => ({ path, html: readFileSync(fileFor(path), 'utf8') }));
const notFound = existsSync('dist/404.html') ? auditPage(readFileSync('dist/404.html', 'utf8'), '/404').map((e) => `/404 — ${e}`) : ['/404 — niet gebouwd'];

const errors = [...missing, ...auditSite(pages), ...notFound];
if (errors.length) {
  console.log(`audit: ${errors.length} fout(en) in ${pages.length} pagina's`);
  for (const e of errors) console.log(`  ${e}`);
  process.exit(1);
}
console.log(`audit: ${pages.length} pagina's + 404 zonder fouten`);
