import { CITIES } from '../content/cities.js';

export const NOT_FOUND_PATH = '/404';

const page = (path, priority, changefreq = 'monthly') => ({ path, priority, changefreq });

// Every indexable route; the sitemap and the prerender step both read this list.
export const ROUTES = [
  page('/', 1.0),
  page('/website-laten-maken', 0.9),
  page('/webdesign-en-branding', 0.8),
  page('/maatwerk-software', 0.8),
  page('/werk', 0.7),
  page('/werkwijze', 0.7),
  page('/over-mij', 0.6),
  page('/veelgestelde-vragen', 0.6),
  ...CITIES.map((c) => page(`/website-laten-maken/${c.slug}`, 0.6)),
  page('/privacybeleid', 0.2, 'yearly'),
  page('/algemene-voorwaarden', 0.2, 'yearly'),
  page('/cookie-beleid', 0.2, 'yearly'),
];
