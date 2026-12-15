import Seo from '../components/Seo.jsx';
import { AppVisual } from '../components/Visuals.jsx';
import {
  BlockStyles, BlockHero, BlockDark, BlockFeatures, BlockSplit, BlockSteps, BlockStatement, BlockFaq, StandardClosing, closingCopy,
} from '../components/Blocks.jsx';
import { PAGES } from '../content/pages.js';
import { serviceSchema, faqSchema, breadcrumbSchema } from '../utils/seoSchemas.js';
import { useI18n, whatsappLink, mailLink } from '../i18n.jsx';

const COPY = {
  nl: {
    hero: {
      badge: 'Op aanvraag', title: 'Apps en software', titleEm: 'op aanvraag.',
      lede: 'Een mobiele app voor iOS en Android, een webapplicatie of een AI-koppeling die werk uit handen neemt. Gebouwd door dezelfde maker als je website.',
      secondary: 'Over mijn ervaring',
      facts: [{ icon: 'phone', label: 'Apps voor iOS en Android' }, { icon: 'window', label: 'Webapplicaties op maat' }, { icon: 'sparkles', label: 'AI-koppelingen' }],
    },
    kinds: {
      title: 'Drie soorten', titleEm: 'maatwerk.',
      lede: 'Websites zijn mijn specialisme. Daarnaast bouw ik op aanvraag software die past bij hoe jouw bedrijf werkt.',
      cols: [
        { icon: 'phone', title: 'Mobiele apps', text: 'Een app voor in de App Store en Google Play, voor je klanten of je eigen team. Ontwerp en bouw uit één hand.' },
        { icon: 'window', title: 'Webapplicaties', text: 'Software die in de browser draait, op elk apparaat, zonder installatie: van klantportaal tot SaaS-platform.' },
        { icon: 'sparkles', title: 'AI-koppelingen', text: 'Terugkerend handwerk automatiseren met AI en slimme koppelingen tussen je systemen.' },
      ],
    },
    examples: {
      title: 'Wat je kunt', titleEm: 'laten bouwen.',
      lede: 'Een paar voorbeelden van wat maatwerk voor je bedrijf kan doen.',
      items: [
        { icon: 'calendar', title: 'Een app voor je klanten', text: 'Afspraken maken, bestellingen volgen of een klantenkaart altijd bij de hand.' },
        { icon: 'phone', title: 'Een app voor je team', text: 'Medewerkers die onderweg werken, registreren of overdragen vanaf hun telefoon.' },
        { icon: 'key', title: 'Een klantportaal', text: 'Klanten zien zelf hun gegevens, afspraken of documenten in.' },
        { icon: 'chip', title: 'Een dashboard', text: 'Cijfers uit verschillende bronnen overzichtelijk bij elkaar, in één scherm.' },
        { icon: 'bolt', title: 'Interne tools', text: 'Software die terugkerend werk automatiseert, zodat er tijd overblijft voor het vak.' },
        { icon: 'rocket', title: 'Een SaaS-platform', text: 'Een webapplicatie als eigen product, met accounts en abonnementen.' },
      ],
    },
    exp: {
      title: 'Ervaring met', titleEm: 'software en AI.',
      body: ['Naast ClearBuildIT ben ik Lead Software Developer bij Oduree, verantwoordelijk voor de IT en de technische infrastructuur, met de focus op AI om bedrijfsprocessen te automatiseren.', 'Eerder ontwikkelde ik bij de Provincie Zuid-Holland een dashboard voor Incident Management en bouwde ik bij DIKW Intelligence mee aan data- en softwareoplossingen.'],
      roles: [
        { role: 'Lead Software Developer', org: 'Oduree', period: 'jul. 2026 – heden' },
        { role: 'Software Developer', org: 'Provincie Zuid-Holland', period: 'sep. 2025 – jan. 2026' },
        { role: 'Software Developer', org: 'DIKW Intelligence', period: 'sep. 2023 – jun. 2024' },
      ],
    },
    steps: {
      title: 'Hoe een project', titleEm: 'loopt.',
      lede: 'Klein beginnen, snel waarde leveren, en daarna verder bouwen.',
      items: [
        { title: 'Probleem en doel', text: 'Welk probleem moet de app of software oplossen, en voor wie? Dat zoeken we eerst samen uit.' },
        { title: 'Eerste versie', text: 'We bepalen een eerste versie die snel waarde levert, met een vaste prijs per fase.' },
        { title: 'Bouwen in fasen', text: 'Je ziet regelmatig werkende tussenversies en stuurt bij waar nodig.' },
        { title: 'Oplevering', text: 'Je krijgt de code en alle toegang. Doorontwikkeling kan, verplicht is het niet.' },
      ],
    },
    fit: {
      title: 'Op aanvraag', big: 'Alleen als het', bigEm: 'echt past.',
      text: 'Omdat websites mijn specialisme zijn, neem ik app- en softwareprojecten alleen aan als ik zeker weet dat ik er goed werk voor kan leveren. Vertel kort wat je zoekt; je hoort binnen 24 uur of het past.',
    },
    faqTitle: 'Veelgestelde vragen',
  },
  en: {
    hero: {
      badge: 'On request', title: 'Apps and software', titleEm: 'on request.',
      lede: 'A mobile app for iOS and Android, a web application or an AI integration that takes work off your hands. Built by the same maker as your website.',
      secondary: 'About my experience',
      facts: [{ icon: 'phone', label: 'Apps for iOS and Android' }, { icon: 'window', label: 'Custom web applications' }, { icon: 'sparkles', label: 'AI integrations' }],
    },
    kinds: {
      title: 'Three kinds of', titleEm: 'custom work.',
      lede: 'Websites are my specialty. On request I also build software that fits how your business works.',
      cols: [
        { icon: 'phone', title: 'Mobile apps', text: 'An app in the App Store and Google Play, for your customers or your own team.' },
        { icon: 'window', title: 'Web applications', text: 'Software in the browser on any device, from customer portal to SaaS platform.' },
        { icon: 'sparkles', title: 'AI integrations', text: 'Automating repetitive work with AI and smart connections between your systems.' },
      ],
    },
    examples: {
      title: 'What you can', titleEm: 'have built.',
      lede: 'A few examples of what custom software can do for your business.',
      items: [
        { icon: 'calendar', title: 'An app for customers', text: 'Booking appointments, tracking orders or a loyalty card at hand.' },
        { icon: 'phone', title: 'An app for your team', text: 'Staff working, logging or handing over on the go.' },
        { icon: 'key', title: 'A customer portal', text: 'Customers view their own data, appointments or documents.' },
        { icon: 'chip', title: 'A dashboard', text: 'Numbers from several sources together on one screen.' },
        { icon: 'bolt', title: 'Internal tools', text: 'Software that automates recurring work.' },
        { icon: 'rocket', title: 'A SaaS platform', text: 'A web application as your own product, with accounts and subscriptions.' },
      ],
    },
    exp: {
      title: 'Experience with', titleEm: 'software and AI.',
      body: ['Besides ClearBuildIT I am Lead Software Developer at Oduree, responsible for IT and technical infrastructure with a focus on AI automation.', 'Before that I built an Incident Management dashboard for the Province of South Holland and worked on data and software at DIKW Intelligence.'],
      roles: [
        { role: 'Lead Software Developer', org: 'Oduree', period: 'Jul 2026 – now' },
        { role: 'Software Developer', org: 'Province of South Holland', period: 'Sep 2025 – Jan 2026' },
        { role: 'Software Developer', org: 'DIKW Intelligence', period: 'Sep 2023 – Jun 2024' },
      ],
    },
    steps: {
      title: 'How a project', titleEm: 'runs.',
      lede: 'Start small, deliver value fast, then build on.',
      items: [
        { title: 'Problem and goal', text: 'Which problem should the app or software solve, and for whom?' },
        { title: 'First version', text: 'We agree on a first valuable version with a fixed price per phase.' },
        { title: 'Build in phases', text: 'You regularly see working versions and steer where needed.' },
        { title: 'Delivery', text: 'You get the code and all access. Further development is optional.' },
      ],
    },
    fit: {
      title: 'On request', big: 'Only when it', bigEm: 'truly fits.',
      text: 'I only take on app and software projects when I am sure I can deliver great work. Tell me what you are looking for; you hear within 24 hours whether it fits.',
    },
    faqTitle: 'Frequently asked questions',
  },
};

function Roles({ roles }) {
  return (
    <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 12 }}>
      {roles.map((r, i) => (
        <li key={r.org} className="rv-item" style={{ '--i': i, padding: 22, borderRadius: 18, background: i === 0 ? 'var(--cb-ink)' : 'var(--cb-paper-2)', color: i === 0 ? 'var(--cb-paper)' : 'var(--cb-ink)', border: '1px solid rgba(26,24,21,0.1)' }}>
          <div style={{ fontWeight: 600, fontSize: 17 }}>{r.role}</div>
          <div style={{ fontSize: 14, opacity: 0.7, marginTop: 4 }}>{r.org} · {r.period}</div>
        </li>
      ))}
    </ul>
  );
}

export default function AppsPage() {
  const { lang } = useI18n();
  const c = COPY[lang] ?? COPY.nl;
  const cl = closingCopy(lang);
  const page = PAGES.software;
  const crumb = page[lang]?.crumb ?? page.nl.crumb;

  return (
    <main className="bk" style={{ background: 'var(--cb-paper)' }}>
      <Seo title={page.seo.title} description={page.seo.description} path={page.path}
        jsonLd={[serviceSchema({ name: page.service, description: page.seo.description, path: page.path }), faqSchema(page.nl.faq), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: page.nl.crumb, path: page.path }])]} />
      <BlockStyles />
      <BlockHero crumbs={[{ name: cl.home, path: '/' }, { name: crumb, path: page.path }]} {...c.hero}
        primary={{ label: cl.quote, to: '/#offerte' }} secondary={{ label: c.hero.secondary, to: '/over-mij' }} visual={<AppVisual lang={lang} />} />
      <BlockDark {...c.kinds} />
      <BlockFeatures {...c.examples} />
      <BlockSplit title={c.exp.title} titleEm={c.exp.titleEm} body={c.exp.body} visual={<Roles roles={c.exp.roles} />} />
      <BlockSteps title={c.steps.title} titleEm={c.steps.titleEm} lede={c.steps.lede} steps={c.steps.items} />
      <BlockStatement {...c.fit} actions={[{ label: cl.quote, to: '/#offerte' }, { label: cl.wa, to: whatsappLink(cl.waIntro) }]} />
      <BlockFaq title={c.faqTitle} items={page[lang]?.faq ?? page.nl.faq} />
      <StandardClosing lang={lang} whatsappLink={whatsappLink} mailLink={mailLink}
        related={page.related.map((k) => ({ to: PAGES[k].path, label: PAGES[k][lang]?.crumb ?? PAGES[k].nl.crumb }))} />
    </main>
  );
}
