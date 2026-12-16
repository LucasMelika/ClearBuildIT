import Seo from '../components/Seo.jsx';
import { BlockStyles, BlockHero, BlockSplit, BlockDark, BlockSteps, StandardClosing, closingCopy } from '../components/Blocks.jsx';
import { PAGES } from '../content/pages.js';
import { personSchema, breadcrumbSchema } from '../utils/seoSchemas.js';
import { useI18n, whatsappLink, mailLink } from '../i18n.jsx';
import lucasPhoto from '../assets/lucas.png';

const T = {
  nl: { badge: 'Oprichter van ClearBuildIT', secondary: 'Bekijk het werk', storyTitle: 'Een ontwerp', storyEm: 'tot leven zien komen.', expTitle: 'Werk', expEm: 'ervaring.', principles: 'Wat ik wel', principlesEm: 'en niet doe.' },
  en: { badge: 'Founder of ClearBuildIT', secondary: 'View the work', storyTitle: 'Seeing a design', storyEm: 'come to life.', expTitle: 'Work', expEm: 'experience.', principles: 'What I do', principlesEm: 'and don’t.' },
};
const FACT_ICONS = ['pin', 'calendar', 'clock', 'key'];

function Photo({ alt, quote }) {
  return (
    <figure style={{ margin: 0, position: 'relative', maxWidth: 460, justifySelf: 'end' }}>
      <img src={lucasPhoto} alt={alt} width="480" height="640" style={{ display: 'block', width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', objectPosition: 'center 20%', borderRadius: 28, background: 'var(--cb-ink)', boxShadow: '0 40px 80px -40px rgba(26,24,21,0.55)' }} />
      <figcaption style={{ position: 'absolute', left: 16, bottom: 20, maxWidth: 'min(300px, calc(100% - 32px))', padding: '16px 20px', borderRadius: 18, background: 'var(--cb-paper)', border: '1px solid rgba(26,24,21,0.1)', boxShadow: '0 24px 48px -28px rgba(26,24,21,0.5)', fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontWeight: 400, fontSize: 20, lineHeight: 1.4, letterSpacing: 0, fontVariationSettings: '"opsz" 24, "SOFT" 0', color: 'var(--cb-ink)' }}>
        “{quote}”
      </figcaption>
    </figure>
  );
}

function DoDont({ A }) {
  return (
    <div className="bk-dark-cols is-2">
      {[[A.doLabel, A.doItems, '+'], [A.dontLabel, A.dontItems, '×']].map(([label, items, mark], i) => (
        <div key={label} className="rv-item" style={{ '--i': i }}>
          <h3 style={{ marginBottom: 14 }}>{label}</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
            {items.map((it) => <li key={it} style={{ display: 'flex', gap: 10, fontSize: 15, lineHeight: 1.55, color: 'rgba(246,242,232,0.78)' }}><span style={{ color: i ? 'rgba(246,242,232,0.45)' : 'var(--cb-green-soft)', fontWeight: 700 }}>{mark}</span>{it}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function OverMij() {
  const { lang, T: I } = useI18n();
  const A = I.about;
  const page = PAGES.over;
  const c = page[lang] ?? page.nl;
  const t = T[lang] ?? T.nl;
  const cl = closingCopy(lang);

  return (
    <main className="bk" style={{ background: 'var(--cb-paper)' }}>
      <Seo title={page.seo.title} description={page.seo.description} path={page.path}
        jsonLd={[personSchema, breadcrumbSchema([{ name: 'Home', path: '/' }, { name: page.nl.crumb, path: page.path }])]} />
      <BlockStyles />
      <BlockHero crumbs={[{ name: cl.home, path: '/' }, { name: c.crumb, path: page.path }]} badge={t.badge} title={c.title} titleEm={c.titleEm} lede={A.lede}
        primary={{ label: cl.quote, to: '/#offerte' }} secondary={{ label: t.secondary, to: '/werk' }}
        facts={A.facts.slice(0, 3).map((f, i) => ({ icon: FACT_ICONS[i], label: `${f.k}: ${f.v}` }))}
        visual={<Photo alt={I.hero.card.name} quote={A.quote} />} />
      <BlockSplit title={t.storyTitle} titleEm={t.storyEm} body={[A.p1, A.p2, A.p3]}
        visual={<div style={{ display: 'grid', gap: 12 }}>{A.tags.map((tag, i) => <span key={tag} className="rv-item" style={{ '--i': i, padding: '14px 18px', borderRadius: 14, background: i % 3 === 0 ? 'var(--cb-ink)' : 'var(--cb-paper-2)', color: i % 3 === 0 ? 'var(--cb-paper)' : 'var(--cb-ink)', fontWeight: 600, border: '1px solid rgba(26,24,21,0.1)', justifySelf: i % 2 ? 'end' : 'start', minWidth: '55%' }}>{tag}</span>)}</div>} />
      <BlockDark title={t.principles} titleEm={t.principlesEm}><DoDont A={A} /></BlockDark>
      <BlockSteps title={t.expTitle} titleEm={t.expEm} steps={A.experience.map((e) => ({ title: `${e.role}, ${e.org}`, text: `${e.type} · ${e.period}. ${e.desc}` }))} />
      <StandardClosing lang={lang} whatsappLink={whatsappLink} mailLink={mailLink}
        related={page.related.map((k) => ({ to: PAGES[k].path, label: PAGES[k][lang]?.crumb ?? PAGES[k].nl.crumb }))} />
    </main>
  );
}
