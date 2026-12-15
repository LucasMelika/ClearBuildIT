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

Eén commando: `npm run deploy`. Dat bouwt de site, draait alle controles, maakt een back-up van de
live map in `deploy-backups/` en uploadt `dist/` via SFTP naar de map van clearbuild-it.nl. Er wordt
op de server nooit iets verwijderd, en het script weigert te uploaden naar de root van het webspace
(daar staan ook andere sites).

Eenmalig instellen:
1. Stel in de Strato-klantenlogin onder *SFTP & SSH* een wachtwoord in voor de toegang
   (of maak een aparte toegang aan met alleen de map van clearbuild-it.nl).
2. Zet `.env.deploy` klaar (voorbeeld: `.env.deploy.example`). Server en gebruiker staan er al in.
3. `npm run deploy:setup-key` plaatst je SSH-sleutel op Strato; je typt het SFTP-wachtwoord
   daarbij twee keer in de terminal. Daarna is geen wachtwoord meer nodig.
4. `npm run deploy:list` toont de mappen; vul de map van clearbuild-it.nl in als `STRATO_DIR`.
5. `npm run deploy -- --dry-run` laat zien wat er geüpload wordt, zonder iets te versturen.

Daarna is live zetten altijd: `npm run deploy`.

Na de eerste upload controleren: `https://clearbuild-it.nl/werk`, `/werk/` (moet doorsturen),
`/website-laten-maken/utrecht` en een niet-bestaande URL (moet 404 geven).

Later nog makkelijker: met GitHub Actions kan elke push naar `main` automatisch deployen. Daarvoor
komen host, gebruiker, map en de privésleutel als *secrets* in GitHub.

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
