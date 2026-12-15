import Seo from '../components/Seo.jsx';
import DesignAnimation from '../components/DesignAnimation.jsx';
import {
  BlockStyles, BlockHero, BlockFeatures, BlockSplit, BlockSteps, BlockStatement, BlockFaq, BlockClosing, Bars, LogoWall, useReveal,
} from '../components/Blocks.jsx';
import { PAGES } from '../content/pages.js';
import { CITIES } from '../content/cities.js';
import { serviceSchema, faqSchema, breadcrumbSchema } from '../utils/seoSchemas.js';
import { useI18n, whatsappLink, mailLink } from '../i18n.jsx';
import { Link } from 'react-router-dom';
import asnMark from '../assets/asn-beeldmerk.png';
import raffaLogo from '../assets/clients/raffa.png';
import yougoLogo from '../assets/clients/yougo24.png';
import aehLogo from '../assets/clients/aeh.png';
import veluwsekantLogo from '../assets/clients/veluwsekant.png';

const LOGOS = [
  { name: 'Autosleutel Snel', src: asnMark, word: 'AUTOSLEUTEL SNEL' },
  { name: 'Raffa Personal Training', src: raffaLogo },
  { name: 'YouGo24', src: yougoLogo },
  { name: 'Oduree' },
  { name: 'Auto Elektronica Haaglanden', src: aehLogo },
  { name: 'Garage Veluwsekant', src: veluwsekantLogo },
];

const COPY = {
  nl: {
    home: 'Home',
    hero: {
      badge: 'Voor ondernemers in heel Nederland',
      title: 'Website laten maken', titleEm: 'die bij je vak past.',
      lede: 'Een maatwerk bedrijfswebsite, ontworpen en gebouwd door één vast aanspreekpunt. Snel, goed vindbaar en zonder templates.',
      primary: 'Vraag een offerte aan', secondary: 'Bekijk het werk',
      facts: [{ icon: 'euro', label: 'Vaste prijs per fase' }, { icon: 'clock', label: 'Reactie binnen 24 uur' }, { icon: 'key', label: 'Code en toegang zijn van jou' }],
    },
    features: {
      title: 'Wat je', titleEm: 'krijgt.',
      lede: 'Je website wordt vanaf nul ontworpen rond jouw bedrijf, je klanten en je vak. Geen thema dat duizend andere bedrijven ook gebruiken.',
      items: [
        { icon: 'swatch', title: 'Eigen ontwerp', text: 'In je eigen huisstijl, gemaakt om te laten zien waarom klanten voor jou kiezen.' },
        { icon: 'phone', title: 'Op elk scherm', text: 'Mobiel eerst ontworpen en getest op telefoon, tablet en laptop.' },
        { icon: 'bolt', title: 'Snelle laadtijden', text: 'Een trage site kost bezoekers en posities in Google. Snelheid is standaard, geen extra.' },
        { icon: 'search', title: 'Vindbaar vanaf dag één', text: 'Per pagina een eigen titel en beschrijving, structured data, een sitemap en schone URL’s.' },
        { icon: 'pencil', title: 'Zelf te beheren', text: 'Teksten en foto’s aanpassen via een gebruiksvriendelijk CMS, of laat het beheer aan mij.' },
        { icon: 'server', title: 'Hosting geregeld', text: 'Via Strato met SSL, monitoring en back-ups. Bij oplevering draag ik alles over.' },
      ],
    },
    who: {
      title: 'Voor bedrijven die', titleEm: 'serieus genomen willen worden.',
      body: ['Voor vakbedrijven, dienstverleners, zzp’ers en het mkb die online net zo professioneel willen overkomen als in hun werk. Ik bouwde onder meer websites voor een autosleutelspecialist, een personal trainer, een autogarage, een taxiservice en een webshop.'],
      link: 'Bekijk het werk',
    },
    steps: {
      title: 'Zo', titleEm: 'verloopt het.',
      lede: 'Vier heldere fasen, met vaste momenten om mee te kijken.',
      items: [
        { title: 'Kennismaking', text: 'Een gratis gesprek via video, telefoon of WhatsApp over je bedrijf, je klanten en wat de site moet opleveren.' },
        { title: 'Plan en ontwerp', text: 'Een projectplan met vaste prijs per fase. Daarna moodboard, wireframes en het uitgewerkte ontwerp.' },
        { title: 'Bouw met previews', text: 'Elke week een preview, zodat je vanaf dag één meekijkt en direct kunt bijsturen.' },
        { title: 'Livegang', text: 'Domein, hosting en SSL geregeld, en code en toegang volledig aan je overgedragen.' },
      ],
    },
    time: {
      title: 'Van gesprek tot', titleEm: 'live.',
      lede: 'Hoe lang het duurt hangt af van de omvang van je site. Gemiddeld is dit de doorlooptijd.',
      bars: [
        { label: 'Compacte one-pager', value: '1 tot 2 weken', from: 1, to: 2 },
        { label: 'Bedrijfswebsite met CMS', value: '3 tot 5 weken', from: 3, to: 5 },
        { label: 'Maatwerk', value: '6 weken of meer', from: 6, to: 8 },
      ],
      axis: '8 weken',
    },
    price: {
      title: 'Wat kost een website laten maken?', big: 'Vaste prijs', bigEm: 'per fase.',
      text: 'Je betaalt een vaste prijs per fase, opgesplitst in duidelijke onderdelen. Vertel kort wat je nodig hebt en je krijgt binnen 24 uur een eerlijke inschatting. Past het niet, dan zeg ik dat ook.',
      actions: [{ label: 'Vraag een offerte aan', to: '/#offerte' }, { label: 'Veelgestelde vragen', to: '/veelgestelde-vragen' }],
    },
    area: {
      title: 'Door heel', titleEm: 'Nederland.',
      lede: 'ClearBuildIT werkt voor bedrijven in heel Nederland. Kennismaken en overleggen gaat via video, telefoon of WhatsApp. Hieronder de grootste steden; werk je ergens anders, dan ben je net zo welkom.',
    },
    faqTitle: 'Veelgestelde vragen',
    closing: {
      relatedTitle: 'Verder lezen',
      ctaTitle: 'Benieuwd wat', ctaTitleEm: 'het kost?',
      ctaText: 'Vertel kort wat je nodig hebt. Je krijgt binnen 24 uur een eerlijke reactie met een vaste prijs per fase. Geen verplichtingen.',
      wa: 'Via WhatsApp', mail: 'Via e-mail', waIntro: 'Beste Lucas, ik wil graag een vrijblijvende offerte aanvragen.', mailSubject: 'Offerteaanvraag',
    },
  },
  en: {
    home: 'Home',
    hero: {
      badge: 'For businesses across the Netherlands',
      title: 'Get a website built', titleEm: 'that fits your craft.',
      lede: 'A custom business website, designed and built by one dedicated point of contact. Fast, easy to find and without templates.',
      primary: 'Request a quote', secondary: 'View the work',
      facts: [{ icon: 'euro', label: 'Fixed price per phase' }, { icon: 'clock', label: 'Reply within 24 hours' }, { icon: 'key', label: 'Code and access are yours' }],
    },
    features: {
      title: 'What you', titleEm: 'get.',
      lede: 'Your website is designed from scratch around your business, your customers and your craft.',
      items: [
        { icon: 'swatch', title: 'Your own design', text: 'In your brand style, made to show why customers choose you.' },
        { icon: 'phone', title: 'On every screen', text: 'Mobile-first and tested on phone, tablet and laptop.' },
        { icon: 'bolt', title: 'Fast load times', text: 'A slow site costs visitors and Google rankings. Speed is standard.' },
        { icon: 'search', title: 'Findable from day one', text: 'A unique title and description per page, structured data, a sitemap and clean URLs.' },
        { icon: 'pencil', title: 'Easy to manage', text: 'Edit texts and photos in a friendly CMS, or leave the upkeep to me.' },
        { icon: 'server', title: 'Hosting arranged', text: 'With Strato, including SSL, monitoring and backups. Everything is handed over.' },
      ],
    },
    who: {
      title: 'For businesses that', titleEm: 'want to be taken seriously.',
      body: ['For trades, service providers, freelancers and SMEs that want to look as professional online as they are in their work. I built sites for a car key specialist, a personal trainer, a car garage, a taxi service and a web shop, among others.'],
      link: 'View the work',
    },
    steps: {
      title: 'How it', titleEm: 'works.',
      lede: 'Four clear phases with fixed review moments.',
      items: [
        { title: 'Introduction', text: 'A free call by video, phone or WhatsApp about your business, your customers and your goals.' },
        { title: 'Plan and design', text: 'A project plan with a fixed price per phase, then moodboard, wireframes and the final design.' },
        { title: 'Build with previews', text: 'A preview every week so you are involved from day one.' },
        { title: 'Launch', text: 'Domain, hosting and SSL arranged, and code and access fully handed over.' },
      ],
    },
    time: {
      title: 'From first call to', titleEm: 'live.',
      lede: 'How long it takes depends on the size of your site. On average:',
      bars: [
        { label: 'Compact one-pager', value: '1 to 2 weeks', from: 1, to: 2 },
        { label: 'Business website with CMS', value: '3 to 5 weeks', from: 3, to: 5 },
        { label: 'Custom work', value: '6 weeks or more', from: 6, to: 8 },
      ],
      axis: '8 weeks',
    },
    price: {
      title: 'What does a website cost?', big: 'Fixed price', bigEm: 'per phase.',
      text: 'You pay a fixed price per phase, split into clear deliverables. Tell me briefly what you need and you get an honest estimate within 24 hours.',
      actions: [{ label: 'Request a quote', to: '/#offerte' }, { label: 'FAQ', to: '/veelgestelde-vragen' }],
    },
    area: {
      title: 'Across the', titleEm: 'Netherlands.',
      lede: 'ClearBuildIT works for businesses across the Netherlands. Meetings happen by video, phone or WhatsApp. Below are the largest cities; anywhere else is just as welcome.',
    },
    faqTitle: 'Frequently asked questions',
    closing: {
      relatedTitle: 'Read more',
      ctaTitle: 'Curious what', ctaTitleEm: 'it costs?',
      ctaText: 'Tell me briefly what you need. You get an honest reply with a fixed price per phase within 24 hours. No obligations.',
      wa: 'Via WhatsApp', mail: 'Via email', waIntro: 'Hi Lucas, I would like to request a free quote.', mailSubject: 'Quote request',
    },
  },
};

function CityChips({ lang }) {
  const ref = useReveal();
  const byProvince = CITIES.reduce((acc, c) => ({ ...acc, [c.province]: [...(acc[c.province] ?? []), c] }), {});
  return (
    <div className="bk-prov rv" ref={ref}>
      {Object.keys(byProvince).sort((a, b) => a.localeCompare(b, 'nl')).map((p, i) => (
        <div key={p} className="rv-item" style={{ '--i': i }}>
          <h3>{p}</h3>
          <ul className="bk-chips">
            {byProvince[p].sort((a, b) => a.name.localeCompare(b.name, 'nl')).map((c) => (
              <li key={c.slug}><Link to={`/website-laten-maken/${c.slug}`} aria-label={lang === 'en' ? `Website design in ${c.name}` : `Website laten maken in ${c.name}`}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function WebsitePage() {
  const { lang } = useI18n();
  const c = COPY[lang] ?? COPY.nl;
  const page = PAGES.websites;
  const faq = page[lang]?.faq ?? page.nl.faq;
  const crumbs = [{ name: c.home, path: '/' }, { name: page[lang]?.crumb ?? page.nl.crumb, path: page.path }];

  return (
    <main className="bk" style={{ background: 'var(--cb-paper)' }}>
      <Seo
        title={page.seo.title}
        description={page.seo.description}
        path={page.path}
        jsonLd={[
          serviceSchema({ name: page.service, description: page.seo.description, path: page.path }),
          faqSchema(page.nl.faq),
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: page.nl.crumb, path: page.path }]),
        ]}
      />
      <BlockStyles />
      <BlockHero
        crumbs={crumbs}
        badge={c.hero.badge}
        title={c.hero.title}
        titleEm={c.hero.titleEm}
        lede={c.hero.lede}
        primary={{ label: c.hero.primary, to: '/#offerte' }}
        secondary={{ label: c.hero.secondary, to: '/werk' }}
        facts={c.hero.facts}
        visual={<DesignAnimation />}
      />
      <BlockFeatures {...c.features} />
      <BlockSplit title={c.who.title} titleEm={c.who.titleEm} body={c.who.body} visual={<LogoWall logos={LOGOS} />}>
        <div className="bk-actions"><Link className="bk-btn bk-btn-ghost" to="/werk">{c.who.link}</Link></div>
      </BlockSplit>
      <BlockSteps title={c.steps.title} titleEm={c.steps.titleEm} lede={c.steps.lede} steps={c.steps.items} />
      <BlockSplit reverse title={c.time.title} titleEm={c.time.titleEm} lede={c.time.lede} visual={<Bars bars={c.time.bars} max={8} axisLabel={c.time.axis} />} />
      <BlockStatement {...c.price} />
      <section className="bk-sec" id="werkgebied" style={{ scrollMarginTop: 100 }}>
        <div className="bk-wrap">
          <div className="bk-head"><h2 className="bk-title">{c.area.title} <em>{c.area.titleEm}</em></h2><p className="bk-lede">{c.area.lede}</p></div>
          <CityChips lang={lang} />
        </div>
      </section>
      <BlockFaq title={c.faqTitle} items={faq} />
      <BlockClosing
        relatedTitle={c.closing.relatedTitle}
        related={page.related.map((k) => ({ to: PAGES[k].path, label: PAGES[k][lang]?.crumb ?? PAGES[k].nl.crumb }))}
        ctaTitle={c.closing.ctaTitle}
        ctaTitleEm={c.closing.ctaTitleEm}
        ctaText={c.closing.ctaText}
        actions={[
          { label: c.closing.wa, to: whatsappLink(c.closing.waIntro) },
          { label: c.closing.mail, to: mailLink(c.closing.mailSubject) },
        ]}
      />
    </main>
  );
}
