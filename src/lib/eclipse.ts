import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n';

export type EclipseArticle = CollectionEntry<'eclipse'>;

export function langOf(article: EclipseArticle): Locale {
  return article.id.split('/')[0] as Locale;
}

export function slugOf(article: EclipseArticle): string {
  return article.id.split('/').slice(1).join('/');
}

export function eclipsePath(article: EclipseArticle): string {
  return `/${langOf(article)}/eclipse/${slugOf(article)}/`;
}

export function eclipseBlogPath(lang: Locale): string {
  return `/${lang}/eclipse/`;
}

export async function publishedEclipse(lang?: Locale): Promise<EclipseArticle[]> {
  const all = await getCollection('eclipse', ({ data }) => !data.draft);
  return all
    .filter((a) => !lang || langOf(a) === lang)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function translationOf(article: EclipseArticle, all: EclipseArticle[], lang: Locale): EclipseArticle | undefined {
  return all.find((a) => a.data.translationKey === article.data.translationKey && langOf(a) === lang);
}