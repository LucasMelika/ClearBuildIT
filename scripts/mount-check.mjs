// After React mounts on a prerendered page, the head must still hold exactly one of each SEO tag
// (Googlebot renders JavaScript). Loads built pages from `vite preview` in the headless shell.
import { execFileSync, spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const SHELL = join(homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1200/chrome-headless-shell-mac-arm64/chrome-headless-shell');
if (!existsSync(SHELL)) { console.error('mount-check: headless shell niet gevonden'); process.exit(1); }

const PORT = 4198;
const ROUTES = ['/', '/werk', '/website-laten-maken/utrecht', '/apps-en-software'];
const TAGS = {
  title: /<title[\s>]/gi,
  description: /<meta[^>]+name="description"/gi,
  canonical: /<link[^>]+rel="canonical"/gi,
  robots: /<meta[^>]+name="robots"/gi,
  'og:title': /<meta[^>]+property="og:title"/gi,
};

const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' });
const errors = [];
try {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(`http://localhost:${PORT}/`)).ok) break; } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 250));
  }
  for (const route of ROUTES) {
    const dom = execFileSync(SHELL, ['--headless', '--disable-gpu', '--no-sandbox', '--virtual-time-budget=6000', '--dump-dom', `http://localhost:${PORT}${route}`],
      { maxBuffer: 32 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] }).toString();
    const head = dom.split(/<\/head>/i)[0];
    for (const [name, re] of Object.entries(TAGS)) {
      const n = (head.match(re) || []).length;
      if (n !== 1) errors.push(`${route} — ${name}: ${n} na het laden (verwacht 1)`);
    }
  }
} finally {
  server.kill();
}
if (errors.length) {
  console.log(`mount-check: ${errors.length} fout(en)`);
  for (const e of errors) console.log(`  ${e}`);
  process.exit(1);
}
console.log(`mount-check: ${ROUTES.length} pagina's met precies één set head-tags na het laden`);
