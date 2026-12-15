import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditPage, auditSite, countWords } from './audit-lib.mjs';

const words = (n) => Array.from({ length: n }, (_, i) => `woord${i}`).join(' ');

const page = ({
  path = '/werk',
  title = 'Werk | ClearBuildIT',
  description = 'Websites die ClearBuildIT bouwde voor bedrijven in heel Nederland.',
  canonical = `https://clearbuild-it.nl${path === '/' ? '/' : path}`,
  extraHead = '',
  body = `<h1>Werk</h1><p>${words(300)}</p>`,
  robots = 'index, follow',
} = {}) => `<!DOCTYPE html><html lang="nl"><head>
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="robots" content="${robots}">
${canonical ? `<link rel="canonical" href="${canonical}">` : ''}
<meta property="og:title" content="${title}">
<script type="application/ld+json">{"@type":"WebPage"}</script>
${extraHead}
</head><body>${body}</body></html>`;

test('a correct page has no errors', () => {
  assert.deepEqual(auditPage(page(), '/werk'), []);
});

test('missing h1 is reported', () => {
  const errs = auditPage(page({ body: `<p>${words(300)}</p>` }), '/werk');
  assert.ok(errs.some((e) => e.startsWith('h1')), errs.join());
});

test('two h1 elements are reported', () => {
  const errs = auditPage(page({ body: `<h1>a</h1><h1>b</h1><p>${words(300)}</p>` }), '/werk');
  assert.ok(errs.some((e) => e.startsWith('h1')), errs.join());
});

test('two canonicals are reported', () => {
  const errs = auditPage(page({ extraHead: '<link rel="canonical" href="https://clearbuild-it.nl/werk">' }), '/werk');
  assert.ok(errs.some((e) => e.startsWith('canonical')), errs.join());
});

test('canonical pointing elsewhere is reported', () => {
  const errs = auditPage(page({ canonical: 'https://clearbuild-it.nl/' }), '/werk');
  assert.ok(errs.some((e) => e.startsWith('canonical')), errs.join());
});

test('title longer than 65 characters is reported', () => {
  const errs = auditPage(page({ title: 'x'.repeat(66) }), '/werk');
  assert.ok(errs.some((e) => e.startsWith('title')), errs.join());
});

test('description longer than 165 characters is reported', () => {
  const errs = auditPage(page({ description: 'y'.repeat(166) }), '/werk');
  assert.ok(errs.some((e) => e.startsWith('description')), errs.join());
});

test('invalid JSON-LD is reported', () => {
  const errs = auditPage(page({ extraHead: '<script type="application/ld+json">{nope</script>' }), '/werk');
  assert.ok(errs.some((e) => e.startsWith('json-ld')), errs.join());
});

test('thin content is reported', () => {
  const errs = auditPage(page({ body: `<h1>Werk</h1><p>${words(120)}</p>` }), '/werk');
  assert.ok(errs.some((e) => e.startsWith('woorden')), errs.join());
});

test('city pages need 300 words', () => {
  const path = '/website-laten-maken/utrecht';
  const errs = auditPage(page({ path, body: `<h1>Utrecht</h1><p>${words(270)}</p>` }), path);
  assert.ok(errs.some((e) => e.startsWith('woorden')), errs.join());
});

test('Zoetermeer anywhere is reported', () => {
  const errs = auditPage(page({ body: `<h1>Werk</h1><p>${words(300)} Zoetermeer</p>` }), '/werk');
  assert.ok(errs.some((e) => e.startsWith('zoetermeer')), errs.join());
});

test('noindex page is only checked for its h1', () => {
  const html = page({ robots: 'noindex, follow', canonical: '', title: 'x'.repeat(80), body: '<h1>404</h1><p>kort</p>' });
  assert.deepEqual(auditPage(html, '/404'), []);
});

test('script, style and svg text do not count as words', () => {
  assert.equal(countWords('<p>een twee</p><script>drie vier</script><style>.a{}</style><svg><text>vijf</text></svg>'), 2);
});

test('duplicate titles across pages are reported', () => {
  const a = { path: '/werk', html: page({ path: '/werk' }) };
  const b = { path: '/over-mij', html: page({ path: '/over-mij', description: 'Een andere beschrijving voor de pagina over mij en ClearBuildIT.' }) };
  const errs = auditSite([a, b]);
  assert.ok(errs.some((e) => e.includes('dubbele titel')), errs.join());
});

test('a registered route that renders as noindex is reported', () => {
  const html = page({ robots: 'noindex, follow', canonical: '', body: '<h1>Pagina niet gevonden</h1>' });
  const errs = auditSite([{ path: '/werk', html }]);
  assert.ok(errs.some((e) => e.includes('noindex')), errs.join());
});
