import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CITIES } from '../src/content/cities.js';
import { ROUTES, NOT_FOUND_PATH } from '../src/seo/routes.js';
import { SITE_URL } from '../src/seo/site.js';
import { buildSitemap } from './sitemap.mjs';

test('exactly 40 cities', () => {
  assert.equal(CITIES.length, 40);
});

test('city slugs are unique kebab-case', () => {
  const slugs = CITIES.map((c) => c.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const s of slugs) assert.match(s, /^[a-z0-9-]+$/);
  assert.ok(slugs.includes('den-bosch'));
  assert.ok(slugs.includes('sittard-geleen'));
});

test('no city refers to Zoetermeer', () => {
  for (const c of CITIES) {
    assert.doesNotMatch(`${c.slug} ${c.name} ${c.note}`, /zoetermeer/i);
  }
});

test('every nearby slug exists and is not the city itself', () => {
  const slugs = new Set(CITIES.map((c) => c.slug));
  for (const c of CITIES) {
    assert.ok(c.nearby.length >= 2, `${c.slug} has too few nearby cities`);
    for (const n of c.nearby) {
      assert.ok(slugs.has(n), `${c.slug} -> unknown ${n}`);
      assert.notEqual(n, c.slug);
    }
  }
});

test('every city has a province and its own note', () => {
  const notes = CITIES.map((c) => c.note);
  assert.equal(new Set(notes).size, notes.length);
  for (const c of CITIES) {
    assert.ok(c.province.length > 3, c.slug);
    assert.ok(c.note.length > 40, c.slug);
  }
});

test('routes are unique, absolute and without trailing slash', () => {
  const paths = ROUTES.map((r) => r.path);
  assert.equal(new Set(paths).size, paths.length);
  for (const p of paths) {
    assert.ok(p.startsWith('/'), p);
    if (p !== '/') assert.ok(!p.endsWith('/'), p);
  }
  assert.ok(!paths.includes(NOT_FOUND_PATH));
});

test('routes cover the fixed pages and all cities', () => {
  const paths = new Set(ROUTES.map((r) => r.path));
  for (const p of ['/', '/website-laten-maken', '/webdesign-en-branding', '/maatwerk-software', '/werk', '/werkwijze', '/over-mij', '/veelgestelde-vragen', '/privacybeleid', '/algemene-voorwaarden', '/cookie-beleid']) {
    assert.ok(paths.has(p), p);
  }
  for (const c of CITIES) assert.ok(paths.has(`/website-laten-maken/${c.slug}`), c.slug);
  assert.equal(ROUTES.length, 11 + 40);
});

test('sitemap lists every route exactly once', () => {
  const xml = buildSitemap(ROUTES, SITE_URL, '2026-12-15');
  for (const { path } of ROUTES) {
    const loc = `<loc>${SITE_URL}${path === '/' ? '/' : path}</loc>`;
    assert.equal(xml.split(loc).length - 1, 1, loc);
  }
  assert.match(xml, /<lastmod>2026-12-15<\/lastmod>/);
  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
});
