import rss from '@astrojs/rss';
import { LOCALES, UI, type Locale } from '../../i18n';
import { articlePath, publishedArticles } from '../../lib/articles';

export function getStaticPaths() {
  return LOCALES.map((lang) => ({ params: { lang } }));
}

export async function GET(context) {
  const lang = context.params.lang as Locale;
  const ui = UI[lang];
  const articles = await publishedArticles(lang);
  return rss({
    title: `HubPunk · ${ui.tagline}`,
    description: ui.aboutBody[0],
    site: context.site,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.pubDate,
      link: articlePath(article),
      categories: [ui.sections[article.data.category]],
    })),
    customData: `<language>${lang === 'es' ? 'es-ES' : 'en-US'}</language>`,
  });
}