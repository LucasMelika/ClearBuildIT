import { WORK } from './pages.js';

// Builds the copy for one city page. The city's own note, province, nearby towns and (where
// real) local clients make each page different; the rest explains how working remotely goes.
const clientLine = (keys, lang) => keys
  .flatMap((k) => WORK.filter((w) => w.key === k))
  .map((w) => {
    const soon = w.soon ? (lang === 'en' ? ' (launching soon)' : ' (binnenkort live)') : '';
    const where = lang === 'en' ? `in ${w.place}` : `in ${w.place}`;
    return `${w.name}, ${(w.sector[lang] ?? w.sector.nl).toLowerCase()} ${where}${soon}`;
  });

export function cityCopy(city, lang = 'nl') {
  const { name, province, note, clients = [] } = city;
  const local = clientLine(clients, lang);

  if (lang === 'en') {
    return {
      title: `Website design in ${name} | ClearBuildIT`,
      description: `Need a website in ${name}? ClearBuildIT designs and builds custom websites for businesses in ${name} and ${province}.`,
      h1: 'Website design',
      titleEm: `in ${name}.`,
      lede: `Custom business websites for companies in ${name}, ${province}. Fast, easy to find and without templates, with one point of contact from first call to launch.`,
      sections: [
        { id: 'intro', h2: `A website for your business in ${name}`, p: [note, 'Whether you run a trade, a service or a shop, you get a website as polished as your work.'] },
        { id: 'samen', h2: 'Working together remotely', p: [`ClearBuildIT works across the Netherlands, so also for businesses in ${name}. We meet by video, phone or WhatsApp, and you see a weekly preview of your site.`] },
        { id: 'krijgt', h2: 'What you get', list: ['Your own design, tested on every screen.', 'Fast load times and a solid SEO base from day one.', 'An easy CMS to edit your own content.', 'Hosting, SSL and backups arranged, plus a full handover.'] },
        ...(local.length ? [{ h2: 'Already working in the region', id: 'regio', p: [`ClearBuildIT already works for businesses in the region: ${local.join('; ')}.`] }] : []),
        { id: 'prijs', h2: 'Price and timeline', p: ['You pay a fixed price per phase and get an honest estimate within 24 hours. A one-pager takes 1 to 2 weeks, a full business website 3 to 5 weeks.'] },
        { h2: `Near ${name}`, id: 'buurt', p: [`Also working in ${province} and beyond.`] },
      ],
    };
  }

  return {
    title: `Website laten maken in ${name} | ClearBuildIT`,
    description: `Website laten maken in ${name}? Maatwerk websites voor bedrijven in ${name} en ${province}, door ClearBuildIT. Reactie binnen 24 uur.`,
    h1: 'Website laten maken',
    titleEm: `in ${name}.`,
    lede: `Maatwerk bedrijfswebsites voor ondernemers in ${name}, ${province}. Snel, goed vindbaar in Google en zonder templates, met één vast aanspreekpunt van eerste gesprek tot livegang.`,
    sections: [
      { id: 'intro', h2: `Een website voor je bedrijf in ${name}`, p: [
        note,
        'Of je nu een vakbedrijf, een dienstverlener of een winkel hebt: je krijgt een website die net zo verzorgd is als je werk, en die bezoekers overtuigt om contact op te nemen.',
      ] },
      { id: 'samen', h2: 'Samenwerken op afstand', p: [
        `ClearBuildIT werkt voor bedrijven in heel Nederland, dus ook in ${name} en de rest van ${province}. Kennismaken en overleggen gaat via video, telefoon of WhatsApp. Je hoeft nergens naartoe te rijden.`,
        'Tijdens de bouw zie je elke week een preview van je site, zodat je altijd weet waar we staan en direct kunt bijsturen.',
      ] },
      { id: 'krijgt', h2: 'Wat je krijgt', list: [
        'Een eigen ontwerp in je huisstijl, getest op telefoon, tablet en laptop.',
        'Snelle laadtijden en een goede basis voor Google: eigen titels, beschrijvingen, structured data en een sitemap.',
        'Een gebruiksvriendelijk CMS om zelf teksten en foto’s aan te passen.',
        'Hosting via Strato met SSL, monitoring en back-ups, en een volledige overdracht van code en toegang.',
      ] },
      ...(local.length ? [{ h2: 'Al actief in de regio', id: 'regio', p: [
        `ClearBuildIT werkt al voor bedrijven in de regio: ${local.join('; ')}. Bekijk het werk voor meer voorbeelden.`,
      ] }] : []),
      { id: 'prijs', h2: 'Prijs en doorlooptijd', p: [
        'Je betaalt een vaste prijs per fase, zonder uurtje-factuurtje. Vertel kort wat je nodig hebt en je krijgt binnen 24 uur een eerlijke inschatting.',
        'Een compacte one-pager staat meestal binnen 1 tot 2 weken online, een volledige bedrijfswebsite met CMS binnen 3 tot 5 weken.',
      ] },
      { h2: `In de buurt van ${name}`, id: 'buurt', p: [`ClearBuildIT bouwt ook websites voor bedrijven elders in ${province} en daarbuiten.`] },
    ],
  };
}
