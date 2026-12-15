import Seo from '../components/Seo.jsx';
import { BrandVisual } from '../components/Visuals.jsx';
import {
  BlockStyles, BlockHero, BlockSteps, BlockDark, BlockFeatures, BlockStatement, BlockFaq, StandardClosing, closingCopy,
} from '../components/Blocks.jsx';
import { PAGES } from '../content/pages.js';
import { serviceSchema, faqSchema, breadcrumbSchema } from '../utils/seoSchemas.js';
import { useI18n, whatsappLink, mailLink } from '../i18n.jsx';

const COPY = {
  nl: {
    hero: {
      badge: 'Los te boeken of samen met de bouw', title: 'Webdesign en branding', titleEm: 'dat blijft staan.',
      lede: 'Een ontwerp dat past bij je merk, je klanten overtuigt en er over vijf jaar nog steeds fris uitziet.',
      secondary: 'Bekijk het werk',
      facts: [{ icon: 'swatch', label: 'Van moodboard tot design systeem' }, { icon: 'pencil', label: 'Feedback na elke stap' }, { icon: 'euro', label: 'Vaste prijs per fase' }],
    },
    steps: {
      title: 'Van idee', titleEm: 'tot ontwerp.',
      lede: 'Goed webdesign begint bij de vraag wat een bezoeker moet voelen en doen. Pas daarna kies je de vorm.',
      items: [
        { title: 'Moodboard', text: 'De sfeer en richting, voordat er iets getekend wordt.' },
        { title: 'Wireframes', text: 'De opbouw van elke pagina, zodat de inhoud logisch leest.' },
        { title: 'Uitgewerkt ontwerp', text: 'Typografie, kleur, beeld en details, voor telefoon en desktop.' },
        { title: 'Design systeem', text: 'Je kleuren, lettertypes en onderdelen vastgelegd, zodat alles wat volgt consistent blijft.' },
      ],
    },
    why: {
      title: 'Een eerste indruk', titleEm: 'die vertrouwen wekt.',
      lede: 'Een website is vaak de eerste indruk die een klant van je krijgt. Een verzorgd ontwerp wekt vertrouwen voordat iemand ook maar één zin heeft gelezen.',
      cols: [
        { icon: 'badge', title: 'Herkenbaar', text: 'Een ontwerp dat bij je merk past, zodat klanten je meteen herkennen.' },
        { icon: 'swatch', title: 'Consistent', text: 'Eén vastgelegde huisstijl maakt elk volgend stuk werk sneller, van social post tot offerte.' },
        { icon: 'clock', title: 'Tijdloos', text: 'Een ontwerp dat over vijf jaar nog fris oogt, in plaats van een trend die snel verveelt.' },
      ],
    },
    options: {
      title: 'Los of samen', titleEm: 'met de bouw.',
      lede: 'Kies wat bij je past. Het ontwerp sluit altijd naadloos aan op de bouw.',
      items: [
        { icon: 'pencil', title: 'Alleen het ontwerp', text: 'Je krijgt de ontwerpbestanden en het design systeem, bijvoorbeeld voor je eigen bouwer.' },
        { icon: 'window', title: 'Ontwerp en bouw', text: 'Kies je daarna voor de bouw bij ClearBuildIT, dan wordt het ontwerp pixel voor pixel opgeleverd.' },
        { icon: 'badge', title: 'Bestaand logo', text: 'Een bestaand logo werk ik graag bij of vertaal ik naar het web.' },
      ],
    },
    price: {
      title: 'Prijs en planning', big: 'Vaste prijs', bigEm: 'per fase.',
      text: 'Ook voor ontwerp geldt een vaste prijs per fase. Je ziet tussentijds altijd wat er gemaakt wordt en geeft feedback voordat we verdergaan.',
    },
    faqTitle: 'Veelgestelde vragen',
  },
  en: {
    hero: {
      badge: 'On its own or with the build', title: 'Web design and branding', titleEm: 'that lasts.',
      lede: 'A design that fits your brand, convinces your customers and still looks fresh five years from now.',
      secondary: 'View the work',
      facts: [{ icon: 'swatch', label: 'From moodboard to design system' }, { icon: 'pencil', label: 'Feedback after every step' }, { icon: 'euro', label: 'Fixed price per phase' }],
    },
    steps: {
      title: 'From idea', titleEm: 'to design.',
      lede: 'Good web design starts with what a visitor should feel and do. Only then do you choose the form.',
      items: [
        { title: 'Moodboard', text: 'Mood and direction before anything is drawn.' },
        { title: 'Wireframes', text: 'The structure of every page so the content reads logically.' },
        { title: 'Final design', text: 'Type, colour, imagery and details for phone and desktop.' },
        { title: 'Design system', text: 'Your colours, fonts and components documented for consistency.' },
      ],
    },
    why: {
      title: 'A first impression', titleEm: 'that builds trust.',
      lede: 'Your website is often the first impression a customer gets. A polished design builds trust before anyone reads a word.',
      cols: [
        { icon: 'badge', title: 'Recognisable', text: 'A design that fits your brand so customers know it is you.' },
        { icon: 'swatch', title: 'Consistent', text: 'One documented style makes every next piece of work faster.' },
        { icon: 'clock', title: 'Timeless', text: 'A design that still looks fresh in five years.' },
      ],
    },
    options: {
      title: 'On its own or', titleEm: 'with the build.',
      lede: 'Choose what suits you. The design always connects seamlessly to the build.',
      items: [
        { icon: 'pencil', title: 'Design only', text: 'You get the design files and the design system.' },
        { icon: 'window', title: 'Design and build', text: 'With the build at ClearBuildIT, the design is delivered pixel for pixel.' },
        { icon: 'badge', title: 'Existing logo', text: 'I happily refine an existing logo or translate it to the web.' },
      ],
    },
    price: {
      title: 'Price and planning', big: 'Fixed price', bigEm: 'per phase.',
      text: 'Design also comes with a fixed price per phase, and you review the work at every step.',
    },
    faqTitle: 'Frequently asked questions',
  },
};

export default function BrandingPage() {
  const { lang } = useI18n();
  const c = COPY[lang] ?? COPY.nl;
  const cl = closingCopy(lang);
  const page = PAGES.branding;
  const crumb = page[lang]?.crumb ?? page.nl.crumb;

  return (
    <main className="bk" style={{ background: 'var(--cb-paper)' }}>
      <Seo title={page.seo.title} description={page.seo.description} path={page.path}
        jsonLd={[serviceSchema({ name: page.service, description: page.seo.description, path: page.path }), faqSchema(page.nl.faq), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: page.nl.crumb, path: page.path }])]} />
      <BlockStyles />
      <BlockHero crumbs={[{ name: cl.home, path: '/' }, { name: crumb, path: page.path }]} {...c.hero}
        primary={{ label: cl.quote, to: '/#offerte' }} secondary={{ label: c.hero.secondary, to: '/werk' }} visual={<BrandVisual lang={lang} />} />
      <BlockSteps title={c.steps.title} titleEm={c.steps.titleEm} lede={c.steps.lede} steps={c.steps.items} />
      <BlockDark {...c.why} />
      <BlockFeatures {...c.options} />
      <BlockStatement {...c.price} actions={[{ label: cl.quote, to: '/#offerte' }, { label: cl.wa, to: whatsappLink(cl.waIntro) }]} />
      <BlockFaq title={c.faqTitle} items={page[lang]?.faq ?? page.nl.faq} />
      <StandardClosing lang={lang} whatsappLink={whatsappLink} mailLink={mailLink}
        related={page.related.map((k) => ({ to: PAGES[k].path, label: PAGES[k][lang]?.crumb ?? PAGES[k].nl.crumb }))} />
    </main>
  );
}
