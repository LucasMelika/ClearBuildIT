// SEO & Schema.org utilities for better Google visibility

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://clearbuild-it.nl",
  "name": "ClearBuildIT",
  "alternateName": "Clear Build IT",
  "description": "Maatwerk websites voor bedrijven die willen dat hun online aanwezigheid dezelfde kwaliteit uitstraalt als hun werk. Softwareprojecten op aanvraag.",
  "url": "https://clearbuild-it.nl",
  "email": "clearbuildit@gmail.com",
  "telephone": "+31642262100",
  "foundingDate": "2025",
  "founder": {
    "@type": "Person",
    "name": "Lucas Melika",
    "jobTitle": "Oprichter, designer & developer",
    "worksFor": { "@type": "Organization", "name": "ClearBuildIT" }
  },
  "employee": {
    "@type": "Person",
    "name": "Lucas Melika"
  },
  "numberOfEmployees": { "@type": "QuantitativeValue", "value": 1 },
  "areaServed": {
    "@type": "Country",
    "name": "Netherlands"
  },
  "image": [
    "https://clearbuild-it.nl/og-image-1x1.png",
    "https://clearbuild-it.nl/og-image-4x3.png",
    "https://clearbuild-it.nl/og-image.png"
  ],
  "logo": "https://clearbuild-it.nl/icon-512.png",
  "sameAs": [
    "https://www.linkedin.com/company/clearbuildit/"
  ],
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "NL",
    "addressLocality": "Zoetermeer",
    "postalCode": "2712 LB",
    "streetAddress": "Industrieweg 14"
  },
  "serviceType": [
    "Web Design",
    "Website Development",
    "SEO & Performance",
    "Hosting & Maintenance",
    "Custom Software (on request)"
  ],
  "priceRange": "€€"
};

export const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "provider": {
    "@type": "LocalBusiness",
    "name": "ClearBuildIT",
    "url": "https://clearbuild-it.nl"
  },
  "hasOfferingDetails": [
    {
      "@type": "Service",
      "name": "Business Websites",
      "description": "Maatwerk websites met eigen ontwerp, snelle laadtijden en gebruiksvriendelijke CMS, voor bedrijven die zich willen onderscheiden.",
      "url": "https://clearbuild-it.nl#diensten",
      "areaServed": "NL"
    },
    {
      "@type": "Service",
      "name": "Design & Branding",
      "description": "Van moodboard tot design systeem, ontwerpen die passen bij je merk en verkopen.",
      "url": "https://clearbuild-it.nl#diensten",
      "areaServed": "NL"
    },
    {
      "@type": "Service",
      "name": "SEO, Hosting & Maintenance",
      "description": "Technische SEO, Core Web Vitals in het groen en betrouwbare hosting via Strato, onder een transparant maandbedrag.",
      "url": "https://clearbuild-it.nl#diensten",
      "areaServed": "NL"
    },
    {
      "@type": "Service",
      "name": "Custom Software (on request)",
      "description": "Klantportalen, dashboards, interne tools en SaaS-platformen, alleen op aanvraag, wanneer scope en fit kloppen.",
      "url": "https://clearbuild-it.nl#diensten",
      "areaServed": "NL"
    }
  ]
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "url": "https://clearbuild-it.nl",
  "name": "ClearBuildIT",
  "description": "Maatwerk websites voor bedrijven die willen dat hun online aanwezigheid dezelfde kwaliteit uitstraalt als hun werk.",
  "publisher": {
    "@type": "Organization",
    "name": "ClearBuildIT",
    "url": "https://clearbuild-it.nl"
  },
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://clearbuild-it.nl?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Wat kost een SaaS-platform?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "De kosten variëren afhankelijk van complexiteit en scope. Wij bieden MVP's voor startups tot enterprise oplossingen."
      }
    },
    {
      "@type": "Question",
      "name": "Hoe lang duurt het desenvolvement?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Dit hangt af van uw requirements. Gemiddeld duren projecten van 3-6 maanden."
      }
    }
  ]
};

export const breadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
});

export const seoMeta = {
  home: {
    title: "ClearBuildIT · Maatwerk websites voor bedrijven",
    description: "ClearBuildIT ontwerpt en bouwt maatwerk websites voor bedrijven die zich willen onderscheiden. Snel, secuur, uniek design, geen templates, geen page builders. Softwareprojecten op aanvraag.",
    keywords: "maatwerk website, webdesign, webontwikkeling, bedrijfswebsite, SEO, Zoetermeer, Nederland",
    ogTitle: "ClearBuildIT · Maatwerk websites voor bedrijven",
    ogDescription: "Websites die dezelfde kwaliteit uitstralen als je werk. Softwareprojecten op aanvraag.",
    ogImage: "https://clearbuild-it.nl/og-image.png",
    canonical: "https://clearbuild-it.nl"
  },
  notFound: {
    robots: "noindex, nofollow"
  }
};
