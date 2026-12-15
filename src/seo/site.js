export const SITE_URL = 'https://clearbuild-it.nl';

// One source for business facts: schema, llms.txt and page copy must agree.
export const BUSINESS = {
  name: 'ClearBuildIT',
  owner: 'Lucas Melika',
  foundingYear: '2025',
  kvk: '89230213',
  email: 'clearbuildit@gmail.com',
  phone: '+31642262100',
  phoneDisplay: '+31 6 42 26 21 00',
  areaServed: 'Nederland',
  linkedin: 'https://www.linkedin.com/company/clearbuildit/',
  logo: `${SITE_URL}/icon-512.png`,
  image: `${SITE_URL}/og-image.png`,
};

export const canonicalUrl = (path) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`);
