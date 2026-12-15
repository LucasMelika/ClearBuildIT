import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import DesignAnimation from '../components/DesignAnimation.jsx';
import {
  BlockStyles, BlockHero, BlockDark, BlockFeatures, BlockSplit, Bars, LogoWall, StandardClosing, closingCopy, useReveal,
} from '../components/Blocks.jsx';
import NotFound from './NotFound.jsx';
import { PAGES } from '../content/pages.js';
import { cityBySlug } from '../content/cities.js';
import { cityCopy } from '../content/cityCopy.js';
import { DURATION } from '../content/duration.js';
import { logoFor } from '../content/logos.js';
import { serviceSchema, breadcrumbSchema } from '../utils/seoSchemas.js';
import { useI18n, whatsappLink, mailLink } from '../i18n.jsx';

const cityPath = (slug) => `/website-laten-maken/${slug}`;
const GET_ICONS = ['swatch', 'search', 'pencil', 'server'];
const T = {
  nl: { secondary: 'Bekijk het werk', facts: [{ icon: 'euro', label: 'Vaste prijs per fase' }, { icon: 'clock', label: 'Reactie binnen 24 uur' }, { icon: 'pin', label: 'Samenwerken op afstand' }],
    get: ['Eigen ontwerp', 'Snel en vindbaar', 'Zelf te beheren', 'Hosting en overdracht'],
    cols: ['Samenwerken op afstand', 'Elke week een preview', 'Vaste prijs per fase'], regioTitle: 'Al actief', regioEm: 'in de regio.', work: 'Bekijk het werk', all: 'Alle steden', near: 'In de buurt van' },
  en: { secondary: 'View the work', facts: [{ icon: 'euro', label: 'Fixed price per phase' }, { icon: 'clock', label: 'Reply within 24 hours' }, { icon: 'pin', label: 'Working remotely' }],
    get: ['Your own design', 'Fast and findable', 'Easy to manage', 'Hosting and handover'],
    cols: ['Working remotely', 'A preview every week', 'Fixed price per phase'], regioTitle: 'Already working', regioEm: 'in the region.', work: 'View the work', all: 'All cities', near: 'Near' },
};

function Nearby({ city, lang, title, lede }) {
  const ref = useReveal();
  const t = T[lang] ?? T.nl;
  return (
    <section className="bk-sec">
      <div className="bk-wrap rv" ref={ref}>
        <div className="bk-head"><h2 className="bk-title">{title} <em>{city.name}.</em></h2><p className="bk-lede">{lede}</p></div>
        <ul className="bk-chips">
          {city.nearby.map((s, i) => {
            const n = cityBySlug(s);
            return <li key={s} className="rv-item" style={{ '--i': i }}><Link to={cityPath(s)}>{lang === 'en' ? `Website design in ${n.name}` : `Website laten maken in ${n.name}`}</Link></li>;
          })}
          <li className="rv-item" style={{ '--i': city.nearby.length }}><Link to={{ pathname: '/website-laten-maken', hash: '#werkgebied' }}>{t.all}</Link></li>
        </ul>
      </div>
    </section>
  );
}

export default function CityPage() {
  const { slug } = useParams();
  const { lang } = useI18n();
  const city = cityBySlug(slug);
  if (!city) return <NotFound />;

  const t = T[lang] ?? T.nl;
  const cl = closingCopy(lang);
  const d = DURATION[lang] ?? DURATION.nl;
  const path = cityPath(city.slug);
  const nl = cityCopy(city, 'nl');
  const c = lang === 'en' ? cityCopy(city, 'en') : nl;
  const sec = (id) => c.sections.find((s) => s.id === id);
  const hub = PAGES.websites;
  const intro = sec('intro');
  const samen = sec('samen');
  const krijgt = sec('krijgt');
  const regio = sec('regio');
  const prijs = sec('prijs');
  const buurt = sec('buurt');

  return (
    <main className="bk" style={{ background: 'var(--cb-paper)' }}>
      <Seo title={nl.title} description={nl.description} path={path}
        jsonLd={[
          serviceSchema({ name: `Website laten maken in ${city.name}`, description: nl.description, path, areaServed: { '@type': 'City', name: city.name, containedInPlace: { '@type': 'AdministrativeArea', name: city.province } } }),
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: hub.nl.crumb, path: hub.path }, { name: city.name, path }]),
        ]} />
      <BlockStyles />
      <BlockHero
        crumbs={[{ name: cl.home, path: '/' }, { name: hub[lang]?.crumb ?? hub.nl.crumb, path: hub.path }, { name: city.name, path }]}
        badge={city.province} title={c.h1} titleEm={c.titleEm} lede={c.lede}
        primary={{ label: cl.quote, to: '/#offerte' }} secondary={{ label: t.secondary, to: '/werk' }} facts={t.facts}
        visual={<DesignAnimation />}
      />
      <BlockDark
        title={intro.h2}
        lede={intro.p.join(' ')}
        cols={[
          { icon: 'pin', title: t.cols[0], text: samen.p[0] },
          { icon: 'calendar', title: t.cols[1], text: samen.p[1] },
          { icon: 'euro', title: t.cols[2], text: prijs.p[0] },
        ]}
      />
      <BlockFeatures title={krijgt.h2} items={krijgt.list.map((text, i) => ({ icon: GET_ICONS[i], title: t.get[i], text }))} />
      {regio && (
        <BlockSplit title={t.regioTitle} titleEm={t.regioEm} body={regio.p} visual={<LogoWall logos={city.clients.map(logoFor).filter(Boolean)} />}>
          <div className="bk-actions"><Link className="bk-btn bk-btn-ghost" to="/werk">{t.work}</Link></div>
        </BlockSplit>
      )}
      <BlockSplit reverse title={d.title} titleEm={d.titleEm} lede={prijs.p[1] ?? d.lede} visual={<Bars bars={d.bars} max={8} axisLabel={d.axis} />} />
      <Nearby city={city} lang={lang} title={t.near} lede={buurt.p[0]} />
      <StandardClosing lang={lang} whatsappLink={whatsappLink} mailLink={mailLink}
        related={['websites', 'werk', 'werkwijze'].map((k) => ({ to: PAGES[k].path, label: PAGES[k][lang]?.crumb ?? PAGES[k].nl.crumb }))} />
    </main>
  );
}
