import PageLayout, { FaqList, usePageText } from '../components/PageLayout.jsx';
import { PAGES } from '../content/pages.js';
import { faqSchema } from '../utils/seoSchemas.js';
import { useI18n, translations } from '../i18n.jsx';

export default function Faq() {
  const { lang, L } = usePageText();
  const { T } = useI18n();
  const page = PAGES.faq;
  const c = page[lang] ?? page.nl;

  return (
    <PageLayout path={page.path} seo={page.seo} jsonLd={[faqSchema(translations.nl.faq.items)]}
      crumbs={[{ name: c.crumb, seoName: page.nl.crumb, path: page.path }]}
      title={c.title} titleEm={c.titleEm} lede={c.lede} related={page.related}>
      <FaqList items={T.faq.items} title={L.faq} />
    </PageLayout>
  );
}
