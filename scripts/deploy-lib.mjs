// Pure helpers for scripts/deploy.mjs (kept separate so they can be tested).
import { posix } from 'node:path';

const q = (s) => `"${s.replace(/"/g, '\\"')}"`;

/** The webspace root holds every site on the package, so only a real subfolder is accepted. */
export function checkRemoteDir(dir) {
  if (typeof dir !== 'string' || !dir.startsWith('/') || dir.split('/').includes('..')) throw new Error('STRATO_DIR moet een absoluut pad zijn, bijvoorbeeld /clearbuild-it');
  const clean = posix.normalize(dir).replace(/\/+$/, '');
  if (!clean || clean === '/' || clean.includes('..')) throw new Error(`Weiger te uploaden naar "${dir}": kies de map van clearbuild-it.nl, niet de root van het webspace`);
  return clean;
}

const rank = (f) => {
  if (f === '.htaccess') return 3;
  if (f.endsWith('.html')) return 2;
  return 1;
};

/**
 * sftp batch lines that upload dist/ into remoteDir. Never deletes anything.
 * Order: assets and other files first, then HTML pages, .htaccess last, so a page never
 * points at an asset that is not there yet.
 */
export function uploadBatch(files, remoteDir) {
  const root = checkRemoteDir(remoteDir);
  const dirs = new Set();
  for (const f of files) {
    const parts = f.split('/').slice(0, -1);
    for (let i = 1; i <= parts.length; i++) dirs.add(parts.slice(0, i).join('/'));
  }
  const lines = [...dirs].sort((a, b) => a.split('/').length - b.split('/').length || a.localeCompare(b)).map((d) => `-mkdir ${q(`${root}/${d}`)}`);
  const ordered = [...files].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
  for (const f of ordered) lines.push(`put ${q(`dist/${f}`)} ${q(`${root}/${f}`)}`);
  return lines;
}

export function parseEnv(text) {
  const out = {};
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const i = line.indexOf('=');
    if (i < 0) continue;
    out[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^(['"])(.*)\1$/, '$2');
  }
  return out;
}

/** Appends the public key to an authorized_keys file once, keeping the keys already there. */
export function mergeAuthorizedKeys(existing, key) {
  const lines = existing.split('\n').map((l) => l.trim()).filter(Boolean);
  if (!lines.includes(key.trim())) lines.push(key.trim());
  return `${lines.join('\n')}\n`;
}
