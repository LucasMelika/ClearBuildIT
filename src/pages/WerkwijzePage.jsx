import Seo from '../components/Seo.jsx';
import { ProcessVisual } from '../components/Visuals.jsx';
import {
  BlockStyles, BlockHero, BlockSteps, BlockSplit, BlockDark, BlockFeatures, Bars, StandardClosing, closingCopy,
} from '../components/Blocks.jsx';
import { PAGES } from '../content/pages.js';
import { DURATION } from '../content/duration.js';
import { breadcrumbSchema } from '../utils/seoSchemas.js';
import { useI18n, whatsappLink, mailLink } from '../i18n.jsx';

const COPY = {
  nl: {
    hero: {
      badge: 'Van kennismaking tot livegang', title: 'Vier fasen,', titleEm: 'nul verrassingen.',
      lede: 'Van eerste gesprek tot live website, met vaste momenten om mee te kijken en een vaste prijs per fase. Je weet altijd waar we staan.',
      secondary: 'Veelgestelde vragen',
      facts: [{ icon: 'calendar', label: 'Elke week een preview' }, { icon: 'euro', label: 'Vaste prijs per fase' }, { icon: 'key', label: 'Volledige overdracht' }],
      visual: ['Intake en strategie', 'Ontwerp en offerte', 'Bouw en feedback', 'Livegang'],
    },
    steps: {
      title: 'De vier', titleEm: 'fasen.',
      lede: 'Elke fase eindigt met een moment waarop jij meekijkt voordat we verdergaan.',
      items: [
        { title: 'Intake en strategie', text: 'Een gratis kennismaking via video, telefoon of WhatsApp. We bepalen samen de scope en het verhaal dat de site moet vertellen.' },
        { title: 'Ontwerp en offerte', text: 'Een projectplan met tijdlijn en vaste prijs per fase. Daarna moodboard, wireframes en het uitgewerkte ontwerp, met feedback na elke stap.' },
        { title: 'Bouw en feedback', text: 'Ik bouw stap voor stap en deel elke week een preview. Feedback verwerk ik gestructureerd, zodat niets blijft liggen.' },
        { title: 'Livegang en onderhoud', text: 'Domein, hosting via Strato en SSL geregeld, daarna volledige overdracht. Onderhoud is optioneel.' },
      ],
    },
    one: {
      title: 'Eén', titleEm: 'aanspreekpunt.',
      lede: 'Je werkt van begin tot eind met dezelfde persoon: Lucas Melika, die je site ontwerpt én bouwt.',
      cols: [
        { icon: 'badge', title: 'Geen accountmanager', text: 'Je praat direct met de maker. Geen ticketsysteem, geen tussenpersonen.' },
        { icon: 'clock', title: 'Reactie binnen 24 uur', text: 'Op je aanvraag en je vragen hoor je snel en persoonlijk van me.' },
        { icon: 'calendar', title: 'Elke week een preview', text: 'Je zit nooit weken zonder update en kunt direct bijsturen.' },
      ],
    },
    launch: {
      title: 'Bij de livegang', titleEm: 'geregeld.',
      lede: 'Na de livegang is alles van jou. Onderhoud is een keuze, geen verplichting.',
      items: [
        { icon: 'pin', title: 'Domein', text: 'Je domeinnaam ingesteld en gekoppeld aan je nieuwe site.' },
        { icon: 'server', title: 'Hosting via Strato', text: 'Snel, veilig en betaalbaar, ingericht voor je site.' },
        { icon: 'shield', title: 'SSL-certificaat', text: 'Een beveiligde verbinding, standaard bij elke site.' },
        { icon: 'bolt', title: 'Monitoring en back-ups', text: 'Je site wordt in de gaten gehouden en regelmatig veiliggesteld.' },
        { icon: 'key', title: 'Volledige overdracht', text: 'De code, de hosting en alle toegang zijn van jou, met uitleg over het CMS.' },
        { icon: 'pencil', title: 'Optioneel onderhoud', text: 'Updates, kleine wijzigingen en doorontwikkeling voor een vast maandbedrag. Nooit gebonden.' },
      ],
    },
  },
  en: {
    hero: {
      badge: 'From introduction to launch', title: 'Four phases,', titleEm: 'zero surprises.',
      lede: 'From first conversation to live website, with fixed review moments and a fixed price per phase.',
      secondary: 'FAQ',
      facts: [{ icon: 'calendar', label: 'A preview every week' }, { icon: 'euro', label: 'Fixed price per phase' }, { icon: 'key', label: 'Full handover' }],
      visual: ['Intake and strategy', 'Design and quote', 'Build and feedback', 'Launch'],
    },
    steps: {
      title: 'The four', titleEm: 'phases.',
      lede: 'Every phase ends with a moment where you review before we move on.',
      items: [
        { title: 'Intake and strategy', text: 'A free introduction by video, phone or WhatsApp to agree on scope and story.' },
        { title: 'Design and quote', text: 'A project plan with a fixed price per phase, then moodboard, wireframes and design.' },
        { title: 'Build and feedback', text: 'Step-by-step build with a weekly preview.' },
        { title: 'Launch and maintenance', text: 'Domain, Strato hosting and SSL arranged, then a full handover. Maintenance is optional.' },
      ],
    },
    one: {
      title: 'One point of', titleEm: 'contact.',
      lede: 'You work with the same person from start to finish: Lucas Melika, who designs and builds your site.',
      cols: [
        { icon: 'badge', title: 'No account manager', text: 'You talk directly to the maker.' },
        { icon: 'clock', title: 'Reply within 24 hours', text: 'Fast, personal answers to your questions.' },
        { icon: 'calendar', title: 'A weekly preview', text: 'Never weeks without an update.' },
      ],
    },
    launch: {
      title: 'Arranged', titleEm: 'at launch.',
      lede: 'After launch everything is yours. Maintenance is a choice, not an obligation.',
      items: [
        { icon: 'pin', title: 'Domain', text: 'Your domain set up and connected.' },
        { icon: 'server', title: 'Strato hosting', text: 'Fast, secure and affordable.' },
        { icon: 'shield', title: 'SSL certificate', text: 'A secure connection as standard.' },
        { icon: 'bolt', title: 'Monitoring and backups', text: 'Your site is watched and backed up.' },
        { icon: 'key', title: 'Full handover', text: 'Code, hosting and all access are yours.' },
        { icon: 'pencil', title: 'Optional maintenance', text: 'Updates and changes for a fixed monthly fee. Never binding.' },
      ],
    },
  },
};

export default function WerkwijzePage() {
  const { lang } = useI18n();
  const c = COPY[lang] ?? COPY.nl;
  const d = DURATION[lang] ?? DURATION.nl;
  const cl = closingCopy(lang);
  const page = PAGES.werkwijze;
  const crumb = page[lang]?.crumb ?? page.nl.crumb;

  return (
    <main className="bk" style={{ background: 'var(--cb-paper)' }}>
      <Seo title={page.seo.title} description={page.seo.description} path={page.path}
        jsonLd={[breadcrumbSchema([{ name: 'Home', path: '/' }, { name: page.nl.crumb, path: page.path }])]} />
      <BlockStyles />
      <BlockHero crumbs={[{ name: cl.home, path: '/' }, { name: crumb, path: page.path }]} {...c.hero}
        primary={{ label: cl.quote, to: '/#offerte' }} secondary={{ label: c.hero.secondary, to: '/veelgestelde-vragen' }} visual={<ProcessVisual steps={c.hero.visual} />} />
      <BlockSteps title={c.steps.title} titleEm={c.steps.titleEm} lede={c.steps.lede} steps={c.steps.items} />
      <BlockSplit reverse title={d.title} titleEm={d.titleEm} lede={d.lede} visual={<Bars bars={d.bars} max={8} axisLabel={d.axis} />} />
      <BlockDark {...c.one} />
      <BlockFeatures {...c.launch} />
      <StandardClosing lang={lang} whatsappLink={whatsappLink} mailLink={mailLink}
        related={page.related.map((k) => ({ to: PAGES[k].path, label: PAGES[k][lang]?.crumb ?? PAGES[k].nl.crumb }))} />
    </main>
  );
}
