import { createContext, useContext, useState, useEffect } from 'react';

export const CONTACT = {
  email: 'clearbuildit@gmail.com',
  whatsappNumber: '31642262100',
  whatsappDisplay: '+31 6 42 26 21 00',
};

export const translations = {
  nl: {
    nav: {
      items: [
        { label: 'Werk', href: '/werk' },
        { label: 'Diensten', href: '/website-laten-maken', children: [
          { label: 'Website laten maken', href: '/website-laten-maken' },
          { label: 'Webdesign en branding', href: '/webdesign-en-branding' },
          { label: 'Apps en software', href: '/apps-en-software' },
        ] },
        { label: 'Werkwijze', href: '/werkwijze' },
        { label: 'Over mij', href: '/over-mij' },
        { label: 'FAQ', href: '/veelgestelde-vragen' },
      ],
      cta: 'Vrijblijvende offerte',
      ctaShort: 'Offerte aanvragen',
      menuOpen: 'Menu openen',
      menuClose: 'Menu sluiten',
      drawer: {
        navigation: 'Navigatie',
        contact: 'Contact',
        email: 'E-mail',
        whatsapp: 'WhatsApp',
        location: 'Werkgebied',
        locationValue: 'Heel Nederland',
        hours: 'Uren',
        hoursValue: 'Ma–Vr · 09:00–18:00',
        quoteTitlePre: 'Vrijblijvende ',
        quoteTitleEm: 'offerte?',
        cta: 'Vraag een offerte aan →',
      },
      brandTagL1: 'Maatwerk websites',
      brandTagL2: 'Sinds 2025',
      langLabel: 'Taal',
    },
    hero: {
      eyebrow: 'Maatwerk websites · heel Nederland',
      titleLine1: 'Online de aandacht',
      titleLine2: 'die je vak verdient.',
      intro:
        'ClearBuildIT ontwerpt en bouwt maatwerk websites voor bedrijven. Snel, goed vindbaar in Google en volledig afgestemd op jouw merk, zonder templates. Je krijgt een vaste prijs per fase en binnen 24 uur antwoord op je aanvraag.',
      introShort: 'Maatwerk websites die snel zijn, goed vindbaar en echt bij je merk passen.',
      ctaPrimary: 'Vraag vrijblijvend een offerte aan',
      orLabel: 'Of direct:',
      ctaWhatsapp: 'WhatsApp',
      ctaMail: 'E-mail',
      card: {
        greet: 'Aangenaam',
        name: 'Lucas Melika',
        role: 'Oprichter · designer & developer',
        place: 'Werkt door heel Nederland',
        link: 'Lees mijn verhaal',
      },
      promises: [
        { k: 'Vrijblijvend', v: 'Offerte zonder verplichtingen' },
        { k: '24 uur', v: 'Reactie, meestal sneller' },
        { k: 'Vaste prijs', v: 'Per fase, geen uurtje-factuurtje' },
        { k: 'Één maker', v: 'Direct contact, geen accountmanager' },
      ],
      emblem: {
        location: 'Heel Nederland',
        statusOpen: 'Nu bereikbaar',
        statusClosed: 'Buiten kantoortijd · app gerust',
      },
    },
    clients: {
      label: 'Gemaakt voor',
      count: 'klanten · en groeiend',
      comingSoon: 'Binnenkort live',
      soonBadge: 'Soon',
      visit: 'Bekijk de site',
      viewWork: 'Bekijk het werk',
    },
    banner: {
      label: 'Werkwijze in beeld',
      titleLine1: 'Van schets',
      titleLine2: 'tot livegang.',
      lede: 'Elke site die ik maak doorloopt dezelfde vier stappen. Zo ziet dat eruit.',
      steps: ['Schets', 'Ontwerp', 'Bouw', 'Live'],
      stepsDesc: ['Structuur en indeling', 'Typografie, kleur en beeld', 'Snelle, schone code', 'Online, op elk scherm'],
      demoUrl: 'jouwbedrijf.nl',
      demoTitle1: 'Vakwerk dat',
      demoTitle2: 'gezien wordt.',
      demoCta: 'Offerte',
      demoDoc: 'Ontwerp · Bedrijf',
      publish: 'Publiceer',
      liveOn: 'Live op',
      live: 'Live',
      note: 'Animatie: Lucas ontwerpt een website en zet hem live. Illustratie, geen klantsite.',
    },
    about: {
      sectionLabel: 'Over mij',
      titleLine1: 'Waarom ik',
      titleLine2: 'ClearBuildIT begon.',
      lede: 'Geen bureau, geen accountmanager. Gewoon iemand die van ontwerpen houdt en dat graag voor jouw bedrijf inzet.',
      quote: 'Een ontwerp tot leven zien komen. Dat gevoel wordt nooit gewoon.',
      p1: 'Ik heb altijd een passie gehad voor ontwerpen, en vooral voor het tot leven brengen ervan. Het moment dat een idee op papier verandert in iets dat écht werkt, iets dat mensen kunnen aanklikken en gebruiken, geeft me elke keer weer een enorm goed gevoel.',
      p2: 'Die skill wil ik delen. Want als ik daarmee andere mensen blij kan maken, is dat het mooiste wat er is. Daarom ben ik ClearBuildIT begonnen: om bedrijven te helpen hun online zichtbaarheid beter neer te zetten, op een professionele manier, zodat ze in hun vakgebied de aandacht krijgen die ze verdienen.',
      p3: 'Je werkt dus direct met mij, van het eerste gesprek tot de livegang. Voor bedrijven in heel Nederland.',
      signature: 'Lucas Melika',
      signatureRole: 'Oprichter ClearBuildIT',
      doLabel: 'Wel doen',
      dontLabel: 'Niet doen',
      doItems: [
        'Maatwerk ontwerp en bouw, van intake tot livegang',
        'Heldere prijs per fase, geen open einde',
        'Eerlijk advies, ook als het niet uitkomt',
      ],
      dontItems: [
        'Templates of page builders als maatwerk verkopen',
        'Uurtje-factuurtje zonder duidelijke scope',
        'Werk waar ik niet in geloof',
        'Projecten met onrealistische deadlines',
      ],
      expLabel: 'Werkervaring',
      experience: [
        { role: 'Lead Software Developer', org: 'Oduree', type: 'Fulltime', period: 'jul. 2026 – heden', current: true, desc: 'Eindverantwoordelijk voor de IT en de volledige technische infrastructuur. Focus op AI om bedrijfsprocessen te automatiseren en de groei van de organisatie te versnellen.' },
        { role: 'Software Developer', org: 'Provincie Zuid-Holland', type: 'Stage', period: 'sep. 2025 – jan. 2026', desc: 'Dashboard ontwikkeld dat verkeerskundige, economische en operationele data van provinciale wegen inzichtelijk maakt voor Incident Management.' },
        { role: 'Software Developer', org: 'DIKW Intelligence', type: 'Stage', period: 'sep. 2023 – jun. 2024', desc: 'Tien maanden meegebouwd aan data- en softwareoplossingen, met onder meer SQL en GitHub.' },
      ],
      factsLabel: 'In het kort',
      facts: [
        { k: 'Werkgebied', v: 'Heel Nederland' },
        { k: 'Sinds', v: '2025' },
        { k: 'Ervaring', v: '8 jaar design & development' },
        { k: 'Werkwijze', v: 'Één aanspreekpunt, van schets tot deploy' },
      ],
      tags: ['React', 'Next.js', 'Astro', 'Figma', 'Tailwind', 'Sanity'],
      cta: 'Vraag een offerte aan',
      more: 'Meer over mij',
    },
    services: {
      sectionLabel: 'Diensten',
      titleLine1: 'Drie diensten,',
      titleLine2: 'één specialisme.',
      lede:
        'Alles wat je nodig hebt om online te verschijnen zoals je bedrijf verdient. Ontwerp, bouw, hosting en onderhoud. Eén aanspreekpunt, één maker. Apps en software op aanvraag.',
      items: [
        { title: 'Bedrijfswebsites', desc: 'Maatwerk websites met eigen ontwerp, snelle laadtijden en volledige controle over content. Geen templates, geen page builders. Pixel-perfect gebouwd rond jouw merk.', cta: 'Lees meer', href: '/website-laten-maken' },
        { title: 'Design & branding', desc: 'Van moodboard tot design systeem. Ontwerpen die passen bij je merk, verkopen, en er over vijf jaar nog steeds fris uitzien. Optioneel als losse fase.', cta: 'Lees meer', href: '/webdesign-en-branding' },
        { title: 'Apps en software', desc: 'Mobiele apps voor iOS en Android, webapplicaties zoals klantportalen en dashboards, en AI-koppelingen die werk automatiseren. Op aanvraag, als scope en fit kloppen.', cta: 'Lees meer', href: '/apps-en-software' },
      ],
    },
    offerte: {
      sectionLabel: 'Offerte',
      availability: 'Beschikbaar voor nieuwe projecten',
      titleLine1: 'Vrijblijvende',
      titleLine2: 'offerte aanvragen.',
      lede: 'Vertel kort wat je nodig hebt, dan ontvang je binnen 24 uur een eerlijke reactie. Geen verplichtingen, geen verkooppraatje. Als het niet past, zeg ik dat ook.',
      channelsLabel: 'Kies wat jij prettig vindt',
      channels: [
        { key: 'whatsapp', title: 'Via WhatsApp', desc: 'Snel en informeel. Stuur een berichtje, ook buiten kantoortijd.', cta: 'Open WhatsApp' },
        { key: 'email', title: 'Via e-mail', desc: 'Liever alles op een rij? Mail je vraag, wensen en eventuele voorbeelden.', cta: 'Stuur een mail' },
      ],
      stepsLabel: 'Wat er daarna gebeurt',
      steps: [
        'Je stuurt je aanvraag via WhatsApp, mail of het formulier',
        'Binnen 24 uur krijg je persoonlijk antwoord van mij',
        'Kort gesprek over je wensen, planning en budget',
        'Je ontvangt een vaste prijs per fase, jij beslist',
      ],
      meta: {
        hours: 'Uren',
        hoursValue: 'Ma–Vr · 09:00–18:00',
        response: 'Respons',
        responseValue: 'Binnen 24 uur',
        kvk: 'KvK',
        kvkValue: '89230213',
      },
      formLabel: 'Offerteaanvraag',
    },
    process: {
      sectionLabel: 'Proces',
      titleLine1: 'Vier fasen,',
      titleLine2: 'nul verrassingen.',
      lede: 'Van eerste gesprek tot live website werken we in vier heldere fasen, met vaste review-momenten, gedeelde previews en transparante planning, zodat je altijd weet waar we staan.',
      steps: [
        { num: '01', label: 'Fase één', title: 'Intake & strategie', desc: 'Gratis kennismaking om je bedrijf, doelgroep en doelen te begrijpen. Samen bepalen we de scope en het verhaal dat de website moet vertellen.' },
        { num: '02', label: 'Fase twee', title: 'Ontwerp & offerte', desc: 'Een helder projectplan met tijdlijn, deliverables en vaste prijs per fase. Design begint met een moodboard, dan wireframes, dan pixel-perfect ontwerp.' },
        { num: '03', label: 'Fase drie', title: 'Bouw & feedback', desc: 'Iteratief bouwen met wekelijkse previews en gestructureerde feedback. Jij kijkt mee vanaf dag één, geen "black box" tot oplevering.' },
        { num: '04', label: 'Fase vier', title: 'Launch & onderhoud', desc: 'Live gang, volledige overdracht van code, hosting en toegang. Doorlopend onderhoud is optioneel, je bent nooit gebonden.' },
      ],
      footTextL1: 'Gemiddelde oplevertijd · 3–5 weken',
      footTextL2: 'Vast aanspreekpunt · Wekelijkse preview',
      footCta: 'Vraag een offerte aan',
      more: 'Bekijk de werkwijze',
    },
    features: {
      sectionLabel: 'Waarom',
      titleLine1: 'Zes redenen',
      titleLine2: 'om te blijven.',
      lede: 'Een website is meer dan een online visitekaartje. Het is vaak de eerste indruk die je klant van je bedrijf krijgt. En die verdient dezelfde kwaliteit als je werk.',
      items: [
        { title: 'Uniek ontwerp', desc: 'Geen templates, geen page builders. Elk project krijgt een eigen design dat past bij jouw merk, klanten en positie in de markt.' },
        { title: 'Bliksemsnel', desc: 'Core Web Vitals in het groen is de standaard, niet extra. Sub-second load times op elk apparaat, elke keer.' },
        { title: 'SEO standaard', desc: 'Semantische HTML, structured data, meta-tags, sitemap en schone URLs. Google-klaar bij oplevering, geen SEO-plugin nodig.' },
        { title: 'Persoonlijk contact', desc: 'Geen ticket-systeem, geen account manager. Je praat direct met de developer die je site ontwerpt én bouwt.' },
        { title: 'Zelf te beheren', desc: 'Content aanpassen via een gebruiksvriendelijke CMS. Of laat het beheer aan mij, met een transparant onderhoudspakket.' },
        { title: 'Eerlijke prijzen', desc: 'Vaste prijs per fase, opgesplitst in heldere deliverables. Je weet precies wat je betaalt, geen verborgen kosten, geen verrassingen.' },
      ],
    },
    faq: {
      sectionLabel: 'FAQ',
      titleLine1: 'Veelgestelde',
      titleLine2: 'vragen.',
      lede: 'De antwoorden die klanten het vaakst willen weten voor ze met me starten. Staat jouw vraag er niet tussen? Stuur gerust een bericht.',
      footL1: 'Geen antwoord gevonden?',
      footL2: 'Ik reageer doorgaans binnen 24 uur.',
      footCta: 'Stel je vraag →',
      all: 'Alle vragen',
      items: [
        { question: 'Wat kost een website?', answer: 'Dat hangt af van wat je nodig hebt: een compacte one-pager is iets anders dan een uitgebreide bedrijfswebsite. Daarom werk ik met een vrijblijvende offerte: je vertelt kort wat je wil, ik reageer binnen 24 uur met een eerlijke inschatting en een vaste prijs per fase. Geen uurtje-factuurtje, geen verrassingen.' },
        { question: 'Is een offerte echt vrijblijvend?', answer: 'Ja. Je zit nergens aan vast. Je stuurt een berichtje via WhatsApp of e-mail, we bespreken kort je wensen en budget, en pas als het plan én de prijs voor jou kloppen, gaan we van start.' },
        { question: 'Wat is de doorlooptijd van een website?', answer: 'Een compacte one-pager duurt 1–2 weken. Een volledige bedrijfswebsite met CMS 3–5 weken. Complexere sites of maatwerk 6+ weken. Ik werk in sprints en deel wekelijks previews, dus je zit nooit weken zonder update.' },
        { question: 'Wat gebeurt er na oplevering?', answer: 'Je krijgt de code, hosting-toegang, CMS-training en documentatie. Onderhoud is optioneel: security-updates, kleine wijzigingen en doorontwikkeling onder een transparant maandbedrag. Nooit gebonden, altijd volledige eigendom.' },
        { question: 'Regel je ook hosting?', answer: 'Ja. Hosting loopt via Strato: snel, veilig en betaalbaar. Setup, domein, SSL-certificaat, monitoring en backups zijn standaard onderdeel.' },
        { question: 'Kan ik de website zelf aanpassen?', answer: 'Ja. Standaard bouw ik met een gebruiksvriendelijk CMS (bijvoorbeeld Sanity of Payload) zodat je zelf teksten, foto\'s en pagina\'s kan bewerken zonder code aan te raken. Training krijg je erbij.' },
        { question: 'Is mijn website snel en mobielvriendelijk?', answer: 'Ja. Core Web Vitals in het groen is de standaard, niet extra. Mobile-first ontworpen vanaf de eerste wireframe. De helft van je bezoekers komt binnen op mobiel, daar wordt op ontworpen en getest.' },
        { question: 'Bouw je ook apps en software?', answer: 'Ja, op aanvraag. Mobiele apps voor iOS en Android, webapplicaties zoals klantportalen, dashboards en interne tools, en AI-koppelingen die terugkerend werk automatiseren. Websites zijn mijn specialisme; apps en software neem ik aan als scope en fit kloppen.' },
      ],
    },
    form: {
      name: 'Naam',
      namePlaceholder: 'Je volledige naam',
      company: 'Bedrijf',
      companyPlaceholder: 'Je bedrijfsnaam (optioneel)',
      projectType: 'Wat heb je nodig?',
      projectTypes: ['Bedrijfswebsite', 'One-pager', 'Redesign van bestaande site', 'App of maatwerk software', 'Anders / weet ik nog niet'],
      message: 'Je aanvraag',
      messagePlaceholder: 'Vertel kort over je bedrijf, wat je nu hebt (of niet), en wat je met de website wil bereiken.',
      channelLabel: 'Verstuur via',
      channelWhatsapp: 'WhatsApp',
      channelEmail: 'E-mail',
      submitWhatsapp: 'Verstuur via WhatsApp',
      submitEmail: 'Verstuur via e-mail',
      noteWhatsapp: 'WhatsApp opent met je aanvraag klaar. Druk daar op verzenden.',
      noteEmail: 'Je mailprogramma opent met je aanvraag klaar. Druk daar op verzenden.',
      errorRequired: 'Vul je naam en je aanvraag in.',
      errorTitle: 'Nog niet compleet.',
      successBadgeWhatsapp: 'WhatsApp geopend',
      successBadgeEmail: 'E-mail geopend',
      successTitlePre: 'Bijna klaar, ',
      successTitleEm: 'druk op verzenden.',
      successTextWhatsapp: 'Je aanvraag staat klaar in WhatsApp. Verstuur hem daar en je hoort binnen 24 uur persoonlijk van me.',
      successTextEmail: 'Je aanvraag staat klaar in je mailprogramma. Verstuur hem daar en je hoort binnen 24 uur persoonlijk van me.',
      fallbackPre: 'Opent er niets? Mail direct naar ',
      fallbackWhatsappPre: 'Opent WhatsApp niet? App naar ',
      copy: 'Kopieer',
      copied: 'Gekopieerd',
      waIntro: 'Beste Lucas, ik wil graag een vrijblijvende offerte aanvragen.',
      mailSubject: 'Offerteaanvraag',
      waName: 'Naam',
      waCompany: 'Bedrijf',
      waType: 'Nodig',
    },
    fab: {
      label: 'Vrijblijvende offerte',
      whatsapp: 'Offerte aanvragen via WhatsApp',
      email: 'Offerte aanvragen via e-mail',
    },
    footer: {
      tagline: 'Ik ontwerp en bouw maatwerk websites voor bedrijven die online de aandacht willen die hun vak verdient. Vraag vrijblijvend een offerte aan via e-mail of WhatsApp.',
      colServices: 'Diensten',
      services: [
        { label: 'Website laten maken', href: '/website-laten-maken' },
        { label: 'Webdesign en branding', href: '/webdesign-en-branding' },
        { label: 'Apps en software', href: '/apps-en-software' },
        { label: 'Werk', href: '/werk' },
      ],
      colCities: 'Steden',
      allCities: 'Alle steden',
      colInfo: 'Info',
      info: [
        { label: 'Vrijblijvende offerte', href: '/#offerte' },
        { label: 'Werkwijze', href: '/werkwijze' },
        { label: 'Over mij', href: '/over-mij' },
        { label: 'Veelgestelde vragen', href: '/veelgestelde-vragen' },
        { label: 'Privacybeleid', href: '/privacybeleid' },
        { label: 'Algemene voorwaarden', href: '/algemene-voorwaarden' },
        { label: 'Cookiebeleid', href: '/cookie-beleid' },
      ],
      colOffice: 'Contact',
      officeMail: 'Mail',
      officeWa: 'App',
      officeHours: 'Uren',
      officeHoursVal: 'Ma–Vr · 09–18',
      copyright: '· KvK 89230213',
    },
    cookies: {
      eyebrow: 'Cookies',
      titlePre: 'Kort en ',
      titleEm: 'eerlijk.',
      desc: 'Ik gebruik alleen cookies om te zien hoe de site gebruikt wordt en om hem te verbeteren. Niets wordt doorverkocht. Meer weten? Lees het',
      rejectAll: 'Weigeren',
      adjust: 'Aanpassen',
      acceptAll: 'Alles accepteren',
      detailedTitle: 'Jouw voorkeuren',
      detailedDesc: 'Kies zelf welke cookies je toestaat. Je kunt dit later altijd aanpassen.',
      essential: 'Noodzakelijk',
      essentialDesc: 'Nodig om de site te laten werken.',
      alwaysOn: 'Altijd aan',
      analytics: 'Statistieken',
      analyticsDesc: 'Anoniem inzicht in hoe de site gebruikt wordt.',
      marketing: 'Marketing',
      marketingDesc: 'Voor advertenties en retargeting. Standaard uit.',
      preferences: 'Voorkeuren',
      preferencesDesc: 'Onthoudt instellingen zoals je taalkeuze.',
      privacyLink: 'Privacybeleid',
      cookieLink: 'cookiebeleid',
      back: 'Terug',
      rejectAll2: 'Alles weigeren',
      save: 'Voorkeuren opslaan',
    },
  },
  en: {
    nav: {
      items: [
        { label: 'Work', href: '/werk' },
        { label: 'Services', href: '/website-laten-maken', children: [
          { label: 'Website design', href: '/website-laten-maken' },
          { label: 'Web design and branding', href: '/webdesign-en-branding' },
          { label: 'Apps and software', href: '/apps-en-software' },
        ] },
        { label: 'Process', href: '/werkwijze' },
        { label: 'About', href: '/over-mij' },
        { label: 'FAQ', href: '/veelgestelde-vragen' },
      ],
      cta: 'Free quote',
      ctaShort: 'Get a quote',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      drawer: {
        navigation: 'Navigation',
        contact: 'Contact',
        email: 'Email',
        whatsapp: 'WhatsApp',
        location: 'Area',
        locationValue: 'Across the Netherlands',
        hours: 'Hours',
        hoursValue: 'Mon–Fri · 09:00–18:00',
        quoteTitlePre: 'Free ',
        quoteTitleEm: 'quote?',
        cta: 'Request a quote →',
      },
      brandTagL1: 'Custom websites',
      brandTagL2: 'Since 2025',
      langLabel: 'Language',
    },
    hero: {
      eyebrow: 'Custom websites · across the Netherlands',
      titleLine1: 'Online, the attention',
      titleLine2: 'your craft deserves.',
      intro:
        'ClearBuildIT designs and builds custom websites for businesses. Fast, easy to find on Google and fully tailored to your brand, without templates. You get a fixed price per phase and a reply to your request within 24 hours.',
      introShort: 'Custom websites that are fast, easy to find and truly fit your brand.',
      ctaPrimary: 'Request a free, no-obligation quote',
      orLabel: 'Or directly:',
      ctaWhatsapp: 'WhatsApp',
      ctaMail: 'Email',
      card: {
        greet: 'Nice to meet you',
        name: 'Lucas Melika',
        role: 'Founder · designer & developer',
        place: 'Working across the Netherlands',
        link: 'Read my story',
      },
      promises: [
        { k: 'No obligation', v: 'A quote without strings' },
        { k: '24 hours', v: 'Reply, usually sooner' },
        { k: 'Fixed price', v: 'Per phase, no hourly billing' },
        { k: 'One maker', v: 'Direct contact, no account manager' },
      ],
      emblem: {
        location: 'Across the Netherlands',
        statusOpen: 'Available now',
        statusClosed: 'Outside office hours · message anyway',
      },
    },
    clients: {
      label: 'Built for',
      count: 'clients · and counting',
      comingSoon: 'Launching soon',
      soonBadge: 'Soon',
      visit: 'Visit the site',
      viewWork: 'View the work',
    },
    banner: {
      label: 'How it comes together',
      titleLine1: 'From sketch',
      titleLine2: 'to launch.',
      lede: 'Every site I make goes through the same four steps. This is what that looks like.',
      steps: ['Sketch', 'Design', 'Build', 'Live'],
      stepsDesc: ['Structure and layout', 'Type, colour and imagery', 'Fast, clean code', 'Online, on every screen'],
      demoUrl: 'yourbusiness.com',
      demoTitle1: 'Craft that',
      demoTitle2: 'gets seen.',
      demoCta: 'Quote',
      demoDoc: 'Design · Business',
      publish: 'Publish',
      liveOn: 'Live at',
      live: 'Live',
      note: 'Animation: Lucas designs a website and puts it live. An illustration, not a client site.',
    },
    about: {
      sectionLabel: 'About me',
      titleLine1: 'Why I started',
      titleLine2: 'ClearBuildIT.',
      lede: 'No agency, no account manager. Just someone who loves design and wants to put that to work for your business.',
      quote: 'Watching a design come to life. That feeling never gets old.',
      p1: 'I have always had a passion for design, and above all for bringing it to life. The moment an idea on paper turns into something that really works, something people can click and use, gives me a huge sense of satisfaction, every single time.',
      p2: 'I want to share that skill. If I can make other people happy with it, that is the best thing there is. That is why I started ClearBuildIT: to help businesses present their online visibility better, in a professional way, so they get the attention they deserve in their field.',
      p3: 'So you work directly with me, from the first conversation to launch. For businesses across the Netherlands.',
      signature: 'Lucas Melika',
      signatureRole: 'Founder, ClearBuildIT',
      doLabel: 'I do',
      dontLabel: 'I don’t',
      doItems: [
        'Custom design and build, intake to launch',
        'Clear price per phase, no open-ended tickers',
        'Honest advice, even when inconvenient',
      ],
      dontItems: [
        'Sell templates or page builders as bespoke',
        'Hourly billing without a defined scope',
        'Work I don’t believe in',
        'Projects with unrealistic deadlines',
      ],
      expLabel: 'Experience',
      experience: [
        { role: 'Lead Software Developer', org: 'Oduree', type: 'Full-time', period: 'Jul 2026 – present', current: true, desc: 'Responsible for IT and the full technical infrastructure. Focused on using AI to automate business processes and accelerate the company’s growth.' },
        { role: 'Software Developer', org: 'Province of South Holland', type: 'Internship', period: 'Sep 2025 – Jan 2026', desc: 'Built a dashboard that makes traffic, economic and operational data of provincial roads insightful for Incident Management.' },
        { role: 'Software Developer', org: 'DIKW Intelligence', type: 'Internship', period: 'Sep 2023 – Jun 2024', desc: 'Ten months contributing to data and software solutions, working with SQL and GitHub among others.' },
      ],
      factsLabel: 'In short',
      facts: [
        { k: 'Area', v: 'Across the Netherlands' },
        { k: 'Since', v: '2025' },
        { k: 'Experience', v: '8 years design & development' },
        { k: 'Approach', v: 'One point of contact, sketch to deploy' },
      ],
      tags: ['React', 'Next.js', 'Astro', 'Figma', 'Tailwind', 'Sanity'],
      cta: 'Request a quote',
      more: 'More about me',
    },
    services: {
      sectionLabel: 'Services',
      titleLine1: 'Three services,',
      titleLine2: 'one specialism.',
      lede: 'Everything you need to show up online the way your business deserves. Design, build, hosting and maintenance. One point of contact, one maker. Apps and software on request.',
      items: [
        { title: 'Business websites', desc: 'Custom websites with bespoke design, fast load times and full content control. No templates, no page builders. Pixel-perfect around your brand.', cta: 'Read more', href: '/website-laten-maken' },
        { title: 'Design & branding', desc: 'From moodboard to design system. Designs that fit your brand, sell, and still look fresh five years from now. Optional as a standalone phase.', cta: 'Read more', href: '/webdesign-en-branding' },
        { title: 'Apps and software', desc: 'Mobile apps for iOS and Android, web applications such as portals and dashboards, and AI integrations that automate work. On request, when scope and fit are right.', cta: 'Read more', href: '/apps-en-software' },
      ],
    },
    offerte: {
      sectionLabel: 'Quote',
      availability: 'Available for new projects',
      titleLine1: 'Request a free,',
      titleLine2: 'no-obligation quote.',
      lede: 'Tell me briefly what you need and you will get an honest reply within 24 hours. No obligations, no sales pitch. If it is not a fit, I will tell you.',
      channelsLabel: 'Pick whatever suits you',
      channels: [
        { key: 'whatsapp', title: 'Via WhatsApp', desc: 'Quick and informal. Send a message, also outside office hours.', cta: 'Open WhatsApp' },
        { key: 'email', title: 'Via email', desc: 'Prefer to lay it all out? Email your question, wishes and any examples.', cta: 'Send an email' },
      ],
      stepsLabel: 'What happens next',
      steps: [
        'You send your request via WhatsApp, email or the form',
        'Within 24 hours you get a personal reply from me',
        'A short call about your wishes, timeline and budget',
        'You receive a fixed price per phase, you decide',
      ],
      meta: {
        hours: 'Hours',
        hoursValue: 'Mon–Fri · 09:00–18:00',
        response: 'Response',
        responseValue: 'Within 24 hours',
        kvk: 'KvK',
        kvkValue: '89230213',
      },
      formLabel: 'Quote request',
    },
    process: {
      sectionLabel: 'Process',
      titleLine1: 'Four phases,',
      titleLine2: 'zero surprises.',
      lede: 'From first call to live website we work in four clear phases, with fixed review moments, shared previews and transparent planning, so you always know where we stand.',
      steps: [
        { num: '01', label: 'Phase one', title: 'Intake & strategy', desc: 'Free intake to understand your business, audience and goals. Together we define scope and the story your website needs to tell.' },
        { num: '02', label: 'Phase two', title: 'Design & quote', desc: 'A clear project plan with timeline, deliverables and a fixed price per phase. Design starts with a moodboard, then wireframes, then pixel-perfect design.' },
        { num: '03', label: 'Phase three', title: 'Build & feedback', desc: 'Iterative building with weekly previews and structured feedback. You look along from day one, no "black box" until delivery.' },
        { num: '04', label: 'Phase four', title: 'Launch & maintenance', desc: 'Go-live, full handover of code, hosting and access. Ongoing maintenance is optional, you are never locked in.' },
      ],
      footTextL1: 'Average delivery · 3–5 weeks',
      footTextL2: 'Single point of contact · Weekly preview',
      footCta: 'Request a quote',
      more: 'See the process',
    },
    features: {
      sectionLabel: 'Why',
      titleLine1: 'Six reasons',
      titleLine2: 'to stay.',
      lede: 'A website is more than an online business card. It is often the first impression your client gets of your company. And that deserves the same quality as your work.',
      items: [
        { title: 'Unique design', desc: 'No templates, no page builders. Every project gets its own design, shaped around your brand, clients and market position.' },
        { title: 'Lightning fast', desc: 'Core Web Vitals in the green is standard, not extra. Sub-second load times on every device, every time.' },
        { title: 'SEO by default', desc: 'Semantic HTML, structured data, meta tags, sitemap and clean URLs. Google-ready at delivery, no SEO plugin required.' },
        { title: 'Personal contact', desc: 'No ticket system, no account manager. You speak directly to the developer designing and building your site.' },
        { title: 'Self-manageable', desc: 'Edit content through a user-friendly CMS. Or leave management to me under a transparent maintenance plan.' },
        { title: 'Honest pricing', desc: 'Fixed price per phase, split into clear deliverables. You know exactly what you pay, no hidden costs, no surprises.' },
      ],
    },
    faq: {
      sectionLabel: 'FAQ',
      titleLine1: 'Frequently asked',
      titleLine2: 'questions.',
      lede: 'The answers clients most often want before we start. Question not listed? Send me a message.',
      footL1: 'No answer found?',
      footL2: 'I typically reply within 24 hours.',
      footCta: 'Ask your question →',
      all: 'All questions',
      items: [
        { question: 'What does a website cost?', answer: 'It depends on what you need: a compact one-pager is a different thing from a full business website. That is why I work with a free, no-obligation quote: you tell me briefly what you want, I reply within 24 hours with an honest estimate and a fixed price per phase. No hourly billing, no surprises.' },
        { question: 'Is the quote really no-obligation?', answer: 'Yes. You are not tied to anything. You send a message via WhatsApp or email, we briefly discuss your wishes and budget, and only when both the plan and the price work for you do we start.' },
        { question: 'What is the typical timeline for a website?', answer: 'A compact one-pager takes 1–2 weeks. A full business website with CMS 3–5 weeks. More complex sites or custom work 6+ weeks. I work in sprints and share weekly previews, so you are never left in the dark.' },
        { question: 'What happens after delivery?', answer: 'You get the code, hosting access, CMS training and documentation. Maintenance is optional: security updates, small edits and further development under a transparent monthly plan. Never locked in, full ownership.' },
        { question: 'Do you handle hosting?', answer: 'Yes. Hosting runs through Strato: fast, secure and affordable. Setup, domain, SSL certificate, monitoring and backups are standard.' },
        { question: 'Can I update the website myself?', answer: 'Yes. By default I build with a friendly CMS (like Sanity or Payload) so you can edit copy, images and pages without touching code. Training is included.' },
        { question: 'Will my site be fast and mobile-friendly?', answer: 'Yes. Core Web Vitals in the green is standard, not extra. Mobile-first from the first wireframe. Half your visitors arrive on mobile, and that is designed and tested for.' },
        { question: 'Do you also build apps and software?', answer: 'Yes, on request. Mobile apps for iOS and Android, web applications such as portals, dashboards and internal tools, and AI integrations that automate recurring work. Websites are my specialty; apps and software I take on when scope and fit are right.' },
      ],
    },
    form: {
      name: 'Name',
      namePlaceholder: 'Your full name',
      company: 'Company',
      companyPlaceholder: 'Your company name (optional)',
      projectType: 'What do you need?',
      projectTypes: ['Business website', 'One-pager', 'Redesign of existing site', 'App or custom software', 'Other / not sure yet'],
      message: 'Your request',
      messagePlaceholder: 'Tell me briefly about your business, what you have now (or not), and what you want the website to achieve.',
      channelLabel: 'Send via',
      channelWhatsapp: 'WhatsApp',
      channelEmail: 'Email',
      submitWhatsapp: 'Send via WhatsApp',
      submitEmail: 'Send via email',
      noteWhatsapp: 'WhatsApp opens with your request ready. Just press send there.',
      noteEmail: 'Your mail app opens with your request ready. Just press send there.',
      errorRequired: 'Please fill in your name and your request.',
      errorTitle: 'Not complete yet.',
      successBadgeWhatsapp: 'WhatsApp opened',
      successBadgeEmail: 'Email opened',
      successTitlePre: 'Almost done, ',
      successTitleEm: 'press send.',
      successTextWhatsapp: 'Your request is ready in WhatsApp. Send it there and you will hear from me personally within 24 hours.',
      successTextEmail: 'Your request is ready in your mail app. Send it there and you will hear from me personally within 24 hours.',
      fallbackPre: 'Nothing opened? Email directly to ',
      fallbackWhatsappPre: 'WhatsApp did not open? Message ',
      copy: 'Copy',
      copied: 'Copied',
      waIntro: 'Hello Lucas, I would like to request a free quote.',
      mailSubject: 'Quote request',
      waName: 'Name',
      waCompany: 'Company',
      waType: 'Need',
    },
    fab: {
      label: 'Free quote',
      whatsapp: 'Request a quote via WhatsApp',
      email: 'Request a quote via email',
    },
    footer: {
      tagline: 'I design and build custom websites for businesses that want the online attention their craft deserves. Request a free, no-obligation quote via email or WhatsApp.',
      colServices: 'Services',
      services: [
        { label: 'Website design', href: '/website-laten-maken' },
        { label: 'Web design and branding', href: '/webdesign-en-branding' },
        { label: 'Apps and software', href: '/apps-en-software' },
        { label: 'Work', href: '/werk' },
      ],
      colCities: 'Cities',
      allCities: 'All cities',
      colInfo: 'Info',
      info: [
        { label: 'Free quote', href: '/#offerte' },
        { label: 'Process', href: '/werkwijze' },
        { label: 'About', href: '/over-mij' },
        { label: 'FAQ', href: '/veelgestelde-vragen' },
        { label: 'Privacy policy', href: '/privacybeleid' },
        { label: 'Terms & conditions', href: '/algemene-voorwaarden' },
        { label: 'Cookie policy', href: '/cookie-beleid' },
      ],
      colOffice: 'Contact',
      officeMail: 'Mail',
      officeWa: 'Chat',
      officeHours: 'Hours',
      officeHoursVal: 'Mon–Fri · 09–18',
      copyright: '· KvK 89230213',
    },
    cookies: {
      eyebrow: 'Cookies',
      titlePre: 'Short and ',
      titleEm: 'honest.',
      desc: 'I only use cookies to see how the site is used and to improve it. Nothing is sold on. Want to know more? Read the',
      rejectAll: 'Decline',
      adjust: 'Adjust',
      acceptAll: 'Accept all',
      detailedTitle: 'Your preferences',
      detailedDesc: 'Choose which cookies you allow. You can change this at any time.',
      essential: 'Essential',
      essentialDesc: 'Required for the site to work.',
      alwaysOn: 'Always on',
      analytics: 'Statistics',
      analyticsDesc: 'Anonymous insight into how the site is used.',
      marketing: 'Marketing',
      marketingDesc: 'For ads and retargeting. Off by default.',
      preferences: 'Preferences',
      preferencesDesc: 'Remembers settings such as your language.',
      privacyLink: 'Privacy policy',
      cookieLink: 'cookie policy',
      back: 'Back',
      rejectAll2: 'Decline all',
      save: 'Save preferences',
    },
  },
};

const I18nContext = createContext({ lang: 'nl', setLang: () => {}, T: translations.nl });

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'nl';
    return localStorage.getItem('cb-lang') || 'nl';
  });
  useEffect(() => {
    localStorage.setItem('cb-lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);
  return (
    <I18nContext.Provider value={{ lang, setLang, T: translations[lang] }}>
      {children}
    </I18nContext.Provider>
  );
}

export const useI18n = () => useContext(I18nContext);

/** Direct WhatsApp link with a prefilled quote-request opener. */
export function whatsappLink(text) {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** Direct mailto link with a prefilled subject (and optional body). */
export function mailLink(subject, body) {
  const params = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${CONTACT.email}${params.length ? `?${params.join('&')}` : ''}`;
}

const FlagNL = () => (
  <svg viewBox="0 0 9 6" width="18" height="12" aria-hidden="true">
    <rect width="9" height="2" y="0" fill="#AE1C28" />
    <rect width="9" height="2" y="2" fill="#FFFFFF" />
    <rect width="9" height="2" y="4" fill="#21468B" />
  </svg>
);

const FlagUK = () => (
  <svg viewBox="0 0 60 30" width="18" height="12" aria-hidden="true">
    <clipPath id="t"><path d="M0,0 v30 h60 v-30 z" /></clipPath>
    <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
    <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#t)" stroke="#C8102E" strokeWidth="4" />
    <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
    <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
  </svg>
);

export function LangToggle({ variant = 'nav' }) {
  const { lang, setLang } = useI18n();
  return (
    <div className={`cb-lang cb-lang--${variant}`} role="group" aria-label="Language">
      <button
        type="button"
        className={`cb-lang-btn ${lang === 'nl' ? 'is-active' : ''}`}
        onClick={() => setLang('nl')}
        aria-pressed={lang === 'nl'}
        aria-label="Nederlands"
      >
        <FlagNL />
        <span>NL</span>
      </button>
      <span className="cb-lang-sep" aria-hidden="true" />
      <button
        type="button"
        className={`cb-lang-btn ${lang === 'en' ? 'is-active' : ''}`}
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        aria-label="English"
      >
        <FlagUK />
        <span>EN</span>
      </button>
      <style>{`
        .cb-lang {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 4px 8px;
          border: 1px solid rgba(26,24,21,0.14);
          border-radius: 999px;
          background: rgba(246,242,232,0.6);
          backdrop-filter: blur(6px);
          font-family: 'Geist Mono', ui-monospace, monospace;
        }
        .cb-lang--drawer { background: transparent; border-color: rgba(26,24,21,0.14); }
        .cb-lang-sep {
          width: 1px; height: 14px;
          background: rgba(26,24,21,0.18);
        }
        .cb-lang-btn {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 6px 8px;
          background: transparent; border: 0; cursor: pointer;
          border-radius: 999px;
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.06em;
          color: rgba(26,24,21,0.55);
          transition: all 180ms ease;
        }
        .cb-lang-btn svg {
          opacity: 0.55;
          transition: opacity 180ms ease;
          border-radius: 1px;
        }
        .cb-lang-btn.is-active { color: #1A1815; }
        .cb-lang-btn.is-active svg { opacity: 1; }
        .cb-lang-btn:hover:not(.is-active) { color: #1A1815; }
        .cb-lang-btn:hover svg { opacity: 1; }
      `}</style>
    </div>
  );
}
