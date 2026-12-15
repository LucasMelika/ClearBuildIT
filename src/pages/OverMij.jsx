import PageLayout, { usePageText } from '../components/PageLayout.jsx';
import { PAGES } from '../content/pages.js';
import { personSchema } from '../utils/seoSchemas.js';
import { useI18n } from '../i18n.jsx';
import lucasPhoto from '../assets/lucas.png';

export default function OverMij() {
  const { lang } = usePageText();
  const { T } = useI18n();
  const page = PAGES.over;
  const c = page[lang] ?? page.nl;
  const A = T.about;

  return (
    <PageLayout path={page.path} seo={page.seo} jsonLd={[personSchema]} crumbs={[{ name: c.crumb, seoName: page.nl.crumb, path: page.path }]}
      title={c.title} titleEm={c.titleEm} lede={A.lede} related={page.related}>
      <style>{`
        .om-photo { margin: 0; max-width: 340px; }
        .om-photo img { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: center 20%; border-radius: 20px; background: var(--cb-ink); }
        .om-quote { font-family: 'Fraunces', serif; font-style: italic; font-weight: 300; font-size: clamp(24px, 2.4vw, 32px); line-height: 1.2; margin: 28px 0 0; color: var(--cb-ink); }
        .om-exp { list-style: none; padding: 0; margin: 0; display: grid; gap: 22px; }
        .om-exp b { display: block; font-size: 17px; font-weight: 500; }
        .om-exp span { display: block; font-size: 14px; color: rgba(26,24,21,0.6); margin: 2px 0 6px; }
        .om-facts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 32px; margin: 0; }
        .om-facts dt { font-size: 14px; color: rgba(26,24,21,0.6); }
        .om-facts dd { margin: 2px 0 0; font-size: 16px; }
      `}</style>
      <section className="pg-section">
        <figure className="om-photo"><img src={lucasPhoto} alt={T.hero.card.name} width="480" height="640" /></figure>
        <div className="pg-text">
          <p>{A.p1}</p>
          <p>{A.p2}</p>
          <p>{A.p3}</p>
          <p className="om-quote">{A.quote}</p>
        </div>
      </section>
      <section className="pg-section">
        <h2>{A.doLabel} / {A.dontLabel}</h2>
        <div className="pg-text">
          <ul>{A.doItems.map((i) => <li key={i}>{i}</li>)}</ul>
          <p style={{ margin: '24px 0 8px', fontWeight: 500 }}>{A.dontLabel}</p>
          <ul>{A.dontItems.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
      </section>
      <section className="pg-section">
        <h2>{A.expLabel}</h2>
        <ol className="om-exp pg-text">
          {A.experience.map((e) => (
            <li key={`${e.org}-${e.period}`}><b>{e.role}, {e.org}</b><span>{e.type} · {e.period}</span><p>{e.desc}</p></li>
          ))}
        </ol>
      </section>
      <section className="pg-section">
        <h2>{A.factsLabel}</h2>
        <dl className="om-facts">
          {A.facts.map((f) => <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>)}
        </dl>
      </section>
    </PageLayout>
  );
}
