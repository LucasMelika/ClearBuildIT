import { Link, useParams } from 'react-router-dom';
import PageLayout, { Sections, usePageText } from '../components/PageLayout.jsx';
import NotFound from './NotFound.jsx';
import { PAGES } from '../content/pages.js';
import { CITIES, cityBySlug } from '../content/cities.js';
import { cityCopy } from '../content/cityCopy.js';
import { serviceSchema } from '../utils/seoSchemas.js';

const cityPath = (slug) => `/website-laten-maken/${slug}`;

export default function CityPage() {
  const { slug } = useParams();
  const { lang } = usePageText();
  const city = cityBySlug(slug);
  if (!city) return <NotFound />;

  const path = cityPath(city.slug);
  const nl = cityCopy(city, 'nl');
  const c = lang === 'en' ? cityCopy(city, 'en') : nl;
  const hub = PAGES.websites;

  const jsonLd = [serviceSchema({
    name: `Website laten maken in ${city.name}`,
    description: nl.description,
    path,
    areaServed: { '@type': 'City', name: city.name, containedInPlace: { '@type': 'AdministrativeArea', name: city.province } },
  })];

  const nearby = (
    <ul>
      {city.nearby.map((s) => {
        const n = cityBySlug(s);
        return <li key={s}><Link to={cityPath(s)}>{lang === 'en' ? `Website design in ${n.name}` : `Website laten maken in ${n.name}`}</Link></li>;
      })}
      <li><Link to={`${hub.path}#werkgebied`}>{lang === 'en' ? 'All cities' : 'Alle steden'}</Link></li>
    </ul>
  );
  const region = <p><Link to="/werk">{lang === 'en' ? 'View the work' : 'Bekijk het werk'}</Link></p>;

  return (
    <PageLayout
      path={path}
      seo={{ title: nl.title, description: nl.description }}
      jsonLd={jsonLd}
      crumbs={[
        { name: hub[lang]?.crumb ?? hub.nl.crumb, seoName: hub.nl.crumb, path: hub.path },
        { name: city.name, path },
      ]}
      title={c.h1}
      titleEm={c.titleEm}
      lede={c.lede}
      related={['websites', 'werk', 'werkwijze']}
    >
      <Sections sections={c.sections} after={{ buurt: nearby, regio: region }} />
    </PageLayout>
  );
}

/** All city pages grouped by province, shown on /website-laten-maken. */
export function CityDirectory() {
  const { lang } = usePageText();
  const byProvince = CITIES.reduce((acc, c) => ({ ...acc, [c.province]: [...(acc[c.province] ?? []), c] }), {});
  return (
    <div className="cd">
      <style>{`
        .cd { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px 32px; margin-top: 12px; }
        @media (max-width: 900px) { .cd { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 520px) { .cd { grid-template-columns: minmax(0, 1fr); } }
        .cd h3 { font-size: 14px; font-weight: 500; color: rgba(26,24,21,0.6); margin: 0 0 8px; }
        .cd ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 6px; }
        .cd li { padding: 0; }
        .cd li::before { display: none; }
        .cd a { color: var(--cb-ink); text-decoration: none; border-bottom: 1px solid rgba(26,24,21,0.2); }
        .cd a:hover { color: var(--cb-green); border-color: var(--cb-green); }
      `}</style>
      {Object.keys(byProvince).sort((a, b) => a.localeCompare(b, 'nl')).map((p) => (
        <div key={p}>
          <h3>{p}</h3>
          <ul>
            {byProvince[p].sort((a, b) => a.name.localeCompare(b.name, 'nl')).map((c) => (
              <li key={c.slug}><Link to={cityPath(c.slug)} aria-label={lang === 'en' ? `Website design in ${c.name}` : `Website laten maken in ${c.name}`}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
