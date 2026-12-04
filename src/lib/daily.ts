import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n';

export type DailyEntry = CollectionEntry<'daily'>;

export async function latestDaily(): Promise<DailyEntry | undefined> {
  const entries = await getCollection('daily');
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())[0];
}

export async function allDaily(): Promise<DailyEntry[]> {
  const entries = await getCollection('daily');
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function comicArchivePath(lang: Locale): string {
  return `/${lang}/${lang === 'es' ? 'vinetas' : 'comics'}/`;
}