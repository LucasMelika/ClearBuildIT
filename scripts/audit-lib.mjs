// Checks a prerendered page the way a crawler without JavaScript sees it.
import { canonicalUrl } from '../src/seo/site.js';

const all = (html, re) => [...html.matchAll(re)];
const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`, 'i'))?.[1] ?? '';
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

export function countWords(html) {
  const body = html.match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? html;
  const text = body
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  return decode(text).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

export const pageTitle = (html) => decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? '');
export const pageDescription = (html) => {
  const tag = all(html, /<meta[^>]+name="description"[^>]*>/gi)[0]?.[0];
  return tag ? decode(attr(tag, 'content')) : '';
};
const isNoindex = (html) => all(html, /<meta[^>]+name="robots"[^>]*>/gi).some(([t]) => /noindex/i.test(attr(t, 'content')));

export function auditPage(html, path) {
  const errors = [];
  const h1 = all(html, /<h1[\s>]/gi).length;
  if (h1 !== 1) errors.push(`h1: ${h1} gevonden, verwacht 1`);
  if (isNoindex(html)) return errors;

  const titles = all(html, /<title[^>]*>/gi).length;
  const title = pageTitle(html);
  if (titles !== 1 || !title) errors.push(`title: ${titles} titels`);
  else if (title.length > 65) errors.push(`title: ${title.length} tekens (max 65)`);

  const descriptions = all(html, /<meta[^>]+name="description"[^>]*>/gi).length;
  const description = pageDescription(html);
  if (descriptions !== 1 || !description) errors.push(`description: ${descriptions} beschrijvingen`);
  else if (description.length > 165) errors.push(`description: ${description.length} tekens (max 165)`);

  const canonicals = all(html, /<link[^>]+rel="canonical"[^>]*>/gi).map(([t]) => attr(t, 'href'));
  if (canonicals.length !== 1) errors.push(`canonical: ${canonicals.length} gevonden`);
  else if (canonicals[0] !== canonicalUrl(path)) errors.push(`canonical: ${canonicals[0]} ≠ ${canonicalUrl(path)}`);

  if (!/<html[^>]+lang="nl/i.test(html)) errors.push('lang: geen lang="nl"');
  if (!/<meta[^>]+property="og:title"/i.test(html)) errors.push('og: og:title ontbreekt');

  for (const [, json] of all(html, /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(json); } catch { errors.push('json-ld: ongeldige JSON'); }
  }

  const min = path.startsWith('/website-laten-maken/') ? 300 : 250;
  const n = countWords(html);
  if (n < min) errors.push(`woorden: ${n} (min ${min})`);

  if (/zoetermeer/i.test(html)) errors.push('zoetermeer: komt voor op de pagina');
  return errors;
}

export function auditSite(pages) {
  const errors = [];
  const seenTitle = new Map();
  const seenDesc = new Map();
  for (const { path, html } of pages) {
    for (const e of auditPage(html, path)) errors.push(`${path} — ${e}`);
    if (isNoindex(html)) { errors.push(`${path} — noindex op een route uit het register`); continue; }
    const t = pageTitle(html);
    const d = pageDescription(html);
    if (seenTitle.has(t)) errors.push(`${path} — dubbele titel met ${seenTitle.get(t)}`); else seenTitle.set(t, path);
    if (seenDesc.has(d)) errors.push(`${path} — dubbele beschrijving met ${seenDesc.get(d)}`); else seenDesc.set(d, path);
  }
  return errors;
}
