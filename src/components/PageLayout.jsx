import { Link } from 'react-router-dom';
import Seo from './Seo.jsx';
import { breadcrumbSchema } from '../utils/seoSchemas.js';
import { PAGES } from '../content/pages.js';
import { useI18n, whatsappLink, mailLink } from '../i18n.jsx';
import { WhatsAppIcon, MailIcon } from './ContactForm.jsx';

const L = {
  nl: { home: 'Home', related: 'Verder lezen', faq: 'Veelgestelde vragen', ctaTitle: 'Benieuwd wat het kost?', ctaText: 'Vertel kort wat je nodig hebt. Je krijgt binnen 24 uur een eerlijke reactie met een vaste prijs per fase. Geen verplichtingen.', wa: 'Via WhatsApp', mail: 'Via e-mail', waIntro: 'Beste Lucas, ik wil graag een vrijblijvende offerte aanvragen.', mailSubject: 'Offerteaanvraag' },
  en: { home: 'Home', related: 'Read more', faq: 'Frequently asked questions', ctaTitle: 'Curious what it costs?', ctaText: 'Tell me briefly what you need. You get an honest reply with a fixed price per phase within 24 hours. No obligations.', wa: 'Via WhatsApp', mail: 'Via email', waIntro: 'Hi Lucas, I would like to request a free quote.', mailSubject: 'Quote request' },
};

export const usePageText = () => {
  const { lang } = useI18n();
  return { lang, L: L[lang] ?? L.nl };
};

/** Shared shell for deeper pages: head tags, breadcrumb, title block, content, related links and a quote call-to-action. */
export default function PageLayout({ path, seo, jsonLd = [], crumbs, title, titleEm, lede, related = [], children }) {
  const { lang, L: t } = usePageText();
  const trail = [{ name: t.home, path: '/' }, ...crumbs];
  const schemaTrail = [{ name: 'Home', path: '/' }, ...crumbs.map((c) => ({ name: c.seoName ?? c.name, path: c.path }))];

  return (
    <main className="pg">
      <Seo title={seo.title} description={seo.description} path={path} jsonLd={[...jsonLd, breadcrumbSchema(schemaTrail)]} />
      <style>{`
        .pg { background: var(--cb-paper); color: var(--cb-ink); font-family: 'Geist', system-ui, sans-serif; }
        .pg-wrap { max-width: 1240px; margin: 0 auto; padding: 0 32px; }
        @media (max-width: 760px) { .pg-wrap { padding: 0 22px; } }
        .pg-head { padding: 150px 0 72px; border-bottom: 1px solid rgba(26,24,21,0.12); }
        @media (max-width: 760px) { .pg-head { padding: 120px 0 56px; } }
        .pg-crumbs { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; margin: 0 0 28px; padding: 0; font-size: 14px; color: rgba(26,24,21,0.6); }
        .pg-crumbs li + li::before { content: "/"; margin-right: 8px; color: rgba(26,24,21,0.35); }
        .pg-crumbs a { color: inherit; text-decoration: none; }
        .pg-crumbs a:hover { color: var(--cb-green); }
        .pg-title { font-family: 'Fraunces', 'Times New Roman', serif; font-weight: 400; font-variation-settings: "opsz" 144, "SOFT" 50;
          font-size: clamp(40px, 6vw, 84px); line-height: 0.98; letter-spacing: -0.035em; margin: 0; max-width: 18ch; }
        .pg-title em { font-style: italic; font-weight: 300; color: var(--cb-green); letter-spacing: -0.02em; }
        .pg-lede { margin: 28px 0 0; font-size: 19px; line-height: 1.6; color: rgba(26,24,21,0.75); max-width: 58ch; }
        .pg-body { padding: 72px 0 24px; }
        .pg-section { display: grid; grid-template-columns: minmax(0, 340px) minmax(0, 1fr); gap: 48px; padding: 40px 0; border-top: 1px solid rgba(26,24,21,0.1); scroll-margin-top: 110px; }
        .pg-section:first-child { border-top: 0; padding-top: 0; }
        @media (max-width: 900px) { .pg-section { grid-template-columns: minmax(0, 1fr); gap: 16px; } }
        .pg-section h2 { font-family: 'Fraunces', 'Times New Roman', serif; font-weight: 400; font-size: clamp(26px, 2.6vw, 34px); line-height: 1.1; letter-spacing: -0.02em; margin: 0; }
        .pg-text p { font-size: 17px; line-height: 1.7; color: rgba(26,24,21,0.8); margin: 0 0 16px; max-width: 64ch; }
        .pg-text ul { margin: 4px 0 0; padding: 0; list-style: none; display: grid; gap: 10px; max-width: 64ch; }
        .pg-text li { position: relative; padding-left: 22px; font-size: 17px; line-height: 1.6; color: rgba(26,24,21,0.8); }
        .pg-text li::before { content: ""; position: absolute; left: 0; top: 11px; width: 8px; height: 8px; border-radius: 50%; background: var(--cb-green); }
        .pg-text a { color: var(--cb-green); }
        .pg-faq { border-top: 1px solid rgba(26,24,21,0.14); }
        .pg-faq details { border-bottom: 1px solid rgba(26,24,21,0.14); }
        .pg-faq summary { cursor: pointer; list-style: none; padding: 22px 0; font-size: 19px; font-weight: 500; letter-spacing: -0.01em; display: flex; justify-content: space-between; gap: 16px; }
        .pg-faq summary::-webkit-details-marker { display: none; }
        .pg-faq summary::after { content: "+"; color: var(--cb-green); font-size: 22px; line-height: 1; }
        .pg-faq details[open] summary::after { content: "\\2212"; }
        .pg-faq summary:focus-visible { outline: 2px solid var(--cb-green); outline-offset: 4px; }
        .pg-faq details p { margin: 0 0 22px; font-size: 16px; line-height: 1.65; color: rgba(26,24,21,0.78); max-width: 70ch; }
        .pg-related { padding: 56px 0; }
        .pg-related h2 { font-size: 14px; font-weight: 500; color: rgba(26,24,21,0.6); margin: 0 0 16px; }
        .pg-related ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
        @media (max-width: 760px) { .pg-related ul { grid-template-columns: minmax(0, 1fr); } }
        .pg-related a { display: block; padding: 22px 24px; border: 1px solid rgba(26,24,21,0.14); border-radius: 16px; background: var(--cb-paper-2);
          color: var(--cb-ink); text-decoration: none; font-family: 'Fraunces', serif; font-size: 22px; letter-spacing: -0.01em; transition: border-color 200ms ease, transform 200ms ease; }
        .pg-related a:hover { border-color: var(--cb-green); transform: translateY(-2px); }
        .pg-related a:focus-visible { outline: 2px solid var(--cb-green); outline-offset: 3px; }
        .pg-cta { background: var(--cb-ink); color: var(--cb-paper); padding: 88px 0; position: relative; overflow: hidden; }
        .pg-cta::after { content: ""; position: absolute; left: -200px; bottom: -220px; width: 640px; height: 640px; background: radial-gradient(circle, rgba(11,126,64,0.32), transparent 60%); filter: blur(70px); pointer-events: none; }
        .pg-cta .pg-wrap { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 32px; align-items: end; }
        @media (max-width: 900px) { .pg-cta .pg-wrap { grid-template-columns: minmax(0, 1fr); } }
        .pg-cta h2 { font-family: 'Fraunces', serif; font-weight: 400; font-size: clamp(34px, 4.4vw, 56px); line-height: 1; letter-spacing: -0.03em; margin: 0; }
        .pg-cta p { margin: 18px 0 0; font-size: 17px; line-height: 1.6; color: rgba(246,242,232,0.75); max-width: 52ch; }
        .pg-cta-actions { display: flex; flex-wrap: wrap; gap: 12px; }
        .pg-btn { display: inline-flex; align-items: center; gap: 10px; padding: 16px 24px; border-radius: 999px; text-decoration: none; font-weight: 500; font-size: 15px; transition: background 200ms ease, border-color 200ms ease, transform 200ms ease; }
        .pg-btn:focus-visible { outline: 2px solid var(--cb-green-soft); outline-offset: 3px; }
        .pg-btn-primary { background: var(--cb-green); color: var(--cb-paper); }
        .pg-btn-primary:hover { transform: translateY(-1px); background: color-mix(in oklab, var(--cb-green) 85%, black); }
        .pg-btn-ghost { border: 1px solid rgba(246,242,232,0.3); color: var(--cb-paper); }
        .pg-btn-ghost:hover { border-color: var(--cb-paper); }
        @media (prefers-reduced-motion: reduce) { .pg-related a:hover, .pg-btn-primary:hover { transform: none; } }
      `}</style>

      <header className="pg-head">
        <div className="pg-wrap">
          <nav aria-label="Kruimelpad">
            <ol className="pg-crumbs">
              {trail.map((c, i) => (
                <li key={c.path}>{i < trail.length - 1 ? <Link to={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}</li>
              ))}
            </ol>
          </nav>
          <h1 className="pg-title">{title}{titleEm && <><br /><em>{titleEm}</em></>}</h1>
          {lede && <p className="pg-lede">{lede}</p>}
        </div>
      </header>

      <div className="pg-body"><div className="pg-wrap">{children}</div></div>

      {related.length > 0 && (
        <nav className="pg-related" aria-labelledby="pg-related-title">
          <div className="pg-wrap">
            <h2 id="pg-related-title">{t.related}</h2>
            <ul>
              {related.map((k) => (
                <li key={k}><Link to={PAGES[k].path}>{PAGES[k][lang]?.crumb ?? PAGES[k].nl.crumb}</Link></li>
              ))}
            </ul>
          </div>
        </nav>
      )}

      <section className="pg-cta" aria-labelledby="pg-cta-title">
        <div className="pg-wrap">
          <div>
            <h2 id="pg-cta-title">{t.ctaTitle}</h2>
            <p>{t.ctaText}</p>
          </div>
          <div className="pg-cta-actions">
            <a className="pg-btn pg-btn-primary" href={whatsappLink(t.waIntro)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} />{t.wa}</a>
            <a className="pg-btn pg-btn-ghost" href={mailLink(t.mailSubject)}><MailIcon size={18} />{t.mail}</a>
          </div>
        </div>
      </section>
    </main>
  );
}

/** Renders `sections` from src/content/pages.js. */
export function Sections({ sections, after = {} }) {
  return sections.map((s) => (
    <section className="pg-section" key={s.h2} id={s.id}>
      <h2>{s.h2}</h2>
      <div className="pg-text">
        {s.p?.map((p) => <p key={p}>{p}</p>)}
        {s.list && <ul>{s.list.map((li) => <li key={li}>{li}</li>)}</ul>}
        {after[s.id]}
      </div>
    </section>
  ));
}

export function FaqList({ items, title }) {
  return (
    <section className="pg-section" aria-label={title}>
      <h2>{title}</h2>
      <div className="pg-faq">
        {items.map((f) => (
          <details key={f.question}>
            <summary>{f.question}</summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
