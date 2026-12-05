import rss from '@astrojs/rss';
import { UI } from '../../i18n';
import { articlePath, publishedArticles } from '../../lib/articles';

// Feed para el applet de X en IFTTT Free: 1 articulo cada 2 dias (dias pares),
// y solo los 4 mas recientes para que una reconexion del applet no dispare una rafaga.
export async function GET(context) {
  const ui = UI.es;
  const articles = await publishedArticles('es');
  const byDay = new Map<string, (typeof articles)[number]>();
  for (const article of articles) {
    const day = article.data.pubDate.toISOString().slice(0, 10);
    if (Number(day.slice(8, 10)) % 2 !== 0) continue;
    if (!byDay.has(day)) byDay.set(day, article);
  }
  const picked = [...byDay.values()]
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
    .slice(0, 4);
  return rss({
    title: `HubPunk · ${ui.tagline} · social`,
    description: ui.aboutBody[0],
    site: context.site,
    items: picked.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.pubDate,
      link: articlePath(article),
      guid: new URL(articlePath(article), context.site).toString(),
      categories: [ui.sections[article.data.category]],
    })),
    customData: `<language>es-ES</language>`,
  });
}