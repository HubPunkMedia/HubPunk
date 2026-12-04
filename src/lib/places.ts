import type { Locale } from '../i18n';
import vejerWide from '../assets/lugares/visita-vejer-wide.jpg?url';
import jacaWide from '../assets/lugares/visita-jaca-wide.jpg?url';
import teruelWide from '../assets/lugares/visita-teruel-wide.jpg?url';
import zaragozaWide from '../assets/lugares/visita-zaragoza-wide.jpg?url';
import cadizWide from '../assets/lugares/visita-cadiz-wide.jpg?url';
import somontanoWide from '../assets/lugares/visita-do-somontano-wide.jpg?url';
import canariasWide from '../assets/lugares/visita-canarias-wide.jpg?url';
import vejerTall from '../assets/lugares/visita-vejer-tall.jpg?url';
import jacaTall from '../assets/lugares/visita-jaca-tall.jpg?url';
import teruelTall from '../assets/lugares/visita-teruel-tall.jpg?url';
import zaragozaTall from '../assets/lugares/visita-zaragoza-tall.jpg?url';
import cadizTall from '../assets/lugares/visita-cadiz-tall.jpg?url';
import somontanoTall from '../assets/lugares/visita-do-somontano-tall.jpg?url';
import canariasTall from '../assets/lugares/visita-canarias-tall.jpg?url';

export interface Place {
  key: string;
  name: string;
  wide: string;
  tall: string;
  alt: Record<Locale, string>;
}

export const PLACES: Place[] = [
  {
    key: 'vejer',
    name: 'Vejer',
    wide: vejerWide,
    tall: vejerTall,
    alt: {
      es: 'Cartel artístico nocturno de Vejer de la Frontera: pueblo blanco en la colina con castillo y torre de la iglesia.',
      en: 'Artistic night poster of Vejer de la Frontera: white hilltop village with castle and church tower.',
    },
  },
  {
    key: 'jaca',
    name: 'Jaca',
    wide: jacaWide,
    tall: jacaTall,
    alt: {
      es: 'Cartel artístico nocturno de Jaca: catedral románica y Ciudadela entre los Pirineos nevados.',
      en: 'Artistic night poster of Jaca: Romanesque cathedral and citadel among the snowy Pyrenees.',
    },
  },
  {
    key: 'teruel',
    name: 'Teruel',
    wide: teruelWide,
    tall: teruelTall,
    alt: {
      es: 'Cartel artístico nocturno de Teruel: torres mudéjares de ladrillo y cerámica sobre los tejados.',
      en: 'Artistic night poster of Teruel: Mudejar brick and ceramic towers above the rooftops.',
    },
  },
  {
    key: 'zaragoza',
    name: 'Zaragoza',
    wide: zaragozaWide,
    tall: zaragozaTall,
    alt: {
      es: 'Cartel artístico nocturno de Zaragoza: Basílica del Pilar y puente de piedra reflejados en el Ebro.',
      en: 'Artistic night poster of Zaragoza: Basilica del Pilar and stone bridge reflected in the Ebro.',
    },
  },
  {
    key: 'cadiz',
    name: 'Cádiz',
    wide: cadizWide,
    tall: cadizTall,
    alt: {
      es: 'Cartel artístico nocturno de Cádiz: catedral y ciudad blanca tras la muralla frente al Atlántico.',
      en: 'Artistic night poster of Cádiz: cathedral and white city behind the sea wall facing the Atlantic.',
    },
  },
  {
    key: 'do-somontano',
    name: 'DO Somontano',
    wide: somontanoWide,
    tall: somontanoTall,
    alt: {
      es: 'Cartel artístico nocturno del Somontano: copa y racimo entre viñedos, ermita y Pirineos al fondo.',
      en: 'Artistic night poster of Somontano: wine glass and grapes among vineyards, hermitage and Pyrenees beyond.',
    },
  },
  {
    key: 'canarias',
    name: 'Canarias',
    wide: canariasWide,
    tall: canariasTall,
    alt: {
      es: 'Cartel artístico nocturno de Canarias: el Teide sobre el mar de nubes y la costa atlántica con palmeras.',
      en: 'Artistic night poster of the Canary Islands: Teide above the sea of clouds and the Atlantic coast with palms.',
    },
  },
];

export function placeFor(seed: string): Place {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return PLACES[h % PLACES.length];
}