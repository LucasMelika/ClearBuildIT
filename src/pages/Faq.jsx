import Seo from '../components/Seo.jsx';
import { ChatVisual } from '../components/Visuals.jsx';
import { BlockStyles, BlockHero, BlockFaq, StandardClosing, closingCopy } from '../components/Blocks.jsx';
import { PAGES } from '../content/pages.js';
import { faqSchema, breadcrumbSchema } from '../utils/seoSchemas.js';
import { useI18n, translations, whatsappLink, mailLink } from '../i18n.jsx';

const T = {
  nl: { badge: 'Antwoorden', secondary: 'Stel je vraag via WhatsApp', all: 'Alle vragen', short: 'Je krijgt binnen 24 uur een eerlijke inschatting met een vaste prijs per fase.', facts: [{ icon: 'clock', label: 'Reactie binnen 24 uur' }, { icon: 'euro', label: 'Vaste prijs per fase' }, { icon: 'badge', label: 'Vrijblijvend' }] },
  en: { badge: 'Answers', secondary: 'Ask via WhatsApp', all: 'All questions', short: 'You get an honest estimate with a fixed price per phase within 24 hours.', facts: [{ icon: 'clock', label: 'Reply within 24 hours' }, { icon: 'euro', label: 'Fixed price per phase' }, { icon: 'badge', label: 'No obligation' }] },
};

export default function Faq() {
  const { lang, T: I } = useI18n();
  const page = PAGES.faq;
  const c = page[lang] ?? page.nl;
  const t = T[lang] ?? T.nl;
  const cl = closingCopy(lang);
  const items = I.faq.items;

  return (
    <main className="bk" style={{ background: 'var(--cb-paper)' }}>
      <Seo title={page.seo.title} description={page.seo.description} path={page.path}
        jsonLd={[faqSchema(translations.nl.faq.items), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: page.nl.crumb, path: page.path }])]} />
      <BlockStyles />
      <BlockHero crumbs={[{ name: cl.home, path: '/' }, { name: c.crumb, path: page.path }]} badge={t.badge} title={c.title} titleEm={c.titleEm} lede={c.lede}
        primary={{ label: cl.quote, to: '/#offerte' }} secondary={{ label: t.secondary, to: whatsappLink(cl.waIntro) }} facts={t.facts}
        visual={<ChatVisual q={items[0].question} a={t.short} />} />
      <BlockFaq title={t.all} items={items} />
      <StandardClosing lang={lang} whatsappLink={whatsappLink} mailLink={mailLink}
        related={page.related.map((k) => ({ to: PAGES[k].path, label: PAGES[k][lang]?.crumb ?? PAGES[k].nl.crumb }))} />
    </main>
  );
}
