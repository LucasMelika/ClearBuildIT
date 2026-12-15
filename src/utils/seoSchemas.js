import { SITE_URL, BUSINESS, canonicalUrl } from '../seo/site.js';

const ORG_ID = `${SITE_URL}/#organisatie`;
const PERSON_ID = `${SITE_URL}/#lucas-melika`;

export const orgRef = { '@id': ORG_ID };
export const personRef = { '@id': PERSON_ID };

// Service-area business: works across the Netherlands, so no street address.
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': ORG_ID,
  name: BUSINESS.name,
  url: `${SITE_URL}/`,
  description: 'ClearBuildIT ontwerpt en bouwt maatwerk websites voor bedrijven in heel Nederland. Snel, goed vindbaar en zonder templates, met een vaste prijs per fase.',
  email: BUSINESS.email,
  telephone: BUSINESS.phone,
  foundingDate: BUSINESS.foundingYear,
  founder: personRef,
  logo: BUSINESS.logo,
  image: BUSINESS.image,
  identifier: { '@type': 'PropertyValue', propertyID: 'KvK', value: BUSINESS.kvk },
  areaServed: { '@type': 'Country', name: BUSINESS.areaServed },
  knowsLanguage: ['nl', 'en'],
  sameAs: [BUSINESS.linkedin],
  priceRange: '€€',
};

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': PERSON_ID,
  name: BUSINESS.owner,
  jobTitle: 'Oprichter, designer en developer',
  worksFor: orgRef,
  url: canonicalUrl('/over-mij'),
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: BUSINESS.name,
  inLanguage: 'nl-NL',
  publisher: orgRef,
};

export const serviceSchema = ({ name, description, path, areaServed }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: canonicalUrl(path),
  provider: orgRef,
  areaServed: areaServed || { '@type': 'Country', name: BUSINESS.areaServed },
});

export const faqSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

// items: [{ name, path }]
export const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: canonicalUrl(item.path),
  })),
});
