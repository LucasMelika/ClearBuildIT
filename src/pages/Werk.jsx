import Seo from '../components/Seo.jsx';
import { LogoStack } from '../components/Visuals.jsx';
import { BlockStyles, BlockHero, StandardClosing, closingCopy, useReveal } from '../components/Blocks.jsx';
import { PAGES, WORK } from '../content/pages.js';
import { LOGOS, logoFor } from '../content/logos.js';
import { canonicalUrl } from '../seo/site.js';
import { orgRef, breadcrumbSchema } from '../utils/seoSchemas.js';
import { useI18n, whatsappLink, mailLink } from '../i18n.jsx';

const T = {
  nl: {
    badge: 'Werk en klanten', secondary: 'Website laten maken', visit: 'Bekijk de site', soon: 'Binnenkort live',
    facts: [{ icon: 'badge', label: 'Elke site maatwerk' }, { icon: 'search', label: 'Gebouwd om gevonden te worden' }, { icon: 'phone', label: 'Op elk scherm getest' }],
    listTitle: 'Projecten', listEm: 'op een rij.',
  },
  en: {
    badge: 'Work and clients', secondary: 'Website design', visit: 'Visit the site', soon: 'Launching soon',
    facts: [{ icon: 'badge', label: 'Every site custom' }, { icon: 'search', label: 'Built to be found' }, { icon: 'phone', label: 'Tested on every screen' }],
    listTitle: 'Projects', listEm: 'at a glance.',
  },
};

function Cases({ lang, t }) {
  const ref = useReveal();
  return (
    <section className="bk-sec">
      <style>{`
        .wk-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
        @media (max-width: 900px) { .wk-grid { grid-template-columns: minmax(0, 1fr); } }
        .wk-case { height: 100%; display: flex; flex-direction: column; border-radius: 24px; overflow: hidden; background: var(--cb-paper); border: 1px solid rgba(26,24,21,0.12); transition: transform 220ms ease, box-shadow 220ms ease; }
        .wk-case:hover { transform: translateY(-3px); box-shadow: 0 30px 60px -36px rgba(26,24,21,0.45); }
        .wk-case.is-soon { border-style: dashed; border-color: color-mix(in oklab, var(--cb-green) 45%, transparent); }
        .wk-top { height: 150px; display: grid; place-items: center; background: var(--cb-paper-2); position: relative; padding: 0 28px; }
        .wk-top img { max-height: 54px; max-width: 70%; mix-blend-mode: multiply; }
        .wk-top img.tall { max-height: 110px; }
        .wk-top .mw { display: inline-flex; align-items: center; gap: 12px; font-weight: 800; font-size: 20px; }
        .wk-top .mw img { max-height: 50px; }
        .wk-top .w { font-weight: 800; font-size: 32px; }
        .wk-flag { position: absolute; top: 14px; right: 14px; font-size: 12px; font-weight: 600; padding: 5px 10px; border-radius: 999px; background: var(--cb-paper); border: 1px solid rgba(26,24,21,0.12); }
        .wk-flag.soon { background: var(--cb-green); color: var(--cb-paper); border-color: var(--cb-green); }
        .wk-body { padding: 26px 28px 28px; display: flex; flex-direction: column; gap: 10px; flex: 1; }
        .wk-body h3 { font-family: 'Fraunces', serif; font-weight: 400; font-size: 28px; letter-spacing: -0.02em; margin: 0; }
        .wk-meta { font-size: 14px; color: rgba(26,24,21,0.6); margin: 0; }
        .wk-body p { margin: 0; font-size: 16px; line-height: 1.65; color: rgba(26,24,21,0.8); }
        .wk-link { margin-top: auto; padding-top: 10px; color: var(--cb-green); font-weight: 600; text-decoration: none; }
        .wk-link::after { content: " →"; }
        .wk-link:focus-visible { outline: 2px solid var(--cb-green); outline-offset: 3px; }
        @media (prefers-reduced-motion: reduce) { .wk-case:hover { transform: none; } }
      `}</style>
      <div className="bk-wrap rv" ref={ref}>
        <div className="bk-head"><h2 className="bk-title">{t.listTitle} <em>{t.listEm}</em></h2></div>
        <ul className="wk-grid">
          {WORK.map((w, i) => {
            const logo = logoFor(w.key);
            return (
              <li key={w.key} className="rv-item" style={{ '--i': i }}>
                <article className={`wk-case${w.soon ? ' is-soon' : ''}`}>
                  <div className="wk-top">
                    {logo?.word ? <span className="mw"><img src={logo.src} alt="" />{logo.word}</span>
                      : logo?.src ? <img src={logo.src} alt="" className={logo.tall ? 'tall' : undefined} /> : <span className="w">{w.name.toUpperCase()}</span>}
                    {w.soon ? <span className="wk-flag soon">{t.soon}</span> : w.key === 'autosleutelsnel-be' ? <span className="wk-flag">BE</span> : w.key === 'autosleutelsnel' ? <span className="wk-flag">NL</span> : null}
                  </div>
                  <div className="wk-body">
                    <h3>{w.name}</h3>
                    <p className="wk-meta">{w.sector[lang] ?? w.sector.nl} · {w.place}</p>
                    <p>{w[lang] ?? w.nl}</p>
                    {!w.soon && <a className="wk-link" href={w.url} target="_blank" rel="noopener noreferrer">{t.visit}</a>}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default function Werk() {
  const { lang } = useI18n();
  const page = PAGES.werk;
  const c = page[lang] ?? page.nl;
  const t = T[lang] ?? T.nl;
  const cl = closingCopy(lang);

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
    <main className="bk" style={{ background: 'var(--cb-paper)' }}>
      <Seo title={page.seo.title} description={page.seo.description} path={page.path}
        jsonLd={[itemList, breadcrumbSchema([{ name: 'Home', path: '/' }, { name: page.nl.crumb, path: page.path }])]} />
      <BlockStyles />
      <BlockHero crumbs={[{ name: cl.home, path: '/' }, { name: c.crumb, path: page.path }]} badge={t.badge} title={c.title} titleEm={c.titleEm} lede={c.lede}
        primary={{ label: cl.quote, to: '/#offerte' }} secondary={{ label: t.secondary, to: '/website-laten-maken' }} facts={t.facts} visual={<LogoStack logos={LOGOS} />} />
      <Cases lang={lang} t={t} />
      <StandardClosing lang={lang} whatsappLink={whatsappLink} mailLink={mailLink}
        related={page.related.map((k) => ({ to: PAGES[k].path, label: PAGES[k][lang]?.crumb ?? PAGES[k].nl.crumb }))} />
    </main>
  );
}
