# SEO en vindbaarheid — ClearBuildIT

Wat er in de site zit om goed gevonden te worden door Google en AI-assistenten (ChatGPT, Claude,
Perplexity, Gemini), en wat je zelf nog moet regelen.

## Zit in de site (automatisch bij elke build)

- **Prerendering**: `npm run build` bouwt de site en zet alle 51 pagina's plus de 404 om in
  volledige HTML (`scripts/prerender.mjs`). Google en AI-crawlers zien direct alle tekst, ook
  zonder JavaScript. Vereist de lokale Playwright headless shell.
- **Indexatie-audit**: na het prerenderen controleert `scripts/audit.mjs` elke pagina op een unieke
  titel (≤ 65 tekens) en beschrijving (≤ 165), precies één H1, de juiste canonical, geldige structured
  data, voldoende tekst en dat "Zoetermeer" nergens voorkomt. Bij een fout stopt de build.
- **Pagina's**: homepage, drie dienstpagina's, werk, werkwijze, over mij, veelgestelde vragen,
  40 stadspagina's onder `/website-laten-maken/<stad>` en de juridische pagina's.
- **sitemap.xml**: automatisch uit het route-register (`src/seo/routes.js`), vóór elke build.
- **robots.txt**: alles toegankelijk; AI-crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot,
  Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended) expliciet toegestaan.
- **llms.txt**: korte, feitelijke samenvatting van het bedrijf voor AI-assistenten (`public/llms.txt`).
- **Structured data**: `ProfessionalService` (zonder adres, werkgebied Nederland, KvK), `WebSite`,
  `Person`, `Service` per dienst en per stad, `FAQPage`, `BreadcrumbList` en een `ItemList` van het werk.
- **Bedrijfsgegevens op één plek**: `src/seo/site.js`. Naam, KvK, e-mail en telefoon zijn overal gelijk;
  AI-assistenten en Google wegen die consistentie mee.
- **Echte 404 en nette URL's** via `public/.htaccess`: `/werk/` stuurt door naar `/werk`, onbekende
  URL's geven status 404 met een noindex-pagina in plaats van de homepage.

## Online zetten (Strato)

1. `npm run build` (draait sitemap, build, prerender en audit).
2. Upload de volledige inhoud van `dist/` naar de webroot, inclusief `.htaccess`, `404.html`,
   `llms.txt`, `robots.txt` en `sitemap.xml`.
3. Controleer na upload: `https://clearbuild-it.nl/werk`, `/werk/` (moet doorsturen),
   `/website-laten-maken/utrecht` en een niet-bestaande URL (moet 404 geven).

## Moet je zelf nog doen (eenmalig, buiten de code)

1. **Google Search Console**: clearbuild-it.nl aanmelden, eigendom verifiëren (DNS-record) en
   `https://clearbuild-it.nl/sitemap.xml` indienen. Daarna de homepage en een paar dienstpagina's
   laten indexeren via "URL-inspectie".
2. **Bing Webmaster Tools**: sitemap ook hier indienen (kan via import uit Search Console).
   ChatGPT-zoeken leunt voor een deel op de Bing-index.
3. **Google Bedrijfsprofiel**: aanmaken als bedrijf met servicegebied (zonder adres), werkgebied
   Nederland, met dezelfde naam, telefoon, e-mail en website als op de site.
4. **Reviews**: vraag tevreden klanten om een Google-review. Reviews en vermeldingen elders bepalen
   sterk of Google én AI-assistenten je aanraden.
5. **Vermeldingen**: LinkedIn-bedrijfspagina en relevante bedrijvengidsen met exact dezelfde
   gegevens. Vraag klanten om een link in hun footer ("Website door ClearBuildIT").
6. **Eén keer per kwartaal**: in Search Console het rapport "Pagina's" bekijken en nieuwe 404's of
   niet-geïndexeerde pagina's oplossen.

## Verversen

- Stad toevoegen: een regel in `src/content/cities.js` met een eigen `note`; sitemap, prerender en
  audit nemen hem automatisch mee. Tests: `npm test`.
- Nieuwe klant op de werkpagina: `WORK` in `src/content/pages.js` en het logo in `src/assets/clients/`.
- Bedrijfsgegevens wijzigen: `src/seo/site.js`, `public/llms.txt` en de teksten in `src/i18n.jsx`.
