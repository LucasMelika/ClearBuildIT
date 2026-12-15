// Copy for the deeper pages. Facts must match src/seo/site.js and the home page.
// seo is Dutch only: the prerendered HTML that crawlers read is Dutch.

const WEBSITES_FAQ_NL = [
  { question: 'Wat kost een website laten maken?', answer: 'Dat hangt af van wat je nodig hebt. Je vertelt kort wat je wilt en krijgt binnen 24 uur een eerlijke inschatting met een vaste prijs per fase. Geen uurtje-factuurtje en geen verrassingen achteraf.' },
  { question: 'Hoe lang duurt het voordat mijn website live staat?', answer: 'Een compacte one-pager staat meestal binnen 1 tot 2 weken online. Een volledige bedrijfswebsite met CMS duurt 3 tot 5 weken, maatwerk 6 weken of langer.' },
  { question: 'Kan ik de website later zelf aanpassen?', answer: 'Ja. Standaard bouw ik met een gebruiksvriendelijk CMS, zodat je zelf teksten, foto’s en pagina’s bewerkt zonder code aan te raken. Uitleg krijg je erbij.' },
  { question: 'Werk je ook voor bedrijven buiten de Randstad?', answer: 'Ja. Ik werk voor bedrijven in heel Nederland. Kennismaken en overleggen gaat via video, telefoon of WhatsApp, en je ziet elke week een preview van je site.' },
];
const WEBSITES_FAQ_EN = [
  { question: 'What does a website cost?', answer: 'It depends on what you need. Tell me briefly what you want and you get an honest estimate with a fixed price per phase within 24 hours. No hourly billing, no surprises afterwards.' },
  { question: 'How long until my website is live?', answer: 'A compact one-pager is usually online within 1 to 2 weeks. A full business website with a CMS takes 3 to 5 weeks, custom work 6 weeks or more.' },
  { question: 'Can I edit the website myself later?', answer: 'Yes. By default I build with an easy CMS, so you edit texts, photos and pages without touching code. You get a walkthrough as well.' },
  { question: 'Do you work for businesses outside the big cities?', answer: 'Yes. I work for businesses across the Netherlands. Meetings happen by video, phone or WhatsApp, and you see a weekly preview of your site.' },
];

export const PAGES = {
  websites: {
    path: '/website-laten-maken',
    seo: {
      title: 'Website laten maken door heel Nederland | ClearBuildIT',
      description: 'Laat een maatwerk bedrijfswebsite maken: eigen ontwerp, snel, goed vindbaar in Google en zelf te beheren. Vaste prijs per fase, reactie binnen 24 uur.',
    },
    service: 'Website laten maken',
    nl: {
      crumb: 'Website laten maken',
      title: 'Website laten maken',
      titleEm: 'die bij je vak past.',
      lede: 'Een maatwerk bedrijfswebsite, ontworpen en gebouwd door één vast aanspreekpunt. Snel, goed vindbaar en zonder templates, voor bedrijven in heel Nederland.',
      sections: [
        { h2: 'Wat je krijgt', p: ['Je website wordt vanaf nul ontworpen rond jouw bedrijf, je klanten en je vak. Geen thema dat duizend andere bedrijven ook gebruiken, maar een site die laat zien waarom klanten voor jou kiezen.'], list: [
          'Een eigen ontwerp in je huisstijl, op elk scherm getest: telefoon, tablet en laptop.',
          'Snelle laadtijden. Een trage site kost bezoekers en posities in Google.',
          'Vindbaarheid vanaf de eerste dag: per pagina een eigen titel en beschrijving, structured data, een sitemap en schone URL’s.',
          'Zelf te beheren via een gebruiksvriendelijk CMS, of laat het beheer aan mij over.',
          'Hosting via Strato met SSL-certificaat, monitoring en back-ups.',
          'Volledige overdracht: de code, de hosting en alle toegang zijn van jou.',
        ] },
        { h2: 'Voor wie', p: ['Voor bedrijven die online net zo professioneel willen overkomen als in hun werk: vakbedrijven, dienstverleners, zzp’ers en het mkb. Ik bouwde onder meer websites voor een autosleutelspecialist, een personal trainer, een autogarage, een taxiservice en een webshop. Bekijk het werk voor voorbeelden.'] },
        { h2: 'Zo verloopt het', p: ['We starten met een gratis kennismaking. Daarna krijg je een projectplan met een vaste prijs per fase. Het ontwerp begint met een moodboard, dan volgen wireframes en het uitgewerkte ontwerp. Tijdens de bouw zie je elke week een preview, zodat je nooit weken zonder update zit. Na de livegang draag ik alles over.'] },
        { h2: 'Doorlooptijd', list: [
          'Compacte one-pager: 1 tot 2 weken.',
          'Volledige bedrijfswebsite met CMS: 3 tot 5 weken.',
          'Complexere sites of maatwerk: 6 weken of meer.',
        ] },
        { h2: 'Wat kost een website laten maken?', p: ['Je betaalt een vaste prijs per fase, opgesplitst in duidelijke onderdelen. Zo weet je vooraf precies waar je aan toe bent. Vertel kort wat je nodig hebt en je krijgt binnen 24 uur een eerlijke inschatting. Past het niet, dan zeg ik dat ook.'] },
        { h2: 'Door heel Nederland', id: 'werkgebied', p: ['ClearBuildIT werkt voor bedrijven in heel Nederland. Kennismaken en overleggen gaat via video, telefoon of WhatsApp. Hieronder vind je de grootste steden; werk je ergens anders, dan ben je net zo welkom.'] },
      ],
      faq: WEBSITES_FAQ_NL,
    },
    en: {
      crumb: 'Website design',
      title: 'Get a website built',
      titleEm: 'that fits your craft.',
      lede: 'A custom business website, designed and built by one dedicated point of contact. Fast, easy to find and without templates, for businesses across the Netherlands.',
      sections: [
        { h2: 'What you get', p: ['Your website is designed from scratch around your business, your customers and your craft. Not a theme used by a thousand others, but a site that shows why customers choose you.'], list: [
          'Your own design in your brand style, tested on phone, tablet and laptop.',
          'Fast load times. A slow site costs visitors and Google rankings.',
          'Findable from day one: a unique title and description per page, structured data, a sitemap and clean URLs.',
          'Easy to manage through a friendly CMS, or leave the upkeep to me.',
          'Hosting with Strato including SSL, monitoring and backups.',
          'Full handover: the code, the hosting and all access are yours.',
        ] },
        { h2: 'Who it is for', p: ['For businesses that want to look as professional online as they are in their work: trades, service providers, freelancers and SMEs. I built sites for a car key specialist, a personal trainer, a car garage, a taxi service and a web shop, among others.'] },
        { h2: 'How it works', p: ['We start with a free introduction. You then get a project plan with a fixed price per phase. Design starts with a moodboard, followed by wireframes and the final design. During the build you see a weekly preview. After launch I hand everything over.'] },
        { h2: 'Timeline', list: ['Compact one-pager: 1 to 2 weeks.', 'Full business website with CMS: 3 to 5 weeks.', 'More complex or custom work: 6 weeks or more.'] },
        { h2: 'What does it cost?', p: ['You pay a fixed price per phase, split into clear deliverables. Tell me briefly what you need and you get an honest estimate within 24 hours.'] },
        { h2: 'Across the Netherlands', id: 'werkgebied', p: ['ClearBuildIT works for businesses across the Netherlands. Meetings happen by video, phone or WhatsApp. Below are the largest cities; anywhere else is just as welcome.'] },
      ],
      faq: WEBSITES_FAQ_EN,
    },
    related: ['branding', 'software', 'werkwijze'],
  },

  branding: {
    path: '/webdesign-en-branding',
    seo: {
      title: 'Webdesign en branding op maat | ClearBuildIT',
      description: 'Van moodboard tot design systeem: een ontwerp dat past bij je merk en over vijf jaar nog fris oogt. Los te boeken of samen met de bouw van je website.',
    },
    service: 'Webdesign en branding',
    nl: {
      crumb: 'Webdesign en branding',
      title: 'Webdesign en branding',
      titleEm: 'dat blijft staan.',
      lede: 'Een ontwerp dat past bij je merk, je klanten overtuigt en er over vijf jaar nog steeds fris uitziet. Los te boeken of als eerste fase van je nieuwe website.',
      sections: [
        { h2: 'Wat het inhoudt', p: ['Goed webdesign begint niet bij kleuren, maar bij de vraag wat een bezoeker moet voelen en doen. Pas daarna kies je de vorm. Daarom start elk ontwerp met een gesprek over je bedrijf, je doelgroep en de indruk die je wilt maken.'], list: [
          'Moodboard: de sfeer en richting, voordat er iets getekend wordt.',
          'Wireframes: de opbouw van elke pagina, zodat de inhoud logisch leest.',
          'Uitgewerkt ontwerp: typografie, kleur, beeld en details, voor telefoon en desktop.',
          'Design systeem: je kleuren, lettertypes en onderdelen vastgelegd, zodat alles wat later volgt consistent blijft.',
        ] },
        { h2: 'Waarom het loont', p: ['Een website is vaak de eerste indruk die een klant van je krijgt. Een herkenbaar, rustig en verzorgd ontwerp wekt vertrouwen voordat iemand ook maar één zin heeft gelezen. Een duidelijke huisstijl maakt bovendien elk volgend stuk werk sneller, van social posts tot een offerte.'] },
        { h2: 'Los of samen met de bouw', p: ['Je kunt het ontwerp als losse fase afnemen, bijvoorbeeld als je zelf een bouwer hebt of eerst je huisstijl op orde wilt hebben. Kies je daarna voor de bouw bij ClearBuildIT, dan sluit het ontwerp er naadloos op aan: het wordt pixel voor pixel zo opgeleverd.'] },
        { h2: 'Prijs en planning', p: ['Ook voor ontwerp geldt een vaste prijs per fase. Het ontwerptraject past meestal binnen de eerste weken van een project. Je ziet tussentijds altijd wat er gemaakt wordt en geeft feedback voordat we verdergaan.'] },
      ],
      faq: [
        { question: 'Ontwerp je ook een logo?', answer: 'Een bestaand logo werk ik graag bij of vertaal ik naar het web. Voor een volledig nieuw merk bespreken we vooraf wat er nodig is, zodat de prijs per fase duidelijk is.' },
        { question: 'Kan ik alleen het ontwerp afnemen?', answer: 'Ja. Het ontwerp is als losse fase te boeken. Je krijgt dan de ontwerpbestanden en het design systeem mee.' },
        { question: 'Hoeveel feedbackrondes zijn er?', answer: 'Je geeft na het moodboard, de wireframes en het uitgewerkte ontwerp feedback. We gaan pas door als jij tevreden bent.' },
      ],
    },
    en: {
      crumb: 'Web design and branding',
      title: 'Web design and branding',
      titleEm: 'that lasts.',
      lede: 'A design that fits your brand, convinces your customers and still looks fresh five years from now. Available on its own or as the first phase of your new website.',
      sections: [
        { h2: 'What it includes', p: ['Good web design starts with what a visitor should feel and do, and only then with form. Every design starts with a conversation about your business, your audience and the impression you want to make.'], list: [
          'Moodboard: mood and direction before anything is drawn.',
          'Wireframes: the structure of every page so the content reads logically.',
          'Final design: type, colour, imagery and details for phone and desktop.',
          'Design system: your colours, fonts and components documented so everything stays consistent.',
        ] },
        { h2: 'Why it pays off', p: ['Your website is often the first impression a customer gets. A recognisable, calm and polished design builds trust before anyone reads a word.'] },
        { h2: 'On its own or with the build', p: ['You can book the design as a separate phase. If you then choose ClearBuildIT for the build, the design is delivered pixel for pixel.'] },
        { h2: 'Price and planning', p: ['Design also comes with a fixed price per phase, and you see and review the work at every step.'] },
      ],
      faq: [
        { question: 'Do you design logos?', answer: 'I happily refine an existing logo or translate it to the web. For a completely new brand we agree beforehand on what is needed.' },
        { question: 'Can I book only the design?', answer: 'Yes. You receive the design files and the design system.' },
        { question: 'How many feedback rounds are there?', answer: 'You give feedback after the moodboard, the wireframes and the final design. We only move on when you are happy.' },
      ],
    },
    related: ['websites', 'werk', 'werkwijze'],
  },

  software: {
    path: '/apps-en-software',
    seo: {
      title: 'App laten maken en maatwerk software | ClearBuildIT',
      description: 'Mobiele apps voor iOS en Android, webapplicaties en AI-koppelingen op maat. ClearBuildIT bouwt apps en software op aanvraag, als scope en fit kloppen.',
    },
    service: 'App laten maken en maatwerk software',
    nl: {
      crumb: 'Apps en software',
      title: 'Apps en software',
      titleEm: 'op aanvraag.',
      lede: 'Een mobiele app voor iOS en Android, een webapplicatie of een AI-koppeling die werk uit handen neemt. Websites zijn mijn specialisme; apps en software bouw ik op aanvraag, als de scope en de samenwerking kloppen.',
      sections: [
        { h2: 'Mobiele apps voor iOS en Android', p: ['Een app voor in de App Store en Google Play, voor je klanten of voor je eigen team. Bijvoorbeeld om afspraken te maken, bestellingen te volgen, een klantenkaart bij de hand te hebben of medewerkers onderweg te laten werken. Ontwerp en bouw komen uit één hand, net als bij een website.'] },
        { h2: 'Webapplicaties', p: ['Software die in de browser draait, op elk apparaat, zonder installatie.'], list: [
          'Een klantportaal waar klanten zelf hun gegevens, afspraken of documenten inzien.',
          'Een dashboard dat cijfers uit verschillende bronnen overzichtelijk samenbrengt.',
          'Interne tools die terugkerend werk automatiseren.',
          'Een compleet SaaS-platform als product.',
        ] },
        { h2: 'AI-koppelingen en automatisering', p: ['Veel handwerk in een bedrijf is herhaling: berichten beantwoorden, gegevens overtypen, documenten verwerken. Met AI en slimme koppelingen tussen je systemen neemt software dat werk over, zodat jij en je team tijd overhouden voor het werk dat ertoe doet.'] },
        { h2: 'Ervaring', p: ['Naast ClearBuildIT ben ik Lead Software Developer bij Oduree, verantwoordelijk voor de IT en de technische infrastructuur, met de focus op AI om bedrijfsprocessen te automatiseren. Eerder ontwikkelde ik bij de Provincie Zuid-Holland een dashboard dat verkeerskundige, economische en operationele data van provinciale wegen inzichtelijk maakt voor Incident Management, en bouwde ik bij DIKW Intelligence mee aan data- en softwareoplossingen.'] },
        { h2: 'Hoe een project loopt', p: ['We beginnen met de vraag welk probleem de app of software moet oplossen, en voor wie. Daarna bepalen we samen een eerste versie die snel waarde levert. Je krijgt een plan met fasen en een vaste prijs per fase, en ziet tijdens de bouw regelmatig werkende tussenversies.'] },
        { h2: 'Op aanvraag', p: ['Omdat websites mijn specialisme zijn, neem ik app- en softwareprojecten alleen aan als ik zeker weet dat ik er goed werk voor kan leveren. Vertel kort wat je zoekt; je hoort binnen 24 uur of het past.'] },
      ],
      faq: [
        { question: 'Bouw je apps voor iPhone en Android?', answer: 'Ja. Ik bouw mobiele apps voor iOS en Android. Welke aanpak het beste past, bespreken we in de kennismaking.' },
        { question: 'Kun je AI koppelen aan onze bedrijfsprocessen?', answer: 'Ja, dat is mijn dagelijkse werk bij Oduree. We kijken eerst welk terugkerend werk zich leent voor automatisering, en beginnen klein.' },
        { question: 'Wie is eigenaar van de code?', answer: 'Jij. Na oplevering krijg je de code en alle toegang.' },
        { question: 'Kun je een bestaand systeem koppelen?', answer: 'Vaak wel, afhankelijk van de mogelijkheden van dat systeem. Dat zoeken we vooraf uit.' },
      ],
    },
    en: {
      crumb: 'Apps and software',
      title: 'Apps and software',
      titleEm: 'on request.',
      lede: 'A mobile app for iOS and Android, a web application or an AI integration that takes work off your hands. Websites are my specialty; apps and software I build on request, when scope and fit are right.',
      sections: [
        { h2: 'Mobile apps for iOS and Android', p: ['An app in the App Store and Google Play, for your customers or your own team. Design and build come from one hand, just like a website.'] },
        { h2: 'Web applications', p: ['Software that runs in the browser on any device.'], list: [
          'A customer portal for data, appointments or documents.',
          'A dashboard that combines numbers from several sources.',
          'Internal tools that automate recurring work.',
          'A full SaaS product.',
        ] },
        { h2: 'AI integrations and automation', p: ['With AI and smart connections between your systems, software takes over repetitive work so your team has time for what matters.'] },
        { h2: 'Experience', p: ['Besides ClearBuildIT I am Lead Software Developer at Oduree, responsible for IT and technical infrastructure with a focus on AI automation. Before that I built a dashboard for Incident Management at the Province of South Holland and worked on data and software solutions at DIKW Intelligence.'] },
        { h2: 'How a project runs', p: ['We start with the problem to solve, agree on a first valuable version, and work in phases with a fixed price per phase.'] },
        { h2: 'On request', p: ['I only take on app and software projects when I am sure I can deliver great work. You hear within 24 hours whether it fits.'] },
      ],
      faq: [
        { question: 'Do you build apps for iPhone and Android?', answer: 'Yes. I build mobile apps for iOS and Android.' },
        { question: 'Can you connect AI to our processes?', answer: 'Yes, that is my daily work at Oduree. We start small with work that lends itself to automation.' },
        { question: 'Who owns the code?', answer: 'You do. After delivery you get the code and all access.' },
        { question: 'Can you connect an existing system?', answer: 'Often yes, depending on that system. We check beforehand.' },
      ],
    },
    related: ['websites', 'over', 'werkwijze'],
  },

  werk: {
    path: '/werk',
    seo: {
      title: 'Werk en klanten | ClearBuildIT',
      description: 'Websites die ClearBuildIT ontwierp en bouwde, van een autosleutelspecialist met een NL- en BE-site tot een personal trainer, taxiservice en autogarage.',
    },
    nl: {
      crumb: 'Werk',
      title: 'Gemaakt voor',
      titleEm: 'echte bedrijven.',
      lede: 'Een overzicht van websites die ClearBuildIT ontwierp en bouwde. Elke site is maatwerk, gemaakt rond het bedrijf en zijn klanten.',
    },
    en: {
      crumb: 'Work',
      title: 'Made for',
      titleEm: 'real businesses.',
      lede: 'An overview of websites ClearBuildIT designed and built. Every site is custom, made around the business and its customers.',
    },
    related: ['websites', 'werkwijze', 'over'],
  },

  werkwijze: {
    path: '/werkwijze',
    seo: {
      title: 'Werkwijze: in vier fasen online | ClearBuildIT',
      description: 'Van kennismaking tot livegang in vier fasen, met vaste prijs per fase, wekelijkse previews en volledige overdracht. Zo werkt ClearBuildIT.',
    },
    nl: {
      crumb: 'Werkwijze',
      title: 'Vier fasen,',
      titleEm: 'nul verrassingen.',
      lede: 'Van eerste gesprek tot live website in vier heldere fasen, met vaste momenten om mee te kijken en een vaste prijs per fase. Je weet altijd waar we staan.',
      sections: [
        { h2: 'Intake en strategie', p: ['We beginnen met een gratis kennismaking via video, telefoon of WhatsApp. Ik wil begrijpen wat je bedrijf doet, wie je klanten zijn en wat de website moet opleveren: meer aanvragen, meer vertrouwen of een betere vindbaarheid. Samen bepalen we de scope en het verhaal dat de site moet vertellen.'] },
        { h2: 'Ontwerp en offerte', p: ['Je krijgt een helder projectplan met tijdlijn, onderdelen en een vaste prijs per fase. Het ontwerp begint met een moodboard, daarna volgen wireframes en het uitgewerkte ontwerp. Je geeft na elke stap feedback voordat we verdergaan.'] },
        { h2: 'Bouw en feedback', p: ['Ik bouw de site stap voor stap en deel elke week een preview. Je kijkt vanaf dag één mee, dus er is geen moment waarop je wekenlang niets ziet. Feedback verwerk ik gestructureerd, zodat niets blijft liggen.'] },
        { h2: 'Livegang en onderhoud', p: ['Bij de livegang regel ik domein, hosting via Strato, SSL, monitoring en back-ups. Daarna draag ik de code, de hosting en alle toegang volledig aan je over, met uitleg over het CMS. Onderhoud is optioneel: beveiligingsupdates, kleine wijzigingen en doorontwikkeling voor een vast maandbedrag. Je zit nergens aan vast.'] },
        { h2: 'Doorlooptijd', list: ['Compacte one-pager: 1 tot 2 weken.', 'Volledige bedrijfswebsite met CMS: 3 tot 5 weken.', 'Complexere sites of maatwerk: 6 weken of meer.'] },
        { h2: 'Eén aanspreekpunt', p: ['Je werkt van begin tot eind met dezelfde persoon: Lucas Melika, die je site ontwerpt én bouwt. Geen accountmanager ertussen en geen ticketsysteem. Op je aanvraag reageer ik binnen 24 uur.'] },
      ],
    },
    en: {
      crumb: 'Process',
      title: 'Four phases,',
      titleEm: 'zero surprises.',
      lede: 'From first conversation to live website in four clear phases, with fixed review moments and a fixed price per phase.',
      sections: [
        { h2: 'Intake and strategy', p: ['A free introduction by video, phone or WhatsApp to understand your business, your customers and what the website should achieve.'] },
        { h2: 'Design and quote', p: ['A clear project plan with timeline, deliverables and a fixed price per phase. Design starts with a moodboard, then wireframes and the final design.'] },
        { h2: 'Build and feedback', p: ['I build step by step and share a preview every week, so you are involved from day one.'] },
        { h2: 'Launch and maintenance', p: ['I handle domain, Strato hosting, SSL, monitoring and backups, then hand over the code, hosting and all access. Maintenance is optional and never binding.'] },
        { h2: 'Timeline', list: ['Compact one-pager: 1 to 2 weeks.', 'Full business website with CMS: 3 to 5 weeks.', 'More complex or custom work: 6 weeks or more.'] },
        { h2: 'One point of contact', p: ['You work with the same person from start to finish: Lucas Melika, who designs and builds your site. You get a reply within 24 hours.'] },
      ],
    },
    related: ['websites', 'werk', 'faq'],
  },

  over: {
    path: '/over-mij',
    seo: {
      title: 'Over Lucas Melika, oprichter van ClearBuildIT',
      description: 'Lucas Melika ontwerpt en bouwt maatwerk websites onder de naam ClearBuildIT. Lees waarom hij begon, hoe hij werkt en welke ervaring hij meeneemt.',
    },
    nl: { crumb: 'Over mij', title: 'Waarom ik', titleEm: 'ClearBuildIT begon.' },
    en: { crumb: 'About', title: 'Why I started', titleEm: 'ClearBuildIT.' },
    related: ['werk', 'werkwijze', 'websites'],
  },

  faq: {
    path: '/veelgestelde-vragen',
    seo: {
      title: 'Veelgestelde vragen over een website laten maken',
      description: 'Antwoorden over kosten, doorlooptijd, hosting, zelf aanpassen en onderhoud van een maatwerk website van ClearBuildIT.',
    },
    nl: { crumb: 'Veelgestelde vragen', title: 'Veelgestelde', titleEm: 'vragen.', lede: 'De antwoorden die klanten het vaakst willen weten voordat ze met me starten. Staat jouw vraag er niet tussen? Stuur gerust een bericht.' },
    en: { crumb: 'FAQ', title: 'Frequently asked', titleEm: 'questions.', lede: 'The answers clients most often want before we start. Is your question missing? Just send a message.' },
    related: ['websites', 'werkwijze', 'werk'],
  },
};

// Real projects; facts from the client projects and their live sites.
export const WORK = [
  { key: 'autosleutelsnel', name: 'Autosleutel Snel', url: 'https://www.autosleutelsnel.nl', place: 'Den Haag en omgeving', sector: { nl: 'Autosleutelspecialist', en: 'Car key specialist' },
    nl: 'Een snelle website met 85 pagina’s: per dienst, per automerk en per plaats een eigen pagina, allemaal vooraf gerenderd zodat Google de volledige tekst ziet. Met structured data voor het bedrijf, veelgestelde vragen en kruimelpaden, en een cookiebanner die metingen pas na toestemming laadt.',
    en: 'A fast website with 85 pages: one per service, car brand and town, all prerendered so Google sees the full text. With structured data, FAQs and breadcrumbs, and a consent-first cookie banner.' },
  { key: 'autosleutelsnel-be', name: 'Autosleutel Snel België', url: 'https://www.autosleutelsnel.be', place: 'Antwerpen en omgeving', sector: { nl: 'Autosleutelspecialist', en: 'Car key specialist' },
    nl: 'Een eigen Belgische versie van dezelfde website, afgestemd op de Belgische markt en klanten in de regio Antwerpen.',
    en: 'A separate Belgian version of the same website, tailored to the Belgian market and customers around Antwerp.' },
  { key: 'raffa', name: 'Raffa Personal Training', url: 'https://raffapersonaltraining.nl', place: 'Almere', sector: { nl: 'Personal trainer', en: 'Personal trainer' },
    nl: 'Een premium one-page website in zwart en goud, gebaseerd op de bestaande flyer van de trainer, met vloeiende animaties en een duidelijke knop om een vrijblijvend gesprek te plannen.',
    en: 'A premium one-page website in black and gold, based on the trainer’s flyer, with smooth animation and a clear button to book a free consultation.' },
  { key: 'yougo24', name: 'YouGo24', url: 'https://yougo24.nl', place: 'Nederland', sector: { nl: 'Taxiservice', en: 'Taxi service' },
    nl: 'Een website waarop klanten een taxi boeken met een prijsindicatie vooraf, hun chauffeur live volgen en in de taxi betalen met pin of contant.',
    en: 'A website where customers book a taxi with an upfront price estimate, follow their driver live and pay by card or cash in the taxi.' },
  { key: 'oduree', name: 'Oduree', url: 'https://oduree.nl', place: 'Nederland', sector: { nl: 'Webshop auto- en huisparfum', en: 'Car and home fragrance web shop' },
    nl: 'De webshop van Oduree voor autoparfum, huisparfum en diffusers.',
    en: 'The Oduree web shop for car fragrance, home fragrance and diffusers.' },
  { key: 'aeh', name: 'Auto Elektronica Haaglanden', place: 'Rijswijk', soon: true, sector: { nl: 'Auto-elektronica', en: 'Automotive electronics' },
    nl: 'Een nieuwe website met eigen pagina’s voor diensten zoals het klonen en repareren van ECU-, BCM- en BSI-modules, met per pagina een eigen titel, beschrijving en structured data. Binnenkort live.',
    en: 'A new website with dedicated pages for services such as cloning and repairing ECU, BCM and BSI modules, each with its own title, description and structured data. Launching soon.' },
  { key: 'veluwsekant', name: 'Garage Veluwsekant', place: 'Almere', soon: true, sector: { nl: 'Autogarage', en: 'Car garage' },
    nl: 'Een nieuwe website voor een autogarage met pagina’s per dienst, online afspraken maken, seizoensacties, vacatures en een zoekfunctie. Binnenkort live.',
    en: 'A new website for a car garage with pages per service, online appointments, seasonal offers, vacancies and search. Launching soon.' },
];
