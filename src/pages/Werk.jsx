import PageLayout, { usePageText } from '../components/PageLayout.jsx';
import { PAGES, WORK } from '../content/pages.js';
import { canonicalUrl } from '../seo/site.js';
import { orgRef } from '../utils/seoSchemas.js';
import asnMark from '../assets/asn-beeldmerk.png';
import raffaLogo from '../assets/clients/raffa.png';
import yougoLogo from '../assets/clients/yougo24.png';
import aehLogo from '../assets/clients/aeh.png';
import veluwsekantLogo from '../assets/clients/veluwsekant.png';

const LOGOS = { autosleutelsnel: asnMark, 'autosleutelsnel-be': asnMark, raffa: raffaLogo, yougo24: yougoLogo, aeh: aehLogo, veluwsekant: veluwsekantLogo };
const T = {
  nl: { visit: 'Bekijk de site', soon: 'Binnenkort live' },
  en: { visit: 'Visit the site', soon: 'Launching soon' },
};

export default function Werk() {
  const { lang } = usePageText();
  const page = PAGES.werk;
  const c = page[lang] ?? page.nl;
  const t = T[lang] ?? T.nl;

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Websites door ClearBuildIT',
    url: canonicalUrl(page.path),
    itemListElement: WORK.map((w, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: { '@type': 'CreativeWork', name: `Website ${w.name}`, description: w.nl, creator: orgRef, ...(w.url && !w.soon ? { url: w.url } : {}) },
    })),
  };

  return (
    <PageLayout path={page.path} seo={page.seo} jsonLd={[itemList]} crumbs={[{ name: c.crumb, seoName: page.nl.crumb, path: page.path }]}
      title={c.title} titleEm={c.titleEm} lede={c.lede} related={page.related}>
      <style>{`
        .wk-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
        @media (max-width: 860px) { .wk-list { grid-template-columns: minmax(0, 1fr); } }
        .wk-card { height: 100%; display: flex; flex-direction: column; gap: 14px; padding: 28px; border-radius: 20px;
          background: var(--cb-paper-2); border: 1px solid rgba(26,24,21,0.12); }
        .wk-card.is-soon { border-style: dashed; border-color: color-mix(in oklab, var(--cb-green) 45%, transparent); }
        .wk-logo { height: 56px; display: flex; align-items: center; }
        .wk-logo img { max-height: 48px; max-width: 220px; width: auto; height: auto; mix-blend-mode: multiply; }
        .wk-word { font-weight: 800; font-size: 28px; letter-spacing: 0.01em; }
        .wk-card h2 { font-family: 'Fraunces', serif; font-weight: 400; font-size: 28px; letter-spacing: -0.02em; margin: 0; }
        .wk-meta { font-size: 14px; color: rgba(26,24,21,0.6); margin: -6px 0 0; }
        .wk-card p { margin: 0; font-size: 16px; line-height: 1.65; color: rgba(26,24,21,0.8); }
        .wk-foot { margin-top: auto; padding-top: 8px; }
        .wk-link { color: var(--cb-green); font-weight: 500; text-decoration: none; border-bottom: 1px solid currentColor; }
        .wk-link:focus-visible { outline: 2px solid var(--cb-green); outline-offset: 3px; }
        .wk-soon { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; color: var(--cb-paper); background: var(--cb-green); padding: 6px 12px; border-radius: 999px; }
      `}</style>
      <ul className="wk-list">
        {WORK.map((w) => (
          <li key={w.key}>
            <article className={`wk-card${w.soon ? ' is-soon' : ''}`}>
              <div className="wk-logo">{LOGOS[w.key] ? <img src={LOGOS[w.key]} alt="" loading="lazy" /> : <span className="wk-word">{w.name.toUpperCase()}</span>}</div>
              <h2>{w.name}</h2>
              <p className="wk-meta">{w.sector[lang] ?? w.sector.nl} · {w.place}</p>
              <p>{w[lang] ?? w.nl}</p>
              <div className="wk-foot">
                {w.soon
                  ? <span className="wk-soon">{t.soon}</span>
                  : <a className="wk-link" href={w.url} target="_blank" rel="noopener noreferrer">{t.visit}</a>}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </PageLayout>
  );
}
