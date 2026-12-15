import PageLayout, { Sections, FaqList, usePageText } from '../components/PageLayout.jsx';
import { PAGES } from '../content/pages.js';
import { serviceSchema, faqSchema } from '../utils/seoSchemas.js';

/** Service pages and the process page: everything comes from PAGES[pageKey]. */
export default function ContentPage({ pageKey, after }) {
  const { lang, L } = usePageText();
  const page = PAGES[pageKey];
  const c = page[lang] ?? page.nl;
  const jsonLd = [];
  if (page.service) jsonLd.push(serviceSchema({ name: page.service, description: page.seo.description, path: page.path }));
  if (page.nl.faq) jsonLd.push(faqSchema(page.nl.faq));

  return (
    <PageLayout
      path={page.path}
      seo={page.seo}
      jsonLd={jsonLd}
      crumbs={[{ name: c.crumb, seoName: page.nl.crumb, path: page.path }]}
      title={c.title}
      titleEm={c.titleEm}
      lede={c.lede}
      related={page.related}
    >
      <Sections sections={c.sections} after={after} />
      {c.faq && <FaqList items={c.faq} title={L.faq} />}
    </PageLayout>
  );
}
