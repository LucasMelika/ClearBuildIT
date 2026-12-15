// Generates public/sitemap.xml from the route register. Runs before every build.
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { ROUTES } from '../src/seo/routes.js';
import { SITE_URL } from '../src/seo/site.js';

export function buildSitemap(routes, siteUrl, lastmod) {
  const urls = routes.map(({ path, priority, changefreq }) => [
    '  <url>',
    `    <loc>${siteUrl}${path === '/' ? '/' : path}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority.toFixed(1)}</priority>`,
    '  </url>',
  ].join('\n'));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const today = new Date().toISOString().slice(0, 10);
  writeFileSync('public/sitemap.xml', buildSitemap(ROUTES, SITE_URL, today));
  console.log(`sitemap: ${ROUTES.length} URL's`);
}
