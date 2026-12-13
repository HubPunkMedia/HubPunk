import rss from '@astrojs/rss';
import { statSync } from 'node:fs';
import { LOCALES, type Locale } from '../../../i18n';
import {
  CULTURA_CATEGORY_META,
  CULTURA_UI,
  culturaArticlePath,
  sortedCulturaArticles,
} from '../../../lib/cultura';

export function getStaticPaths() {
  return LOCALES.map((lang) => ({ params: { lang } }));
}

export async function GET(context) {
  const lang = context.params.lang as Locale;
  const ui = CULTURA_UI[lang];
  const articles = sortedCulturaArticles();
  return rss({
    title: `HubPunk · ${ui.nav}`,
    description: ui.heroTagline,
    site: context.site,
    items: articles.map((a) => {
      const copy = a[lang];
      const cover = `/images/cultura-covers/${a.slug}.jpg`;
      let enclosure;
      try {
        enclosure = {
          url: new URL(cover, context.site).toString(),
          type: 'image/jpeg',
          length: statSync(`public${cover}`).size,
        };
      } catch {
        enclosure = undefined;
      }
      return {
        title: copy.title,
        description: copy.deck,
        pubDate: new Date(`${a.date}T08:00:00+01:00`),
        link: culturaArticlePath(lang, a.slug),
        guid: new URL(culturaArticlePath(lang, a.slug), context.site).toString(),
        enclosure,
        categories: [lang === 'es' ? CULTURA_CATEGORY_META[a.category].es : CULTURA_CATEGORY_META[a.category].en],
      };
    }),
    customData: `<language>${lang === 'es' ? 'es-ES' : 'en-US'}</language>`,
  });
}