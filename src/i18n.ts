export const LOCALES = ['es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

// Prepared for future expansion: add the locale to LOCALES, to astro.config i18n
// and sitemap, and create src/content/articles/<locale>/ to activate it.
export const PLANNED_LOCALES = ['es', 'en', 'fr', 'de', 'it', 'pt'] as const;

export const LOCALE_NAMES: Record<string, string> = {
  es: 'Español',
  en: 'English',
  fr: 'Français',
  de: 'Deutsch',
  it: 'Italiano',
  pt: 'Português',
};

export const LOCALE_TAGS: Record<Locale, string> = {
  es: 'es-ES',
  en: 'en-US',
};

export const CATEGORIES = ['networks', 'quantum', 'computing', 'ai', 'gadgets', 'crypto', 'science'] as const;
export type Category = (typeof CATEGORIES)[number];

export const COMIC_HERO = 'Dr. Punkarra';

interface UIStrings {
  tagline: string;
  sections: Record<Category, string>;
  sectionSlugs: Record<Category, string>;
  latest: string;
  moreNews: string;
  readMore: string;
  sources: string;
  aiDisclosure: string;
  byline: string;
  about: string;
  aboutTitle: string;
  aboutBody: string[];
  footerNote: string;
  rss: string;
  published: string;
  updated: string;
  allNews: string;
  switchLang: string;
  sisterPaper: string;
  culturaNav: string;
  minutesRead: string;
  dailyQuote: string;
  dailyComic: string;
  dailyEvents: string;
  comicArchiveTitle: string;
  comicArchiveIntro: string;
  comicArchiveCta: string;
  eclipseKicker: string;
  eclipseTitle: string;
  eclipseWhen: string;
  eclipseDays: string;
  eclipseHours: string;
  eclipseMins: string;
  eclipseSecs: string;
  eclipseNow: string;
  eclipseBlogKicker: string;
  eclipseBlogTitle: string;
  eclipseBlogIntro: string;
  eclipseBlogInfo: string;
  eclipseBlogCta: string;
  eclipseBadge: string;
  eclipseMapCaption: string;
  placesKicker: string;
  placesNote: string;
  placesPrev: string;
  placesNext: string;
  placesPause: string;
  placesPlay: string;
}

export const UI: Record<Locale, UIStrings> = {
  es: {
    tagline: 'Redes · Quantum · Informática · IA · Gadgets · Cripto · Ciencia',
    sections: { networks: 'Redes', quantum: 'Quantum', computing: 'Informática', ai: 'IA', gadgets: 'Gadgets', crypto: 'Cripto', science: 'Ciencia' },
    sectionSlugs: { networks: 'redes', quantum: 'quantum', computing: 'informatica', ai: 'ia', gadgets: 'gadgets', crypto: 'cripto', science: 'ciencia' },
    latest: 'Última hora',
    moreNews: 'Más noticias',
    readMore: 'Leer más',
    sources: 'Fuentes',
    aiDisclosure:
      'Contenido e imagen generados por IA y verificados contra las fuentes citadas. HubPunk declara su uso de IA en cada artículo.',
    byline: 'Redacción HubPunk · IA',
    about: 'Nosotros',
    aboutTitle: 'Qué es HubPunk',
    aboutBody: [
      'HubPunk es un periódico digital sobre redes, computación cuántica, informática, inteligencia artificial, gadgets, criptoactivos y ciencia, publicado en español e inglés (francés, alemán, italiano y portugués en preparación).',
      'Los artículos los redacta un agente de IA a partir de fuentes públicas, que se citan al pie de cada pieza. Ningún contenido se publica sin referencia verificable.',
      'El proyecto es open-source: el sitio se genera con Astro y cada artículo queda versionado en Git, de modo que cualquier corrección es auditable y reversible.',
      '¿Detectas un error? Escríbenos y lo corregimos con nota de cambios visible.',
    ],
    footerNote: 'Noticias generadas con IA · fuentes citadas · open-source',
    rss: 'RSS',
    published: 'Publicado',
    updated: 'Actualizado',
    allNews: 'Portada',
    switchLang: 'Idioma',
    sisterPaper: 'Economía Chanante',
    culturaNav: 'Cultura',
    minutesRead: 'min de lectura',
    dailyQuote: 'La frase del día',
    dailyComic: 'La viñeta del día',
    dailyEvents: 'Efemérides · un día como hoy',
    comicArchiveTitle: 'Archivo de viñetas · Dr. Punkarra',
    comicArchiveIntro: 'Todas las tiras diarias de Dr. Punkarra, investigador del Aragon Institute of Technology (AIT), de la más reciente a la más antigua. Una nueva cada mañana.',
    comicArchiveCta: 'Histórico de viñetas →',
    eclipseKicker: 'Cuenta atrás',
    eclipseTitle: 'Eclipse solar total · Cádiz',
    eclipseWhen: '2 ago 2027 · totalidad ~10:45 CEST',
    eclipseDays: 'días',
    eclipseHours: 'horas',
    eclipseMins: 'min',
    eclipseSecs: 'seg',
    eclipseNow: '¡Totalidad ahora en Cádiz!',
    eclipseBlogKicker: 'Blog temporal',
    eclipseBlogTitle: 'Eclipse solar total · 2 ago 2027',
    eclipseBlogIntro:
      'Cobertura del eclipse total de sol del 2 de agosto de 2027, visible desde Cádiz y el sur de España: ciencia del eclipse, observación segura y preparativos. Una pieza nueva cada 72 horas hasta el eclipse; después, archivo.',
    eclipseBlogInfo: 'Totalidad en Cádiz: ~10:45 CEST · 2 min 56 s de oscuridad',
    eclipseBlogCta: 'Blog del eclipse →',
    eclipseBadge: 'Eclipse 2027',
    eclipseMapCaption:
      'La banda ámbar es la franja de totalidad: entra por el Atlántico, cruza el estrecho de Gibraltar y el sur de España, y barre el norte de África hasta Arabia.',
    placesKicker: 'Lugares especiales',
    placesNote: 'Promoción gratuita · lugares queridos',
    placesPrev: 'Lugar anterior',
    placesNext: 'Lugar siguiente',
    placesPause: 'Pausa',
    placesPlay: 'Auto',
  },
  en: {
    tagline: 'Networks · Quantum · Computing · AI · Gadgets · Crypto · Science',
    sections: { networks: 'Networks', quantum: 'Quantum', computing: 'Computing', ai: 'AI', gadgets: 'Gadgets', crypto: 'Crypto', science: 'Science' },
    sectionSlugs: { networks: 'networks', quantum: 'quantum', computing: 'computing', ai: 'ai', gadgets: 'gadgets', crypto: 'crypto', science: 'science' },
    latest: 'Latest',
    moreNews: 'More news',
    readMore: 'Read more',
    sources: 'Sources',
    aiDisclosure:
      'AI-generated content and image, checked against the cited sources. HubPunk discloses its use of AI on every article.',
    byline: 'HubPunk Desk · AI',
    about: 'About',
    aboutTitle: 'What is HubPunk',
    aboutBody: [
      'HubPunk is a digital newspaper about networks, quantum computing, computing, artificial intelligence, gadgets, cryptoassets and science, published in Spanish and English (French, German, Italian and Portuguese in preparation).',
      'Articles are written by an AI agent from public sources, cited at the foot of every piece. Nothing is published without a verifiable reference.',
      'The project is open-source: the site is built with Astro and every article is versioned in Git, so any correction is auditable and reversible.',
      'Spot an error? Write to us and we will fix it with a visible change note.',
    ],
    footerNote: 'AI-generated news · cited sources · open-source',
    rss: 'RSS',
    published: 'Published',
    updated: 'Updated',
    allNews: 'Front page',
    switchLang: 'Language',
    sisterPaper: 'Economía Chanante',
    culturaNav: 'Culture',
    minutesRead: 'min read',
    dailyQuote: 'Quote of the day',
    dailyComic: "Today's strip",
    dailyEvents: 'On this day in science & tech',
    comicArchiveTitle: 'Strip archive · Dr. Punkarra',
    comicArchiveIntro: 'Every daily Dr. Punkarra strip, researcher at the Aragon Institute of Technology (AIT), newest first. A new one each morning.',
    comicArchiveCta: 'Strip archive →',
    eclipseKicker: 'Countdown',
    eclipseTitle: 'Total solar eclipse · Cádiz',
    eclipseWhen: '2 Aug 2027 · totality ~10:45 CEST',
    eclipseDays: 'days',
    eclipseHours: 'hrs',
    eclipseMins: 'min',
    eclipseSecs: 'sec',
    eclipseNow: 'Totality now in Cádiz!',
    eclipseBlogKicker: 'Temporary blog',
    eclipseBlogTitle: 'Total solar eclipse · 2 Aug 2027',
    eclipseBlogIntro:
      'Coverage of the total solar eclipse of 2 August 2027, visible from Cádiz and southern Spain: eclipse science, safe viewing and preparations. A new piece every 72 hours until the eclipse; afterwards, an archive.',
    eclipseBlogInfo: 'Totality in Cádiz: ~10:45 CEST · 2 min 56 s of darkness',
    eclipseBlogCta: 'Eclipse blog →',
    eclipseBadge: 'Eclipse 2027',
    eclipseMapCaption:
      'The amber band is the path of totality: it enters from the Atlantic, crosses the Strait of Gibraltar and southern Spain, then sweeps North Africa into Arabia.',
    placesKicker: 'Special places',
    placesNote: 'Free promotion · beloved places',
    placesPrev: 'Previous place',
    placesNext: 'Next place',
    placesPause: 'Pause',
    placesPlay: 'Auto',
  },
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function sectionFromSlug(lang: Locale, slug: string): Category | undefined {
  return CATEGORIES.find((c) => UI[lang].sectionSlugs[c] === slug);
}