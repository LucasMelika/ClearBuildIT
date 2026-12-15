// Prerender: renders every route from the route register to static HTML in dist/, so Google
// and AI crawlers get the full page without running JavaScript. Runs after `vite build`.
// Needs the local Playwright headless shell; skip with SKIP_PRERENDER=1.
import { execFileSync, spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, dirname } from 'node:path';
import { ROUTES, NOT_FOUND_PATH } from '../src/seo/routes.js';

if (process.env.SKIP_PRERENDER) { console.log('prerender overgeslagen (SKIP_PRERENDER)'); process.exit(0); }

const SHELL = join(homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1200/chrome-headless-shell-mac-arm64/chrome-headless-shell');
if (!existsSync(SHELL)) { console.log('prerender overgeslagen: headless shell niet gevonden'); process.exit(0); }

const PORT = 4199;
const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' });

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(`http://localhost:${PORT}/`)).ok) return; } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('vite preview start niet');
}

function render(route) {
  return execFileSync(SHELL, [
    '--headless', '--disable-gpu', '--no-sandbox', '--virtual-time-budget=6000',
    '--dump-dom', `http://localhost:${PORT}${route}?prerender`,
  ], { maxBuffer: 32 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] }).toString();
}

// Render everything first and write afterwards: once dist/index.html is prerendered, the preview
// server would hand that page (with the home page's head tags) to every following route.
const rendered = [];
try {
  await waitForServer();
  for (const { path } of ROUTES) {
    rendered.push([path === '/' ? join('dist', 'index.html') : join('dist', path.slice(1), 'index.html'), render(path)]);
    if (rendered.length % 20 === 0) console.log(`  ${rendered.length}/${ROUTES.length}…`);
  }
  rendered.push([join('dist', '404.html'), render(NOT_FOUND_PATH)]);
} finally {
  server.kill();
}
for (const [file, html] of rendered) {
  mkdirSync(dirname(file), { recursive: true });
  // Keep content visible without JS: drop the attribute that enables scroll-in effects.
  // --dump-dom already starts with a doctype; write exactly one.
  writeFileSync(file, `<!DOCTYPE html>\n${html.replace(/^\s*<!DOCTYPE html>\s*/i, '').replace(/(<html[^>]*?) data-js=""/, '$1')}`);
}
console.log(`prerender: ${rendered.length - 1}/${ROUTES.length} pagina's + 404.html als statische HTML in dist/`);
