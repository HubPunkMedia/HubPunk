import rss from '@astrojs/rss';
import { LOCALES, UI, type Locale } from '../../../i18n';
import { eclipsePath, publishedEclipse } from '../../../lib/eclipse';

export function getStaticPaths() {
  return LOCALES.map((lang) => ({ params: { lang } }));
}

export async function GET(context) {
  const lang = context.params.lang as Locale;
  const ui = UI[lang];
  const articles = await publishedEclipse(lang);
  return rss({
    title: `HubPunk · ${ui.eclipseBlogTitle}`,
    description: ui.eclipseBlogIntro,
    site: context.site,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.pubDate,
      link: eclipsePath(article),
      categories: [ui.eclipseBadge],
    })),
    customData: `<language>${lang === 'es' ? 'es-ES' : 'en-US'}</language>`,
  });
}