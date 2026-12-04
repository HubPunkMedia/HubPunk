import { getCollection, type CollectionEntry } from 'astro:content';
import { LOCALES, UI, type Category, type Locale } from '../i18n';

export type Article = CollectionEntry<'articles'>;

export function langOf(article: Article): Locale {
  return article.id.split('/')[0] as Locale;
}

export function slugOf(article: Article): string {
  return article.id.split('/').slice(1).join('/');
}

export function articlePath(article: Article): string {
  const lang = langOf(article);
  return `/${lang}/${UI[lang].sectionSlugs[article.data.category]}/${slugOf(article)}/`;
}

export function sectionPath(lang: Locale, category: Category): string {
  return `/${lang}/${UI[lang].sectionSlugs[category]}/`;
}

export async function publishedArticles(lang?: Locale): Promise<Article[]> {
  const all = await getCollection('articles', ({ data }) => !data.draft);
  return all
    .filter((a) => !lang || langOf(a) === lang)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function translationOf(article: Article, all: Article[], lang: Locale): Article | undefined {
  return all.find((a) => a.data.translationKey === article.data.translationKey && langOf(a) === lang);
}

export function readingMinutes(article: { body?: string }): number {
  return Math.max(1, Math.round((article.body ?? '').split(/\s+/).length / 200));
}

export function formatDate(lang: Locale, date: Date): string {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export { LOCALES };