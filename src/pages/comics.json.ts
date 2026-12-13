import type { APIRoute } from 'astro';
import { allDaily, comicArchivePath } from '../lib/daily';

const SITE = 'https://hubpunk.com';

// Feed para el publicador social: tiras recientes en ES, imágenes JPG
// (Instagram solo acepta JPEG). Los JPG se generan en el build.
export const GET: APIRoute = async () => {
  const entries = (await allDaily()).slice(0, 3);
  const strips: object[] = [];
  for (const e of entries) {
    const date = e.data.date.toISOString().slice(0, 10);
    const jpg = (p: string) => SITE + p.replace(/\.png$/i, '.jpg');
    strips.push({
      id: `${date}:comic`,
      date,
      images: e.data.comic.es.map(jpg),
      caption: e.data.comic.altEs,
      link: `${SITE}${comicArchivePath('es')}`,
      tags: ['HubPunk', 'DrPunkarra'],
    });
    if (e.data.comicCultura) {
      strips.push({
        id: `${date}:cultura`,
        date,
        images: e.data.comicCultura.es.map(jpg),
        caption: e.data.comicCultura.altEs,
        link: `${SITE}/es/cultura/#vineta`,
        tags: ['HubPunk', 'HombrePlaneta', 'IndiXoXo'],
      });
    }
  }
  return new Response(JSON.stringify({ strips }), {
    headers: { 'Content-Type': 'application/json' },
  });
};