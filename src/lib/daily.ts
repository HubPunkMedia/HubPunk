import { getCollection, type CollectionEntry } from 'astro:content';

export type DailyEntry = CollectionEntry<'daily'>;

export async function latestDaily(): Promise<DailyEntry | undefined> {
  const entries = await getCollection('daily');
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())[0];
}