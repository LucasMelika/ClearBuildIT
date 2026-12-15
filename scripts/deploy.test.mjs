import { test } from 'node:test';
import assert from 'node:assert/strict';
import { uploadBatch, checkRemoteDir, parseEnv, mergeAuthorizedKeys } from './deploy-lib.mjs';

const files = ['index.html', 'assets/index-abc.js', '.htaccess', 'werk/index.html', 'assets/logo.png', 'website-laten-maken/utrecht/index.html', 'robots.txt'];

test('uploads assets first, pages after, .htaccess last', () => {
  const lines = uploadBatch(files, '/clearbuild-it').filter((l) => l.startsWith('put '));
  const idx = (f) => lines.findIndex((l) => l.includes(`"dist/${f}"`));
  assert.ok(idx('assets/index-abc.js') < idx('index.html'));
  assert.ok(idx('assets/logo.png') < idx('werk/index.html'));
  assert.ok(idx('robots.txt') < idx('index.html'));
  assert.equal(lines.at(-1), 'put "dist/.htaccess" "/clearbuild-it/.htaccess"');
});

test('creates every directory before using it, parents first', () => {
  const lines = uploadBatch(files, '/clearbuild-it');
  const mk = (d) => lines.indexOf(`-mkdir "/clearbuild-it/${d}"`);
  assert.ok(mk('website-laten-maken') >= 0 && mk('website-laten-maken') < mk('website-laten-maken/utrecht'));
  assert.ok(mk('website-laten-maken/utrecht') < lines.findIndex((l) => l.includes('utrecht/index.html')));
  assert.ok(lines.every((l) => !/^rm|^-rm|rmdir/.test(l)), 'never deletes');
});

test('quotes paths with spaces', () => {
  const lines = uploadBatch(['map met spatie/index.html'], '/site');
  assert.ok(lines.includes('put "dist/map met spatie/index.html" "/site/map met spatie/index.html"'));
});

test('refuses the webspace root and empty or relative dirs', () => {
  for (const bad of ['', '/', '//', 'clearbuild-it', '/../x', undefined]) {
    assert.throws(() => checkRemoteDir(bad), bad);
  }
  assert.equal(checkRemoteDir('/clearbuild-it/'), '/clearbuild-it');
});

test('parses a simple env file', () => {
  assert.deepEqual(parseEnv('# comment\nSTRATO_HOST=h.example\nSTRATO_DIR="/my site"\n\nEMPTY=\n'), { STRATO_HOST: 'h.example', STRATO_DIR: '/my site', EMPTY: '' });
});

test('adds the key once and keeps existing keys', () => {
  const key = 'ssh-ed25519 AAAA clearbuildit-deploy';
  assert.equal(mergeAuthorizedKeys('', key), `${key}\n`);
  assert.equal(mergeAuthorizedKeys('ssh-rsa BBBB other\n', key), `ssh-rsa BBBB other\n${key}\n`);
  assert.equal(mergeAuthorizedKeys(`ssh-rsa BBBB other\n${key}\n`, key), `ssh-rsa BBBB other\n${key}\n`);
});
