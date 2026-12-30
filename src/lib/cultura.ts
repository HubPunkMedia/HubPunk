import type { Locale } from '../i18n';

export type CulturaCategory = 'cine' | 'series' | 'tv' | 'rock' | 'festivales' | 'conciertos';

export interface CulturaCopy {
  title: string;
  deck: string;
  body: string[];
  quote: string;
}

export interface CulturaArticle {
  slug: string;
  category: CulturaCategory;
  motif: string;
  kanji: string;
  date: string;
  sources: { title: string; url: string }[];
  es: CulturaCopy;
  en: CulturaCopy;
}

export const CULTURA_CATEGORIES: CulturaCategory[] = ['cine', 'series', 'tv', 'rock', 'festivales', 'conciertos'];

export const CULTURA_CATEGORY_META: Record<
  CulturaCategory,
  { kanji: string; color: string; text: string; es: string; en: string }
> = {
  cine: { kanji: '映画', color: '#e8402a', text: '#fbf5e6', es: 'Cine', en: 'Film' },
  series: { kanji: '劇', color: '#7a2bff', text: '#fbf5e6', es: 'Series', en: 'Series' },
  tv: { kanji: '電', color: '#0fb5a5', text: '#1c1712', es: 'TV', en: 'TV' },
  rock: { kanji: '岩', color: '#2b44ff', text: '#fbf5e6', es: 'Rock', en: 'Rock' },
  festivales: { kanji: '祭', color: '#ffb703', text: '#1c1712', es: 'Festivales', en: 'Festivals' },
  conciertos: { kanji: '響', color: '#ff2e88', text: '#1c1712', es: 'Conciertos', en: 'Gigs' },
};

export const CULTURA_ARTICLES: CulturaArticle[] = [
  {
    slug: 'audiencias-lunes-28-diciembre-2026-gala-inocente-en-tierra-lejana',
    category: 'tv',
    motif: 'inocente',
    kanji: '慈',
    date: '2026-12-30',
    sources: [
      {
        title: "Vertele / elDiario.es — La 'Gala Inocente 2026' firma mínimo histórico en RTVE y pierde ante el nuevo liderazgo de 'En tierra lejana' (11.3%)",
        url: 'https://www.eldiario.es/vertele/audiencias-tv/lunes-28-diciembre-2026-gala-inocente-2026-rtve-firma-minimo-historico-pierde-nuevo-liderazgo-tierra-lejana_1_13763383.html',
      },
      {
        title: "FormulaTV — La Gala Inocente 2026 y 'En tierra lejana' se reparten la noche del lunes con un 11,3% (Antena 3 lidera con un 12,7%)",
        url: 'https://www.formulatv.com/noticias/audiencias-lunes-28-diciembre-gala-inocente-2026-139081/',
      },
      {
        title: 'FormulaTV — Ficha de audiencias del lunes 28 de diciembre de 2026',
        url: 'https://www.formulatv.com/audiencias/2026-12-28/',
      },
      {
        title: "Vertele / elDiario.es — 'La hora de La 1' (23.1%) copa la atención con el ataque de Trump a Cuba, y Marta Flich y Javier Ruiz firman su mejor dato de diciembre",
        url: 'https://www.eldiario.es/vertele/audiencias-tv/lunes-28-diciembre-2026-la-hora-de-la-1-rtve-copa-atencion-ataque-trump-cuba-marta-flich-javier-ruiz-septima-firman-mejor-dato-diciembre_1_13763449.html',
      },
      {
        title: 'Heraldo de Aragón — La 1, líder de audiencia en 2026, con La Revuelta y el Mundial como motores (12,8% frente al 12,5% de Antena 3)',
        url: 'https://www.heraldo.es/noticias/ocio-y-cultura/2026-12-23/1-lider-audiencia-2026-con-revuelta-mundial-como-motores-2079629.html',
      },
      {
        title: 'Barlovento Comunicación — Informe Anual 2026: análisis del ecosistema audiovisual, La 1 líder después de quince años',
        url: 'https://barloventocomunicacion.es/audiencias-anuales/informe-anual-de-la-industria-televisiva-audiovisual/',
      },
    ],
    es: {
      title: "Antena 3 cierra el último lunes del año (12,7%) y 'En tierra lejana' (11,3%) deja a la Gala Inocente en su mínimo de espectadores",
      deck: "La 'Gala Inocente 2026' hace un 11,3% y 768.000 en La 1, la edición menos seguida de su historia —3,7 puntos y 320.000 televidentes menos que en 2025—; la serie turca de Antena 3 le gana por 9 décimas (11,3% frente a 10,4%) en la franja de coincidencia y 'El Hormiguero' manda en el access con Julio Iglesias Jr. (10,3% y 1.198.000).",
      body: [
        "El último lunes del año se resolvió en tres décimas. Antena 3 cerró el 28 de diciembre como cadena más vista con un 12,7% de cuota, por delante del 12,4% de La 1, según las fichas de FormulaTV y el desglose de Barlovento sobre los datos de Kantar Media (ahora Fifty5Blue). Detrás quedaron Telecinco (7,8%), Cuatro (6,9%), laSexta (5,0%), La 2 (3,4%) y La Séptima (3,2%), en una jornada en la que los tres grandes grupos tampoco se sacaron ventaja: Grupo Antena 3, 23,1%; Mediaset España, 21,3%; RTVE, 18,9%. Lo más visto del día volvió a ser un informativo —'Antena 3 Noticias 1', 2.251.000 espectadores y 23,5%, seguido de 'Antena 3 Noticias 2' (1.998.000 y 17,8%) y 'Pasapalabra' (1.583.000 y 16,7%)—, con el 'Telediario 2' en 1.582.000 y un 14,1%.",
        "La noche la ganó una serie turca que empieza a las 23:10. 'En tierra lejana' firmó un 11,3% y 842.000 espectadores en Antena 3 y encadenó su segundo liderazgo consecutivo en lunes, en plena Navidad y sin estrenar nada. Su rival era un especial solidario con 23 ediciones a cuestas: la 'Gala Inocente 2026', conducida por Paula Vázquez, Juanma Iturriaga, Jacob Petrus y Carolina Casado, se quedó en un 11,3% y 768.000, su mínimo histórico de espectadores y 3,7 puntos y 320.000 televidentes menos que la edición de 2025 (15% y 1.088.000), según Vertele. La media de las cuatro horas y media de programa engaña: en la franja de estricta coincidencia, de 23:10 a 00:52, la ficción se impuso por 9 décimas y 66.000 espectadores (11,3% y 842.000 frente a 10,4% y 776.000). La serie histórica de la gala —2004, 26,8% y 3.159.000 en Antena 3; 2015, 17,6% y 2.211.000 en La 1; 2023, el peor share, 10,5%— deja 2026 como el año con menos público desde que hay registro, aunque no con la cuota más baja.",
        "El access quedó repartido y con nombres propios. 'El Hormiguero' se llevó la franja con un 10,3% y 1.198.000 espectadores y Julio Iglesias Jr. de invitado; en Cuatro, 'Horizonte' hizo un 9,9% y 1.133.000 y superó a 'La que se avecina', tercera opción de la noche en Telecinco con un 8,1% y 569.000, mientras 'El Comité' de Risto Mejide se quedaba en un 8% y 462.000 y 'First Dates' firmaba un 7,6% y 870.000 en su arranque. La sobremesa explicó el liderato de Antena 3: 'La ruleta de la suerte' (1.473.000 y 20,3%), 'Sueños de libertad' (1.241.000 y 13,6%), el 'Cocina abierta' de Arguiñano (753.000 y 15,9%) y 'Y ahora Sonsoles' (717.000 y 9,0%).",
        "El día dejó además las dos cifras de la temporada. 'La hora de La 1' tocó un 23,1% de cuota siguiendo el ataque de Estados Unidos a Cuba —con un especial informativo a las 14:20 que reunió a 1.042.000 espectadores y un 13,0%— y La Séptima cerró un 3,2% de día con 'La última hora' de Javier Ruiz en su mejor dato de diciembre. Y con el ejercicio casi cerrado, el balance anual cambia de manos: La 1 termina 2026 como cadena líder con un 12,8%, tres décimas por delante del 12,5% de Antena 3 y con su mejor registro en quince años, mientras Telecinco se hunde hasta el 8,5%, otro mínimo, según Heraldo y el informe anual de Barlovento. Queda el 31: las Campanadas cierran el último día y confirman —o no— la tabla definitiva. En este zine lo dibujamos con un corazón de trama punto, una vela y dos barras gemelas que no valen lo mismo: porque 11,3% con 842.000 no es 11,3% con 768.000.",
      ],
      quote: "«Dos 11,3% la misma noche: 'En tierra lejana' (842.000) y la 'Gala Inocente 2026' (768.000), su mínimo de espectadores en 23 ediciones.»",
    },
    en: {
      title: "Antena 3 takes the year's last Monday (12.7%) as 'En tierra lejana' (11.3%) pushes the Inocente Gala to a record low",
      deck: "The 'Gala Inocente 2026' posts 11.3% and 768,000 on La 1, the least-watched edition of its history — down 3.7 points and 320,000 on 2025; Antena 3's Turkish series wins the overlap by nine tenths (11.3% vs 10.4%) and El Hormiguero takes access with Julio Iglesias Jr. (10.3% and 1,198,000).",
      body: [
        "The year's final Monday was settled by three tenths. Antena 3 closed December 28 as the most-watched channel with a 12.7% share, ahead of La 1's 12.4%, per FormulaTV's daily sheets and Barlovento's breakdown of Kantar Media (now Fifty5Blue) data. Behind them: Telecinco (7.8%), Cuatro (6.9%), laSexta (5.0%), La 2 (3.4%) and La Séptima (3.2%), on a day when the three big groups barely separated either — Atresmedia Group 23.1%, Mediaset España 21.3%, RTVE 18.9%. The most-watched item was again a newscast: 'Antena 3 Noticias 1' with 2,251,000 viewers and 23.5%, then 'Antena 3 Noticias 2' (1,998,000 and 17.8%) and 'Pasapalabra' (1,583,000 and 16.7%), with 'Telediario 2' at 1,582,000 and 14.1%.",
        "Prime time went to a Turkish series that starts at 23:10. 'En tierra lejana' took an 11.3% share and 842,000 viewers on Antena 3, chaining a second consecutive Monday win, right in the middle of Christmas and without premiering anything. Its rival was a charity gala with 23 editions behind it: the 'Gala Inocente 2026', hosted by Paula Vázquez, Juanma Iturriaga, Jacob Petrus and Carolina Casado, stayed at 11.3% and 768,000 — its record low in viewers, 3.7 points and 320,000 below the 2025 edition (15% and 1,088,000), according to Vertele. The four-and-a-half-hour average flatters it: inside the window where the two actually collided, 23:10 to 00:52, the fiction won by nine tenths and 66,000 viewers (11.3% and 842,000 against 10.4% and 776,000). The gala's own history — 2004, 26.8% and 3,159,000 on Antena 3; 2015, 17.6% and 2,211,000 on La 1; 2023, its weakest share at 10.5% — makes 2026 the smallest audience on record, though not the lowest share.",
        "Access time split, with names attached. 'El Hormiguero' took the slot with a 10.3% share and 1,198,000 viewers and Julio Iglesias Jr. as guest; on Cuatro, 'Horizonte' hit 9.9% and 1,133,000 and beat 'La que se avecina', the night's third option on Telecinco at 8.1% and 569,000, while Risto Mejide's 'El Comité' settled at 8% and 462,000 and 'First Dates' opened its stretch at 7.6% and 870,000. Teatime explained Atresmedia's lead: 'La ruleta de la suerte' (1,473,000 and 20.3%), 'Sueños de libertad' (1,241,000 and 13.6%), Arguiñano's 'Cocina abierta' (753,000 and 15.9%) and 'Y ahora Sonsoles' (717,000 and 9.0%).",
        "The day also delivered the season's two big numbers. 'La hora de La 1' peaked at a 23.1% share covering the United States' strike on Cuba — with a 14:20 news special pulling 1,042,000 viewers and 13.0% — and La Séptima finished on a 3.2% day, with Javier Ruiz's 'La última hora' posting its best figure of December. And with the year nearly done, the annual table changes hands: La 1 closes 2026 as leader with 12.8%, three tenths above Antena 3's 12.5% and its best mark in fifteen years, while Telecinco slides to 8.5%, another record low, per Heraldo and Barlovento's annual report. Only the 31st is left: the Bell Tower broadcasts close the last day and confirm — or not — the final table. In this zine we draw it with a halftone heart, a candle and two identical bars that are not worth the same: because 11.3% with 842,000 is not 11.3% with 768,000.",
      ],
      quote: "«Two 11.3% shares on the same night: 'En tierra lejana' (842,000) and the 'Gala Inocente 2026' (768,000), its lowest audience in 23 editions.»",
    },
  },
  {
    slug: 'casa-de-la-musica-nochevieja-2026-estopa-bisbal-alboran-judeline',
    category: 'conciertos',
    motif: 'casamusica',
    kanji: '楽',
    date: '2026-12-30',
    sources: [
      {
        title: "RTVE Comunicación — David Bisbal, Manuel Turizo, Abraham Mateo, Pablo Alborán, Estopa, Judeline y Rodrigo Cuevas protagonizan 'La Casa de la Música' (31 de diciembre, 23:00)",
        url: 'https://www.rtve.es/rtve/20261229/david-bisbal-manuel-turizo-abraham-mateo-pablo-alboran-estopa-judeline-rodrigo-cuevas-protagonizan-casa-musica/17377337.shtml',
      },
      {
        title: "Vertele / elDiario.es — RTVE anuncia el cartel de 7 artistas para 'La casa de la música' de Nochevieja, con Estopa, Bisbal y una sola voz femenina",
        url: 'https://www.eldiario.es/vertele/noticias/rtve-anuncia-cartel-7-artistas-casa-musica-nochevieja-estopa-bisbal-sola-voz-femenina_1_13763605.html',
      },
      {
        title: "RTVE Play — Horario y dónde ver el especial de La casa de la música en Nochevieja",
        url: 'https://www.rtve.es/play/noticias/20261230/bisbal-estopa-judeline-casa-musica-2026/17375945.shtml',
      },
      {
        title: "Los40 — David Bisbal, Judeline, Manuel Turizo y Estopa se unen en Nochevieja en La 1: qué cantará cada uno",
        url: 'https://los40.com/2026-12-29/david-bisbal-judeline-manuel-turizo-y-estopa-se-unen-en-nochevieja-en-la-1-que-cantara-cada-uno/',
      },
      {
        title: "elPeriodico — Estopa, David Bisbal y Pablo Alborán cierran el año en 'La casa de la música', justo antes de las Campanadas",
        url: 'https://www.elperiodico.com/es/tele/yotele/20261229/estopa-david-bisbal-pablo-alboran-casa-de-la-musica-campanadas-137906125',
      },
      {
        title: "Vertele / elDiario.es — Las Campanadas de La Séptima: así será la primera Nochevieja del canal con 12 presentadores y la música de Ana Torroja",
        url: 'https://www.eldiario.es/vertele/noticias/campanadas-la-septima-primera-nochevieja-canal-12-presentadores-musica-ana-torroja-31-diciembre_1_13763983.html',
      },
    ],
    es: {
      title: "La casa de la música despide 2026 con siete artistas: Estopa, Bisbal, Alborán, Turizo, Abraham Mateo, Cuevas y Judeline",
      deck: "RTVE anunció el martes 29 el cartel del tercer especial de 'La casa de la música', que se emite el jueves 31 de diciembre a las 23:00 en La 1 y RTVE Play, justo antes de las Campanadas: unos 40 minutos producidos con Gestmusic como broche del 70º aniversario de TVE. La edición pasada fue el programa musical más visto en veinte años: 39% y 4.564.000.",
      body: [
        "RTVE ya tiene telonero para las uvas. La corporación hizo pública el martes 29 de diciembre la lista de artistas del tercer especial de 'La casa de la música', que se emitirá el jueves 31 a las 23:00 horas en La 1 y RTVE Play, inmediatamente antes de las Campanadas: cerca de cuarenta minutos de música producidos por RTVE con Gestmusic que pondrán el broche a la celebración del 70º aniversario de TVE. El cartel lo forman Estopa, David Bisbal, Pablo Alborán, Abraham Mateo, Manuel Turizo, Rodrigo Cuevas y Judeline, siete piezas audiovisuales concebidas cada una para un valor —legado, sentimiento, ilusión, honestidad, cercanía, identidad y raíces— y rodadas en localizaciones singulares con público convocado sobre la marcha, en algunos casos sin saber qué iba a ocurrir.",
        "El mapa de la noche sale de la propia nota de prensa. Bisbal canta 'Te quiero, te quiero' en el Florida Park madrileño, sala de fiestas ligada a la memoria musical de la casa y con puesta en escena de gala setentera; Turizo lleva 'Por un pendejo no se llora' y 'Como fuera' al Museo La Neomudéjar, de la bachata íntima a la verbena callejera; Abraham Mateo hace 'Carita Disney' en la recreación de una calle neoyorquina dentro del Parque Warner de Madrid; y Alborán interpreta 'Hablemos de amor' con orquesta en el claustro de la Escuela de Arquitectura de la Universidad de Alcalá de Henares. Completan el reparto Estopa, que vuelve a Cornellà de Llobregat para cantar 'Bicho raro' en la plaça de Catalunya y acabar en concierto sorpresa; Judeline, que lleva 'La falda' a una corrala de Jerez de la Frontera con coros de zambomba y bailaoras; y Rodrigo Cuevas, que cierra en El Borge, pueblo de La Axarquía malagueña, con 'La fiesta', un pasacalles con un grupo de verdiales y la formación gallega PAN.SEN.FRON.",
        "El anuncio tiene un detalle que RTVE no subraya y Vertele sí: Judeline es la única voz femenina del cartel, lo contrario que la edición de 2025, casi íntegramente de mujeres —Amaia, Ana Torroja, Lola Índigo, Nicki Nicole y Rosario Flores con Ketama, más el cierre de Shakira desde Miami—, y que el segundo especial del año, equitativo. Fue entonces cuando el formato inventó su techo: 39% de cuota, 4.564.000 espectadores de media, casi 7,5 millones de únicos y una franja liderada con 22,8 puntos sobre la segunda opción, lo que lo convirtió en el programa musical más visto de los últimos veinte años en RTVE. El especial disfruta además de la mejor ventana de la noche —entre el humor de José Mota y las Campanadas—, así que la duda de 2026 no es si habrá público, sino si se mantiene en cifras de acontecimiento con un reparto de voces masculinas y latinas.",
        "La casa de la música no estará sola en la noche más vista del año. Atresmedia dará sus Campanadas con Cristina Pedroche y Alberto Chicote y un homenaje a 'La bola negra' en el gráfico de las uvas por el estreno de la película de Los Javis en Movistar Plus+ el 1 de enero, y La Séptima estrenará su primera Nochevieja con doce presentadores y música de Ana Torroja. La métrica para el 1 de enero es simple: si el especial vuelve a superar el 30% habrá consolidado una franja propia para la música en TVE; si se queda por debajo del 20%, el 70º aniversario se despedirá con fuegos artificiales y no con un concierto. En este zine lo dibujamos con una casa de techo inclinado, notas saliendo de la chimenea y un reloj clavado en las 23:00: porque la música de TVE se despide justo antes de las uvas.",
      ],
      quote: "«Siete artistas, 40 minutos y un 23:00: la casa de la música cierra los 70 años de TVE con Estopa, Bisbal, Alborán, Turizo, Mateo, Cuevas y una sola voz femenina, Judeline.»",
    },
    en: {
      title: "La casa de la música closes 2026 with seven acts: Estopa, Bisbal, Alborán, Turizo, Abraham Mateo, Cuevas and Judeline",
      deck: "RTVE announced its lineup on Tuesday, December 29 for the third special of 'La casa de la música', airing Thursday, December 31 at 23:00 on La 1 and RTVE Play, right before the Bell Tower: some 40 minutes produced with Gestmusic as the closing act of TVE's 70th anniversary. Last year's edition was the most-watched music programme in two decades: 39% and 4,564,000.",
      body: [
        "RTVE already has an opening act for the grapes. On Tuesday, December 29 the public broadcaster released the lineup for the third special of 'La casa de la música', airing Thursday, December 31 at 23:00 on La 1 and RTVE Play, immediately before the Campanadas: roughly forty minutes of music produced by RTVE with Gestmusic, closing the celebrations of TVE's 70th anniversary. The bill gathers Estopa, David Bisbal, Pablo Alborán, Abraham Mateo, Manuel Turizo, Rodrigo Cuevas and Judeline — seven audiovisual pieces built around a value each (legacy, feeling, illusion, honesty, closeness, identity and roots), shot in landmark locations with audiences summoned on the spot, in some cases without knowing what was going to happen.",
        "The night's map comes straight from the press release. Bisbal sings 'Te quiero, te quiero' at Madrid's Florida Park, a dance hall tied to the network's musical memory, staged as a seventies gala; Turizo takes 'Por un pendejo no se llora' and 'Como fuera' to the Museo La Neomudéjar, from intimate bachata to a street verbena; Abraham Mateo performs 'Carita Disney' in a recreated New York street inside Parque Warner Madrid; and Alborán plays 'Hablemos de amor' with an orchestra in the cloister of the School of Architecture at the University of Alcalá de Henares. The rest: Estopa returning to Cornellà de Llobregat to sing 'Bicho raro' at the plaça de Catalunya and end up in a surprise concert; Judeline bringing 'La falda' to a corrala in Jerez de la Frontera with zambomba choirs and dancers; and Rodrigo Cuevas closing in El Borge, a village in Málaga's Axarquía, with 'La fiesta', a parade with a verdiales group and the Galician outfit PAN.SEN.FRON.",
        "The announcement carries one detail RTVE does not highlight and Vertele does: Judeline is the only female voice on the poster, the opposite of the 2025 edition, almost entirely women — Amaia, Ana Torroja, Lola Índigo, Nicki Nicole and Rosario Flores with Ketama, plus Shakira's finale from Miami — and of the year's second special, which was balanced. That is when the format found its ceiling: a 39% share, 4,564,000 average viewers, close to 7.5 million unique ones and a slot won by 22.8 points over the runner-up, making it RTVE's most-watched music programme in twenty years. The special also enjoys the night's friendliest window — between José Mota's humour and the bells — so the 2026 question is not whether there will be an audience but whether it stays at event numbers with a male, Latino-heavy cast.",
        "The house of music will not be alone on television's biggest night. Atresmedia will ring in the year with Cristina Pedroche and Alberto Chicote and a tribute to 'La bola negra' inside its grape graphic, timed to the film's Movistar Plus+ launch on January 1, while La Séptima stages its first-ever New Year's Eve with twelve hosts and music by Ana Torroja. The metric to watch on January 1 is simple: above 30% and RTVE has carved out its own music slot for the night; under 20% and the 70th anniversary says goodbye with fireworks rather than a concert. In this zine we draw it as a pitched-roof house with notes coming out of the chimney and a clock stuck at 23:00: because TVE's music signs off right before the grapes.",
      ],
      quote: "«Seven acts, 40 minutes, 23:00: La casa de la música wraps TVE's 70 years with Estopa, Bisbal, Alborán, Turizo, Mateo, Cuevas and a single female voice, Judeline.»",
    },
  },
  {
    slug: 'taquilla-navidad-2026-ultimo-fin-de-semana-doomsday-jumanji',
    category: 'cine',
    motif: 'palomitas',
    kanji: '券',
    date: '2026-12-29',
    sources: [
      {
        title: 'No Solo Cine — Top 10 de la taquilla española de cines del pasado fin de semana (25-27 de diciembre de 2026)',
        url: 'https://www.nosolocine.net/top-10-de-la-taquilla-espanola-de-cines-del-pasado-fin-de-semana-25-27-de-diciembre-de-2026/',
      },
      {
        title: "Audiovisual451 — 'Vengadores: Doomsday' supera los 21 millones de euros en España desde el 17 de diciembre",
        url: 'https://www.audiovisual451.com/vengadores-doomsday-supera-los-21-millones-de-euros-en-espana-desde-el-17-de-diciembre/',
      },
      {
        title: 'Todo Acción — Taquilla de Navidad 2026: el fin de semana del 25 al 27 de diciembre cerró con 10.287.854 euros',
        url: 'https://todoaccion.com/taquilla-navidad-2026-dunesday-bola-negra/',
      },
      {
        title: 'eCartelera — Taquilla EE.UU., 25–27 dic: Vengadores: Doomsday, n.º 1 (y taquilla de España 18–20 de diciembre)',
        url: 'https://www.ecartelera.com/taquilla/estados-unidos/2026/25-27-diciembre/',
      },
      {
        title: 'eCartelera — Taquilla de cine en España, fin de semana del 18 al 20 de diciembre de 2026',
        url: 'https://www.ecartelera.com/taquilla/espana/',
      },
      {
        title: 'Cine con Ñ — 2026 ya es el mejor año en taquilla del cine español al superar los 131 millones de euros',
        url: 'https://cineconn.es/taquilla-cine-espanol-2026-mejor-ano-historia-2014/',
      },
    ],
    es: {
      title: "Taquilla de Navidad: 10,29 M€ en el último fin de semana de 2026, con 'Doomsday' (3,87 M€) otra vez número 1",
      deck: "'Vengadores: Doomsday' repite liderato y ya suma 21.088.007 € en España; 'Jumanji: Mundo abierto' debuta con 2,83 M€ y 'Dune: parte 3' llega a 6 M€ en diez días. El 25–27 de diciembre vuelve a quedar por debajo del récord del 18–20, pero cierra el mejor año de la historia del cine español.",
      body: [
        "El puente cerró con taquillas de otra liga. Entre el viernes 25 y el domingo 27 de diciembre los cines españoles recaudaron 10.287.854 euros, según los datos provisionales que avanzó No Solo Cine y que Todo Acción y Box Office Spain resumen en unos 1,2 millones de entradas vendidas en tres días. No alcanza los 13,61 millones del top 25 del 18–20 de diciembre —el mejor fin de semana de 2026 según eCartelera y según el propio No Solo Cine, que califica el puente de «bastante bueno, pero no tanto como el anterior»—, pero deja un reparto de película-evento: tres títulos por encima del millón de euros, ocho por encima de los 100.000 y diecinueve por encima de los 20.000. En diciembre la cartelera no ha tenido clase media: ha tenido tres superproducciones y muchas segundas partes.",
        "'Vengadores: Doomsday' volvió a ser número 1 con la caída propia de su segundo fin de semana: 3.868.646 euros, un 59% menos que los 9,33 millones con los que abrió, con 1.758 euros de media por pantalla y 11.345 por complejo, según No Solo Cine. Es el empujón que la deja en 21.088.007 euros en España desde su estreno el jueves 17, una cifra que Audiovisual451 confirma por encima de los 21 millones y que ya equivale a la mitad de lo acumulado por 'La bola negra' (42,10 millones de euros y 6.198.652 espectadores a fecha 20 de diciembre, según eCartelera). Fuera, el patrón se repite: en Estados Unidos y Canadá la película de los Russo encadenó un segundo fin de semana en cabeza con 117,86 millones de dólares en 4.020 cines, por delante de los 56,00 millones del estreno de 'Jumanji: Mundo abierto' (3.757 salas) y los 39,30 de 'Dune: Parte Tres' (3.602 salas).",
        "El estreno fuerte del puente fue, justamente, 'Jumanji: Mundo abierto': segunda posición en España con 2.830.332 euros y 7.409 euros de media por complejo, un arranque «seguramente mejor de lo esperado» según No Solo Cine. 'Dune: parte 3' cedió una posición pero aguantó un descenso de solo el 33%: 1.685.441 euros y 5.996.677 en sus primeros diez días. Detrás de los tres gigantes, la Navidad llenó de rarezas la parte baja del top 10: cuarta fue 'Año cero: El nacimiento de Cristo' con 418.282 euros y 1.788 de media por complejo; quinta 'Hechizo: Bienvenidos a Hexe' con 326.167 euros en su quinto fin de semana; sexta, el documental 'Puedes verlo todo', de casi tres horas de duración, con 291.603 euros en su primer finde; y novena la nueva película de Nanni Moretti, 'Sucederá esta noche', con 82.774 euros.",
        "El número grande, eso sí, es el del año: 2026 se cierra como el mejor de la historia del cine español en taquilla, después de superar los 131 millones de euros de 2014 y con cerca de 22 millones de espectadores, según Cine con Ñ, empujado por 'La bola negra' y 'Torrente, presidente'. Y enero empieza con trampa: la película de Los Javis salta a Movistar Plus+ el viernes 1 de enero, con Atresmedia homenajeándola en el gráfico de las uvas de sus Campanadas, y la primera métrica a vigilar será si el puente de Reyes (2 y 3 de enero) sostiene una cartelera que ya ha quemado sus tres grandes cartuchos. La segunda, cuánto aguanta 'Jumanji' la caída del segundo fin de semana. En este zine lo dibujamos con un cubo de palomitas asomado a la pantalla y dos cifras —10,29 M€ y 21,09 M€—: porque el año se despide en butacas.",
      ],
      quote: "«10.287.854 euros en tres días: Doomsday manda por segundo fin de semana, Jumanji debuta segundo y el cine español cierra su mejor año de la historia.»",
    },
    en: {
      title: "Christmas box office: €10.29m in 2026's final weekend, with 'Doomsday' (€3.87m) number one again",
      deck: "'Avengers: Doomsday' repeats at number one and now totals €21,088,007 in Spain; 'Jumanji: Open World' debuts with €2.83m and 'Dune: Part Three' reaches €6m in ten days. December 25–27 fell short of the 18–20 record, but Spanish cinema still closes its best year on record.",
      body: [
        "The holiday bridge closed with box office from another league. Between Friday, December 25 and Sunday, December 27, Spanish cinemas took €10,287,854, according to provisional figures reported by No Solo Cine and summed up by Todo Acción and Box Office Spain at some 1.2 million tickets over three days. It does not match the €13.61 million top-25 haul of December 18–20 — 2026's best weekend on record, per eCartelera, and the comparison No Solo Cine itself makes when it calls the bridge 'quite good, but not as good as the previous one' — but it delivers an event-film split: three titles above one million euros, eight above €100,000 and nineteen above €20,000. December's bill had no middle class; it had three blockbusters and a handful of sequels.",
        "'Avengers: Doomsday' was number one again, with the drop typical of a second weekend: €3,868,646, down 59% from the €9.33 million of its opening, at €1,758 per screen and €11,345 per complex, per No Solo Cine. That push puts the film at €21,088,007 in Spain since its Thursday, December 17 release, a figure Audiovisual451 confirms above €21 million and roughly half of what 'La bola negra' has banked (€42.10 million and 6,198,652 tickets as of December 20, according to eCartelera). The pattern repeats abroad: in the US and Canada the Russos' film held a second consecutive weekend on top with $117.86 million from 4,020 theatres, ahead of 'Jumanji: Open World's' $56.00 million debut (3,757 rooms) and 'Dune: Part Three's' $39.30 million (3,602 rooms).",
        "The big release of the bridge was, precisely, 'Jumanji: Open World': second in Spain with €2,830,332 and an average of €7,409 per complex, an opening «surely better than expected» by No Solo Cine's reckoning. 'Dune: Part Three' slipped one place but held a mere 33% drop: €1,685,441 and €5,996,677 in its first ten days. Behind those three, Christmas packed the lower half of the top 10 with oddities: fourth was 'Año cero: El nacimiento de Cristo' with €418,282 and €1,788 per complex; fifth 'Hechizo: Bienvenidos a Hexe' with €326,167 in its fifth weekend; sixth the near-three-hour documentary 'Puedes verlo todo' (You Can See Everything), taking €291,603 in its opening weekend; and ninth Nanni Moretti's new film, 'Sucederá esta noche', with €82,774.",
        "The truly large number, though, is the annual one: 2026 closes as the best year ever for Spanish cinema at the box office, after passing the €131 million set in 2014 and approaching 22 million admissions, per Cine con Ñ, driven by 'La bola negra' and 'Torrente, presidente'. And January arrives with a catch: Los Javis' film lands on Movistar Plus+ on Friday, January 1, with Atresmedia honouring it in the grape-eating graphic of its New Year's Eve bells. The first metric to watch is whether the Epiphany bridge (January 2 and 3) holds up a bill that has already fired its three biggest bullets; the second, how well 'Jumanji' absorbs its own second-weekend drop. In this zine we draw it as a popcorn bucket peeking over a screen with two figures — €10.29m and €21.09m — because the year says goodbye in seats.",
      ],
      quote: "«€10,287,854 in three days: Doomsday wins a second weekend, Jumanji debuts second, and Spanish cinema closes the best year in its history.»",
    },
  },
  {
    slug: 'audiencias-sabado-26-diciembre-2026-la-2-clint-eastwood-manuel-carrasco',
    category: 'tv',
    motif: 'sanesteban',
    kanji: '野',
    date: '2026-12-29',
    sources: [
      {
        title: "Vertele / elDiario.es — 'Juego de pelotas' (10.7%) lidera, Manuel Carrasco (9.2%) se queda a medio gas y La 2 se dispara con Clint Eastwood",
        url: 'https://www.eldiario.es/vertele/audiencias-tv/sabado-26-diciembre-2026-juego-de-pelotas-lidera-manuel-carrasco-rtve-exitosa-noche-clint-eastwood_1_13760353.html',
      },
      {
        title: "FormulaTV — La 2 da la sorpresa con Clint Eastwood y supera a 'Uncharted' en Telecinco (audiencias sábado 26 de diciembre)",
        url: 'https://www.formulatv.com/noticias/audiencias-sabado-26-diciembre-clint-eastwood-la-2-139066/',
      },
      {
        title: 'FormulaTV — Ficha de audiencias del sábado 26 de diciembre de 2026',
        url: 'https://www.formulatv.com/audiencias/2026-12-26/',
      },
      {
        title: 'Barlovento Comunicación — Audiencias del 26 de diciembre de 2026: Informe Semanal 12,6% y Juego de pelotas 10,7%',
        url: 'https://barloventocomunicacion.es/audiencias-diarias/audiencias-26-de-diciembre-2026/',
      },
    ],
    es: {
      title: "La 1 gana el sábado de San Esteban (12,1%) y La 2 se viste de vaquero: 'Sin perdón' (8,2%) supera a 'Uncharted'",
      deck: "'Juego de pelotas' (10,7% y 1.024.000) manda en el prime time del 26 de diciembre, 'Informe semanal' hace lo propio en La 1 (12,6%) y el concierto de Manuel Carrasco se queda en un 9,2%; La 2 sube 1,8 puntos hasta el 4,3% con el doble pase de Clint Eastwood y se queda a tres décimas de laSexta.",
      body: [
        "El sábado 26 de diciembre, día de San Esteban, volvió a ser de La 1, pero por poco. La cadena pública cerró la jornada con un 12,1% de cuota frente al 10,9% de Antena 3, según los datos de Kantar Media recogidos por Vertele, FormulaTV y Barlovento; detrás quedaron las autonómicas de la FORTA (8,2%), Telecinco (6,7%), Cuatro (6,2%), laSexta (4,6%), La 2 (4,3%) y La Séptima (2,3%). En el acumulado del mes, sin embargo, el orden sigue invertido: Antena 3 manda con un 12,3% y La 1 persigue a cinco décimas (11,8%), con FORTA 8,7%, Telecinco 7,9%, Cuatro 6,8%, laSexta 5,3%, La 2 3,1% y La Séptima 2,9%. Todo lo que queda por decidir se decide el 31.",
        "El prime time lo ganó Antena 3 con su concurso de Patricia Conde: 'Juego de pelotas' hizo un 10,7% y 1.024.000 espectadores, 1,2 puntos y 86.000 seguidores más que una semana antes, y fue la noche más vista de la cadena incluso en Navidad. La 1 apostó por la música y repartió su mejor dato fuera de ella: 'Informe semanal' firmó un 12,6% y 1.294.000 —lo más visto de la franja según Barlovento—, mientras 'Pueblo salvaje: Manuel Carrasco' se conformó con un 9,2% y 918.000, por debajo del registro habitual de la cadena en concierto grande, y 'Hola y adiós. Sabina' recogió el testigo con un 9,3% y 557.000. La noche fue, en las cinco generalistas, una noche de cine: 8,0% y 740.000 para el Cine 5 estrellas de Telecinco con 'Uncharted', 6,0% y 538.000 para 'El Blockbuster' de Cuatro con 'Last Christmas' y 4,0% y 371.000 para 'El Taquillazo' de laSexta con 'El escuadrón suicida'.",
        "La sorpresa la firmó La 2. El homenaje al Clint Eastwood muerto el martes 22 —'Clint Eastwood: la última leyenda', 4,4% y 444.000— abrió la noche y 'Sin perdón' se fue a un 8,2% y 765.000, más que la película de Telecinco en su misma franja (8,0% y 740.000) y mucho más que Cuatro y laSexta; en el late night, 'El sargento de hierro' repitió registro con un 8,8% y 380.000. La segunda cadena de RTVE terminó el día con un 4,3%, 1,8 puntos por encima del sábado anterior y a solo tres décimas de laSexta: el mejor dato posible para un canal que suele pelear por no ser último. Nadie programó un estreno en La 2: simplemente estrenó un duelo.",
        "La sobremesa explicó el resto del día. Las dos sesiones de Navidad de La 1 funcionaron como un reloj —'Solo en casa', 13,8% y 1.140.000, y 'Solo en casa 2: Perdido en Nueva York', 14,3% y 1.138.000—, 'Cosas nuestras' hizo un 10,4% y el 'D Corazón' de la mañana un 12,8%, mientras Antena 3 se apoyaba en 'La ruleta de la suerte' (18% y 1.129.000) y en su informativo: 'Antena 3 Noticias 1' fue lo más visto de la jornada con 1.837.000 espectadores y un 23,3%, y el minuto de oro llegó a las 15:28, con 1.933.620 seguidores y un 24%. En la noche, 'Telediario fin de semana 2' superó a su rival (13,5% y 1.330.000 frente al 12,0% de Antena 3). En este zine lo dibujamos con un televisor de antenas, un sombrero vaquero y tres barras —12,1%, 10,9% y un 4,3% que vale por diez—: porque a veces la mejor programación especial es una reposición bien elegida.",
      ],
      quote: "«La 2 hizo 4,3% del día sin estrenar nada: 'Sin perdón' (8,2% y 765.000) superó a 'Uncharted' en Telecinco (8,0% y 740.000).»",
    },
    en: {
      title: "La 1 wins St. Stephen's Saturday (12.1%) and La 2 puts on a cowboy hat: 'Unforgiven' (8.2%) beats 'Uncharted'",
      deck: "'Juego de pelotas' (10.7% and 1,024,000) rules the December 26 prime time, 'Informe semanal' does the same job inside La 1 (12.6%) and Manuel Carrasco's concert settles at 9.2%; La 2 climbs 1.8 points to a 4.3% day with a double Clint Eastwood bill, three tenths behind laSexta.",
      body: [
        "Saturday, December 26 — St. Stephen's Day — went to La 1 again, but narrowly. The public channel closed the day with a 12.1% share against Antena 3's 10.9%, according to Kantar Media data picked up by Vertele, FormulaTV and Barlovento; behind them came the FORTA regionals (8.2%), Telecinco (6.7%), Cuatro (6.2%), laSexta (4.6%), La 2 (4.3%) and La Séptima (2.3%). In the monthly running order, though, the ranking stays flipped: Antena 3 leads with 12.3% and La 1 trails five tenths back (11.8%), with FORTA 8.7%, Telecinco 7.9%, Cuatro 6.8%, laSexta 5.3%, La 2 3.1% and La Séptima 2.9%. Whatever is still undecided will be decided on the 31st.",
        "Antena 3 took prime time with Patricia Conde's gameshow: 'Juego de pelotas' posted a 10.7% share and 1,024,000 viewers, up 1.2 points and 86,000 on the week before, making it the most-watched night option even at Christmas. La 1 bet on music, but its best number came from elsewhere: the news magazine 'Informe semanal' hit 12.6% and 1,294,000 — the slot's most-watched item per Barlovento — while 'Pueblo salvaje: Manuel Carrasco' settled for 9.2% and 918,000, below what a big arena concert usually earns the channel, and the Sabina documentary 'Hola y adiós' picked the baton at 9.3% and 557,000. Across the five national networks it was a movie night: 8.0% and 740,000 for Telecinco's 'Uncharted', 6.0% and 538,000 for Cuatro's 'Last Christmas', 4.0% and 371,000 for laSexta's 'The Suicide Squad'.",
        "The surprise came from La 2. Its tribute to Clint Eastwood, who died on Tuesday the 22nd — the documentary 'Clint Eastwood: la última leyenda', 4.4% and 444,000 — opened the evening and 'Unforgiven' rose to 8.2% and 765,000, beating Telecinco's film in the same stretch (8.0% and 740,000) and running circles around Cuatro and laSexta; late night, 'Heartbreak Ridge' repeated the trick with 8.8% and 380,000. RTVE's second channel ended the day on 4.3%, 1.8 points above the previous Saturday and just three tenths behind laSexta: the best result a channel that usually fights not to finish last can ask for. La 2 programmed no premiere; it simply programmed a wake.",
        "The teatime explained the rest. La 1's two Christmas film slots ran like clockwork — 'Home Alone' at 13.8% and 1,140,000, 'Home Alone 2: Lost in New York' at 14.3% and 1,138,000 — 'Cosas nuestras' took 10.4% and morning magazine 'D Corazón' a 12.8%, while Antena 3 leaned on 'La ruleta de la suerte' (18% and 1,129,000) and on its newscast: 'Antena 3 Noticias 1' was the day's most-watched programme with 1,837,000 viewers and a 23.3%, and the golden minute arrived at 15:28 with 1,933,620 followers and 24%. At night, 'Telediario fin de semana 2' beat its rival (13.5% and 1,330,000 against Antena 3's 12.0%). In this zine we draw it with an antenna TV, a cowboy hat and three bars — 12.1%, 10.9% and a 4.3% worth ten — because sometimes the best special programming is a well-chosen re-run.",
      ],
      quote: "«La 2 took 4.3% of the day without premiering anything: 'Unforgiven' (8.2%, 765,000) beat 'Uncharted' on Telecinco (8.0%, 740,000).»",
    },
  },
  {
    slug: 'audiencias-navidad-25-diciembre-2026-la-1-rey-leon-mufasa',
    category: 'tv',
    motif: 'leon',
    kanji: '獅',
    date: '2026-12-27',
    sources: [
      {
        title: "Vertele / elDiario.es — RTVE ruge el día de Navidad: 'El rey león' lidera la sobremesa y La 1 cierra el 25 de diciembre con un 14,0%",
        url: 'https://www.eldiario.es/vertele/audiencias-tv/viernes-25-diciembre-2026-rtve-ruge-dia-navidad-el-rey-leon-lidera-noche-deviernes-telecinco_1_13759614.html',
      },
      {
        title: "FormulaTV — 'Mufasa' lidera la noche de Navidad en La 1 con un 13,5% frente al 9,7% de 'Un funeral de locos' en Antena 3",
        url: 'https://www.formulatv.com/noticias/audiencias-viernes-25-diciembre-139060/',
      },
      {
        title: 'FormulaTV — Ficha de audiencias del viernes 25 de diciembre de 2026',
        url: 'https://www.formulatv.com/audiencias/2026-12-25/',
      },
      {
        title: 'Barlovento Comunicación — Audiencias del 25 de diciembre de 2026: La 1 14,0% y minuto de oro a las 17:36',
        url: 'https://barloventocomunicacion.es/audiencias-diarias/audiencias-25-de-diciembre-2026/',
      },
      {
        title: 'FormulaTV — TRECE lidera el día de Navidad en las TDT con las películas de Clint Eastwood al frente',
        url: 'https://www.formulatv.com/noticias/audiencias-tdt-25-diciembre-clint-eastwood-trece-139063/',
      },
    ],
    es: {
      title: "'El rey león' (20,6%) y 'Mufasa' (13,5%) dan a La 1 la Navidad: 14,0% del día",
      deck: "La 1 gana el 25 de diciembre con un 14,0% frente al 9,4% de Antena 3 y un 7,3% de las autonómicas; '¡De viernes!' se hunde en Telecinco con su mínimo del año (8,1% y 536.000) y el Telediario 2 (1.440.000) es lo más visto de la jornada.",
      body: [
        "La Navidad de 2026 fue de RTVE de sol a sol. La 1 cerró el viernes 25 de diciembre como cadena más vista del día con un 14,0% de cuota, casi cinco puntos por delante del 9,4% de Antena 3, según los datos de Kantar Media recogidos por Vertele, FormulaTV y Barlovento Comunicación. El tercer puesto fue para las autonómicas de la FORTA (7,3%), por delante del 6,8% de Telecinco, el 6,1% de Cuatro, el 4,8% de laSexta, el 2,9% de La 2 y el 1,4% de La Séptima. La cadena pública no necesitó un solo estreno: ganó con fondo de armario.",
        "La sobremesa fue suya entera, con tres películas seguidas por encima del 10%: 'El rey león' (2019) marcó un 20,6% y 1.335.000 espectadores, 'Las crónicas de Blancanieves: El cazador y la reina del hielo' un 15,0% y 1.123.000 y 'Ahora los padres son ellos' un 10,6% y 970.000. En ese tramo de la tarde llegó también el minuto de oro de la jornada, a las 17:36 en La 1, con 1.654.050 espectadores y un 24%. El prime time repitió guion con 'Mufasa: El rey león', 13,5% y 1.388.000, y 'Emma y el jaguar negro', 11,0% y 644.000; Antena 3 opuso 'Un funeral de locos' (9,7% y 957.000), Cuatro 'Red One' (6,3% y 553.000) y La 2 se quedó en un 3,5% y 336.000 con 'Cifras y letras. Navidad'.",
        "El batacazo del día lo firmó Telecinco. Después de un 'First Dates' digno (8,1% y 875.000), '¡De viernes!' se quedó en un 8,1% y 536.000 espectadores, su mínimo del año en cuota y en audiencia, en la noche del viernes que la cadena reserva a su revista. El 'late night' confirmó el bajón de las generalistas: 8,7% y 242.000 para la segunda película de La 1, 7,3% y 241.000 en Cuatro con 'Matar a santa', 5,5% y 230.000 para 'Palmeras en la nieve' en Antena 3 y un 3,4% y 83.000 para 'Gran Madrid Show'. La fiesta, otra vez, estaba en la sobremesa.",
        "La mañana tampoco fue pequeña: La 1 repuso el especial de Raphael 'Yo sigo siendo aquel' (12,3% y 395.000), 'Telepasión' (11,4% y 447.000) y 'Viaje al centro de la tele' (14,2% y 680.000), y sus informativos fueron lo más visto del día, con 1.440.000 espectadores (13,5%) en el Telediario 2 y un 17,5% y 1.076.000 en el Telediario 1; 'Antena 3 Noticias 1' mandó en su franja con un 21,1% y 1.304.000. En las TDT, el día fue para TRECE y su ciclo de Clint Eastwood, con 'La muerte tiene un precio' y 'Por un puñado de dólares' al frente y por encima de La 2 en el cómputo de la jornada. En el acumulado de diciembre hasta el día 25, Antena 3 sigue primera (12,4%) y La 1 recorta a 11,8%, con FORTA 8,7%, Telecinco 7,9%, Cuatro 6,9%, laSexta 5,3%, La 2 3,1% y La Séptima 2,9%. En este zine lo dibujamos con una melena de puntos saliendo de un televisor de antenas y un 14,0% en la bandeja inferior: porque la Navidad también se mide en rugidos.",
      ],
      quote: "«'El rey león' (20,6% y 1.335.000) y 'Mufasa' (13,5% y 1.388.000): La 1 no estrena nada en Navidad y aun así gana el día entera.»",
    },
    en: {
      title: "'The Lion King' (20.6%) and 'Mufasa' (13.5%) give La 1 Christmas: 14.0% of the day",
      deck: "La 1 wins December 25 with 14.0% against Antena 3's 9.4% and the regional channels' 7.3%; Telecinco's '¡De viernes!' hits its yearly low (8.1% and 536,000) and Telediario 2 (1,440,000) is the day's most-watched show.",
      body: [
        "Christmas 2026 belonged to RTVE from sunrise to bedtime. La 1 closed Friday, December 25 as the most-watched channel of the day with a 14.0% share, nearly five points ahead of Antena 3's 9.4%, according to Kantar Media data reported by Vertele, FormulaTV and Barlovento Comunicación. Third place went to the FORTA regional network (7.3%), ahead of Telecinco (6.8%), Cuatro (6.1%), laSexta (4.8%), La 2 (2.9%) and La Séptima (1.4%). The public channel did not need a single premiere to win: it went deep into the archive.",
        "The afternoon was entirely its own, with three films above a 10% share in a row: 'The Lion King' (2019) took 20.6% and 1,335,000 viewers, the Snow White spin-off 'Las crónicas de Blancanieves: El cazador y la reina del hielo' 15.0% and 1,123,000, and 'Ahora los padres son ellos' 10.6% and 970,000. The day's golden minute arrived in that same stretch, at 17:36 on La 1, with 1,654,050 viewers and 24%. Prime time repeated the script with 'Mufasa: The Lion King' (13.5% and 1,388,000) and 'Emma y el jaguar negro' (11.0% and 644,000); Antena 3 countered with 'Un funeral de locos' (9.7% and 957,000), Cuatro with 'Red One' (6.3% and 553,000), and La 2 stayed at 3.5% and 336,000 with the Christmas 'Cifras y letras'.",
        "The flop of the day came from Telecinco. After a decent 'First Dates' (8.1% and 875,000), its Friday variety show '¡De viernes!' fell to 8.1% and 536,000 — its lowest figures of the year in both share and viewers. Late night confirmed the slump of the national networks: 8.7% and 242,000 for La 1's second feature, 7.3% and 241,000 for 'Matar a santa' on Cuatro, 5.5% and 230,000 for 'Palmeras en la nieve' on Antena 3, and 3.4% and 83,000 for 'Gran Madrid Show'. The party, again, was at teatime.",
        "The morning was no sideshow either: La 1 reran Raphael's special 'Yo sigo siendo aquel' (12.3% and 395,000), 'Telepasión' (11.4% and 447,000) and 'Viaje al centro de la tele' (14.2% and 680,000), and its newscasts were the day's most-watched programmes, with 1,440,000 viewers (13.5%) for Telediario 2 and 17.5% and 1,076,000 for Telediario 1, while 'Antena 3 Noticias 1' led its slot with 21.1% and 1,304,000. Among the digital channels the day went to TRECE and its Clint Eastwood cycle, with 'La muerte tiene un precio' and 'A Fistful of Dollars' on top and ahead of La 2 overall. In the December cumulative through the 25th, Antena 3 still leads (12.4%) with La 1 closing to 11.8%, FORTA 8.7%, Telecinco 7.9%, Cuatro 6.9%, laSexta 5.3%, La 2 3.1% and La Séptima 2.9%. In this zine we draw it with a halftone mane bursting out of an antenna TV and a 14.0% in the lower third: because Christmas is measured in roars too.",
      ],
      quote: "'The Lion King' (20.6% and 1,335,000) and 'Mufasa' (13.5% and 1,388,000): La 1 premieres nothing for Christmas and still owns the whole day.",
    },
  },
  {
    slug: 'clint-eastwood-muere-96-anos-adios-hollywood',
    category: 'cine',
    motif: 'eastwood',
    kanji: '東',
    date: '2026-12-27',
    sources: [
      {
        title: "eCartelera — Muere Clint Eastwood, inigualable actor y director de Hollywood, a los 96 años",
        url: 'https://www.ecartelera.com/noticias/muere-clint-eastwood-84172/',
      },
      {
        title: 'BBC Mundo — Muere a los 96 años el icónico actor y director Clint Eastwood, legendario «hombre duro» de Hollywood',
        url: 'https://www.bbc.com/mundo/articles/cmvggd29wee7o',
      },
      {
        title: 'eCartelera — De Schwarzenegger a DiCaprio: Hollywood reacciona a la muerte de Clint Eastwood',
        url: 'https://www.ecartelera.com/noticias/hollywood-reacciona-muerte-clint-eastwood-84174/',
      },
      {
        title: 'FormulaTV — TRECE lidera el día de Navidad en las TDT con las películas de Clint Eastwood al frente',
        url: 'https://www.formulatv.com/noticias/audiencias-tdt-25-diciembre-clint-eastwood-trece-139063/',
      },
      {
        title: 'Deadline — Clint Eastwood dies aged 96',
        url: 'https://deadline.com/2026/12/clint-eastwood-dead-age-96-1237257065/',
      },
    ],
    es: {
      title: "Muere Clint Eastwood a los 96: el último hombre duro de Hollywood se fue rodando",
      deck: "Falleció el martes 22 de diciembre por causas naturales en su rancho de Carmel (California), según confirmó su representante y portavoz familiar, Susie Arons; funeral privado. Cuatro Oscar como director y productor, alcalde de Carmel-by-the-Sea y 'Jurado Nº2' (2024) como última película.",
      body: [
        "Clint Eastwood murió el martes 22 de diciembre de 2026 a los 96 años. Su representante y portavoz de la familia, Susie Arons, confirmó el fallecimiento por causas naturales y lo situó en casa: «Murió en calma en su rancho de Carmel, California, rodeado de colinas ondulantes y de robles, madroños y pinos centenarios». El funeral será privado, solo para sus hijos y familia, y no se dieron más detalles sobre las circunstancias. Nacido el 31 de mayo de 1930 en San Francisco, su carrera va del primer papel acreditado en 1955 a una película dirigida y protagonizada ya pasados los noventa.",
        "Dejó cuatro Oscars —dirección y producción de 'Sin perdón' (1992) y de 'Million Dollar Baby' (2004)— y dos nominaciones como actor por esas mismas películas, porque a Eastwood nunca le premió la Academia por actuar. Leone le dio un poncho y una silueta ('Por un puñado de dólares', 'El bueno, el feo y el malo'), la serie 'Rawhide' lo hizo serial y en 1971 llegó Harry Callahan, el inspector de San Francisco que interpretó cinco veces y del que salió ese «Anda, alégrame el día». Después vendrían 'Los puentes de Madison', 'Gran Torino' o 'El francotirador', los escenarios de Warner y Paramount y un capítulo de política local: alcalde de Carmel-by-the-Sea entre 1986 y 1988, donde había rescatado y restaurado el Mission Ranch.",
        "Las reacciones llenaron el resto de la semana. Su compañero en 'Sin perdón' y 'Million Dollar Baby', Morgan Freeman, habló de «un amigo» con «talento excepcional, sabiduría serena y generosidad de espíritu»; Steven Spielberg, que lo conocía desde 1971, de alguien que «creó algunas de las mejores películas de los últimos 55 años» y a quien «con el paso del tiempo» echaría «de menos cada vez más»; Joe Russo sentenció en X que «no era solo una estrella de cine; él ERA Hollywood». Arnold Schwarzenegger recordó que «de niños, todos soñamos con conocer a nuestros ídolos» y que él logró «que el mío se convirtiera en mi colega»; Viola Davis escribió que «el nombre de Clint Eastwood es sinónimo de cine»; DiCaprio, que «era una leyenda y un absoluto original»; Warner recordó que «los escenarios nunca volverán a ser lo mismo sin él» y Paramount habló de «una de las figuras más perdurables de Hollywood».",
        "En España el adiós tuvo un dato de pantalla: TRECE dedicó el día de Navidad a un ciclo Eastwood y 'La muerte tiene un precio', 'Por un puñado de dólares' y 'El principiante' ocuparon los tres primeros puestos de las TDT, hasta el punto de dejar al canal confesional por encima de La 2 en el cómputo del 25 de diciembre, según FormulaTV. Se va un director que rodaba en semanas y con presupuesto corto, y que en su última etapa pública lamentaba «la era de remakes y franquicias» e instaba a los cineastas a «hacer algo nuevo»; su última película fue 'Jurado Nº2' (2024) y su siguiente proyecto seguía en preproducción. En este zine lo dibujamos con un sombrero de ala ancha sobre una claqueta, un poncho de tinta y un cartel 1930-2026: porque el Oeste, al final, era sobre todo un oficio.",
      ],
      quote: "«Él ERA Hollywood», Joe Russo: cuatro Oscars, un poncho, un revolver del 44 y una despedida en el rancho de Carmel.",
    },
    en: {
      title: "Clint Eastwood dies at 96: Hollywood's last hard man left while still rolling",
      deck: "He died of natural causes on Tuesday, December 22 at his ranch in Carmel, California, confirmed his agent and family spokesperson Susie Arons; a private funeral followed. Four Oscars as director and producer, mayor of Carmel-by-the-Sea, and 'Juror #2' (2024) as his final film.",
      body: [
        "Clint Eastwood died on Tuesday, December 22, 2026, aged 96. His agent and the family's spokesperson, Susie Arons, confirmed the death from natural causes and placed it at home: «He died peacefully at his ranch in Carmel, California, surrounded by rolling hills and century oaks, madrones and centenary pines.» The funeral is private, limited to his children and family, and no further circumstances were released. Born on May 31, 1930 in San Francisco, his career runs from a first credited role in 1955 to a film he directed and starred in well past his ninetieth year.",
        "He left four Oscars — directing and producing 'Unforgiven' (1992) and 'Million Dollar Baby' (2004)— and two acting nominations for those same films, because the Academy never rewarded him as a performer. Leone gave him a poncho and a silhouette ('A Fistful of Dollars', 'The Good, the Bad and the Ugly'), 'Rawhide' made him a serial presence, and in 1971 came Harry Callahan, the San Francisco inspector he played five times and the source of «Go ahead, make my day». Then came 'The Bridges of Madison County', 'Gran Torino', 'American Sniper', the lots of Warner and Paramount, and a detour into local politics: mayor of Carmel-by-the-Sea from 1986 to 1988, after he had rescued and restored the Mission Ranch.",
        "The tributes filled the rest of the week. His 'Unforgiven' and 'Million Dollar Baby' co-star Morgan Freeman spoke of «a friend» with «exceptional talent, serene wisdom and generosity of spirit»; Steven Spielberg, who had known him since 1971, of a man who «created some of the best films of the last 55 years» and whom «with time» he would miss «more and more»; Joe Russo ruled on X that he «was not just a movie star; he WAS Hollywood». Arnold Schwarzenegger remembered that «as kids we all dreamed of meeting our idols» and that he got «to make mine a colleague»; Viola Davis wrote that «the name Clint Eastwood is synonymous with cinema»; DiCaprio called him «a legend and an absolute original»; Warner said «the stages will never be the same without him» and Paramount, «one of Hollywood's most enduring figures».",
        "In Spain the farewell had a ratings footnote: TRECE built Christmas Day around an Eastwood cycle, with 'La muerte tiene un precio', 'A Fistful of Dollars' and 'The Rookie' taking the top three slots among the digital channels and lifting the small religious broadcaster above La 2 in the December 25 tally, per FormulaTV. He was a director who shot in weeks on small budgets, and who in his last public years lamented «the era of remakes and franchises» and urged filmmakers to «do something new»; his final film was 'Juror #2' (2024) and his next project was still in preproduction. In this zine we draw him with a wide-brim hat over a clapperboard, an ink poncho and a 1930-2026 card: because the West, in the end, was mostly a trade.",
      ],
      quote: "'He WAS Hollywood', Joe Russo: four Oscars, a poncho, a .44 magnum and a farewell at the Carmel ranch.",
    },
  },
  {
    slug: 'audiencias-nochebuena-24-diciembre-2026-telepasion-raphael',
    category: 'tv',
    motif: 'nochebuena',
    kanji: '聖',
    date: '2026-12-27',
    sources: [
      {
        title: "Vertele / elDiario.es — Audiencias del jueves 24 de diciembre de 2026: La 1 lidera la Nochebuena con 'Telepasión', Raphael y Camilo",
        url: 'https://www.eldiario.es/vertele/noticias/jueves-24-diciembre-2026-rtve-lidera-nochebuena-telepasion-raphael-camilo-oferta-supera-2-millones-espectadores_1_13759601.html',
      },
      {
        title: "FormulaTV — La 1 lidera la Nochebuena con 'Telepasión' y el especial de Raphael",
        url: 'https://www.formulatv.com/noticias/audiencias-jueves-24-diciembre-telepasion-raphael-139061/',
      },
      {
        title: "FormulaTV — El discurso del Rey interesa a 5,5 millones de espectadores",
        url: 'https://www.formulatv.com/noticias/discurso-rey-interesa-5-5-millones-espectadores-139062/',
      },
      {
        title: "Vertele / elDiario.es — El discurso del rey Felipe VI firma su mínimo histórico de espectadores en 2026, pero logra su mejor cuota desde 2020",
        url: 'https://www.eldiario.es/vertele/audiencias-tv/discurso-rey-felipe-vi-firma-minimo-historico-espectadores-2026-logra-mejor-cuota_1_13759637.html',
      },
      {
        title: "Vertele / elDiario.es — Telepasión 2026: el 'secuestro' de un presentador sacude la tradicional gala navideña de RTVE",
        url: 'https://www.eldiario.es/vertele/noticias/telepasion-2026-secuestro-presentador-sacude-tradicional-gala-navidena-rtve_1_13758853.html',
      },
    ],
    es: {
      title: "'Telepasión' (24%) y Raphael (22,1%) dan a La 1 la Nochebuena",
      deck: "La 1 lidera el día con un 14,3% frente al 12,7% de Antena 3, que se queda en 'Lo mejor de cada casa' (13,3%); 'Amigos imaginarios' pincha en Cuatro con un 2,9% y La 2 anota un 8,9% con 'Cómo nos reímos'.",
      body: [
        "La Nochebuena televisiva de 2026 se resolvió en favor de RTVE. La 1 terminó el jueves 24 de diciembre como cadena más vista del día con un 14,3% de cuota, por delante del 12,7% de Antena 3, el 9,7% de las autonómicas de la FORTA, el 7,5% de Telecinco, el 5,0% de Cuatro, el 4,8% de laSexta, el 4,1% de La 2 y el 2,2% de La Séptima, según los datos de Kantar Media recogidos por Vertele y FormulaTV. El prime time fue un monólogo de la cadena pública: el mensaje del rey reunió a 1.847.000 espectadores (22%) solo en La 1 y, contando las 31 cadenas que lo emitieron en abierto, a 5.539.000 personas y un 66,1% de cuota en once minutos —mínimo histórico de espectadores de Felipe VI, que en 2025 fue visto por 5.921.000 personas (65,7%), aunque con su mejor cuota desde 2020—; 'Telepasión' firmó 1.957.000 y un 24%, el especial de Raphael 'Yo sigo siendo aquel' anotó 1.765.000 y un 22,1%, y el de Camilo, 'Noche de cuentos', se quedó en 1.202.000 y un 16,8%.",
        "El 'show' de RTVE volvió a ser la gala coral de la casa. Más de un centenar de presentadores y catorce números musicales en una parodia ambientada en el hotel Villa Telepasión, con Paula Vázquez y Aitor Albizua al frente y un secuestro de mentira: el botones Javi Hoyos se llevaba a Albizua para quedarse con la conducción. Por el escenario pasaron rostros como David Broncano, Chenoa, Anne Igartiburu, Jordi Hurtado, Jacob Petrus, Lalachus, Mónica López, Manu Sánchez, Grison o Gemma Nierga, y el final se resolvió con una coreografía al ritmo de Bonnie Tyler y su 'Holding Out For A Hero'.",
        "El resto de la noche, el reparto fue desigual. En Antena 3, el mensaje del rey marcó un 14,1% y 1.178.000 espectadores, 'Lo mejor de cada casa' se quedó en un 13,3% y 1.076.000 y 'Nochebuena con tu cara me suena' en un 11% y 655.000; 'First Dates Nochebuena' firmó un 7,6% y 569.000 en Telecinco; 'Amigos imaginarios' pinchó en Cuatro con un 2,9% y 239.000 frente al 3,1% y 209.000 de 'Cine Sahara'; y La 2 sacó un 8,9% y 635.000 con 'Cómo nos reímos: 70 años de sonrisas'. El minuto de oro llegó a las 21:11 en La 1, con 2.230.820 espectadores y un 26%.",
        "La sobremesa también sonrió a La 1 y Antena 3: 'Sueños de libertad' logró un 14,6% y 1.291.000, 'Antena 3 Noticias 1' un 23,1% y 2.026.000, 'La Promesa' un 11,4% y 871.000 y 'Pasapalabra' un 11,8% y 902.000. En el 'late', 'Viaje al centro de la tele' marcó un 14,9% y 705.000, y 'First Dates Navidad' un 7,5% y 356.000. En el acumulado de diciembre hasta el día 25, Antena 3 sigue al frente con un 12,4% frente a La 1 (11,8%), FORTA (8,7%), Telecinco (7,9%), Cuatro (6,9%), laSexta (5,3%), La 2 (3,1%) y La Séptima (2,9%). En este zine lo dibujamos con un televisor de antenas, un árbol de Navidad y un 24% en pantalla: porque la Nochebuena también se mide en cuota.",
      ],
      quote: "«'Telepasión' (24% y 1.957.000) y el especial de Raphael (22,1% y 1.765.000) dan a La 1 la Nochebuena.»",
    },
    en: {
      title: "'Telepasión' (24%) and Raphael (22.1%) hand La 1 Christmas Eve",
      deck: "La 1 leads the day with 14.3% against Antena 3's 12.7%, which settles for 'Lo mejor de cada casa' (13.3%); 'Amigos imaginarios' flops on Cuatro at 2.9% and La 2 scores 8.9% with 'Cómo nos reímos'.",
      body: [
        "TV's Christmas Eve 2026 went RTVE's way. La 1 finished Thursday, December 24 as the day's most-watched channel with a 14.3% share, ahead of Antena 3 (12.7%), FORTA regional channels (9.7%), Telecinco (7.5%), Cuatro (5.0%), laSexta (4.8%), La 2 (4.1%) and La Séptima (2.2%), according to Kantar Media data reported by Vertele and FormulaTV. Prime time was a monologue for the public broadcaster: the king's message drew 1,847,000 viewers (22%) on La 1 alone and, adding up the 31 channels that carried it free-to-air, 5,539,000 people and a 66.1% share over eleven minutes — the lowest audience ever for Felipe VI, watched by 5,921,000 (65.7%) in 2025, yet his best share since 2020 —; 'Telepasión' scored 1,957,000 and 24%, Raphael's special 'Yo sigo siendo aquel' took 1,765,000 and 22.1%, and Camilo's 'Noche de cuentos' stayed at 1,202,000 and 16.8%.",
        "RTVE's show was once again the house's ensemble gala. More than a hundred presenters and fourteen musical numbers in a parody set at the Hotel Villa Telepasión, led by Paula Vázquez and Aitor Albizua with a fake kidnapping: bellboy Javi Hoyos carried off Albizua to take over hosting. Faces such as David Broncano, Chenoa, Anne Igartiburu, Jordi Hurtado, Jacob Petrus, Lalachus, Mónica López, Manu Sánchez, Grison and Gemma Nierga came through, and the finale was a choreography to Bonnie Tyler's 'Holding Out For A Hero'.",
        "The rest of the night was unevenly split. On Antena 3, the king's message scored 14.1% and 1,178,000 viewers, 'Lo mejor de cada casa' took 13.3% and 1,076,000 and 'Nochebuena con tu cara me suena' 11% and 655,000; 'First Dates Nochebuena' posted 7.6% and 569,000 on Telecinco; 'Amigos imaginarios' flopped on Cuatro with 2.9% and 239,000 against 3.1% and 209,000 for 'Cine Sahara'; and La 2 pulled 8.9% and 635,000 with 'Cómo nos reímos: 70 años de sonrisas'. The golden minute came at 21:11 on La 1, with 2,230,820 viewers and 26%.",
        "The afternoon also smiled on La 1 and Antena 3: 'Sueños de libertad' hit 14.6% and 1,291,000, 'Antena 3 Noticias 1' 23.1% and 2,026,000, 'La Promesa' 11.4% and 871,000 and 'Pasapalabra' 11.8% and 902,000. In late night, 'Viaje al centro de la tele' scored 14.9% and 705,000, and 'First Dates Navidad' 7.5% and 356,000. In the December cumulative through the 25th, Antena 3 stays ahead with 12.4% against La 1 (11.8%), FORTA (8.7%), Telecinco (7.9%), Cuatro (6.9%), laSexta (5.3%), La 2 (3.1%) and La Séptima (2.9%). In this zine we draw it with an antenna TV, a Christmas tree and a 24% on screen: because Christmas Eve is also measured in share.",
      ],
      quote: "'Telepasión' (24% and 1,957,000) and Raphael's special (22.1% and 1,765,000) hand La 1 Christmas Eve.",
    },
  },
  {
    slug: 'holika-festival-2027-marco-carola-calahorra',
    category: 'festivales',
    motif: 'holika',
    kanji: '神',
    date: '2026-12-26',
    sources: [
      {
        title: 'La Rioja — Holika anuncia sus primeros artistas para 2027',
        url: 'https://www.larioja.com/culturas/musica/holika-anuncia-primeros-artistas-2027-20261224121653-nt.html',
      },
      {
        title: 'ModoFestival — Holika Festival 2027: Marco Carola, Paco Osuna y los primeros nombres para Calahorra',
        url: 'https://modofestival.es/holika-festival-2027-marco-carola-primeros-nombres-abonos-calahorra/',
      },
      {
        title: 'Holika Festival — web oficial (Chapter IX · The Age of Gods · 1–3 de julio de 2027, Calahorra)',
        url: 'https://www.holikafestival.com/',
      },
      {
        title: 'Europa Press — Marco Carola encabezará Holika Festival 2027 en Calahorra',
        url: 'https://www.europapress.es/la-rioja/noticia-marco-carola-encabezara-holika-festival-2027-calahorra-20261225102448.html',
      },
    ],
    es: {
      title: 'Holika Festival 2027 se cita en Calahorra del 1 al 3 de julio con Marco Carola, Paco Osuna y 4 Of A Kind',
      deck: "La novena edición, bautizada 'Chapter IX · The Age of Gods', anuncia un primer avance de nueve nombres para tres jornadas —la edición de 2026 duró cinco días— con abonos desde 39,99 euros, VIP a 144,99 y parking a 30; Arcadia y las entradas por días siguen pendientes.",
      body: [
        "Holika Festival ya tiene fecha y primer cartel. La organización anunció el jueves 24 de diciembre el primer avance de su novena edición, bautizada 'Chapter IX · The Age of Gods', que se celebrará en Calahorra (La Rioja) del jueves 1 al sábado 3 de julio de 2027 en el recinto habilitado junto al parking de la Catedral, a orillas del río Cidacos. La nota de prensa y la web oficial hablan de tres jornadas; que el anuncio de La Rioja diga «del 1 al 4» se explica porque la sesión del sábado se prolonga hasta la madrugada del domingo, sin que exista una cuarta jornada. La pasada edición, 'Chapter VIII · The Eternal Flame', se estiró cinco días, del 1 al 5 de julio de 2026.",
        "El primer avance lo encabezan dos pesos pesados del techno: el italiano Marco Carola, creador de la fiesta Music On, y el barcelonés Paco Osuna, ligado a Mindshake. A su lado aparecen 4 Of A Kind —el dúo formado por D-Block & S-te-Fan y Sub Zero Project, con exclusiva en España—, Aaron Sevilla con P. Rivas (repetidores respecto a 2026), el neerlandés Maddix, Ilario Alicante, Coone, el aragonés Andrés Campo y Kasia. Nueve nombres para una mezcla de techno y hardstyle que la organización irá completando en las próximas semanas.",
        "Las entradas ya están a la venta en la web oficial del festival. El abono general parte de 39,99 euros, el VIP cuesta 144,99 y el parking se vende por 30 euros; por ahora no hay abonos de día ni reparto de artistas por jornada. La organización ha dejado para más adelante otros dos extras que suelen preguntar los asistentes: Arcadia y el camping, que figuran como «próximamente» en la página. La edición de 2026 fue la más larga de la historia del festival y esta recorta el calendario a tres días de música.",
        "El anuncio llega en plena campaña navideña, cuando el calendario de festivales de 2027 empieza a cerrarse en La Rioja y en el resto del país. Holika mantiene su apuesta por la electrónica en Calahorra, con la Catedral como vecina y el Cidacos como telón de fondo, y reparte su programación entre techno y hardstyle a lo largo de tres jornadas de tarde y noche. Europa Press recogió el viernes 25 que Marco Carola encabezará la edición. En este zine lo dibujamos con un escenario, dos torres de altavoces y un sol de julio: porque Calahorra ya tiene fecha y primer cartel.",
      ],
      quote: "«'Chapter IX · The Age of Gods': del 1 al 3 de julio de 2027 en Calahorra, con abonos desde 39,99 euros.»",
    },
    en: {
      title: 'Holika Festival 2027 sets Calahorra dates for July 1–3 with Marco Carola, Paco Osuna and 4 Of A Kind',
      deck: "The ninth edition, titled 'Chapter IX · The Age of Gods', announces an opening wave of nine names across three days — the 2026 edition ran for five — with passes from €39.99, VIP at €144.99 and parking at €30; Arcadia and day tickets are still pending.",
      body: [
        "Holika Festival has a date and its first names. Organisers announced on Thursday, December 24 the opening wave for the ninth edition, titled 'Chapter IX · The Age of Gods', running in Calahorra (La Rioja) from Thursday, July 1 to Saturday, July 3, 2027 at the site next to the Cathedral car park, on the banks of the Cidacos river. The press release and the official site speak of three days; La Rioja's report saying 'July 1 to 4' is because Saturday's session runs into the early hours of Sunday, with no fourth day. Last year's edition, 'Chapter VIII · The Eternal Flame', stretched across five days, July 1–5, 2026.",
        "The first wave is led by two techno heavyweights: Italian Marco Carola, founder of the Music On party, and Barcelona's Paco Osuna, tied to Mindshake. Alongside them are 4 Of A Kind — the duo of D-Block & S-te-Fan and Sub Zero Project, exclusive to Spain —, Aaron Sevilla with P. Rivas (both back from 2026), Dutchman Maddix, Ilario Alicante, Coone, Andrés Campo from Aragón and Kasia. Nine names for a mix of techno and hardstyle that the festival will complete in the coming weeks.",
        "Tickets are on sale on the official site. A general pass starts at €39.99, VIP costs €144.99 and parking is €30; for now there are no day tickets or day-by-day artist split. Organisers are holding back two extras regulars usually ask about: Arcadia and camping, both listed as 'coming soon' on the page. The 2026 edition was the longest in the festival's history and this one trims the calendar to three days of music.",
        "The announcement lands in the middle of the Christmas season, as the 2027 festival calendar starts to firm up in La Rioja and across the country. Holika keeps its bet on electronic music in Calahorra, with the Cathedral next door and the Cidacos in the background, and spreads its bill across techno and hardstyle over three afternoon and evening days. Europa Press reported on Friday the 25th that Marco Carola will headline the edition. In this zine we draw it with a stage, two speaker towers and a July sun: because Calahorra already has a date and a first lineup.",
      ],
      quote: "'Chapter IX · The Age of Gods': July 1–3, 2027 in Calahorra, with passes from €39.99.",
    },
  },
  {
    slug: 'audiencias-miercoles-23-diciembre-hormiguero-hitster',
    category: 'tv',
    motif: 'hitster',
    kanji: '音',
    date: '2026-12-24',
    sources: [
      {
        title: "Vertele / elDiario.es — 'El Hormiguero' (13,5%) gana a 'La Revuelta' su último duelo del año y el cine de Antena 3 (11,7%) lidera después sobre 'Hitster'",
        url: 'https://www.eldiario.es/vertele/audiencias-tv/miercoles-23-diciembre-2026-hormiguero-gana-revuelta-rtve-ultimo-duelo-ano-cine-antena-3-lidera-despues-hitster_1_13757542.html',
      },
      {
        title: "FormulaTV — 'Hitster' y 'Como Dios manda', con Leo Harlem, se reparten la noche del miércoles",
        url: 'https://www.formulatv.com/noticias/audiencias-miercoles-23-diciembre-hitster-exitos-139054/',
      },
      {
        title: 'Barlovento Comunicación — Audiencias 23 de diciembre 2026',
        url: 'https://barloventocomunicacion.es/audiencias-diarias/audiencias-23-de-diciembre-2026/',
      },
    ],
    es: {
      title: "'El Hormiguero' gana a 'La Revuelta' su último duelo del año y el cine de Antena 3 lidera sobre 'Hitster'",
      deck: "El programa de Pablo Motos firma un 13,5% y 1.497.000 espectadores con Cristina Pedroche frente al 10,2% de Broncano; después, 'Como Dios manda' (11,7% y 735.000) se impone a 'Hitster' (10,6% y 733.000) en la franja de coincidencia mientras 'Marusía' toca otro mínimo en Telecinco.",
      body: [
        "El miércoles 23 de diciembre dejó el último duelo televisivo del año entre 'El Hormiguero' y 'La Revuelta' antes del parón navideño. El programa de Antena 3, con Cristina Pedroche dando pistas sobre su vestuario de las Campanadas, reunió a 1.497.000 espectadores y un 13,5% de cuota, su mejor registro de la semana. El show de David Broncano, que se despide hasta enero, se quedó en un 10,2% y 1.114.000 espectadores con Javier Fesser y DJ Barret como invitados, aunque mantuvo el pulso con 'Horizonte' (9,9% y 1.104.000). Antena 3 ganó el día con un 13,0%, seguida de La 1 (11,5%), las autonómicas de la FORTA (9,3%), Telecinco (7,5%), Cuatro (6,5%), laSexta (5,2%), La 2 (3,5%) y La Séptima (3,3%), según los datos de Kantar Media recogidos por Vertele y FormulaTV.",
        "El plato fuerte de la noche llegó después. 'El Peliculón' de Antena 3 emitió 'Como Dios manda', la comedia con Leo Harlem que anotó un 11,7% y 735.000 espectadores. Enfrente, 'Hitster: el juego de los grandes éxitos' (La 1, presentado por Dani Martínez) se quedó en un 10,6% y 733.000 espectadores en su tercera entrega, apenas una décima y 4.000 televidentes más que la semana anterior. La película también ganó en la franja de estricta coincidencia (de 23:24 a 00:55): 11,4% y 785.000 frente al 10,6% y 733.000 del concurso musical, una diferencia de ocho décimas y 52.000 espectadores. FormulaTV resumió la noche como un reparto: el cine manda en cuota, el concurso aguanta en volumen.",
        "El resto del prime time acusó la víspera de Nochebuena. 'First Dates' firmó un 7,7% y 852.000 en Telecinco, pero 'Marusía. Vientos de honor' volvió a marcar un mínimo con un 6,9% y 509.000 espectadores, su capítulo menos visto hasta la fecha. En laSexta, 'Cara al Show' con Marc Giró cayó a un 5,1% y 376.000, 2,3 puntos y 140.000 espectadores menos que hace una semana, y perdió la competencia contra 'El Blockbuster' de Cuatro ('Noche de paz', 5,8% y 374.000). 'Horizonte' (Cuatro) sumó un 9,9% y 1.104.000 por la noche, mientras 'Cifras y letras' (La 2) se quedó en un 5,8% y 656.000.",
        "Lo más visto del día volvió a ser el informativo: 'Antena 3 Noticias 1' marcó un 23,6% y 2.016.000 espectadores, diez puntos por encima de 'Telediario 1' (13,2% y 1.128.000). El minuto de oro llegó a las 21:03 con 'Pasapalabra' (2.496.960 espectadores y 24,5%), que además promedió un 17,5% y 1.611.000. En el acumulado de diciembre, Antena 3 lidera con un 12,5% frente a La 1 (11,6%), la FORTA (8,8%), Telecinco (8,0%), Cuatro (7,0%) y laSexta (5,4%). La jornada también tuvo política: el especial de la constitución de las Cortes dio a La 1 un 15,2% y 497.000, y 'El Pulso' de La Séptima un 4,9% y 253.000. En este zine lo dibujamos con una tarjeta de Hitster, una claqueta y un mando: porque la última noche del año ya se jugó en la curva de audiencia.",
      ],
      quote: "«'El Hormiguero' gana el último duelo del año (13,5%) y 'Como Dios manda' lidera la noche sobre 'Hitster' con un 11,7%.»",
    },
    en: {
      title: "'El Hormiguero' beats 'La Revuelta' in their last duel of the year as Antena 3's film tops 'Hitster'",
      deck: "Pablo Motos's show scores 13.5% and 1,497,000 viewers with Cristina Pedroche against Broncano's 10.2%; later, 'Como Dios manda' (11.7% and 735,000) edges 'Hitster' (10.6% and 733,000) in the overlap while 'Marusía' hits another low on Telecinco.",
      body: [
        "Wednesday, December 23 delivered the year's last TV duel between 'El Hormiguero' and 'La Revuelta' before the Christmas break. The Antena 3 show, with Cristina Pedroche dropping hints about her New Year's Eve dress, drew 1,497,000 viewers and a 13.5% share, its best figure of the week. David Broncano's show, signing off until January, stayed at 10.2% and 1,114,000 with Javier Fesser and DJ Barret as guests, though it held its own against 'Horizonte' (9.9% and 1,104,000). Antena 3 won the day with 13.0%, ahead of La 1 (11.5%), FORTA regional channels (9.3%), Telecinco (7.5%), Cuatro (6.5%), laSexta (5.2%), La 2 (3.5%) and La Séptima (3.3%), according to Kantar Media data reported by Vertele and FormulaTV.",
        "The night's main event came later. Antena 3's 'El Peliculón' aired 'Como Dios manda', the Leo Harlem comedy that scored 11.7% and 735,000 viewers. Opposite it, 'Hitster: el juego de los grandes éxitos' (La 1, hosted by Dani Martínez) took 10.6% and 733,000 in its third outing, up just one tenth and 4,000 viewers on the previous week. The film also won in the strict overlap (23:24 to 00:55): 11.4% and 785,000 against 10.6% and 733,000 for the music quiz, a gap of eight tenths and 52,000 viewers. FormulaTV summed up the night as a split: cinema leads on share, the quiz holds on volume.",
        "The rest of prime time felt like Christmas Eve's eve. 'First Dates' scored 7.7% and 852,000 on Telecinco, but 'Marusía. Vientos de honor' hit another low with 6.9% and 509,000 viewers, its least-watched episode to date. On laSexta, 'Cara al Show' with Marc Giró fell to 5.1% and 376,000, down 2.3 points and 140,000 on a week earlier, and lost out to Cuatro's 'El Blockbuster' ('Noche de paz', 5.8% and 374,000). 'Horizonte' (Cuatro) took 9.9% and 1,104,000 at night, while 'Cifras y letras' (La 2) stayed at 5.8% and 656,000.",
        "The day's most-watched show was the news again: 'Antena 3 Noticias 1' scored 23.6% and 2,016,000 viewers, ten points clear of 'Telediario 1' (13.2% and 1,128,000). The golden minute came at 21:03 with 'Pasapalabra' (2,496,960 viewers and 24.5%), which averaged 17.5% and 1,611,000. In the December cumulative, Antena 3 leads with 12.5% ahead of La 1 (11.6%), FORTA (8.8%), Telecinco (8.0%), Cuatro (7.0%) and laSexta (5.4%). Politics also figured: the special on the constitution of the Cortes gave La 1 15.2% and 497,000, and La Séptima's 'El Pulso' 4.9% and 253,000. In this zine we draw it with a Hitster card, a clapperboard and a remote: because the year's last night was already decided on the ratings curve.",
      ],
      quote: "'El Hormiguero' wins the year's last duel (13.5%) as 'Como Dios manda' tops the night over 'Hitster' with 11.7%.",
    },
  },
  {
    slug: 'cueva-de-nerja-2027-vuelve-malu-rosana-pablo-lopez',
    category: 'festivales',
    motif: 'nerja',
    kanji: '洞',
    date: '2026-12-24',
    sources: [
      {
        title: 'Diario Sur — El Festival de la Cueva de Nerja vuelve tras tres años con Malú, Rosana, Pablo López y José Mercé',
        url: 'https://www.diariosur.es/culturas/musica/festival-cueva-nerja-vuelve-tras-dos-anos-20261223152103-nt.html',
      },
      {
        title: 'ModoFestival — El Festival Cueva de Nerja vuelve en 2027 con Malú, Pablo López y José Mercé: fechas y precios de los siete conciertos',
        url: 'https://modofestival.es/festival-cueva-de-nerja-2027-cartel-fechas-horarios-precios-entradas/',
      },
      {
        title: 'Festival Cueva de Nerja — web oficial (Festival de Música 2027)',
        url: 'https://cuevadenerja.es/festival-de-musica-2027/',
      },
    ],
    es: {
      title: 'El Festival Cueva de Nerja vuelve en 2027 con Malú, Rosana, Pablo López y José Mercé',
      deck: 'La 64ª edición regresa del 2 de julio al 1 de agosto tras dos veranos en blanco por el conflicto contractual, con siete noches confirmadas y entradas a la venta desde 44 euros; en Fitur se anunciarán otros cinco conciertos.',
      body: [
        "La Cueva de Nerja recupera su festival de verano. La Fundación presentó este miércoles 23 de diciembre el primer avance de la 64ª edición del Festival de Música, que se celebrará del viernes 2 de julio al domingo 1 de agosto de 2027 con siete conciertos confirmados entre José Mercé, Mikel Erentxun, Malú, Richard Clayderman, Rosana, Pablo López y la Film Symphony Orchestra. El certamen, nacido en 1960 según la Fundación, vuelve tres años después de su última edición (2024) y después de dos veranos sin música —2025 y 2026— por los problemas jurídicos derivados de la contratación; la suspensión de 2026 se anunció el 10 de julio y el bloqueo no se levantó hasta octubre, cuando el tribunal de recursos contractuales dio vía libre a la adjudicación a Pies Compañía Discográfica. El contrato permite hasta doce espectáculos por edición, cubre también 2028 y puede prorrogarse hasta 2031.",
        "El calendario reparte un concierto por noche, siempre de viernes a domingo: José Mercé abre el viernes 2 de julio a las 22:30; Mikel Erentxun actúa el sábado 3; Malú, el sábado 10; Richard Clayderman, el domingo 11 a las 22:00; Rosana, el sábado 17; Pablo López, el sábado 31; y la Film Symphony Orchestra cierra el domingo 1 de agosto a las 22:00. Todas las citas son en el Auditorio Manuel del Campo, un espacio al aire libre en los jardines del recinto, no dentro de la gruta. Las puertas abren a las 19:30 y el cartel deja dos semanas sin conciertos entre Rosana (17 de julio) y Pablo López (31 de julio). Según Diario Sur, en Fitur se anunciarán otros cinco nombres, entre ellos un artista de reguetón, hasta completar los doce que permite el contrato.",
        "Las entradas ya están a la venta en la web del festival y en Enterticket, con localidades numeradas. La entrada general más barata con gastos incluidos va de 44 euros en Rosana a 71,50 en Pablo López; cuatro de las siete noches cuestan 60,50 (José Mercé, Mikel Erentxun, Richard Clayderman y la Film Symphony Orchestra) y Malú sale a 66. En las fichas de la ticketera, los precios mínimos de 44 euros —55 en Pablo López— corresponden a movilidad reducida salvo en el caso de Rosana, cuyo último tramo queda en 40 euros más gastos. La entrada VIP cuesta 198 euros en las siete fechas. Los menores de 16 años deben ir acompañados y los de 16 y 17 pueden entrar solos con autorización firmada. La organización recomienda comprobar la hora de Pablo López: la web del festival dice 22:30 y la ticketera, 22:00.",
        "Los artistas llegan con novedades y aniversarios. José Mercé abre con 'Luz de Mercé', su próximo disco producido por Vicente Amigo; Pablo López toca por primera vez en el festival con la gira Hibakusha; Mikel Erentxun celebra sus 40 años de carrera con canciones de Duncan Dhu; Rosana los 30 de 'Lunas rotas'; Malú lleva su Quince Tour; y la Film Symphony Orchestra, dirigida por Constantino Martínez-Orts, presentará 'Odisea', con música de 'El Señor de los Anillos', 'Star Wars', 'Gladiator' o 'Interstellar'. Dos nombres tienen fechas cercanas: Malú actúa el 15 de julio en el Festival Camins de Manresa y José Mercé el 18 de julio en Sancti Petri. En este zine lo dibujamos con la boca de la cueva, un escenario en los jardines y siete entradas: porque el verano de Nerja vuelve a tener banda sonora.",
      ],
      quote: '«La Cueva de Nerja vuelve del 2 de julio al 1 de agosto de 2027 con siete conciertos y entradas desde 44 euros.»',
    },
    en: {
      title: 'Cueva de Nerja festival returns in 2027 with Malú, Rosana, Pablo López and José Mercé',
      deck: 'The 64th edition returns from July 2 to August 1 after two blank summers caused by a contract dispute, with seven confirmed nights and tickets on sale from €44; five more shows will be announced at Fitur.',
      body: [
        "Nerja's cave is getting its summer festival back. The Fundación Cueva de Nerja presented on Wednesday, December 23 the first advance of the 64th Festival de Música, running from Friday, July 2 to Sunday, August 1, 2027 with seven confirmed concerts from José Mercé, Mikel Erentxun, Malú, Richard Clayderman, Rosana, Pablo López and the Film Symphony Orchestra. The festival, founded in 1960 according to the Fundación, returns three years after its last edition (2024) and after two summers without music — 2025 and 2026 — because of the legal problems surrounding the contract; the 2026 edition was suspended on July 10 and the block was not lifted until October, when the contract appeals tribunal cleared the award to Pies Compañía Discográfica. The contract allows up to twelve shows per edition, also covers 2028 and can be extended to 2031.",
        "The calendar gives one concert per night, always Friday to Sunday: José Mercé opens on Friday, July 2 at 22:30; Mikel Erentxun plays Saturday the 3rd; Malú, Saturday the 10th; Richard Clayderman, Sunday the 11th at 22:00; Rosana, Saturday the 17th; Pablo López, Saturday the 31st; and the Film Symphony Orchestra closes on Sunday, August 1 at 22:00. All dates are at the Auditorio Manuel del Campo, an open-air space in the venue's gardens, not inside the cave itself. Doors open at 19:30 and the bill leaves two weeks without concerts between Rosana (July 17) and Pablo López (July 31). According to Diario Sur, five more names will be announced at Fitur, including a reggaeton artist, to reach the twelve the contract allows.",
        "Tickets are already on sale on the festival website and Enterticket, with numbered seats. The cheapest general ticket including fees runs from €44 for Rosana to €71.50 for Pablo López; four of the seven nights cost €60.50 (José Mercé, Mikel Erentxun, Richard Clayderman and the Film Symphony Orchestra) and Malú comes in at €66. On the ticketing listings, the €44 minimum — €55 for Pablo López — is a reduced-mobility ticket except for Rosana, whose lowest tier is €40 plus fees. VIP admission costs €198 on all seven dates. Under-16s must be accompanied, and 16- and 17-year-olds may enter alone with a signed consent form. The organisers advise checking Pablo López's start time: the festival site says 22:30 while the ticketing site says 22:00.",
        "The artists arrive with new material and anniversaries. José Mercé opens with 'Luz de Mercé', his forthcoming album produced by Vicente Amigo; Pablo López plays the festival for the first time on his Hibakusha tour; Mikel Erentxun marks 40 years in music with songs from Duncan Dhu; Rosana celebrates 30 years of 'Lunas rotas'; Malú brings her Quince Tour; and the Film Symphony Orchestra, conducted by Constantino Martínez-Orts, presents 'Odisea', with music from 'The Lord of the Rings', 'Star Wars', 'Gladiator' and 'Interstellar'. Two names have nearby dates: Malú plays Manresa's Festival Camins on July 15 and José Mercé Sancti Petri on July 18. In this zine we draw it with the cave mouth, a stage in the gardens and seven tickets: because Nerja's summer has a soundtrack again.",
      ],
      quote: 'Cueva de Nerja returns from July 2 to August 1, 2027 with seven concerts and tickets from €44.',
    },
  },
  {
    slug: 'premios-forque-2026-la-bola-negra-el-castillo-bardem',
    category: 'cine',
    motif: 'forque',
    kanji: '賞',
    date: '2026-12-21',
    sources: [
      {
        title: "El País — 'La bola negra', la serie 'El castillo' y Javier Bardem y Victoria Luengo triunfan en los premios Forqué 2026",
        url: 'https://elpais.com/cultura/cine/2026-12-19/la-bola-negra-la-serie-el-castillo-y-javier-bardem-y-victoria-luengo-triunfan-en-los-premios-forque-2026.html',
      },
      {
        title: "eCartelera — 'La bola negra' gana el Forqué a mejor película, pero 'El ser querido' se lleva los premios de interpretación",
        url: 'https://www.ecartelera.com/noticias/premios-forque-2026-lista-ganadores-84166/',
      },
      {
        title: "Vertele / elDiario.es — 'El castillo', Raúl Arévalo y Carmen Machi triunfan entre las series de los Premios Forqué 2026",
        url: 'https://www.eldiario.es/vertele/series/castillo-raul-arevalo-carmen-machi-triunfan-noche-dorada-movistar-plus-premios-forque_1_13749129.html',
      },
    ],
    es: {
      title: "'La bola negra' gana el Forqué a mejor película y 'El ser querido' se lleva la interpretación",
      deck: "La 32ª edición de los premios de EGEDA, celebrada el sábado 19 en Madrid, corona a Los Javis en ficción, a 'El castillo' en series y a Javier Bardem y Victoria Luengo como mejores intérpretes; Carmen Machi y Raúl Arévalo triunfan en televisión y Movistar Plus+ suma seis galardones.",
      body: [
        "La 32ª edición de los Premios José María Forqué se celebró el sábado 19 de diciembre en el Palacio Municipal de Congresos de Madrid (IFEMA) con Gorka Otxoa y Rocío Muñoz como presentadores, y despachó premios y discursos en una hora y cuarenta minutos. La gala, organizada por EGEDA, la entidad de gestión de los productores, coronó a 'La bola negra' como mejor largometraje de ficción: la película de Javier Calvo y Javier Ambrossi llegaba con cinco candidaturas y solo convirtió esa. Calvo dedicó el premio al productor Enrique Lavigne —«Si el cine es un salto de fe, los productores son los primeros que tienen que confiar en nosotros»— y Ambrossi agradeció a Movistar Plus que apostara por el proyecto cuando «no tenía ni siquiera guion».",
        "Los premios de interpretación en cine fueron para 'El ser querido', de Rodrigo Sorogoyen, que se llevó los dos: Javier Bardem y Victoria Luengo. Bardem, que dedicó el galardón a Sorogoyen y celebró el debut de Guitarricadelafuente, sumó su segundo Forqué después del de 'El buen patrón'; Luengo se impuso a Penélope Cruz y Lola Dueñas (las dos por 'La bola negra') y a Carmen Maura por 'Calle Málaga'. En el resto del palmarés, 'Moscas', del mexicano Fernando Eimbcke, fue mejor película latinoamericana; 'La violinista', de Raúl García y Ervin Han, mejor animación; 'Carlos Saura. Ese niño de la fotografía', de Anna Saura, mejor documental; 'Pioneras: Solo querían jugar', de Marta Díaz de Lope Díaz, cine y educación en valores; e 'In memoriam', de Teresa Bellón y César F. Calvillo, mejor cortometraje. La Medalla de Oro de EGEDA fue para el productor César Benítez.",
        "En televisión la gran ganadora fue 'El castillo', de Isabel Peña, Eduardo Villanueva y Elena Martín Gimeno, que se llevó mejor serie de ficción y mejor interpretación masculina para Raúl Arévalo, quien dedicó el premio a Manolo Solo: «Fue mi amigo y uno de los mejores actores, siempre le quise y siempre le querré. Va por Manolo». Carmen Machi, mejor actriz de serie por la segunda temporada de 'Celeste', también se acordó del intérprete fallecido en julio. Entre cine y televisión, las producciones de Movistar Plus+ sumaron seis galardones y se hicieron con todas las categorías principales, ya que 'La bola negra', 'El ser querido', 'El castillo' y 'Celeste' forman parte de la plataforma.",
        "Los Forqué son la antesala de los Goya que se entregarán el 6 de febrero de 2027 en el Navarra Arena de Pamplona con Carmen Machi como presentadora, y la carrera queda clara: 'La bola negra' parte con 20 nominaciones —récord igualado con 'El buen patrón'— y 'El ser querido' con 14, entre ellas las de Bardem y Luengo. El propio Belinchón recuerda que los premios de los productores suelen señalar el camino, aunque no siempre aciertan: en 2024 ganó aquí 'El 47' y luego el Goya fue 'ex aequo' con 'La infiltrada'. En este zine lo dibujamos con un trofeo, una bola negra y un castillo de juguete: porque la temporada de premios ya tiene su primera noche resuelta.",
      ],
      quote: "«'La bola negra' gana el Forqué a mejor película en una noche dorada para Movistar Plus+; 'El castillo', Bardem y Luengo mandan en el resto.»",
    },
    en: {
      title: "'La bola negra' wins the Forqué for Best Film as 'El ser querido' sweeps the acting prizes",
      deck: "The 32nd EGEDA awards, held on Saturday the 19th in Madrid, crown Los Javis in film, 'El castillo' in series and Javier Bardem and Victoria Luengo as best lead performers; Carmen Machi and Raúl Arévalo win on television and Movistar Plus+ takes six trophies.",
      body: [
        "The 32nd José María Forqué Awards were held on Saturday, December 19 at Madrid's Palacio Municipal de Congresos (IFEMA) with Gorka Otxoa and Rocío Muñoz hosting, and got through prizes and speeches in one hour and forty minutes. The ceremony, organised by producers' rights body EGEDA, crowned 'La bola negra' as best fiction feature: Javier Calvo and Javier Ambrossi's film arrived with five nominations and converted only that one. Calvo dedicated the prize to producer Enrique Lavigne —\u201cIf cinema is a leap of faith, producers are the first who have to trust us\u201d— and Ambrossi thanked Movistar Plus for backing the project when it \u201cdidn't even have a script\u201d.",
        "The film acting prizes went to 'El ser querido', by Rodrigo Sorogoyen, which took both: Javier Bardem and Victoria Luengo. Bardem, who dedicated the award to Sorogoyen and praised Guitarricadelafuente's debut, claimed his second Forqué after 'El buen patrón'; Luengo beat Penélope Cruz and Lola Dueñas (both for 'La bola negra') and Carmen Maura for 'Calle Málaga'. Elsewhere on the palmarés, 'Moscas', by Mexico's Fernando Eimbcke, won best Latin American film; 'La violinista', by Raúl García and Ervin Han, best animation; 'Carlos Saura. Ese niño de la fotografía', by Anna Saura, best documentary; 'Pioneras: Solo querían jugar', by Marta Díaz de Lope Díaz, film and education in values; and 'In memoriam', by Teresa Bellón and César F. Calvillo, best short. EGEDA's Gold Medal went to producer César Benítez.",
        "On television the big winner was 'El castillo', by Isabel Peña, Eduardo Villanueva and Elena Martín Gimeno, which took best fiction series and best lead actor for Raúl Arévalo, who dedicated the prize to Manolo Solo: \u201cHe was my friend and one of the best actors, I always loved him and always will. This is for Manolo.\u201d Carmen Machi, best actress in a series for season two of 'Celeste', also remembered the actor, who died in July. Across film and television, Movistar Plus+ productions collected six trophies and swept every main category, since 'La bola negra', 'El ser querido', 'El castillo' and 'Celeste' all belong to the platform.",
        "The Forqués are the warm-up for the Goyas, to be handed out on February 6, 2027 at Pamplona's Navarra Arena with Carmen Machi hosting, and the race is clear: 'La bola negra' starts with 20 nominations — a record shared with 'El buen patrón' — and 'El ser querido' with 14, including those for Bardem and Luengo. El País notes that the producers' awards usually point the way, though they do not always get it right: in 2024 'El 47' won here before the Goya went ex aequo to 'El 47' and 'La infiltrada'. In this zine we draw it with a trophy, a black ball and a toy castle: because awards season already has its first big night settled.",
      ],
      quote: "'La bola negra' wins the Forqué for Best Film on a golden night for Movistar Plus+; 'El castillo', Bardem and Luengo rule the rest.",
    },
  },
  {
    slug: 'juego-de-pelotas-audiencias-sabado-19-diciembre',
    category: 'tv',
    motif: 'pelotas',
    kanji: '球',
    date: '2026-12-21',
    sources: [
      {
        title: "Vertele / elDiario.es — Audiencias TV sábado 19 de diciembre: 'Juego de pelotas' (9,5%) lidera el prime time a la baja y 'Jurassic World' (10,4%) da un zarpazo a la sobremesa de Cuatro",
        url: 'https://www.eldiario.es/vertele/audiencias-tv/sabado-19-diciembre-2026-juego-de-pelotas-lidera-prime-time-baja-jurassic-world-cuatro_1_13749275.html',
      },
      {
        title: "Atresmedia — Antena 3 gana el sábado con A3N como lo más visto y reina en Prime Time con 'Juego de pelotas', líder y lo más visto de la noche",
        url: 'https://www.atresmedia.com/prensa/audiencias/antena-3-gana-sabado-a3n-como-mas-visto-reina-prime-time-juego-pelotas-lider-mas-visto-noche_202612206b27adc2187d0d4959bbf3a9.html',
      },
      {
        title: "Las Provincias — Ni cine ni La Séptima: este fue el programa más visto del sábado en televisión",
        url: 'https://www.lasprovincias.es/culturas/tv/audeincia-television-sabado-20261220123216-nt.html',
      },
    ],
    es: {
      title: "'Juego de pelotas' lidera un sábado sin nadie por encima del 10% y Telecinco se queda en un 6,4%",
      deck: "El concurso de Antena 3 firma un 9,5% y 938.000 espectadores, solo 2.000 más que el Barcelona-Real Sociedad en pago, en una noche en la que 'Malas lenguas noche' cae a su peor dato desde septiembre y 'Jurassic World' da a Cuatro un 10,4% en la sobremesa.",
      body: [
        "El sábado 19 de diciembre ninguna oferta televisiva de prime time alcanzó el millón de espectadores y, lo más raro, ninguna llegó al 10% de cuota. El programa más competitivo fue 'Juego de pelotas' (Antena 3, presentado por Patricia Conde y David Fernández), que firmó un 9,5% y 938.000 espectadores: cede 1,3 puntos y 113.000 seguidores respecto a la semana anterior, pierde audiencia por tercera semana consecutiva y aun así conserva el liderazgo. Su margen fue mínimo: el partido de Liga entre el Barcelona y la Real Sociedad en LaLiga TV por Movistar Plus+ reunió un 9% y 936.000 espectadores, apenas 2.000 menos, según los datos de Barlovento Comunicación recogidos por Las Provincias.",
        "El resto de la noche también fue de baja asistencia. 'Malas lenguas noche' (La 1), con Jesús Cintora, promedió un 7,6% y 530.000 espectadores, su peor dato desde el 19 de septiembre. El 'Cine 5 estrellas' de Telecinco ('Cualquiera menos tu') anotó un 8,6% y 836.000; 'El Blockbuster: 65' en Cuatro, un 6,8% y 676.000, después de 'Lo sabe no lo sabe' (4,5% y 472.000); y 'laSexta Xplica' se quedó en un 5,8% y 419.000. La 2 emitió la gala de los 32 premios Forqué, que reunió a un discreto 3,5% y 356.000 espectadores.",
        "La sobremesa tuvo más vida. 'Jurassic World: El reino caído' dio a Cuatro un 10,4% y 923.000 espectadores, segunda opción de la franja solo por detrás del 'Multicine' de Antena 3 ('La verdad sobre mi padre', 13,4% y 1.196.000). En la tarde de Telecinco, 'Fiesta' firmó un 6,9% y 604.000, uno de sus peores datos de la temporada, mientras 'La Roca' en laSexta se quedó en un 3,6% y 311.000. Por cadenas, Antena 3 ganó el día con un 11%, seguida de La 1 (9,6%), las autonómicas de la FORTA (7,9%), Cuatro (7,2%), Telecinco (6,4%), laSexta (4,9%), La Séptima (2,5%) y La 2 (2,5%).",
        "Lo más visto de toda la televisión fue el informativo: 'Antena 3 Noticias 1' marcó un 20,4% y 1.774.000 espectadores. El minuto de oro llegó a las 14:57 con 'La ruleta de la suerte' (1.993.930 espectadores y 23,7%), que además fue el espacio más visto del día con un 17,4% y 1.209.000 de media. Antena 3 se impuso también en el prime time con un 9,6% de media, y en el acumulado del mes lidera con un 12,5%, por delante de La 1 (11,3%) y Telecinco (8,1%). En este zine lo dibujamos con dos pelotas, un mando y una gráfica que baja: porque el sábado también se jugó en la curva de audiencia.",
      ],
      quote: "«'Juego de pelotas' gana la noche con un 9,5% y 938.000 espectadores: nadie más llega al 10% y Telecinco cae a un 6,4%.»",
    },
    en: {
      title: "'Juego de pelotas' tops a Saturday with nothing above 10% as Telecinco falls to 6.4%",
      deck: "The Antena 3 quiz takes 9.5% and 938,000 viewers, just 2,000 more than Barcelona–Real Sociedad on pay TV, on a night when 'Malas lenguas noche' hits its worst figure since September and 'Jurassic World' gives Cuatro 10.4% in the afternoon.",
      body: [
        "On Saturday, December 19 no prime-time television offer reached one million viewers and, more unusually, none reached a 10% share. The most competitive show was 'Juego de pelotas' (Antena 3, hosted by Patricia Conde and David Fernández), which scored 9.5% and 938,000 viewers: down 1.3 points and 113,000 viewers on the previous week, its third consecutive weekly fall, yet still in front. Its margin was tiny: Barcelona's La Liga match against Real Sociedad on LaLiga TV via Movistar Plus+ drew 9% and 936,000 viewers, only 2,000 fewer, according to Barlovento Comunicación data reported by Las Provincias.",
        "The rest of the night was just as quiet. 'Malas lenguas noche' (La 1), with Jesús Cintora, averaged 7.6% and 530,000 viewers, its worst figure since September 19. Telecinco's 'Cine 5 estrellas' ('Cualquiera menos tu') took 8.6% and 836,000; 'El Blockbuster: 65' on Cuatro took 6.8% and 676,000, after 'Lo sabe no lo sabe' (4.5% and 472,000); and 'laSexta Xplica' stayed at 5.8% and 419,000. La 2 aired the 32nd Forqué Awards gala, which pulled a discreet 3.5% and 356,000 viewers.",
        "The afternoon had more life. 'Jurassic World: Fallen Kingdom' gave Cuatro 10.4% and 923,000 viewers, second in its slot behind Antena 3's 'Multicine' ('La verdad sobre mi padre', 13.4% and 1,196,000). In Telecinco's afternoon, 'Fiesta' signed 6.9% and 604,000, one of its worst figures of the season, while 'La Roca' on laSexta stayed at 3.6% and 311,000. By network, Antena 3 won the day with 11%, ahead of La 1 (9.6%), FORTA regional channels (7.9%), Cuatro (7.2%), Telecinco (6.4%), laSexta (4.9%), La Séptima (2.5%) and La 2 (2.5%).",
        "The most-watched show on all of television was the news: 'Antena 3 Noticias 1' scored 20.4% and 1,774,000 viewers. The golden minute came at 14:57 with 'La ruleta de la suerte' (1,993,930 viewers and 23.7%), also the day's most-watched show with 17.4% and 1,209,000 on average. Antena 3 also led prime time with a 9.6% average, and in the monthly cumulative it leads with 12.5%, ahead of La 1 (11.3%) and Telecinco (8.1%). In this zine we draw it with two balls, a remote control and a falling chart: because Saturday was also decided on the ratings curve.",
      ],
      quote: "'Juego de pelotas' wins the night with 9.5% and 938,000 viewers: nothing else reaches 10% and Telecinco drops to 6.4%.",
    },
  },
  {
    slug: 'asecan-2026-la-luz-fernando-franco-sevilla',
    category: 'cine',
    motif: 'luz',
    kanji: '光',
    date: '2026-12-20',
    sources: [
      {
        title: "EFE / Infobae — 'La luz', del sevillano Fernando Franco, triunfadora en los premios Asecan 2026",
        url: 'https://www.infobae.com/espana/agencias/2026/12/19/la-luz-del-sevillano-fernando-franco-triunfadora-en-los-premios-asecan-2026/',
      },
      {
        title: "ABC Sevilla — 'La luz', de Fernando Franco, triunfa en los Premios Asecan del Cine Andaluz",
        url: 'https://www.abc.es/sevilla/cultura/luz-fernando-franco-triunfa-premios-asecan-cine-20261219151815-nts.html',
      },
      {
        title: "Diario de Sevilla — 'La luz', de Fernando Franco, triunfa en los Premios Asecan",
        url: 'https://www.diariodesevilla.es/ocio/luz-fernando-franco-triunfa-premios_0_2008777650.html',
      },
      {
        title: 'Academia de Cine — La luz (ficha de estreno, 5 de junio de 2026)',
        url: 'https://www.academiadecine.com/2026/06/05/la-luz-este-cuerpo-mio-cada-dia-nace-un-listo-todo-lo-que-nunca-fuimos-una-pelicula-de-miedo-y-cel-teu-infern-meu/',
      },
      {
        title: 'Premios Goya — La luz (3 nominaciones a los Goya 2027)',
        url: 'https://www.premiosgoya.com/pelicula/la-luz/',
      },
    ],
    es: {
      title: "Asecan 2026: 'La luz' de Fernando Franco y 'Una perra andaluza' mandan en Sevilla",
      deck: "La película del sevillano Fernando Franco se lleva película, dirección y guion en la 39ª edición de los premios del cine andaluz; la serie de Pablo Tocino suma tres galardones, 'Anguita' suma dos y Antonio Dechent recibe el Premio de Honor en la Real Fábrica de Artillería.",
      body: [
        "La 39ª edición de los Premios Asecan del Cine Andaluz coronó este sábado 19 de diciembre a 'La luz', de Fernando Franco, como mejor película del año. La gala se celebró en la Real Fábrica de Artillería de Sevilla, dentro del tradicional almuerzo navideño de la Asociación de Escritores y Escritoras de Cine de Andalucía, con la colaboración de las fundaciones SGAE y AISGE y el apoyo de EGEDA, la Diputación de Sevilla y el Ayuntamiento. La cinta se llevó tres galardones: Asecan Película, SGAE Dirección de Cine y Guion de Cine. Producida por Morena Films, Ferdydurke Films, La Luz la Película AIE y Potemkino con RTVE, Movistar+, Canal Sur y Creative Europe MEDIA, se estrenó el 5 de junio de 2026, dura 120 minutos y está protagonizada por Alberto San Juan como Manuel, un párroco muy apreciado que está a punto de colgar los hábitos y que, cuando su pasado amenaza con salir a la luz, desafía abiertamente a la institución que lo protegió. La película suma además tres nominaciones a los Goya 2027: actor protagonista, guion original y montaje.",
        "El palmarés repartió los otros focos. 'Una perra andaluza. Temporada final', creada por Pablo Tocino, consiguió tres premios: Asecan Serie de Televisión, Dirección de Serie para Pablo Tocino y Guion de Serie para Pablo Tocino y Melania Bobi. El documental 'Anguita. El hombre de los tres siglos', de Hugo Cabezas para La Favorita Produce, ganó No Ficción y Música Original para Miguel Rivera. La Dirección Novel fue para Ian de la Rosa por 'Iván & Hadoum'. En interpretación, Silvia Acosta se llevó el premio femenino por su papel protagonista en 'El pezón de Elena', de Esteban Magaz, y Milo Quifes el masculino por 'La bola negra', de Javier Ambrossi y Javier Calvo. La canción original recayó en María Peláe y Alba Reig por 'Los Campanilleros de la Libertad', del documental 'Acuérdate de mí' de Remedios Malvárez.",
        "En los apartados de formato, la edición reconoció tres cortometrajes ya desdoblados por género: 'Epifanía', de Chiqui Carabante para Películas del Manzano, en ficción; 'La tata', de Lolo Ruiz, en no ficción; y 'Pinchu es así', de Carmen Córdoba para La Chula Films con la participación de Movistar Plus+, en animación. El Premio a Otros Formatos fue para la ficción sonora 'Picatrix, el quinto volumen', de la SER Radio Córdoba; el Libro de Cine recayó en 'Hitchcock y Lynch. Una extraña fascinación', de Almudena López Molina (Berenice); y la Labor de Difusión del Cine en Andalucía premió a la Coordinadora SOS Cines de Verano de Córdoba. La organización recibió 338 inscripciones: 204 individuales y 124 colectivas, entre ellas 19 largometrajes de ficción, 37 documentales y 47 cortometrajes.",
        "El momento de mayor emoción llegó con el Premio Asecan de Honor para Antonio Dechent, que lo recogió de manos de la presidenta de Asecan, Lourdes Palacios, del vicepresidente Miguel Ángel Parra y de su hijo Nikolai Pérez. El actor sevillano suma así un reconocimiento a una trayectoria ligada al audiovisual andaluz. En una edición que premia a la vez una película sobre los abusos en la Iglesia y una serie de televisión titulada 'Una perra andaluza', la foto de familia queda clara: el cine andaluz no se agota en un solo tono. En este zine lo dibujamos con un foco encendido, una claqueta y una perra andaluza bajo el haz de luz: porque el premio se llama La luz y también ilumina a quien mira desde el patio de butacas.",
      ],
      quote: "«'La luz' se lleva película, dirección y guion: el cine andaluz de 2026 premia a Fernando Franco y a 'Una perra andaluza'.»",
    },
    en: {
      title: "Asecan 2026: Fernando Franco's 'La luz' and 'Una perra andaluza' lead the night in Seville",
      deck: "The Seville filmmaker's film takes picture, directing and screenplay at the 39th Andalusian film awards; Pablo Tocino's series also wins three, 'Anguita' takes two and Antonio Dechent receives the Honor Prize at the Real Fábrica de Artillería.",
      body: [
        "The 39th Asecan Awards for Andalusian Cinema crowned Fernando Franco's 'La luz' as the year's best film on Saturday, December 19. The ceremony took place at Seville's Real Fábrica de Artillería during the Andalusian film writers' association's traditional Christmas lunch, backed by the SGAE and AISGE foundations and supported by EGEDA, the Provincial Council and Seville City Council. The film took three prizes: Asecan Picture, SGAE Film Directing and Film Screenplay. Produced by Morena Films, Ferdydurke Films, La Luz la Película AIE and Potemkino with RTVE, Movistar+, Canal Sur and Creative Europe MEDIA, it opened on June 5, 2026, runs 120 minutes and stars Alberto San Juan as Manuel, a beloved parish priest about to leave the cloth who, when his past threatens to come to light, openly defies the institution that protected him. The film also holds three Goya 2027 nominations: lead actor, original screenplay and editing.",
        "The rest of the honours spread the spotlight. 'Una perra andaluza. Temporada final', created by Pablo Tocino, won three prizes: Asecan Television Series, Series Directing for Pablo Tocino and Series Screenplay for Pablo Tocino and Melania Bobi. The documentary 'Anguita. El hombre de los tres siglos', by Hugo Cabezas for La Favorita Produce, took Non-Fiction and Original Score for Miguel Rivera. The Newcomer Directing prize went to Ian de la Rosa for 'Iván & Hadoum'. In acting, Silvia Acosta won the female award for her lead role in 'El pezón de Elena', by Esteban Magaz, and Milo Quifes the male award for 'La bola negra', by Javier Ambrossi and Javier Calvo. Original Song went to María Peláe and Alba Reig for 'Los Campanilleros de la Libertad', from Remedios Malvárez's documentary 'Acuérdate de mí'.",
        "In the format categories, the edition recognised three shorts now split by genre: 'Epifanía', by Chiqui Carabante for Películas del Manzano, in fiction; 'La tata', by Lolo Ruiz, in non-fiction; and 'Pinchu es así', by Carmen Córdoba for La Chula Films with Movistar Plus+, in animation. The Other Formats prize went to the audio fiction 'Picatrix, el quinto volumen', by SER Radio Córdoba; the Film Book award to 'Hitchcock y Lynch. Una extraña fascinación', by Almudena López Molina (Berenice); and the Juan Antonio Bermúdez Prize for spreading Andalusian cinema to the Coordinadora SOS Cines de Verano de Córdoba. The association received 338 entries: 204 individual and 124 collective, including 19 fiction features, 37 documentaries and 47 shorts.",
        "The emotional peak came with the Asecan Honor Prize for Antonio Dechent, who collected it from Asecan president Lourdes Palacios, vice-president Miguel Ángel Parra and his own son Nikolai Pérez. The Seville actor thus adds a tribute to a career tied to Andalusian film and television. In an edition that rewards both a film about abuse in the Church and a TV series called 'Una perra andaluza', the group portrait is clear: Andalusian cinema is not confined to a single tone. In this zine we draw it with a lit spotlight, a clapperboard and an Andalusian dog under the beam: because the prize is called La luz, and it also lights up whoever is watching from the stalls.",
      ],
      quote: '"La luz takes picture, directing and screenplay: Andalusia\'s 2026 film awards crown Fernando Franco and Una perra andaluza."',
    },
  },
  {
    slug: 'la-voz-13-final-audiencias-record-temporada',
    category: 'tv',
    motif: 'voz',
    kanji: '声',
    date: '2026-12-20',
    sources: [
      {
        title: "Vertele / elDiario.es — Audiencias TV viernes 18 diciembre: 'La Voz' (14,2%) lidera con récord de temporada en su final menos vista y 'De Viernes' (12,9%) resiste",
        url: 'https://www.eldiario.es/vertele/audiencias-tv/viernes-18-diciembre-2026-la-voz-final-lider-record-edicion-menos-vista-deviernes-telecinco_1_13748060.html',
      },
      {
        title: "FormulaTV — La final de 'La Voz' lidera con un 14,2% frente al 12,9% de '¡De viernes!'",
        url: 'https://www.formulatv.com/noticias/audiencias-viernes-18-diciembre-final-la-voz-2026-139019/',
      },
      {
        title: "vemosTV — «Sueños de libertad» supera en espectadores a la gran final de «La Voz» por segundo año consecutivo",
        url: 'https://www.vemostv.com/noticias/18464/suenos-de-libertad-gana-final-la-voz-audiencia',
      },
    ],
    es: {
      title: "'La Voz' se despide líder con un 14,2% y récord de temporada en su final menos vista",
      deck: "La decimotercera edición cierra el viernes 18 con 1.105.000 espectadores y sube 3,2 puntos en Antena 3, pero promedia un 12,4% y 993.000, la edición menos seguida de su historia; 'De Viernes' aguanta con un 12,9% y 'Sueños de libertad' reúne 133.000 espectadores más por la tarde.",
      body: [
        "La final de 'La Voz 2026' se emitió el viernes 18 de diciembre en Antena 3 y se despidió como líder del prime time: 1.105.000 espectadores y un 14,2% de cuota, 3,2 puntos más que la semana anterior y su mejor registro de la decimotercera edición. El programa arrancó a las 22:17 y se prolongó durante tres horas y veinte minutos, hasta la madrugada, con Carlos Martínez como ganador y la primera victoria de Mika en España, según recoge FormulaTV. Aun así, la noche dejó una contradicción: el mejor dato de la temporada llegó en la final menos vista de su historia.",
        "El recorrido de la temporada explica el matiz. Las trece galas de la decimotercera edición promediaron un 12,4% y 993.000 espectadores, 1,1 puntos menos que la temporada anterior y por debajo del millón por primera vez, según los datos de Kantar Media del informe de Vertele. Es la edición menos seguida de un formato que llegó a los 5,45 millones y un 37,3% en su primera final de 2012, cuando se emitía en Telecinco; la de 2025 se quedó en un 14,9% y 1.124.000. El programa sigue dentro de la media de Antena 3 del mes (12,6%), suficiente para pensar en la continuidad de un formato que se ha quedado lejos de sus mejores noches.",
        "La competencia de la noche también dejó datos. El 'De Viernes' de Telecinco resistió con un 12,9% y 840.000 espectadores, una décima menos, mientras 'First Dates' reunió a 1.106.000 espectadores y un 10,3%, es decir, 1.000 televidentes más en volumen que la final de 'La Voz', aunque con menor cuota. En la sobremesa, 'Sueños de libertad' anotó 1.238.000 y un 14,2%, el mismo porcentaje que la final y 133.000 espectadores más, una ventaja que Atresmedia consiguió por segundo año consecutivo sobre la final. En el resto del prime time, 'Jurassic World' en Cuatro hizo un 7,4% (539.000), La 1 se quedó en torno al 7% con 'El año en que naciste' y laSexta firmó un 5,4% con 'Equipo de investigación'. Antena 3 ganó el día con un 13,4%.",
        "El balance deja una cadena sana y un formato en transición: 'La Voz' sigue siendo la oferta más vista del viernes, pero ya no se impone con la distancia de antes. Su final menos vista coincide con un récord de cuota de temporada, de modo que la lectura del dato depende de si se mira la cuota o el número absoluto. En un diciembre en el que Antena 3 lidera el mes con un 12,6%, la decimotercera 'La Voz' sirve como termómetro del consumo televisivo en general y del talent show en particular. En este zine lo dibujamos con un micrófono, un 14,2% y una pantalla de televisión: porque la última gran noche del concurso también se jugó en la curva de audiencia.",
      ],
      quote: '«La Voz cierra 2026 con su mejor cuota de temporada y su final menos vista: 14,2% y 1.105.000 espectadores.»',
    },
    en: {
      title: "'La Voz' bows out on top with 14.2% and a season-high share — in its least-watched finale",
      deck: "The 13th season closes on Friday the 18th with 1,105,000 viewers and a 3.2-point rise on Antena 3, but averages 12.4% and 993,000, the least-watched edition in its history; 'De Viernes' holds at 12.9% and 'Sueños de libertad' draws 133,000 more viewers in the afternoon.",
      body: [
        "The 'La Voz 2026' final aired on Antena 3 on Friday, December 18 and signed off as prime-time leader: 1,105,000 viewers and a 14.2% share, 3.2 points above the previous week and its best figure of the 13th season. The show started at 22:17 and ran for three hours and twenty minutes, into the early morning, with Carlos Martínez winning and Mika's first victory in Spain, according to FormulaTV. Even so, the night contained a contradiction: the season's best share arrived in its least-watched finale ever.",
        "The season's arc explains the nuance. The 13 galas averaged 12.4% and 993,000 viewers, 1.1 points below the previous season and under a million for the first time, according to Kantar Media data reported by Vertele. It is the least-followed edition of a format that reached 5.45 million and 37.3% in its first final in 2012, when it aired on Telecinco; the 2025 finale stayed at 14.9% and 1,124,000. The show is still within Antena 3's December average (12.6%), enough to keep a format that has drifted far from its best nights.",
        "Friday's competition also left numbers. Telecinco's 'De Viernes' held with 12.9% and 840,000 viewers, down one tenth, while 'First Dates' drew 1,106,000 and 10.3% — 1,000 more viewers in volume than the 'La Voz' final, though with a lower share. In the afternoon, 'Sueños de libertad' scored 1,238,000 and 14.2%, the same percentage as the finale and 133,000 viewers more, an advantage Atresmedia has now taken for a second year running. Elsewhere in prime time, 'Jurassic World' on Cuatro took 7.4% (539,000), La 1 stayed around 7% with 'El año en que naciste' and laSexta posted 5.4% with 'Equipo de investigación'. Antena 3 won the day with 13.4%.",
        "The balance shows a healthy network and a format in transition: 'La Voz' remains the most-watched offer on Friday, but no longer wins by the old distance. Its lowest-rated finale coincides with a season-high share, so reading the figure depends on whether one looks at share or absolute viewers. In a December in which Antena 3 leads the month with 12.6%, the 13th 'La Voz' works as a thermometer for TV consumption in general and talent shows in particular. In this zine we draw it with a microphone, a 14.2% and a TV screen: because the contest's last big night was also decided on the ratings curve.",
      ],
      quote: '"La Voz closes 2026 with its best season share and its least-watched finale: 14.2% and 1,105,000 viewers."',
    },
  },
  {
    slug: 'el-perro-andaluz-gh-vip-9-audiencias-diciembre',
    category: 'tv',
    motif: 'perro',
    kanji: '犬',
    date: '2026-12-19',
    sources: [
      {
        title: "El Confidencial — Audiencias TV | 'El perro andaluz' arrasa en TVE, mientras 'Horizonte', con Ayuso y Buxadé, se impone a 'GH VIP', que cae a otro mínimo en Telecinco",
        url: 'https://www.elconfidencial.com/television/programas-tv/2026-12-18/audiencias-17-diciembre-2026-perro-andaluz-horizonte-gh-vip9_4487243/',
      },
      {
        title: "El Plural — 'El Perro Andaluz' (15,2%) cierra 2026 en lo más alto mientras 'Horizonte' supera a un 'GH VIP 9' (11,4%) en mínimos",
        url: 'https://www.elplural.com/extratele/perro-andaluz-152-cierra-2026-mas-alto-mientras-horizonte-supera-gh-vip-9-114-minimos_807621102',
      },
    ],
    es: {
      title: "'El perro andaluz' cierra 2026 en lo más alto y 'GH VIP 9' toca fondo con un 11,4%",
      deck: "La 1 gana la noche del jueves con Manu Sánchez (15,2% y 924.000 espectadores) frente a 'Horizonte' (11,4% en su tramo principal) y una gala de 'GH VIP 9' que firma su peor dato histórico (667.000); Antena 3 lidera el día (12,8%) y 'Entre tierras' se despide con un 12,3%.",
      body: [
        "El perro andaluz cerró el jueves 17 de diciembre su última emisión de 2026 por todo lo alto. El programa de Manu Sánchez, producido por 16 Escalones para La 1, reunió a 924.000 espectadores y un 15,2% de cuota de pantalla, su cuarto mejor registro de la temporada y el tercero entre las emisiones de los jueves, según los datos de audiencia. Mejora 1,2 puntos respecto a su entrega anterior (14% y 957.000 seguidores), aunque pierde 33.000 televidentes, y vuelve a liderar con claridad su franja frente a la competencia. El formato, que combina humor, actualidad y mirada andaluza, se despide hasta 2027 como uno de los espacios revelación del año.",
        "Telecinco vivió la otra cara de la noche. La quinta gala de GH VIP 9 cayó a un 11,4% y 667.000 espectadores, su peor cuota y su gala menos vista hasta la fecha, después de perder 1,1 puntos frente a la anterior (12,5% y 705.000). El reality de Jorge Javier Vázquez encadena cuatro semanas de descenso desde el 15,7% y 942.000 del estreno, y ni la entrada de Blanca Romero, Carlos Lozano, Chiqui e Ivana Icardi logró frenar la caída. Su bloque exprés, de unos 90 minutos, marcó un 6,8% y 807.000 espectadores. La cadena cerró la jornada con un 9%, por debajo del doble dígito.",
        "En Cuatro, Horizonte (Iker Jiménez y Carmen Porter) se impuso a GH VIP y a los dos primeros capítulos de Entre tierras con su tramo principal (23:11-01:00), que firmó un 11,4% y 841.000 espectadores, impulsado por las entrevistas a Isabel Díaz Ayuso y Jorge Buxadé. Su edición exprés anotó un 4,7% (550.000), el access un 10,1% (1.213.000) y la entrevista a Ayuso un 10,4% (1.258.000). Por su parte, El hormiguero, con Luis Fonsi, fue líder del access con un 12,6% y 1,5 millones, aunque su registro más bajo de la semana; La revuelta, con Estopa, reunió a 1.369.000 (11,9%). Antena 3 ganó el día con un 12,8% y La 1 fue segunda con un 12,3%.",
        "Antena 3 despidió además Entre tierras con un maratón de sus tres últimos capítulos. El primero cayó a su peor cuota histórica (6,8% y 540.000), el penúltimo subió al 8,6% (375.000) y el final anotó un 12,3% (274.000), la mejor cuota de la temporada pero el capítulo menos visto de su historia; la temporada completa ya está en Netflix desde el viernes 18. En el acumulado de diciembre, tras 17 jornadas, Antena 3 lidera con un 12,4%, seguida de La 1 (11,4%), la FORTA (8,8%), Telecinco (8,1%) y Cuatro (7,1%). En este zine lo dibujamos con un mando a distancia, una pantalla y una silueta de perro: porque el último jueves de 2026 también se decidió en el sofá.",
      ],
      quote: "«'El perro andaluz' cierra 2026 en lo más alto mientras 'GH VIP 9' cae a su mínimo histórico.»",
    },
    en: {
      title: "'El perro andaluz' closes 2026 on top as 'GH VIP 9' hits a record low of 11.4%",
      deck: "La 1 wins Thursday night with Manu Sánchez (15.2% and 924,000 viewers) against 'Horizonte' (11.4% in its main block) and a 'GH VIP 9' gala that signs its worst-ever figure (667,000); Antena 3 leads the day (12.8%) and 'Entre tierras' bows out with 12.3%.",
      body: [
        "'El perro andaluz' closed its last 2026 broadcast on Thursday, December 17 on a high. Manu Sánchez's show, produced by 16 Escalones for La 1, drew 924,000 viewers and a 15.2% share, its fourth-best result of the season and third among Thursday editions, according to audience data. It gains 1.2 points on its previous outing (14% and 957,000 viewers), though it loses 33,000 viewers, and again clearly leads its slot against the competition. The format, mixing humour, current affairs and an Andalusian lens, says goodbye until 2027 as one of the year's breakout shows.",
        "Telecinco saw the other side of the night. The fifth gala of GH VIP 9 fell to 11.4% and 667,000 viewers, its worst share and least-watched gala to date, after losing 1.1 points on the previous one (12.5% and 705,000). Jorge Javier Vázquez's reality show has now spent four weeks falling from the 15.7% and 942,000 of its premiere, and even the arrival of Blanca Romero, Carlos Lozano, Chiqui and Ivana Icardi failed to stop the slide. Its express block, about 90 minutes long, scored 6.8% and 807,000 viewers. The network ended the day on 9%, below double digits.",
        "On Cuatro, Horizonte (Iker Jiménez and Carmen Porter) beat GH VIP and the first two episodes of Entre tierras with its main block (23:11–01:00), scoring 11.4% and 841,000 viewers, lifted by interviews with Isabel Díaz Ayuso and Jorge Buxadé. Its express edition took 4.7% (550,000), the access 10.1% (1,213,000) and the Ayuso interview 10.4% (1,258,000). Meanwhile El hormiguero, with Luis Fonsi, led the access with 12.6% and 1.5 million viewers — its lowest figure of the week — while La revuelta, with Estopa, drew 1,369,000 (11.9%). Antena 3 won the day with 12.8% and La 1 was second with 12.3%.",
        "Antena 3 also said goodbye to Entre tierras with a marathon of its final three episodes. The first fell to its worst-ever share (6.8% and 540,000), the penultimate rose to 8.6% (375,000) and the finale scored 12.3% (274,000), the season's best share but the least-watched episode in its history; the full season is already on Netflix since Friday the 18th. In the December cumulative after 17 days, Antena 3 leads with 12.4%, followed by La 1 (11.4%), FORTA (8.8%), Telecinco (8.1%) and Cuatro (7.1%). In this zine we draw it with a remote control, a screen and a dog silhouette: because the last Thursday of 2026 was also decided on the sofa.",
      ],
      quote: '"\'El perro andaluz\' closes 2026 on top as \'GH VIP 9\' hits a record low."',
    },
  },
  {
    slug: 'la-carboneria-del-galvan-2027-madrid',
    category: 'festivales',
    motif: 'galvan',
    kanji: '炉',
    date: '2026-12-19',
    sources: [
      {
        title: 'ModoFestival — La Carbonería del Galván 2027 trae a Alice Cooper, Tom Morello, Lynyrd Skynyrd y Die Antwoord a Madrid: cuatro noches en julio',
        url: 'https://modofestival.es/la-carboneria-del-galvan-2027-alice-cooper-tom-morello-lynyrd-skynyrd-die-antwoord-entradas/',
      },
      {
        title: 'El Enano Rabioso — La Carbonería del Galván comienza a dar nombres para 2027',
        url: 'https://www.elenanorabioso.com/2026/12/la-carboneria-del-galvan-comienza-a-dar-nombres-para-2027/',
      },
    ],
    es: {
      title: 'La Carbonería del Galván 2027 trae a Alice Cooper, Tom Morello y Lynyrd Skynyrd a Madrid',
      deck: 'El ciclo madrileño anuncia su segunda edición del 26 de junio al 10 de julio en el Parque Enrique Tierno Galván con cuatro noches confirmadas —Die Antwoord el 1 de julio, Alice Cooper el 2, Tom Morello el 5 y Lynyrd Skynyrd el 10— y entradas ya a la venta por noches, desde 40 hasta 90 euros.',
      body: [
        'La Carbonería del Galván ya tiene los primeros nombres de su segunda edición. El ciclo de conciertos al aire libre del Parque Enrique Tierno Galván (Arganzuela, Madrid) regresará en 2027 con Alice Cooper, Tom Morello, Lynyrd Skynyrd y Die Antwoord como cabezas de cartel, según anunció la organización el viernes 18 de diciembre. La programación se extiende del 26 de junio al 10 de julio, aunque por ahora la agenda oficial solo detalla cuatro noches entre el 1 y el 10 de julio; habrá más nombres en los próximos meses, según las notas recogidas por los medios especializados. La edición de 2026 había combinado el folclore de Rodrigo Cuevas con las rumbas de Gipsy Kings y Kiko Veneno; el primer avance de 2027 mira claramente al rock.',
        'El calendario confirmado reparte un cabeza de cartel por noche: Die Antwoord el jueves 1 de julio a las 21:30, con su sexto disco Zama Zama (2026); Alice Cooper el viernes 2 con Jayler como telonero y hora de inicio a las 20:00; Tom Morello, guitarrista fundador de Rage Against the Machine y Audioslave, el lunes 5 a las 21:30; y Lynyrd Skynyrd, con Johnny Van Zant y Rickey Medlocke, el sábado 10 a las 21:30. Las puertas abren a las 19:00 en las cuatro fechas. No es un festival de varios escenarios ni hay actuaciones solapadas: es un ciclo de conciertos junto al Planetario, en la calle Meneses 4, con metro en Méndez Álvaro, Arganzuela-Planetario y Delicias.',
        'La venta abrió el viernes 18 de diciembre a las 10:00 en la web oficial, con entradas noche a noche y sin abono conjunto. Die Antwoord cuesta 40 euros en general y 60 en Front Stage; Alice Cooper, 65 y 90; Tom Morello, 45 euros solo en general; y Lynyrd Skynyrd, 65 y 90. Ir a las cuatro sale como mínimo 215 euros en general, y las entradas para personas con movilidad reducida cuestan lo mismo que la general. La organización ha avanzado también que habrá oferta gastronómica, zonas de descanso y sesiones de electrónica en las noches del ciclo.',
        'Madrid no tendrá la exclusiva. Lynyrd Skynyrd toca la víspera, el 9 de julio, en el Poble Espanyol de Barcelona dentro de BARTS, que también recibe a Die Antwoord el 3 de julio; Alice Cooper suma fechas el 6 de julio en la plaza de toros de Murcia y el 8 en Starlite Marbella. El primer fin de semana de julio también coincide con Rock Imperium en Cartagena (del 1 al 4) y BBK Legends en Bilbao (2 y 3), así que conviene comparar antes de comprar. En este zine lo dibujamos con una carbonera encendida, un escenario de parque y cuatro tickets: porque la segunda edición de La Carbonería pasa del ecléctico al rock de colmillos.',
      ],
      quote: '«Cuatro noches, cuatro cabezas de cartel y ninguna entrada que sirva para las cuatro: La Carbonería se compra noche a noche.»',
    },
    en: {
      title: 'La Carbonería del Galván 2027 brings Alice Cooper, Tom Morello and Lynyrd Skynyrd to Madrid',
      deck: 'The Madrid concert cycle announces its second edition from June 26 to July 10 at Parque Enrique Tierno Galván with four confirmed nights —Die Antwoord on July 1, Alice Cooper on the 2nd, Tom Morello on the 5th and Lynyrd Skynyrd on the 10th— with per-night tickets on sale now, from €40 to €90.',
      body: [
        "La Carbonería del Galván has its first names for its second edition. The open-air concert cycle at Madrid's Parque Enrique Tierno Galván (Arganzuela) will return in 2027 with Alice Cooper, Tom Morello, Lynyrd Skynyrd and Die Antwoord topping the bill, the organisers announced on Friday, December 18. The programme runs from June 26 to July 10, though the official agenda currently details only four nights between July 1 and 10; more names will follow over the coming months, according to trade press. The 2026 edition had mixed Rodrigo Cuevas's folk with Gipsy Kings and Kiko Veneno's rumba; the first 2027 reveal looks squarely at rock.",
        "The confirmed calendar gives one headliner per night: Die Antwoord on Thursday, July 1 at 21:30, touring sixth album Zama Zama (2026); Alice Cooper on Friday the 2nd with Jayler supporting and a 20:00 start; Tom Morello, founding guitarist of Rage Against the Machine and Audioslave, on Monday the 5th at 21:30; and Lynyrd Skynyrd, led by Johnny Van Zant and Rickey Medlocke, on Saturday the 10th at 21:30. Doors open at 19:00 on all four dates. It is not a multi-stage festival and no sets overlap: it is a concert cycle next to the Planetario, at Calle Meneses 4, with metro at Méndez Álvaro, Arganzuela-Planetario and Delicias.",
        "Sales opened on Friday, December 18 at 10:00 on the official website, with tickets sold night by night and no joint pass. Die Antwoord costs €40 general or €60 Front Stage; Alice Cooper €65/€90; Tom Morello €45 general only; and Lynyrd Skynyrd €65/€90. All four nights come to at least €215 general, and reduced-mobility tickets cost the same as general admission. The organisers have also promised food, rest areas and electronic music sessions across the cycle's nights.",
        "Madrid will not have the exclusivity. Lynyrd Skynyrd play the night before, July 9, at Barcelona's Poble Espanyol within BARTS, which also hosts Die Antwoord on July 3; Alice Cooper adds dates on July 6 at Murcia's bullring and July 8 at Starlite Marbella. The first weekend of July also clashes with Rock Imperium in Cartagena (July 1–4) and BBK Legends in Bilbao (July 2–3), so it pays to compare before buying. In this zine we draw it with a lit charcoal stove, a park stage and four tickets: because La Carbonería's second edition moves from eclectic to fanged rock.",
      ],
      quote: '"Four nights, four headliners and no ticket that covers all four: La Carbonería is bought night by night."',
    },
  },
  {
    slug: 'vive-latino-espana-2027-cartel-bunbury-zaragoza',
    category: 'festivales',
    motif: 'latino',
    kanji: '祭',
    date: '2026-12-18',
    sources: [
      {
        title: 'Vive Latino España — web oficial (festival iberoamericano de cultura musical)',
        url: 'https://vivelatino.es/',
      },
      {
        title: 'Enjoy Zaragoza — Vive Latino Zaragoza 2027, cartel completo con Bunbury, Vetusta Morla, Jorge Drexler y Caifanes',
        url: 'https://www.enjoyzaragoza.es/programacion-vive-latino-zaragoza/',
      },
      {
        title: 'Aragón Musical — Festival Vive Latino Zaragoza 2027: este es el cartel completo y todo lo que debes saber',
        url: 'https://www.aragonmusical.com/2026/12/festival-vive-latino-zaragoza-2026-este-es-el-cartel-completo-y-todo-lo-que-debes-saber/',
      },
    ],
    es: {
      title: "Vive Latino España 2027 anuncia su cartel completo: Bunbury, Vetusta Morla, Caifanes y La Oreja de Van Gogh",
      deck: "El festival vuelve al Espacio Expo de Zaragoza el 3 y 4 de septiembre de 2027 con 32 artistas, el único concierto de Bunbury en España por sus 60 años y abonos a 124 euros más gastos; el reparto por días aún está por anunciar.",
      body: [
        "El Vive Latino España ya tiene cartel para su sexta edición. La organización presentó este jueves 17 de diciembre en Zaragoza los 32 artistas que subirán al Espacio Expo el viernes 3 y el sábado 4 de septiembre de 2027, con Enrique Bunbury, Vetusta Morla, La Oreja de Van Gogh, Caifanes, Jorge Drexler, El Festín de León Benavente, La La Love You y Carlos Ares como cabezas de cartel. El anuncio llega después de que la víspera se confirmara la presencia de Bunbury, que celebrará sus 60 años con solo dos conciertos en 2027 —uno en cada continente— y el único de ellos en España será este.",
        "El cartel completo, en orden alfabético, lo forman Ácido Pantera, Bunbury, Caifanes, Carlos Ares, Carmen Sánchez Viamonte, Cora Yako, Delacueva, Edén Muñoz, El Festín de León Benavente, El Zar, Elefantes, Fobia, Jorge Drexler, Juanjo Bona, La Bien Querida, La Casa Azul, La La Love You, La Oreja de Van Gogh, La Paloma, La Texana, Los Zigarros, Moenia, Natalia Lacunza, Ona Mafalda, Pablo Estallo, Puño Dragón, R de Rumba & Porcel, Shego, Vega, Vetusta Morla, Yago y los Olvidados y Zaharave. La mezcla cruza clásicos del pop-rock español con nombres latinoamericanos como los mexicanos Caifanes, Fobia, Moenia y Edén Muñoz, el uruguayo Jorge Drexler, los argentinos El Zar y Carmen Sánchez Viamonte y los colombianos Ácido Pantera.",
        "La representación aragonesa vuelve a ser amplia: además de Bunbury, estarán Juanjo Bona, R de Rumba & Porcel, Delacueva, Pablo Estallo, Cora Yako, Puño Dragón y Yago y los Olvidados. Los abonos para los dos días ya están a la venta en la web oficial y en Ticketmaster a 124 euros más gastos de gestión, y la organización todavía no ha repartido a los artistas por jornadas ni ha publicado horarios. La sexta edición llega después de la de 2026, en la que el festival reunió a 45.000 asistentes y agotó por primera vez abonos y entradas de día.",
        "El festival nació en Ciudad de México en 1998 y desembarcó en Zaragoza en 2022 como su primera edición fuera de América; desde entonces acumula cerca de 200.000 asistentes y 176 artistas, según los datos de la organización. La cita se mantiene en el primer fin de semana de septiembre y vuelve a competir con el final del verano de festivales. En este zine lo dibujamos con una bandera, un escenario y un 32: porque el cartel ya está cerrado y falta saber qué día toca cada quien.",
      ],
      quote: "«Bunbury, Vetusta Morla, Caifanes y La Oreja de Van Gogh encabezan los 32 nombres del Vive Latino Zaragoza 2027.»",
    },
    en: {
      title: "Vive Latino España 2027 unveils full lineup: Bunbury, Vetusta Morla, Caifanes and La Oreja de Van Gogh",
      deck: "The festival returns to Zaragoza's Espacio Expo on September 3–4, 2027 with 32 artists, Bunbury's only Spanish show for his 60th birthday and two-day passes at €124 plus fees; the day-by-day split is still to be announced.",
      body: [
        "Vive Latino España now has its lineup for the sixth edition. The organisers presented in Zaragoza on Thursday, December 17 the 32 artists who will play Espacio Expo on Friday, September 3 and Saturday, September 4, 2027, led by Enrique Bunbury, Vetusta Morla, La Oreja de Van Gogh, Caifanes, Jorge Drexler, El Festín de León Benavente, La La Love You and Carlos Ares. The announcement follows the confirmation the day before of Bunbury, who will mark his 60th birthday with only two concerts in 2027 —one on each continent— and the only one in Spain will be this one.",
        "The full lineup, in alphabetical order, is Ácido Pantera, Bunbury, Caifanes, Carlos Ares, Carmen Sánchez Viamonte, Cora Yako, Delacueva, Edén Muñoz, El Festín de León Benavente, El Zar, Elefantes, Fobia, Jorge Drexler, Juanjo Bona, La Bien Querida, La Casa Azul, La La Love You, La Oreja de Van Gogh, La Paloma, La Texana, Los Zigarros, Moenia, Natalia Lacunza, Ona Mafalda, Pablo Estallo, Puño Dragón, R de Rumba & Porcel, Shego, Vega, Vetusta Morla, Yago y los Olvidados and Zaharave. The mix crosses Spanish pop-rock classics with Latin American names such as Mexico's Caifanes, Fobia, Moenia and Edén Muñoz, Uruguay's Jorge Drexler, Argentina's El Zar and Carmen Sánchez Viamonte and Colombia's Ácido Pantera.",
        "Aragonese representation is broad again: besides Bunbury, the bill includes Juanjo Bona, R de Rumba & Porcel, Delacueva, Pablo Estallo, Cora Yako, Puño Dragón and Yago y los Olvidados. Two-day passes are already on sale on the official website and via Ticketmaster at €124 plus fees, and the organisers have not yet assigned artists to each day or published set times. The sixth edition follows 2026, when the festival drew 45,000 attendees and sold out both passes and day tickets for the first time.",
        "The festival was born in Mexico City in 1998 and landed in Zaragoza in 2022 as its first edition outside the Americas; since then it has drawn nearly 200,000 attendees and 176 artists, according to the organisers. It stays on the first weekend of September and once again competes with the tail end of the summer festival season. In this zine we draw it with a flag, a stage and a 32: because the lineup is set and all that remains is finding out who plays which day.",
      ],
      quote: '"Bunbury, Vetusta Morla, Caifanes and La Oreja de Van Gogh top the 32 names on the Vive Latino Zaragoza 2027 bill."',
    },
  },
  {
    slug: 'bayona-ataque-a-los-titanes-warner',
    category: 'cine',
    motif: 'titan',
    kanji: '巨',
    date: '2026-12-18',
    sources: [
      {
        title: "Deadline — J.A. Bayona To Direct & Produce Feature Take Of Manga Series 'Attack On Titan' For Warner Bros",
        url: 'https://deadline.com/2026/12/j-a-bayona-attack-on-titan-warner-bros-1237253450/',
      },
      {
        title: "AS / MeriStation — J. A. Bayona dirigirá la película live action de 'Ataque a los Titanes'",
        url: 'https://as.com/meristation/cine/j-a-bayona-dirigira-la-pelicula-live-action-de-ataque-a-los-titanes-f202612-n/',
      },
    ],
    es: {
      title: "J. A. Bayona dirigirá y producirá 'Ataque a los Titanes' para Warner Bros.",
      deck: "El cineasta español, nominado al Oscar por 'La sociedad de la nieve', firma la adaptación live action del manga de Hajime Isayama con guion de Justin Kuritzkes y producción de David Heyman (Harry Potter); todavía sin reparto ni fecha.",
      body: [
        "Warner Bros. ha elegido a Juan Antonio Bayona para dirigir y producir la adaptación cinematográfica en imagen real de 'Ataque a los Titanes' (Shingeki no Kyojin), el manga de Hajime Isayama publicado por Kodansha, según adelantó Deadline en exclusiva este jueves 17 de diciembre. El estudio se ha hecho con los derechos de la obra, un fantasma distópico en el que la humanidad sobrevive encerrada tras murallas gigantes y lucha contra titanes devoradores de hombres, entre corrupción política, guerra y ciclos de odio. No hay fecha de estreno ni reparto anunciados.",
        "El guion corre a cargo de Justin Kuritzkes, responsable de 'Challengers' y 'Queer', que reescribe un primer borrador de Jane Goldman. En la producción, Bayona estará acompañado por su socia habitual Belén Atienza y por David Heyman y Jeffrey Clifford, de Heyday Films, con Masi Oka y Sakiko Yamada; Rob Silva será productor ejecutivo. Heyman viene de la franquicia de Harry Potter, Gravity, Barbie y Paddington, una carta de presentación que apunta a una superproducción de gran escala.",
        "Para Bayona es su primer proyecto tras 'La sociedad de la nieve', la película de Netflix que le dio dos nominaciones al Oscar —mejor película internacional y maquillaje y peluquería— y que ahora se amplía con el documental de tres episodios 'Más allá de la sociedad', estrenado en Netflix este 18 de diciembre. El realizador catalán tiene en su filmografía 'El orfanato', 'Lo imposible', 'Un monstruo viene a verme' y 'Jurassic World: El reino caído', que recaudó 1.300 millones de dólares en todo el mundo.",
        "La adaptación live action ya tuvo dos intentos japoneses en 2015, dirigidos por Shinji Higuchi, y siempre ha dividido a los fans del manga y del anime. El reto de Bayona es mayúsculo: condensar una historia brutal y muy política en un largometraje sin perder la escala ni el horror de los titanes. En este zine lo dibujamos con una muralla, una silueta gigante y una capa verde: porque el manga ya cruzó el charco y ahora toca ver cuánto pesa en Hollywood.",
      ],
      quote: "«Bayona dirigirá y producirá 'Ataque a los Titanes' para Warner Bros., con guion de Justin Kuritzkes.»",
    },
    en: {
      title: "J. A. Bayona to direct and produce 'Attack on Titan' for Warner Bros.",
      deck: "The Spanish filmmaker, Oscar-nominated for 'Society of the Snow', will direct the live-action take on Hajime Isayama's manga from a script by Justin Kuritzkes, with David Heyman (Harry Potter) producing; no cast or release date yet.",
      body: [
        "Warner Bros. has chosen Juan Antonio Bayona to direct and produce the live-action feature adaptation of 'Attack on Titan' (Shingeki no Kyojin), Hajime Isayama's Kodansha-published manga, as Deadline exclusively reported on Thursday, December 17. The studio has optioned the material, a dystopian fantasy in which humanity survives walled in against giant man-eating Titans, amid political corruption, war and cycles of hatred. No release date or cast has been announced.",
        "The screenplay is by Justin Kuritzkes, who wrote 'Challengers' and 'Queer', rewriting a first draft by Jane Goldman. Bayona will produce alongside his longtime partner Belén Atienza and with David Heyman and Jeffrey Clifford of Heyday Films, plus Masi Oka and Sakiko Yamada; Rob Silva will executive produce for Heyday. Heyman's credits include the Harry Potter franchise, Gravity, Barbie and Paddington, a calling card that points to a large-scale blockbuster.",
        "For Bayona it is his first project since 'Society of the Snow', the Netflix film that earned him two Academy Award nominations —best international feature and makeup and hairstyling— and which is now extended by the three-episode documentary 'Beyond the Snow', released on Netflix on December 18. The Catalan director's filmography also includes 'The Orphanage', 'The Impossible', 'A Monster Calls' and 'Jurassic World: Fallen Kingdom', which grossed $1.3 billion worldwide.",
        "The live-action adaptation already had two Japanese attempts in 2015, directed by Shinji Higuchi, and has always divided manga and anime fans. Bayona's challenge is enormous: condensing a brutal, deeply political story into a feature without losing the scale or the horror of the Titans. In this zine we draw it with a wall, a giant silhouette and a green cape: because the manga has already crossed the ocean and now we will see how much weight it carries in Hollywood.",
      ],
      quote: '"Bayona will direct and produce \'Attack on Titan\' for Warner Bros., with a script by Justin Kuritzkes."',
    },
  },
  {
    slug: 'el-gordo-villamanin-movistar-plus',
    category: 'series',
    motif: 'gordo',
    kanji: '宝',
    date: '2026-12-17',
    sources: [
      {
        title: 'El Independiente — «Lo peor que me pasó en la vida fue que me tocase El Gordo»: así es la docuserie sobre el escándalo de las 50 papeletas de Villamanín',
        url: 'https://www.elindependiente.com/series-y-television/2026/12/16/gordo-villamanin-fecha-estreno-donde-ver/',
      },
      {
        title: "LOS40 — Quiénes son los protagonistas de la docuserie de 'El gordo de Villamanín' de Movistar Plus+",
        url: 'https://los40.com/2026/12/16/quienes-son-los-protagonistas-de-la-docuserie-de-el-gordo-de-villamanin-de-movistar-plus/',
      },
      {
        title: 'Cinerama — El Gordo de Villamanín (ficha de la serie)',
        url: 'https://cinerama.es/series/el-gordo-de-villamanin/',
      },
    ],
    es: {
      title: "'El gordo de Villamanín': Movistar Plus+ reconstruye el sorteo que dividió a un pueblo",
      deck: 'La docuserie de Paula Palacios llega este 17 de diciembre: tres episodios de unos 45 minutos sobre las 50 papeletas de más del sorteo de 2025, cuatro millones de euros en el aire y un concierto de Carolina Durante como epílogo.',
      body: [
        'El 22 de diciembre de 2025, el número 79.432 cayó en Villamanín, un municipio de la montaña de León de apenas un millar de habitantes. La Comisión de Fiestas había vendido participaciones para repartir el premio entre los vecinos, como se hace en media España, pero pronto apareció el desfase: se habían comercializado 50 papeletas de más, por valor de cuatro millones de euros. Un talonario que no se entregó en la administración de loterías dejó esas participaciones sin el respaldo de los décimos. La alegría se convirtió en denuncias, culpas cruzadas y un pueblo partido en versiones.',
        'Movistar Plus+ estrena este jueves 17 de diciembre El Gordo de Villamanín, serie documental de tres episodios de unos 45 minutos dirigida por Paula Palacios (Mi hermano Alí, Cartas mojadas), producida por Morada Films en coproducción con Colosé Producciones. La directora llegó al pueblo pocos días después del sorteo y siguió el caso desde dentro, con el testimonio de miembros de la comisión de fiestas, vecinos y testigos directos. No busca solo quién tuvo la culpa: quiere entender las motivaciones y los miedos de quienes se vieron atrapados en un conflicto que llegó a todos los informativos.',
        'La historia tuvo un epílogo inesperado. El 1 de septiembre de 2026, Carolina Durante ofreció un concierto gratuito en Villamanín dentro de los actos de «El Día Gordo», en el campo de fútbol municipal, con apertura de puertas a las 19:00 y actuación a las 21:00. La banda había sido la promesa de la comisión si todo se resolvía, y el documental termina con ese final musical: un pueblo que vuelve a llenarse para celebrar música y no para discutir por dinero. El estreno llega, además, cinco días antes del sorteo de Navidad de 2026.',
        'El caso funciona como radiografía de la España vaciada: unas montañas, un pueblo pequeño, una institución vecinal que de pronto maneja millones y una presión mediática que convierte a los vecinos en personajes. La serie no ofrece una sentencia única, sino varias versiones para que el espectador saque sus conclusiones. En este zine lo dibujamos con una bola del 79.432, un décimo de Villamanín y una fila de casas: porque una lotería también puede partir un pueblo por la mitad.',
      ],
      quote: '«Lo peor que me pasó en la vida fue que me tocase El Gordo.»',
    },
    en: {
      title: "'El Gordo de Villamanín': Movistar Plus+ reconstructs the lottery draw that split a town",
      deck: "Paula Palacios' docuseries arrives on December 17: three episodes of about 45 minutes on the 50 extra tickets from the 2025 draw, four million euros in limbo and a Carolina Durante concert as epilogue.",
      body: [
        'On December 22, 2025, number 79.432 landed in Villamanín, a mountain municipality in León with barely a thousand inhabitants. The festival committee had sold shares to spread the prize among neighbours, as half of Spain does, but a gap soon appeared: 50 extra tickets had been sold, worth four million euros. A booklet never delivered to the lottery office left those shares without backing tickets. The joy turned into accusations, crossed blame and a town split into competing versions.',
        'Movistar Plus+ premieres this Thursday, December 17 El Gordo de Villamanín, a three-episode documentary series of about 45 minutes directed by Paula Palacios (Mi hermano Alí, Cartas mojadas), produced by Morada Films in co-production with Colosé Producciones. The director arrived in town days after the draw and followed the case from inside, with testimony from festival committee members, neighbours and direct witnesses. It does not chase only who was to blame: it wants to understand the motives and fears of those trapped in a conflict that reached every news bulletin.',
        "The story had an unexpected epilogue. On September 1, 2026, Carolina Durante played a free concert in Villamanín as part of the 'El Día Gordo' events, at the municipal football field, with doors at 19:00 and the show at 21:00. The band had been the committee's promise if everything was resolved, and the documentary ends with that musical finale: a town filling up again to celebrate music rather than argue over money. The premiere also lands five days before the 2026 Christmas draw.",
        'The case works as an X-ray of empty Spain: mountains, a small town, a neighbourhood body suddenly handling millions and media pressure that turns residents into characters. The series offers no single verdict, but several versions so viewers can draw their own conclusions. In this zine we draw it with a 79.432 ball, a Villamanín ticket and a row of houses: because a lottery can also split a town in two.',
      ],
      quote: '"The worst thing that ever happened to me was winning El Gordo."',
    },
  },
  {
    slug: 'carolina-durante-al-cielo-con-festival-2027',
    category: 'festivales',
    motif: 'cielo',
    kanji: '天',
    date: '2026-12-17',
    sources: [
      {
        title: 'Corrientes Circulares — Carolina Durante montan su propio festival para presentar su cuarto disco',
        url: 'https://corrientescirculares.es/al-cielo-con-carolina-durante-festival-2027/',
      },
      {
        title: 'LOS40 — Carolina Durante anuncia dos festivales en Madrid y Barcelona: a qué hora y cómo conseguir las entradas',
        url: 'https://los40.com/2026/12/16/carolina-durante-anuncia-dos-festivales-en-madrid-y-barcelona-a-que-hora-y-como-conseguir-las-entradas/',
      },
    ],
    es: {
      title: 'Carolina Durante monta su propio festival: «Al cielo con» en Barcelona y Fuenlabrada',
      deck: 'La banda presentará su cuarto disco en 2027 con dos citas propias: el 22 de mayo en el Parc del Fòrum de Barcelona y el 4 de septiembre en Fuenlabrada, con Las Petunias, Man/Woman/Chainsaw, Triángulo de Amor Bizarro y Akriila. Entradas a la venta hoy a las 12:00.',
      body: [
        'Carolina Durante no se conforma con presentar su cuarto disco con un concierto y una lona grande detrás. La banda madrileña anunció este miércoles 16 de diciembre Al cielo con: Carolina Durante, un festival propio con dos ediciones en 2027: el 22 de mayo en el Parc del Fòrum de Barcelona y el 4 de septiembre en Fuenlabrada (Madrid). Las entradas salen a la venta este jueves 17 de diciembre a las 12:00 en la web oficial del evento, alcieloconcarolinadurante.com, y en Last Tour.',
        'Cada ciudad tendrá su propio cartel, elegido por la banda y aún con nombres por anunciar. En Barcelona estarán Man/Woman/Chainsaw, Las Petunias, Prison Affair y Candelabro; en Fuenlabrada, Akriila, Triángulo de Amor Bizarro, Perfecto Miserable y Gazella. La mezcla lo dice todo: bandas jóvenes de Madrid y Barcelona, post-punk británico, hyperpop chileno y unos Triángulo de Amor Bizarro que llegan después de celebrar veinte años de ruido. No son teloneros: es una selección de su ecosistema.',
        'El disco será el cuarto de Carolina Durante y sucede a Elige tu propia aventura (2024). Todavía no tiene título ni fecha, pero ya conoce tres adelantos: «Al Cielo, Devil May Cry», «Cuesta Arriba Sin Frenos» y «Mi Manera de Vivir». La banda lo explicó en redes: querían presentar el nuevo trabajo rodeados de artistas y bandas a los que admiran y que fueron referentes cuando montaron el grupo.',
        'El movimiento encaja con una tendencia de la escena: el artista que se organiza su propia fiesta en lugar de esperar a que lo programen. Dos días, dos carteles, una banda al frente y una red de amigos como argumento. En un 2027 que ya tiene a Vetusta Morla, Primavera Sound y Resurrection Fest en el calendario, Carolina Durante se guarda dos fechas propias para empezar su nueva etapa. En este zine lo dibujamos con un cielo azul, nubes, banderines y un escenario: porque el cuarto disco empieza por arriba.',
      ],
      quote: '«Dos ciudades, dos carteles y un festival propio: el cuarto disco de Carolina Durante se presenta como una fiesta.»',
    },
    en: {
      title: "Carolina Durante launch their own festival: 'Al cielo con' in Barcelona and Fuenlabrada",
      deck: "The band will present their fourth album in 2027 with two own events: May 22 at Barcelona's Parc del Fòrum and September 4 in Fuenlabrada, with Las Petunias, Man/Woman/Chainsaw, Triángulo de Amor Bizarro and Akriila. Tickets on sale today at noon.",
      body: [
        "Carolina Durante are not settling for presenting their fourth album with a concert and a big banner behind them. The Madrid band announced on Wednesday, December 16 Al cielo con: Carolina Durante, their own festival with two 2027 editions: May 22 at Barcelona's Parc del Fòrum and September 4 in Fuenlabrada (Madrid). Tickets go on sale this Thursday, December 17 at 12:00 on the event's official website, alcieloconcarolinadurante.com, and via Last Tour.",
        'Each city will have its own lineup, chosen by the band and still with names to be announced. Barcelona will host Man/Woman/Chainsaw, Las Petunias, Prison Affair and Candelabro; Fuenlabrada will bring Akriila, Triángulo de Amor Bizarro, Perfecto Miserable and Gazella. The mix says it all: young bands from Madrid and Barcelona, British post-punk, Chilean hyperpop and a Triángulo de Amor Bizarro arriving after celebrating twenty years of noise. They are not support acts: it is a selection from their ecosystem.',
        "The record will be Carolina Durante's fourth and follows Elige tu propia aventura (2024). It has no title or release date yet, but three songs are already out: 'Al Cielo, Devil May Cry', 'Cuesta Arriba Sin Frenos' and 'Mi Manera de Vivir'. The band explained it on social media: they wanted to present the new work surrounded by artists and bands they admire and who were references when they formed the group.",
        'The move fits a scene trend: the artist who organises their own party instead of waiting to be booked. Two days, two lineups, one band up front and a network of friends as the argument. In a 2027 that already has Vetusta Morla, Primavera Sound and Resurrection Fest on the calendar, Carolina Durante are keeping two dates of their own to start their new era. In this zine we draw it with a blue sky, clouds, bunting and a stage: because the fourth album starts up high.',
      ],
      quote: '"Two cities, two lineups and their own festival: Carolina Durante\'s fourth album arrives as a party."',
    },
  },
  {
    slug: 'las-chicas-de-valley-high-netflix',
    category: 'series',
    motif: 'valley',
    kanji: '学',
    date: '2026-12-16',
    sources: [
      {
        title: 'El País — Las chicas de Valley High (ficha de la serie)',
        url: 'https://elpais.com/television/series/las-chicas-de-valley-high/',
      },
      {
        title: 'elDiario.es Vertele — 10 series que llegan esta semana a las plataformas y un llamativo estreno de ficción en abierto en Mediaset',
        url: 'https://www.eldiario.es/vertele/series/10-series-llegan-semana-plataformas-llamativo-estreno-ficcion-abierto-mediaset_1_13734895.html',
      },
      {
        title: 'SensaCine — Las chicas de Valley High (ficha de la serie)',
        url: 'https://www.sensacine.com/series/serie-1000003563/',
      },
      {
        title: 'Netflix — Sunshine Girls (ficha oficial)',
        url: 'https://www.netflix.com/es/title/82010399',
      },
      {
        title: "The Hollywood Reporter — 'Sunshine Girls' Review: Generic Netflix Teen Microdrama",
        url: 'https://www.hollywoodreporter.com/tv/tv-reviews/sunshine-girls-review-netflix-1236776613/',
      },
    ],
    es: {
      title: "'Las chicas de Valley High': Netflix estrena este 15 de diciembre su microdrama adolescente",
      deck: 'Diez episodios de entre 13 y 18 minutos, creados por Rob Fishman y Nuria Anson y protagonizados por Alma Marian, Erin Rose Park e Isabella Fowler: una neoyorquina, una amante de los caballos y una influencer en un instituto de California.',
      body: [
        'Netflix estrenó este martes 15 de diciembre Las chicas de Valley High, titulada Sunshine Girls en inglés, una serie juvenil de diez episodios que sigue a Olivia (Alma Marian), una chica ambiciosa de Nueva York que se muda a Valley Hills, un tranquilo suburbio de California, después del divorcio de sus padres. En el instituto Valley High conoce a Taylor (Isabella Fowler), apasionada de los caballos, y a Riley (Erin Rose Park), una influencer local. Juntas afrontan el primer año de preparatoria entre dramas familiares, primeros besos y comienzos difíciles. La serie está creada por Rob Fishman y Nuria Anson y dirigida por Allex Tarr; el reparto lo completan Dylan Kate, Cal Tolentino, Richard Flippo, Andrew Ozuna y Trevor Van Uden.',
        'El formato es parte de la propuesta: diez capítulos de entre 13 y 18 minutos —el primero dura 18, los demás suelen quedarse en 14—, pensados para un consumo rápido y móvil. Vertele la incluye en la lista de series que llegan esta semana a las plataformas, del 14 al 20 de diciembre, junto a la española Tierra desacostumbrada (Netflix, 17), Quiztopía (Netflix, 17), La isla misteriosa (Disney+, 16), la cuarta temporada de Blue Lights (Movistar Plus+, 16) y el preestreno de CIA en Cuatro (16). Es, de hecho, una de las pocas ficciones juveniles de una semana dominada por estrenos grandes y franquicias.',
        'Las tramas de la temporada pasan por el equipo de debate, la fiebre por los caballos, las fiestas de instituto y el mundo de los influencers: Riley intenta colarse en el circuito de una creadora de contenido llamada Alfie en el episodio cinco, y en el noveno un rodaje en la playa le enseña otra cara del oficio. Netflix la etiqueta como drama adolescente estadounidense de formato corto, con la amistad femenina y el instituto como ejes, y la propia plataforma la clasifica entre lo feel-good, lo juvenil y lo de instituto: ningún capítulo pasa de 18 minutos y la temporada entera se ve como un trimestre partido en diez piezas.',
        'La recepción crítica no ha sido entusiasta. The Hollywood Reporter titula su crítica «un microdrama adolescente genérico de Netflix» y TheWrap la resume como «ficción juvenil derivativa», aunque ambas reconocen que el público adolescente puede encontrar cosas que amar en su ligereza. En una semana de Goya, Oscar y taquillas millonarias, Las chicas de Valley High hace ruido por lo contrario: diez episodios breves, tres amigas y ningún intento de ser una saga. En este zine lo dibujamos con taquillas, un teléfono con corazón y tres chicas: porque el instituto también cabe en quince minutos.',
      ],
      quote: '«Diez episodios de quince minutos: Netflix no busca una saga, busca tu recreo.»',
    },
    en: {
      title: "'Sunshine Girls': Netflix launches its teen microdrama on December 15",
      deck: 'Ten episodes of 13 to 18 minutes, created by Rob Fishman and Nuria Anson and starring Alma Marian, Erin Rose Park and Isabella Fowler: a New Yorker, a horse lover and an influencer at a California high school.',
      body: [
        'Netflix released Las chicas de Valley High —Sunshine Girls in English— on Tuesday, December 15, a ten-episode teen series following Olivia (Alma Marian), a go-getting New York girl who moves to Valley Hills, a quiet California suburb, after her parents\' divorce. At Valley High she meets Taylor (Isabella Fowler), who is devoted to horses, and Riley (Erin Rose Park), a local influencer. Together they face freshman year between family drama, first kisses and difficult starts. The series is created by Rob Fishman and Nuria Anson and directed by Allex Tarr; the cast also includes Dylan Kate, Cal Tolentino, Richard Flippo, Andrew Ozuna and Trevor Van Uden.',
        'The format is part of the pitch: ten episodes running 13 to 18 minutes —the first runs 18, the rest mostly settle around 14—, built for quick, phone-friendly viewing. Vertele lists it among the series arriving this week on platforms, December 14–20, alongside the Spanish Unaccustomed Earth (Netflix, 17), Quiztopía (Netflix, 17), The Mysterious Island (Disney+, 16), season four of Blue Lights (Movistar Plus+, 16) and the CIA preview on Cuatro (16). It is, in fact, one of the few teen fictions in a week dominated by big launches and franchises.',
        'The season\'s stories run through the debate team, horse fever, high-school parties and influencer culture: Riley angles for an invite to meet creator Alfie in episode five, and in episode nine a beach shoot shows her another side of the job. Netflix tags it as a US short-form teen drama, with female friendship and school as its axes, and the platform itself files it under feel-good, youth and high school: no episode runs past 18 minutes and the whole season plays like one long school term cut into ten pieces.',
        'Critical reception has been lukewarm. The Hollywood Reporter calls it a \'generic Netflix teen microdrama\' and TheWrap sums it up as \'derivative YA fluff\', though both concede that teen audiences may find plenty to love in its lightness. In a week of Goya, Oscar and million-dollar box office, Las chicas de Valley High makes noise for the opposite reason: ten short episodes, three friends and no ambition to be a saga. In this zine we draw it with lockers, a phone with a heart and three girls: because high school also fits in fifteen minutes.',
      ],
      quote: '"Ten fifteen-minute episodes: Netflix isn\'t chasing a saga, it\'s chasing your lunch break."',
    },
  },
  {
    slug: 'cia-spin-off-fbi-cuatro-energy',
    category: 'tv',
    motif: 'cia',
    kanji: '密',
    date: '2026-12-16',
    sources: [
      {
        title: "FormulaTV — Cuatro preestrena 'CIA', el spin-off de 'FBI' con Tom Ellis, antes de trasladarla a Energy",
        url: 'https://www.formulatv.com/noticias/cuatro-preestrena-cia-spin-off-fbi-tom-ellis-138979/',
      },
      {
        title: 'elDiario.es Vertele — 10 series que llegan esta semana a las plataformas y un llamativo estreno de ficción en abierto en Mediaset',
        url: 'https://www.eldiario.es/vertele/series/10-series-llegan-semana-plataformas-llamativo-estreno-ficcion-abierto-mediaset_1_13734895.html',
      },
      {
        title: "El Periódico — Cuatro preestrena este miércoles 'CIA', el esperado spin-off de 'FBI' antes de...",
        url: 'https://www.elperiodico.com/es/tele/yotele/20261214/cuatro-preestrena-miercoles-cia-esperado-spin-off-fbi-137479751',
      },
      {
        title: "Mediaset — Cuatro preestrena 'CIA', spin-off de la serie 'FBI' protagonizado por Tom Ellis",
        url: 'https://www.mediaset.es/comunicacion/television/cuatro/20261214/cuatro-preestrena-cia-serie-protagonizada-tom-ellis_18_020942832.html',
      },
    ],
    es: {
      title: "'CIA': el spin-off de 'FBI' con Tom Ellis se estrena esta noche en Cuatro antes de pasar a Energy",
      deck: 'Mediaset preestrena este miércoles 16 a las 23:00 los dos primeros capítulos de la ficción de Dick Wolf, con Tom Ellis (Lucifer) y Nick Gehlfuss (Chicago Med) como dos agentes incompatibles; la emisión semanal arranca en Energy el 23 de diciembre a las 22:45.',
      body: [
        'Cuatro emite este miércoles 16 de diciembre a partir de las 23:00 los dos primeros episodios de CIA, el último spin-off de FBI creado por Dick Wolf y David Hudgins. La serie llega a Mediaset España como preestreno antes de instalarse en Energy, donde su emisión semanal arrancará el miércoles 23 de diciembre a las 22:45. Tom Ellis —Lucifer— interpreta a Colin Glass, agente de la CIA, y Nick Gehlfuss —el doctor Will Halstead en Chicago Med— a Bill Goodman, veterano del FBI. Completan el reparto Natalee Linez y Necar Zadegan, y Jeremy Sisto recupera a Jubal Valentine, de FBI, en varios capítulos de la primera temporada.',
        'El arranque marca la diferencia entre los dos protagonistas: Glass no tiene reparos en saltarse las normas y Goodman se ciñe al reglamento. Trabajan juntos desde las oficinas de la CIA en Nueva York para investigar amenazas en suelo estadounidense. El primer caso es el robo a plena luz del día de un arma ultrasecreta a un contratista de defensa; en el segundo episodio, que Cuatro emite la misma noche, recurren a un oficial de inteligencia extranjero que pretende desertar para localizar a un contrabandista interceptado en la frontera del estado de Nueva York con una carga sin identificar.',
        'España la recibe con la segunda temporada ya en marcha en Estados Unidos. CBS estrenó CIA el 23 de febrero de 2026 y anunció su renovación apenas un mes después; el primer capítulo reunió a 8,4 millones de espectadores en sus primeros siete días entre televisión y streaming, según FormulaTV. La cadena amplió de doce a 22 los episodios previstos de la segunda temporada, que arrancó el 5 de octubre. La serie suma ya dos temporadas y 34 capítulos en su ficha estadounidense.',
        'Mediaset usa Cuatro como escaparate y deja la continuidad en Energy, el canal temático, una estrategia habitual para probar ficción internacional en abierto. Vertele la destaca como el estreno de ficción en abierto más llamativo de la semana, en una parrilla del miércoles 16 que también incluye La isla misteriosa en Disney+ y la cuarta temporada de Blue Lights en Movistar Plus+. CIA no busca reinventar el procedimental: busca una pareja con química y un caso por episodio. En este zine lo dibujamos con una carpeta, una lupa y dos tarjetas de agente: porque el agente de la CIA también tiene que rellenar informes.',
      ],
      quote: '«Dos agentes, un caso por episodio y una carpeta por abrir: el procedimental de siempre, ahora en abierto.»',
    },
    en: {
      title: "'CIA': the FBI spin-off with Tom Ellis premieres tonight on Cuatro before moving to Energy",
      deck: "Mediaset previews the first two episodes of Dick Wolf's series this Wednesday the 16th at 23:00, with Tom Ellis (Lucifer) and Nick Gehlfuss (Chicago Med) as incompatible agents; the weekly run starts on Energy on December 23 at 22:45.",
      body: [
        'Cuatro airs the first two episodes of CIA, the latest FBI spin-off from Dick Wolf and David Hudgins, this Wednesday, December 16 from 23:00. The series arrives on Mediaset España as a preview before settling on Energy, where its weekly run begins on Wednesday, December 23 at 22:45. Tom Ellis —Lucifer— plays CIA agent Colin Glass and Nick Gehlfuss —Dr. Will Halstead in Chicago Med— plays FBI veteran Bill Goodman. The cast also includes Natalee Linez and Necar Zadegan, with Jeremy Sisto reprising his FBI role as Jubal Valentine across several first-season episodes.',
        'The opening sets the two leads apart: Glass has no problem bending the rules, while Goodman sticks to the book. They work together from the CIA\'s New York offices to investigate threats on US soil. The first case is the daylight theft of an ultra-secret weapon from a defence contractor; in the second episode, airing the same night on Cuatro, they turn to a foreign intelligence officer who wants to defect in order to track down a smuggler intercepted on the New York state border with an unidentified cargo.',
        'Spain gets it with the second season already under way in the US. CBS premiered CIA on February 23, 2026, and announced its renewal barely a month later; the first episode drew 8.4 million viewers over its first seven days across television and streaming, according to FormulaTV. The network expanded the second season from twelve to 22 planned episodes; it launched on October 5. The show\'s US listing already counts two seasons and 34 episodes.',
        'Mediaset uses Cuatro as a showcase and leaves continuity to Energy, its thematic channel, a familiar way of testing international fiction on free-to-air. Vertele highlights it as the week\'s most notable free-to-air fiction launch, on a Wednesday the 16th schedule that also includes The Mysterious Island on Disney+ and season four of Blue Lights on Movistar Plus+. CIA is not trying to reinvent the procedural: it wants a pair with chemistry and one case per episode. In this zine we draw it with a folder, a magnifier and two agent badges: because the CIA agent still has paperwork to file.',
      ],
      quote: '"Two agents, one case per episode and a folder left to open: the same old procedural, now free-to-air."',
    },
  },
  {
    slug: 'dunesday-vengadores-doomsday-dune-parte-tres',
    category: 'cine',
    motif: 'dunes',
    kanji: '砂',
    date: '2026-12-29',
    sources: [
      {
        title: 'Abandomoviez — “Vengadores: Doomsday” bate el récord de estreno en España con más de 3,4 millones en un día',
        url: 'https://www.abandomoviez.net/noticia.php?film=47991',
      },
      {
        title: "Deadline — 'Avengers: Doomsday' Conquers All-Time Preview Record With $72M+ U.S.; 'Dune 3' Rises To $19M+",
        url: 'https://deadline.com/2026/12/box-office-avengers-doomsday-dune-3-1237254065/',
      },
      {
        title: 'Disney España — Vengadores: Doomsday se estrena este jueves 17 de diciembre solo en cines',
        url: 'https://prensa.disney.es/noticias/vengadores:doomsdayseestrenaestejueves17dediciembresoloencines',
      },
      {
        title: "El Informador — 'Avengers Doomsday' y 'Dune 3' rompen récord en taquilla antes de su estreno",
        url: 'https://www.informador.mx/entretenimiento/avengers-doomsday-y-dune-3-rompen-record-en-taquilla-antes-de-su-estreno-20261214-0136.html',
      },
      {
        title: "El País — 'Vengadores: Doomsday' contra 'Dune: parte 3' y otros esperados estrenos de cine en diciembre",
        url: 'https://elpais.com/cultura/cine/2026-12-04/vengadores-doomsday-contra-dune-parte-3-y-otros-esperados-estrenos-de-cine-en-diciembre.html',
      },
      {
        title: 'Diario Qué! — Vengadores: Doomsday roza las 375.000 entradas vendidas en preventa en España',
        url: 'https://www.que.es/2026/12/12/vengadores-doomsday-preventa-entradas-2/',
      },
      {
        title: "Espinof — Las entradas para ver 'Vengadores Doomsday' y 'Dune 3' serán más caras que las del resto de películas",
        url: 'https://www.espinof.com/estrenos/entradas-para-ver-vengadores-doomsday-dune-3-seran-caras-que-resto-peliculas-precios-dinamicos-llegan-a-cines-estados-unidos',
      },
      {
        title: "eCartelera — 'Vengadores: Doomsday' recibe reacciones mixtas en las primeras impresiones de la crítica",
        url: 'https://www.ecartelera.com/noticias/vengadores-doomsday-reacciones-mixtas-primeras-impresiones-84159/',
      },
      {
        title: "Swissinfo / EFE — 'Avengers: Doomsday' llega a China antes que a EE. UU. y anima su debilitada taquilla",
        url: 'https://www.swissinfo.ch/spa/%27avengers%3A-doomsday%27-llega-a-china-antes-que-a-ee.uu.-y-anima-su-debilidada-taquilla/92549617',
      },
      {
        title: "Bloomberg Línea — 'Avengers: Doomsday' y 'Dune 3' superan US$100 millones en preventas y rompen récord en AMC",
        url: 'https://www.bloomberglinea.com/estilo-de-vida/avengers-doomsday-y-dune-3-superan-us100-millones-en-preventas-y-rompen-record-en-amc/',
      },
      {
        title: "El Universo — 'Avengers: Doomsday' supera los 100 millones de dólares, pero recibe malas críticas",
        url: 'https://www.eluniverso.com/entretenimiento/cine-y-television/avengers-doomsday-supera-los-100-millones-de-dolares-pero-recibe-malas-criticas-nota/',
      },
      {
        title: "Swissinfo / EFE — 'Vengadores: Doomsday', récord de taquilla en EE.UU y Canadá con 75 millones de dólares",
        url: 'https://www.swissinfo.ch/spa/%27vengadores%3A-doomsday%27%2C-r%C3%A9cord-de-taquilla-en-ee.uu-y-canad%C3%A1-con-75-millones-de-d%C3%B3lares/92569827',
      },
      {
        title: "ActualTV — 'Vengadores: Doomsday' logra un 85% de aprobación del público frente al 42% de la crítica",
        url: 'https://actualtv.es/vengadores-doomsday-rotten-tomatoes-critica-publico/',
      },
      {
        title: "Infobae / EFE — Productoras y distribuidoras rechazan que 'Vengadores' y 'Dune 3' acaparen la cartelera",
        url: 'https://www.infobae.com/espana/agencias/2026/12/18/productoras-y-distribuidoras-rechazan-que-vengadores-y-dune-3-acaparen-la-cartelera/',
      },
      {
        title: "Merca2 — Los cines de España se abrazan al doble estreno de 'Avengers' y 'Dune 3' para batir su récord de taquilla",
        url: 'https://www.merca2.es/2026/12/18/avengers-dune-cine-taquilla-2580537/',
      },
      {
        title: 'IGN España — Vengadores: Doomsday arrasa en los cines y supera los 1.000 millones de dólares en menos de una semana',
        url: 'https://es.ign.com/avengers-the-kang-dynasty/236801/vengadores-doomsday-arrasa-en-los-cines-y-supera-los-1000-millones-de-dolares-en-menos-de-una-semana',
      },
      {
        title: 'No Solo Cine — Top 10 de la taquilla española del fin de semana 25-27 de diciembre de 2026: Doomsday repite número 1 con 3.868.646 € y 21.088.007 € acumulados',
        url: 'https://www.nosolocine.net/top-10-de-la-taquilla-espanola-de-cines-del-pasado-fin-de-semana-25-27-de-diciembre-de-2026/',
      },
      {
        title: "Audiovisual451 — 'Vengadores: Doomsday' supera los 21 millones de euros en España desde el 17 de diciembre",
        url: 'https://www.audiovisual451.com/vengadores-doomsday-supera-los-21-millones-de-euros-en-espana-desde-el-17-de-diciembre/',
      },
      {
        title: 'eCartelera — Taquilla EE.UU., 25–27 dic: Vengadores: Doomsday, n.º 1 con 117,86 M$ en 4.020 cines',
        url: 'https://www.ecartelera.com/taquilla/estados-unidos/2026/25-27-diciembre/',
      },
    ],
    es: {
      title: "'Dunesday': Vengadores: Doomsday rompe récords con 101,3 M$ en su primer día y Dune: Parte Tres ya está en salas",
      deck: "Doomsday superó los 101,3 millones de dólares en su primer día internacional —39,1 en China— y batió el récord de preestrenos en EE. UU. y Canadá con 75 millones; en España abrió con 3,4 millones de euros en 362 cines, Dune: Parte Tres llegó el viernes a 351 y las asociaciones de productores denuncian el «bloqueo de pantallas». El martes 23, Disney confirmó que la película ya ha pasado los 1.000 millones de dólares en todo el mundo en seis días, y el domingo 27 sumó su segundo fin de semana seguido como número 1 en España: 3.868.646 € y 21.088.007 € acumulados.",
      body: [
        "'Dunesday' ya tiene fechas en España. Vengadores: Doomsday, la nueva película de Anthony y Joe Russo, llega a las salas españolas el jueves 17 de diciembre, un día antes que en Estados Unidos, y Dune: Parte Tres, el cierre de la trilogía de Denis Villeneuve, hace lo propio el viernes 18. El choque de calendario, bautizado por las redes a partir de una broma entre Robert Downey Jr. y Timothée Chalamet, recuerda al 'Barbenheimer' de 2023: dos películas gigantes compitiendo por las mismas pantallas y el mismo fin de semana navideño. La premiere de Doomsday en Los Ángeles, el martes 15, dejó reacciones divididas: Variety habló de «el blockbuster con el que todo fan de los superhéroes haya soñado» y Wired se declaró «decepcionado» por una trama demasiado compleja; el único consenso es que exige conocer buena parte del universo Marvel y que el primer acto es lo mejor. El miércoles 16 la película llegó a China dos días antes que a Estados Unidos.",
        "Los números de la preventa alimentan la expectativa. Disney informó el 15 de diciembre de que Vengadores: Doomsday superaba ya las 600.000 entradas vendidas en España a menos de 48 horas del estreno, frente a las 375.000 de cinco días antes: arrancó con 90.000 en las primeras 48 horas —récord para un lanzamiento del estudio en el país—. El jueves 17 la película se estrenó en 2.200 salas de 362 cines españoles, con 334 salas Infinity Vision, 130 en 3D, 14 en 4DX, 11 en CINITY y 8 en ScreenX. La premiere mundial en el Intuit Dome de Los Ángeles iluminó el recinto de verde y Disney+ la emitió en directo; en Madrid, cerca de 500 fans se reunieron en el Invernadero de Las Ventas para un adelanto exclusivo. Bloomberg Línea cifra en más de 100 millones de dólares las preventas conjuntas de Doomsday y Dune 3 y habla de récord en AMC. En China, EFE recoge que la película superó los 300 millones de yuanes (unos 45 millones de dólares) en venta anticipada; Maoyan registraba a primera hora del miércoles unos 175 millones de yuanes (26 millones de dólares) en entradas para el día, el 99% de la recaudación y tres cuartas partes de las sesiones. El estreno rompió una racha de 68 días sin alcanzar los 100 millones de yuanes diarios, aunque Dengta prevé unos 2.400 millones de yuanes (358 millones de dólares) frente a los 633 millones que Endgame hizo en el país. La cinta reúne a Downey Jr. como Doctor Doom, Chris Evans, Chris Hemsworth, Pedro Pascal, Vanessa Kirby, Anthony Mackie, Florence Pugh, Tom Hiddleston, Ian McKellen y Patrick Stewart, y funciona como antesala de Vengadores: Secret Wars, prevista para diciembre de 2027.",
        "El segundo asalto confirma el liderazgo y baja el ritmo. Entre el 25 y el 27 de diciembre, Vengadores: Doomsday volvió a ser número 1 en España con 3.868.646 euros —un 59% menos que en su estreno—, 1.758 euros de media por pantalla y 11.345 por complejo, y 21.088.007 euros acumulados desde el jueves 17, según los datos provisionales de No Solo Cine que confirma Audiovisual451; Dune: Parte Tres cedió una posición pero cayó solo un 33% y suma 5.996.677 euros en sus primeros diez días. El patrón es global: en Estados Unidos y Canadá la película de los Russo encadenó su segundo fin de semana en cabeza con 117,86 millones de dólares en 4.020 cines, por delante de los 56,00 millones del estreno de 'Jumanji: Mundo abierto' (3.757 salas) y de los 39,30 de 'Dune 3' (3.602 salas), según eCartelera. Antes de ese segundo finde había pasado de todo: 101,3 millones de dólares en su primer día internacional —39,1 en China, 15,4 en Reino Unido—, récord histórico de preestrenos en Norteamérica con 75 millones y una crítica partida (42% de aprobación en Rotten Tomatoes frente al 85% del público verificado, con más de 5.000 votos). El martes 23 Disney anunció que la cinta superaba los 1.000 millones de dólares mundiales en seis días —sexta de 2026 en lograrlo y cuarta más taquillera del año, según IGN—, mientras las salas españolas acumulaban 336 millones de euros a 21 del récord de 2017 y ADICINE, AECINE, DIBOOS, PATE, PROA y FEPIA denunciaban el «cierre virtual de la cartelera» por los 16 y 19 pases diarios de una misma producción. Los hermanos Russo agradecieron al público haber superado «un listón muy alto» y Kevin Feige felicitó a 'Dune: Parte Tres' por el fin de semana récord que ambas compartieron.",
        "También hay una historia de precios. Un informe de Bloomberg recogido por Espinof señala que las cadenas estadounidenses están probando tarifas dinámicas: de media, las entradas de ambas películas cuestan un dólar más que el resto, con un promedio de 14,70 dólares para Doomsday y 13,54 para Dune; en salas premium, Dune alcanza los 20,46 dólares por su exclusividad en IMAX y Marvel se queda en 19,24 con su formato Infinity Vision. En España, Cinesa ya probó un sistema de precios por butaca que recibió un rechazo rotundo. En este zine lo dibujamos con arena, un sol gigante, una chapa de héroe y dos fechas: porque el último pulso de la taquilla de 2026 se juega entre el 17 y el 18 de diciembre.",
      ],
      quote: '«Vengadores abre el 17, Dune cierra el 18: el Dunesday rompe récords en taquilla, pero la crítica no se ha puesto de acuerdo con el público.»',
    },
    en: {
      title: "'Dunesday': Avengers: Doomsday breaks records with $101.3M on day one and Dune: Part Three is now in cinemas",
      deck: "Doomsday topped $101.3 million on its first international day — $39.1m of it in China — and set a US and Canada preview record with $75 million; in Spain it opened with €3.4 million across 362 cinemas while Dune: Part Three arrived Friday in 351, as producers' associations denounced a 'screen blockade'. On Tuesday the 23rd, Disney confirmed the film had passed $1 billion worldwide in six days, and on Sunday the 27th it claimed a second straight number one weekend in Spain: €3,868,646 and €21,088,007 to date.",
      body: [
        "'Dunesday' now has dates in Spain. Avengers: Doomsday, the new film from Anthony and Joe Russo, reaches Spanish theatres on Thursday, December 17, one day before the US, and Dune: Part Three, the finale of Denis Villeneuve's trilogy, follows on Friday the 18th. The calendar collision, named online after a joke between Robert Downey Jr. and Timothée Chalamet, echoes 2023's 'Barbenheimer': two giant films fighting for the same screens on the same Christmas weekend. The Los Angeles premiere on Tuesday the 15th brought divided reactions: Variety called it 'the blockbuster every superhero fan has dreamed of' while Wired admitted it was 'disappointed' by an overcomplicated plot; the only consensus is that it demands knowledge of much of the Marvel universe and that the first act is the best. On Wednesday the 16th, the film opened in China, two days before the US.",
        "Presale numbers are fuelling the hype. On December 15 Disney reported that Avengers: Doomsday has already sold more than 600,000 tickets in Spain less than 48 hours before release, up from 375,000 five days earlier: it opened with 90,000 in the first 48 hours —a record for the studio in the country. On Thursday the 17th the film opened on 2,200 screens across 362 Spanish cinemas, including 334 Infinity Vision rooms, 130 in 3D, 14 in 4DX, 11 in CINITY and 8 in ScreenX. The world premiere at Los Angeles' Intuit Dome lit the venue green and Disney+ streamed it live; in Madrid, nearly 500 fans gathered at Las Ventas for an exclusive preview. Bloomberg Línea puts combined presales for Doomsday and Dune 3 above $100 million and reports a record at AMC. In China, EFE reports the film topped 300 million yuan (about $45 million) in advance sales; Maoyan logged some 175 million yuan ($26 million) in tickets for Wednesday early in the day, 99% of box-office takings and three quarters of scheduled screenings. The launch ended a 68-day streak without a 100-million-yuan day, though Dengta forecasts around 2.4 billion yuan ($358 million) against the $633 million Endgame made in the country. The film brings together Downey Jr. as Doctor Doom, Chris Evans, Chris Hemsworth, Pedro Pascal, Vanessa Kirby, Anthony Mackie, Florence Pugh, Tom Hiddleston, Ian McKellen and Patrick Stewart, and serves as the run-up to Avengers: Secret Wars, due in December 2027.",
        "The second round confirms the lead and slows the pace. Between December 25 and 27, Avengers: Doomsday was number one in Spain again with €3,868,646 — 59% below its opening — at €1,758 per screen and €11,345 per complex, bringing its running total to €21,088,007 since Thursday the 17th, per No Solo Cine's provisional figures as confirmed by Audiovisual451; Dune: Part Three slipped one place but dropped only 33%, standing at €5,996,677 in its first ten days. The pattern is global: in the US and Canada the Russos' film strung together a second weekend on top with $117.86 million from 4,020 theatres, ahead of 'Jumanji: Open World's' $56.00 million debut (3,757 rooms) and 'Dune 3's' $39.30 million (3,602 rooms), per eCartelera. Plenty had happened before that second weekend: $101.3 million on its first international day ($39.1m in China, $15.4m in the UK), an all-time North American preview record at $75 million, and critics still split (42% approval on Rotten Tomatoes against 85% from verified audiences with more than 5,000 votes). On Tuesday the 23rd Disney announced the film had passed $1 billion worldwide in six days — the sixth 2026 release to do it and already the year's fourth highest-grossing, per IGN — while Spanish cinemas had banked €336 million, €21m short of the 2017 record, and associations ADICINE, AECINE, DIBOOS, PATE, PROA and FEPIA denounced a 'virtual shutdown of the bill' caused by 16 to 19 daily screenings of a single production. Anthony and Joe Russo thanked audiences for clearing 'a very high bar' and Kevin Feige congratulated 'Dune: Part Three' on the record weekend the two films shared.",
        "There is also a pricing story. A Bloomberg report covered by Espinof notes that US chains are testing dynamic rates: on average, tickets for both films cost one dollar more than the rest, averaging $14.70 for Doomsday and $13.54 for Dune; in premium rooms, Dune reaches $20.46 thanks to its IMAX exclusivity while Marvel sits at $19.24 with its Infinity Vision format. In Spain, Cinesa already tried seat-based pricing and drew a flat rejection. In this zine we draw it with sand, a giant sun, a hero badge and two dates: because 2026's last box-office fight happens between December 17 and 18.",
      ],
      quote: '"Avengers opens on the 17th, Dune closes on the 18th: Dunesday breaks box-office records, but critics and audiences disagree."',
    },
  },
  {
    slug: 'tierra-desacostumbrada-netflix-jhumpa-lahiri',
    category: 'series',
    motif: 'tierra',
    kanji: '土',
    date: '2026-12-15',
    sources: [
      {
        title: 'Cinerama — Tierra desacostumbrada: reparto, temporadas y dónde ver la serie',
        url: 'https://cinerama.es/series/tierra-desacostumbrada/',
      },
      {
        title: 'Cinco Días — Estos son los estrenos para la semana del 14 de diciembre en Netflix, Prime Video y más…',
        url: 'https://cincodias.elpais.com/smartlife/smart-tv/2026-12-14/estrenos-semana-14-diciembre-plataformas.html',
      },
      {
        title: 'El País — Tierra desacostumbrada (ficha de la serie)',
        url: 'https://elpais.com/television/series/tierra-desacostumbrada/',
      },
    ],
    es: {
      title: "'Tierra desacostumbrada': Netflix lleva a Jhumpa Lahiri a la pantalla con Freida Pinto",
      deck: "La serie de ocho episodios, creada por Madhuri Shekar y dirigida por Ritesh Batra, llega el 17 de diciembre: una madre bengalí vuelve a Cambridge y reabre las grietas de varias generaciones de inmigrantes.",
      body: [
        "Netflix estrena el próximo jueves 17 de diciembre Tierra desacostumbrada (Unaccustomed Earth), la adaptación en ocho episodios del libro de relatos que Jhumpa Lahiri publicó en 2008. La ficción está creada por Madhuri Shekar, dirigida por Ritesh Batra —responsable de The Lunchbox— y protagonizada por Freida Pinto, que también ejerce como productora ejecutiva. El reparto lo completan Siddharth, Sarayu Blue, Indraneil Sengupta, Parveen Kaur, Justin Bartha y Jayant Kripalani, con John Wells entre los productores.",
        "La historia arranca con una crisis sanitaria que obliga a Parul, una madre volcada en su familia, a regresar con los suyos a Estados Unidos. De vuelta en la comunidad bengalí de Cambridge, en Massachusetts, la llegada de Amit despierta en ella deseos que llevaba mucho tiempo guardando y que acaban sacudiendo a su familia y a todo su entorno. Es un relato que cruza varias generaciones de inmigrantes indios y que mantiene el tono íntimo y doméstico de la prosa de Lahiri, donde las distancias familiares pesan tanto como las geográficas.",
        "La serie aterriza en una semana de diciembre cargada de plataformas: Cinco Días la incluye entre los estrenos del 14 al 20, junto a la película Dulce destino (Netflix, 16 de diciembre), la segunda temporada de La jaula y Quiztopía (16 y 17 de diciembre), la llegada de las cuatro películas de Los juegos del hambre a HBO Max el 15 y la cuarta temporada de Blue Lights en Movistar Plus+ el 16. En ese catálogo, la adaptación de Lahiri ocupa un lugar distinto: no busca el evento, sino la historia de personajes.",
        "Que una serie sobre la diáspora india, con reparto y equipo integrados por varias generaciones de intérpretes, se estrene en plena temporada de Harry Potter, Dune y Vengadores dice mucho de cómo se reparte hoy el público. Tierra desacostumbrada no necesita un despliegue de marketing enorme: le basta el nombre de Lahiri, el oficio de Batra y la presencia de Freida Pinto. En este zine la dibujamos con dos casas, un avión y una taza de té: porque volver a casa también puede ser una forma de partir.",
      ],
      quote: '«Volver a casa no es cerrar un capítulo: es descubrir que seguía abierto.»',
    },
    en: {
      title: "'Unaccustomed Earth': Netflix brings Jhumpa Lahiri to the screen with Freida Pinto",
      deck: "The eight-episode series, created by Madhuri Shekar and directed by Ritesh Batra, arrives on December 17: a Bengali mother returns to Cambridge and reopens the fault lines across generations of immigrants.",
      body: [
        "Netflix premieres on Thursday, December 17 Unaccustomed Earth (Tierra desacostumbrada), an eight-episode adaptation of the short-story collection Jhumpa Lahiri published in 2008. The series is created by Madhuri Shekar, directed by Ritesh Batra —the filmmaker behind The Lunchbox— and stars Freida Pinto, who also serves as executive producer. The cast is completed by Siddharth, Sarayu Blue, Indraneil Sengupta, Parveen Kaur, Justin Bartha and Jayant Kripalani, with John Wells among the producers.",
        "The story begins when a health crisis forces Parul, a mother devoted to her family, to return with her own to the United States. Back in the Bengali community of Cambridge, Massachusetts, the arrival of Amit awakens long-buried desires that end up shaking her family and their whole circle. It is a tale that crosses several generations of Indian immigrants and keeps the intimate, domestic tone of Lahiri's prose, where family distances weigh as much as geographical ones.",
        "The series lands in a busy December week for platforms: Cinco Días lists it among the releases of December 14–20, alongside the film Dulce destino (Netflix, December 16), season two of La jaula and Quiztopía (December 16 and 17), all four Hunger Games films arriving on HBO Max on the 15th and season four of Blue Lights on Movistar Plus+ on the 16th. In that catalogue, the Lahiri adaptation occupies a different place: it is not chasing an event, but a character story.",
        "That a series about the Indian diaspora, with a cast and crew spanning several generations, opens in the middle of Harry Potter, Dune and Avengers season says a lot about how audiences are divided today. Unaccustomed Earth does not need a huge marketing push: Lahiri's name, Batra's craft and Freida Pinto's presence are enough. In this zine we draw it with two houses, a plane and a cup of tea: because coming home can also be a way of leaving.",
      ],
      quote: '"Coming home is not closing a chapter: it is discovering that it was still open."',
    },
  },
  {
    slug: 'cine-2026-record-1134-estrenos-hechizo',
    category: 'cine',
    motif: 'taquilla',
    kanji: '興',
    date: '2026-12-14',
    sources: [
      {
        title: 'No Solo Cine — Top 10 de la taquilla española de cines de ayer (sábado, 12 de diciembre de 2026)',
        url: 'https://www.nosolocine.net/top-10-de-la-taquilla-espanola-de-cines-de-ayer-sabado-12-de-diciembre-de-2026/',
      },
      {
        title: 'No Solo Cine — 27 estrenos esta semana en los cines españoles (7-13 de diciembre). En lo que llevamos de 2026 son ya 1.134, récord absoluto',
        url: 'https://www.nosolocine.net/27-estrenos-esta-semana-en-los-cines-espanoles-7-13-de-diciembre-en-lo-que-llevamos-de-2026-son-ya-1-134-record-absoluto/',
      },
      {
        title: 'eCartelera — Taquilla de cine en España: fin de semana del 4 al 6 de diciembre de 2026',
        url: 'https://www.ecartelera.com/taquilla/espana/',
      },
    ],
    es: {
      title: "1.134 estrenos en 2026, récord absoluto: 'Hechizo' destrona a Los Juegos del Hambre en un sábado flojo",
      deck: "La animación 'Hechizo: Bienvenidos a Hexe' se puso el sábado 12 de diciembre al frente de una taquilla española de venta floja, mientras el año alcanza los 1.134 estrenos —récord histórico— y la próxima semana espera el doble golpe de 'Vengadores: Doomsday' y 'Dune 3'.",
      body: [
        "El sábado 12 de diciembre, 'Hechizo: Bienvenidos a Hexe' arrebató la primera plaza a 'Los Juegos del Hambre: Amanecer en la cosecha' en una jornada de venta floja en los cines españoles, según el top 10 diario. La cinta de animación, estrenada el 27 de noviembre, aprovechó el fin de semana de compras navideñas para escalar hasta lo más alto, mientras la adaptación de Suzanne Collins, que llevaba tres fines de semana liderando, cedía a la segunda posición. El tercer puesto fue para 'Ahora los suegros son ellos', y en cuarto resistía 'La bola negra', todavía entre las más vistas once semanas después de su estreno.",
        "La cifra que ordena el año no está en el podio, sino en la cartelera: 2026 acumula ya 1.134 estrenos, un récord histórico absoluto, con una media de 22,68 novedades por semana. Solo en la semana del 7 al 13 de diciembre han llegado 27 títulos, entre ellos 13 películas españolas —el acumulado del año sube a 471— y siete documentales, que dejan el total de no ficción en 348. La paradoja es de manual: nunca se había estrenado tanto cine en España y, al mismo tiempo, el fin de semana anterior cerró con 4,80 millones de euros en el top 25, un 4,0 % menos que la semana previa.",
        "Entre esa avalancha, el cine de autor español se abre hueco con calzador. 'Cartas de Estado', el Oso de Oro de la Berlinale de İlker Çatak, llegó a 75 cines; 'Salen las lobas', debut premiado en la Seminci de Claudia Estrada Tarascó, a 26; la comedia 'Dos + Dos', de Gracia Querejeta, a 71. Y sobre todas ellas planea 'La bola negra', que con 41,39 millones de euros es ya la tercera película española más taquillera de la historia, por detrás de 'Ocho apellidos vascos' y 'Lo imposible', y que aspira a los Globos de Oro como la cinta nacional con más nominaciones de su historia.",
        "El respiro durará poco. La próxima semana aterrizan 'Vengadores: Doomsday' y 'Dune 3', el doble estreno que la industria ya llama 'Dunesday' y que reordenará por completo la taquilla de diciembre. Hasta entonces, el dato del año queda fijado: 1.134 estrenos, una media de casi uno al día en documentales y un país que produce más cine del que puede verse. En este zine lo dibujamos con una entrada rasgada, un cubo de palomitas y un número enorme: porque el récord de 2026 no es de taquilla, es de catálogo.",
      ],
      quote: '«1.134 estrenos en un año: el problema ya no es que falte cine, sino que no se pueda ver todo.»',
    },
    en: {
      title: "1,134 releases in 2026, an all-time record: 'Hechizo' unseats The Hunger Games on a slow Saturday",
      deck: `The animated 'Hechizo: Bienvenidos a Hexe' climbed to the top of a slow-selling Spanish box office on Saturday, December 12, as the year reaches 1,134 releases —an all-time record— and next week braces for the double punch of 'Avengers: Doomsday' and 'Dune 3'.`,
      body: [
        `On Saturday, December 12, 'Hechizo: Bienvenidos a Hexe' took first place from 'The Hunger Games: Sunrise on the Reaping' on a slow-selling day at Spanish cinemas, according to the daily top 10. The animated film, released on November 27, used the Christmas shopping weekend to climb to the top, while Suzanne Collins's adaptation, which had led for three weekends, slipped to second. Third place went to 'Ahora los suegros son ellos', and in fourth 'La bola negra' held on, still among the most watched eleven weeks after opening.`,
        `The figure that frames the year is not on the podium but in the release schedule: 2026 has already logged 1,134 releases, an all-time record, averaging 22.68 new titles per week. In the week of December 7–13 alone, 27 titles arrived, including 13 Spanish films —bringing the year's total to 471— and seven documentaries, taking non-fiction to 348. The paradox is textbook: Spain has never released so much cinema and, at the same time, the previous weekend closed with €4.80 million across the top 25, 4.0% down on the week before.`,
        `Within that avalanche, Spanish auteur cinema elbows its way in. 'Cartas de Estado', İlker Çatak's Golden Bear winner at the Berlinale, opened in 75 cinemas; Claudia Estrada Tarascó's Seminci-awarded debut 'Salen las lobas' in 26; Gracia Querejeta's comedy 'Dos + Dos' in 71. And above them all hovers 'La bola negra', which with €41.39 million is already the third highest-grossing Spanish film in history, behind 'Ocho apellidos vascos' and 'Lo imposible', and is chasing the Golden Globes as the Spanish title with the most nominations in their history.`,
        `The breather will not last. Next week brings 'Avengers: Doomsday' and 'Dune 3', the double release the industry already calls 'Dunesday' and which will completely reset December's box office. Until then, the number of the year stands: 1,134 releases, an average of nearly one documentary a day and a country producing more cinema than can be watched. In this zine we draw it with a torn ticket, a bucket of popcorn and an enormous number: because 2026's record is not about takings, it is about catalogue.`,
      ],
      quote: '"1,134 releases in a year: the problem is no longer a lack of cinema, but that no one can watch it all."',
    },
  },
  {
    slug: 'harry-potter-hbo-rowling-premiere-londres',
    category: 'series',
    motif: 'varita',
    kanji: '杖',
    date: '2026-12-30',
    sources: [
      {
        title: 'Variety — ‘Harry Potter’ HBO Series Hits a Record 46.8 Million Global Viewers in Three Days',
        url: 'https://variety.com/2026/tv/news/harry-potter-hbo-premiere-ratings-1236985154/',
      },
      {
        title: 'Vertele / elDiario.es — La serie de Harry Potter hace magia con 46,8 millones de espectadores y firma el estreno más visto en la historia de HBO',
        url: 'https://www.eldiario.es/vertele/series/serie-harry-potter-magia-46-millones-espectadores-estreno-visto-historia-hbo_1_13763644.html',
      },
      {
        title: 'FormulaTV — J.K. Rowling no acudirá a la premiere de la serie de Harry Potter de HBO en Londres',
        url: 'https://www.formulatv.com/noticias/j-k-rowling-acudira-premiere-serie-harry-potter-138967/',
      },
      {
        title: 'El Nuevo Día / EFE — J. K. Rowling no asistirá al estreno en Londres de la serie de Harry Potter',
        url: 'https://www.elnuevodia.com/entretenimiento/peliculas-series/notas/j-k-rowling-no-asistira-al-estreno-en-londres-de-la-serie-de-harry-potter/',
      },
      {
        title: 'Swissinfo / EFE — J. K. Rowling no asistirá al estreno en Londres de la muy esperada serie de Harry Potter',
        url: 'https://www.swissinfo.ch/spa/j.-k.-rowling-no-asistir%C3%A1-al-estreno-en-londres-de-la-muy-esperada-serie-de-harry-potter/92534193',
      },
      {
        title: 'Vertele / elDiario.es — Qué aporta la serie de Harry Potter: 4 aciertos y una duda que definen el gran estreno de HBO Max',
        url: 'https://www.eldiario.es/vertele/analisis/harry-potter-serie-hbo-estreno-que-aporta-aciertos-diferencias-peliculas-libros_1_13758840.html',
      },
      {
        title: "SensaCine — Crítica de 'Harry Potter' de HBO Max: el regreso a una nostalgia no deseada",
        url: 'https://www.sensacine.com/noticias/series/noticia-1000235408/',
      },
    ],
    es: {
      title: "'Harry Potter' ya está en HBO Max: 46,8 millones de espectadores y el estreno más visto de la historia de HBO",
      deck: "HBO Max estrenó el 25 de diciembre los dos primeros de los ocho episodios y el capítulo uno hizo 46,8 millones de espectadores globales en tres días, récord histórico de la cadena. La crítica aplaude el reparto infantil y el ritmo pausado y discute si la serie era necesaria; el resto llega los domingos a las 20:00 ET, lunes en España, hasta el 7 de febrero.",
      body: [
        "La nueva 'Harry Potter' ya está en HBO Max. La serie estrenó el viernes 25 de diciembre sus dos primeros episodios, presentados una semana antes en Leicester Square con J. K. Rowling ausente, y el resto de la primera temporada llegará en España cada lunes a partir del 4 de enero. Son ocho episodios en total, los dos primeros adaptan 'Harry Potter y la piedra filosofal', la ficción la han desarrollado Francesca Gardiner y Mark Mylod y Rowling sigue como productora ejecutiva; el plan de la cadena es llevar los siete libros a pantalla a lo largo de una década. El trío protagonista es nuevo: Dominic McLaughlin, Arabella Stanton y Alastair Stout salieron de un proceso de casting por el que pasaron unos 40.000 niños.",
        "La primera criba de críticas ya ha visto los dos capítulos. Vertele habla de «4 aciertos y una duda»: la fidelidad página a página al libro, el tiempo para respirar —más de ocho horas de serie frente a las dos y media de la primera película; el primer capítulo pasa de una hora y adapta unas 60 páginas que el filme despachaba en unos 20 minutos—, el reparto infantil y una ambientación 'muggle' de los noventa muy cuidada. También destaca los fichajes de Lox Pratt como Draco y Rory Wilmot como Neville. La duda es si el público irá con la mente abierta y cómo digerirá a Paapa Essiedu como Snape.",
        "SensaCine, por su parte, no se anda con rodeos en su crítica: «Es totalmente innecesaria, pero funcionará y será todo un éxito». El texto aplaude a los jóvenes protagonistas, valora que la serie tenga tiempo para desarrollar personajes que las películas apenas tocaban —pone como ejemplo a Petunia, con más arco gracias a Bel Powley— y celebra una Diagon Alley digna de la saga, un Dumbledore más divertido y una McGonagall estupenda, aunque recuerda que Maggie Smith es muy difícil de superar. También señala que Hogwarts parece más pequeño que en el cine y que, fuera de la pantalla, la sombra de las opiniones de Rowling sigue pesando.",
        "La duda sobre si el público acompañaría ya está resuelta: la serie estrena como ninguna antes. El primer capítulo reunió 46,8 millones de espectadores globales en sus tres primeros días, la mejor apertura en la historia de HBO y HBO Max, y el segundo sumó 43,1 millones en el mismo margen. El dato mezcla la medición de Nielsen del canal de pago con el recuento interno de reproducciones de la plataforma, y queda muy por encima de los 28,8 millones de 'House of the Dragon' —cuya tercera temporada abrió en verano con 21,5—, los 21,6 de 'The Last of Us', los 11,1 de 'A Knight of the Seven Kingdoms' o los 9,3 de 'Lanterns'. La serie ayudó además a batir el récord de altas de suscriptor en 24 horas y las películas originales subieron un 110% de una semana a otra, su mejor semana siempre en el servicio. Casey Bloys, copresidente y director de contenidos de Skydance Direct-to-Consumer, lo admitió en un comunicado: «Superó incluso nuestras mayores expectativas». Los ocho episodios siguen los domingos a las 20:00 ET —lunes en España— hasta el 7 de febrero, con un 75% en Rotten Tomatoes sobre 28 reseñas. Rowling, ausente en Leicester Square, sigue siendo el fantasma del estreno: en este zine la dibujamos con varita, gafas redondas y un rayo, porque la magia también se hereda, aunque quien la escribió prefiera no pisar la alfombra roja.",
      ],
      quote: '«Superó incluso nuestras mayores expectativas», reconoció Casey Bloys tras el estreno récord.',
    },
    en: {
      title: "'Harry Potter' is now on HBO Max: 46.8 million viewers make it the biggest debut in HBO history",
      deck: `HBO Max released the first two of its eight episodes on December 25 and episode one pulled 46.8 million global viewers in three days, an all-time record for the network. Critics praise the child cast and the slower pace and argue over whether the series was necessary; the rest arrive Sundays at 8 p.m. ET, Mondays in Spain, through February 7.`,
      body: [
        `The new 'Harry Potter' is already on HBO Max. The series released its first two episodes on Friday, December 25, unveiled a week earlier in Leicester Square with J. K. Rowling absent, and the rest of the first season will arrive in Spain every Monday from January 4. There are eight episodes in total, the first two adapt 'Harry Potter and the Philosopher's Stone', the show was developed by Francesca Gardiner and Mark Mylod and Rowling remains an executive producer; the network's plan is to adapt all seven books over a decade. The lead trio is new: Dominic McLaughlin, Arabella Stanton and Alastair Stout came out of a casting process that saw around 40,000 children.`,
        `The first wave of reviews has already watched the two chapters. Vertele frames it as 'four wins and one doubt': page-by-page fidelity to the book, room to breathe — more than eight hours of series against the two and a half hours of the first film; the first episode runs over an hour and adapts some 60 pages that the movie covered in about 20 minutes —, the child cast and a carefully drawn 1990s 'muggle' atmosphere. It also highlights the signings of Lox Pratt as Draco and Rory Wilmot as Neville. The doubt is whether audiences will come with an open mind and how they will take Paapa Essiedu as Snape.`,
        `SensaCine, for its part, pulls no punches in its review: 'It is entirely unnecessary, but it will work and it will be a hit.' The piece praises the young leads, values the series having time to develop characters the films barely touched — it cites Petunia, given more of an arc by Bel Powley — and welcomes a Diagon Alley worthy of the saga, a funnier Dumbledore and a great McGonagall, though it notes Maggie Smith is very hard to beat. It also points out that Hogwarts looks smaller than on film and that, off screen, the shadow of Rowling's views still weighs.`,
        `The doubt about whether audiences would show up is settled: the series debuts like nothing before it. The first chapter gathered 46.8 million global viewers in its first three days, the best opening in the history of HBO and HBO Max, and the second added 43.1 million in the same window. The figure blends Nielsen's measurement of the pay channel with the platform's internal stream count, and sits far above the 28.8 million of 'House of the Dragon' — whose third season opened in the summer at 21.5 —, the 21.6 million of 'The Last of Us', the 11.1 million of 'A Knight of the Seven Kingdoms' or the 9.3 million of 'Lanterns'. The show also helped set a record for subscriber sign-ups within 24 hours, while the original films jumped 110% week to week for their best week ever on the service. Casey Bloys, co-chair and chief content officer of Skydance Direct-to-Consumer, admitted in a statement: 'The embrace of this story across the world exceeded even our highest expectations.' The eight episodes continue Sundays at 8 p.m. ET — Mondays in Spain — through February 7, with a 75% on Rotten Tomatoes across 28 reviews. Rowling, absent in Leicester Square, remains the ghost at the premiere: in this zine we draw her wizard school with a wand, round glasses and a lightning bolt, because magic is inherited too, even if the person who wrote it would rather not step on the red carpet.`,
      ],
      quote: `'The embrace of this story across the world exceeded even our highest expectations,' Casey Bloys conceded after the record debut.`,
    },
  },
  {
    slug: 'salen-las-lobas-trap-seminci',
    category: 'cine',
    motif: 'lobas',
    kanji: '狼',
    date: '2026-12-13',
    sources: [
      {
        title: 'El País — Crítica de Salen las lobas: gruesa denuncia del sistema de internamiento de menores',
        url: 'https://elpais.com/cultura/cine/2026-12-11/salen-las-lobas-gruesa-denuncia-del-sistema-de-internamiento-de-menores.html',
      },
      {
        title: 'ABC — Crítica de Salen las lobas: música de encierro y libertad',
        url: 'https://www.abc.es/play/cine/critica-salen-lobas-musica-encierro-libertad-20261210185743-nt.html',
      },
      {
        title: 'Fotogramas — La premiada película española sobre un caso real con actrices captadas en castings callejeros',
        url: 'https://www.fotogramas.es/peliculas-criticas/a74673141/salen-las-lobas-critica-pelicula-opinion/',
      },
      {
        title: 'Cinerama — Estrenos del viernes 11 de diciembre: Salen las lobas, Gurú, Dos + Dos, Cartas de Estado',
        url: 'https://cinerama.es/estrenos-cine-11-de-diciembre-2026/',
      },
      {
        title: 'Seminci — Premios 2026: Premio Seminci Joven para Salen las lobas',
        url: 'https://www.seminci.com/premios-2026/',
      },
    ],
    es: {
      title: 'Salen las lobas: el debut de Claudia Estrada convierte un centro de menores en un escenario de trap',
      deck: 'La ópera prima de la valenciana Claudia Estrada Tarascó, inspirada en la reclusión de su hermana Valeria —que se interpreta a sí misma—, llega a las salas el 11 de diciembre con los premios Seminci Joven y del Público de Punto de Encuentro bajo el brazo.',
      body: [
        'Salen las lobas llegó el viernes 11 de diciembre a los cines españoles con una historia que no se inventa: Claudia Estrada Tarascó debuta en el largometraje contando lo que vivió su hermana Valeria, internada con 14 años tras ser denunciada por su padre y recluida hasta la mayoría de edad. La película, de 85 minutos, se presentó en la Seminci de Valladolid, donde se llevó el Premio Seminci Joven y el Premio del Público de la sección Punto de Encuentro. Lo hace, además, con un gesto poco habitual: Valeria Estrada se interpreta a sí misma.',
        'La ficción sigue a Luna, una adolescente de quince años acusada por su padre de malos tratos y enviada a un centro de internamiento juvenil. Allí conoce a Yanira, Rocío y Melissa, tres internas con las que forma una amistad y, sobre todo, un grupo: Las Lobas. Cuando descubren su talento para la música, las cuatro se ponen un objetivo concreto, casi imposible: llegar a un concurso de trap en Barcelona. El reparto lo completan Houda Marrouch Laamarti, Nessa Badji, Sara Martínez, Alex Brendemühl como el padre y Viví Lépori como la tutora.',
        'El detalle que más ha llamado la atención no es solo el tema, sino cómo se rueda: buena parte de las intérpretes son actrices accidentales, captadas en castings de calle o vinculadas a la música urbana, y la directora evita el cliché del centro penitenciario siniestro para mirar a las chicas de frente. La crítica llega dividida. El País habla de «un volcán en erupción de credibilidad situacional» y aplaude el trabajo de Valeria, pero reprocha que la tesis quede cerrada y sin matices; ABC le da cuatro estrellas y la resume como «música de encierro y libertad»; Fotogramas destaca «la valentía de Valeria al interpretar su propia historia».',
        'Que una ópera prima española sobre justicia juvenil llegue a las salas en plena temporada de franquicias ya es noticia; que lo haga con el trap como vía de escape y con su protagonista real en pantalla, todavía más. La película no resuelve el debate, pero lo pone encima de la mesa con nombres, canciones y grietas concretas. En este zine la dibujamos con una luna, cuatro chicas y una barandilla: porque a veces la libertad empieza por una maqueta.',
      ],
      quote: '«No es una historia basada en hechos reales: es la historia de su hermana, interpretada por ella misma.»',
    },
    en: {
      title: "Salen las lobas: Claudia Estrada's debut turns a juvenile centre into a trap stage",
      deck: "The debut feature by Valencian director Claudia Estrada Tarascó, inspired by the detention of her sister Valeria —who plays herself—, opens in Spanish cinemas on December 11 with the Seminci Joven and Punto de Encuentro Audience Awards.",
      body: [
        'Salen las lobas reached Spanish cinemas on Friday, December 11 with a story that is not invented: Claudia Estrada Tarascó makes her feature debut telling what her sister Valeria lived through, sent to a juvenile centre at 14 after her father reported her and held until she came of age. The 85-minute film screened at the Seminci festival in Valladolid, where it won the Seminci Joven Award and the Audience Award in the Punto de Encuentro section. It does so with an unusual gesture: Valeria Estrada plays herself.',
        'The fiction follows Luna, a fifteen-year-old accused by her father of abuse and sent to a juvenile detention centre. There she meets Yanira, Rocío and Melissa, three inmates with whom she forms a friendship and, above all, a group: Las Lobas. When they discover their talent for music, the four set themselves a concrete, almost impossible goal: to reach a trap contest in Barcelona. The cast is completed by Houda Marrouch Laamarti, Nessa Badji, Sara Martínez, Alex Brendemühl as the father and Viví Lépori as the tutor.',
        'The detail that has drawn most attention is not only the subject but how it is shot: many of the performers are accidental actresses, found in street castings or linked to urban music, and the director avoids the cliché of the sinister prison to look the girls in the eye. Reviews are split. El País calls it "a volcano of situational credibility" and praises Valeria\'s work but faults a thesis that stays closed and unshaded; ABC gives it four stars and sums it up as "music of confinement and freedom"; Fotogramas highlights "Valeria\'s courage in playing her own story."',
        'That a Spanish debut about juvenile justice reaches theatres in the middle of franchise season is already news; that it does so with trap as a way out and its real protagonist on screen, even more so. The film does not settle the debate, but it puts it on the table with names, songs and concrete cracks. In this zine we draw it with a moon, four girls and a railing: because sometimes freedom starts with a demo.',
      ],
      quote: '"This is not a story based on real events: it is her sister\'s story, played by herself."',
    },
  },
  {
    slug: 'iron-maiden-burning-ambition-movistar',
    category: 'rock',
    motif: 'maiden',
    kanji: '鉄',
    date: '2026-12-13',
    sources: [
      {
        title: 'Movistar Plus+ — 50 años de Iron Maiden (ficha oficial)',
        url: 'https://www.movistarplus.es/documentales/50-anos-de-iron-maiden/ficha?tipo=E&id=4351767',
      },
      {
        title: 'AS / MeriStation — Qué ver el fin de semana del 11 al 13 de diciembre en Netflix, HBO Max, Movistar Plus+ y resto de plataformas',
        url: 'https://as.com/meristation/series/que-ver-el-fin-de-semana-del-11-al-13-de-diciembre-en-netflix-disney-prime-video-hbo-max-y-resto-de-plataformas-f202612-n/',
      },
      {
        title: 'FilmAffinity — Iron Maiden: Burning Ambition (2026)',
        url: 'https://www.filmaffinity.com/es/film815920.html',
      },
    ],
    es: {
      title: 'Iron Maiden cumplen 50 años en pantalla: Burning Ambition llega a Movistar Plus+',
      deck: 'El documental de Malcolm Venville repasa medio siglo de la banda, de los pubs del East End en 1975 a los estadios, con la última entrevista filmada de Paul Di’Anno, animaciones de Eddie y admiradores como Javier Bardem y Lars Ulrich. Ya disponible en Movistar Plus+.',
      body: [
        'Iron Maiden: Burning Ambition, titulado en España 50 años de Iron Maiden, ya está disponible en Movistar Plus+ desde el sábado 12 de diciembre, después de su paso por cines en mayo. Dirigido por Malcolm Venville (Churchill y la guerra) y escrito por David Teague, el documental de 106 minutos reconstruye cronológicamente medio siglo de una de las bandas más influyentes del heavy metal, desde sus inicios en los pubs del este de Londres en 1975 hasta los conciertos multitudinarios.',
        'La película combina entrevistas con miembros presentes y pasados, material de archivo y secuencias animadas protagonizadas por Eddie, la mascota del grupo. Entre los testimonios destaca la última entrevista filmada con Paul Di’Anno, cantante de los dos primeros discos, fallecido en 2024. También aparecen admiradores como Javier Bardem, Lars Ulrich (Metallica) y Chuck D (Public Enemy), además de Tom Morello, Scott Ian y Gene Simmons, según la ficha del filme.',
        'Producido por Universal Pictures Content Group y estrenado en salas de forma limitada en mayo —el 15 de mayo en España—, el documental se presenta como una celebración de la perseverancia: la identidad inconfundible de la banda, la fidelidad de sus seguidores y una carrera que convirtió la épica en método. La acogida crítica fue positiva; Empire lo describió como «un documental lleno de energía que recorre con maestría cincuenta años repletos de acción», y Rolling Stone subrayó que no intenta justificar a Iron Maiden sino mostrar lo que es.',
        'Que una banda de metal con medio siglo de historia ocupe la portada de un documental en plataforma dice algo del apetito por las historias de largo recorrido: no hace falta un estreno nuevo para volver a mirar. Y para una generación que creció con Eddie en las carpetas, el reencuentro tiene algo de ritual. En este zine lo dibujamos con una calavera, un 50 y un rayo: porque el heavy metal también se hereda.',
      ],
      quote: '«Cincuenta años, una mascota y un legado: Iron Maiden no necesita justificarse.»',
    },
    en: {
      title: 'Iron Maiden turn 50 on screen: Burning Ambition arrives on Movistar Plus+',
      deck: "Malcolm Venville's documentary traces half a century of the band, from East End pubs in 1975 to stadiums, with Paul Di'Anno's final filmed interview, Eddie animations and fans such as Javier Bardem and Lars Ulrich. Now available on Movistar Plus+.",
      body: [
        "Iron Maiden: Burning Ambition, titled 50 años de Iron Maiden in Spain, is now available on Movistar Plus+ since Saturday, December 12, after its theatrical run in May. Directed by Malcolm Venville (Churchill at War) and written by David Teague, the 106-minute documentary reconstructs chronologically half a century of one of heavy metal's most influential bands, from their beginnings in East London pubs in 1975 to arena shows.",
        "The film mixes interviews with present and past members, archive material and animated sequences starring Eddie, the band's mascot. Among the testimonies is the last filmed interview with Paul Di'Anno, singer on the first two albums, who died in 2024. Also appearing are admirers such as Javier Bardem, Lars Ulrich (Metallica) and Chuck D (Public Enemy), plus Tom Morello, Scott Ian and Gene Simmons, according to the film's credits.",
        'Produced by Universal Pictures Content Group and released in cinemas on a limited basis in May —May 15 in Spain—, the documentary presents itself as a celebration of perseverance: the band\'s unmistakable identity, the loyalty of its fans and a career that turned the epic into a method. Reviews were positive; Empire called it "an energetic documentary that masterfully covers fifty action-packed years," and Rolling Stone stressed that it does not try to justify Iron Maiden but to show what it is.',
        "That a metal band with half a century of history takes over a streaming documentary says something about the appetite for long-haul stories: you don't need a new release to look again. And for a generation that grew up with Eddie on their school folders, the reunion has something of a ritual. In this zine we draw it with a skull, a 50 and a lightning bolt: because heavy metal is also inherited.",
      ],
      quote: '"Fifty years, one mascot and a legacy: Iron Maiden doesn\'t need to justify itself."',
    },
  },
  {
    slug: 'cartas-de-estado-oso-de-oro-berlin',
    category: 'cine',
    motif: 'teatro',
    kanji: '封',
    date: '2026-12-12',
    sources: [
      {
        title: 'ABC — Cartas de Estado, ganadora de la Berlinale, entre los estrenos de cine de este viernes',
        url: 'https://www.abc.es/cultura/cartas-estado-ganadora-berlinale-estrenos-cine-viernes-20261211102811-nt.html',
      },
      {
        title: 'El Mundo — Cartas de Estado (Yellow Letters): el fascismo acaba con todo, matrimonio incluido',
        url: 'https://www.elmundo.es/cultura/cine/2026/12/10/6b1989b321efa0417c8b4570.html',
      },
      {
        title: 'La Razón — Crítica de Cartas de Estado: un culebrón contra la censura',
        url: 'https://www.larazon.es/cultura/cine/critica-de-cartas-de-estado-un-culebron-contra-la-censura-1-2_202612106cf1b8dc9a303822360901ce.html',
      },
      {
        title: 'Cortosfera — Cartas de estado, Oso de Oro en Berlín, llegará a los cines españoles el 11 de diciembre',
        url: 'https://cortosfera.es/cartas-de-estado-oso-de-oro-en-berlin-llegara-a-los-cines-espanoles-el-11-de-diciembre/',
      },
    ],
    es: {
      title: 'Cartas de Estado: el Oso de Oro de Berlín llega a las salas con la censura en el punto de mira',
      deck: 'İlker Çatak, director de Sala de profesores, estrena este viernes 11 de diciembre su drama sobre una pareja de artistas perseguida en Turquía, distribuido por A Contracorriente Films y con Özgü Namal y Tansu Biçer al frente.',
      body: [
        'El viernes 11 de diciembre llegó a las salas españolas Cartas de Estado (Yellow Letters), el nuevo largometraje de İlker Çatak, ganador del Oso de Oro en la Berlinale de 2026. La distribuye A Contracorriente Films, que ha apostado por estrenar en cines un título de autor europeo en plena temporada de blockbusters. La película llega avalada por el máximo premio del festival alemán y por el nombre de su director, responsable de Sala de profesores, y confirma que el cine político de Çatak ha encontrado un hueco en el calendario español: no es una ventana de plataformas, es un estreno en sala con recorrido de premios.',
        'La historia arranca en un escenario: Derya y Aziz Tufan son una pareja de artistas de Ankara, ella actriz y él profesor y guionista, cuya vida se rompe cuando una de sus obras provoca la reacción de las autoridades turcas. Con su hija Ezgi, deben abandonar su vida anterior y empezar de nuevo bajo vigilancia, mientras la persecución política se cuela en la intimidad del hogar. Çatak rodó en Berlín y Hamburgo para representar Ankara y Estambul, un recurso que añade distancia a un relato sobre Turquía que evita quedarse en un solo país. El reparto lo encabezan Özgü Namal, Tansu Biçer y Leyla Smyrna Cabas, con guion del propio Çatak junto a Ayda Meryem Çatak y Enis Köstepen.',
        'Cartas de Estado no separa el debate político de la trama familiar: la censura no se queda en el expediente ni en la rueda de prensa, sino que obliga a la pareja a tomar decisiones que afectan a su hija y a su futuro. Esa doble escala —el Estado y la mesa de la cocina— es lo que conecta la película con Sala de profesores, donde Çatak ya retrataba una institución bajo tensión. Aquí la institución es el poder que decide qué se puede representar, y las «cartas amarillas» del título original funcionan como aviso: la burocracia también es violencia. El resultado es un drama de cámara que pide paciencia al espectador y desconfía del subrayado.',
        'La acogida crítica llega dividida, y eso también forma parte de la noticia. El Mundo la recibe con cuatro estrellas y la describe como un retrato de cómo «el fascismo acaba con todo, matrimonio incluido»; La Razón la ve como «un culebrón contra la censura» y le concede dos estrellas y media; Diario de Sevilla resume el gesto con un titular afilado: «Turquía 2026, Alemania 1933». En un diciembre de récords de taquilla y estrenos de franquicia, que una película así aterrice en sala es una señal de que el cine de autor sigue teniendo público. En este zine la dibujamos con un escenario, unas cartas amarillas y un oso dorado: porque la libertad de expresión también se defiende en una butaca.',
      ],
      quote: '«Una obra de teatro lo cambia todo: la censura también se estrena en diciembre.»',
    },
    en: {
      title: 'Cartas de Estado: Berlin\'s Golden Bear reaches theatres with censorship in its sights',
      deck: 'İlker Çatak, director of The Teachers\' Lounge, releases this Friday, December 11, his drama about an artist couple persecuted in Turkey, distributed by A Contracorriente Films and led by Özgü Namal and Tansu Biçer.',
      body: [
        'On Friday, December 11, Cartas de Estado (Yellow Letters) opened in Spanish cinemas, the new feature by İlker Çatak, winner of the Golden Bear at the 2026 Berlinale. It is distributed by A Contracorriente Films, which has chosen to release a European auteur title theatrically in the middle of blockbuster season. The film arrives backed by the German festival\'s top prize and by its director\'s name —he made The Teachers\' Lounge— and confirms that Çatak\'s political cinema has found a slot in the Spanish calendar: this is not a streaming window but a theatrical release with an awards-season tail.',
        'The story begins on a stage: Derya and Aziz Tufan are an Ankara artist couple —she is an actress, he is a teacher and screenwriter— whose life breaks apart when one of their plays provokes the Turkish authorities. With their daughter Ezgi, they must leave their former life and start again under surveillance, while political persecution seeps into the intimacy of the home. Çatak shot in Berlin and Hamburg standing in for Ankara and Istanbul, a device that adds distance to a story about Turkey that refuses to be confined to a single country. The cast is led by Özgü Namal, Tansu Biçer and Leyla Smyrna Cabas, from a script by Çatak with Ayda Meryem Çatak and Enis Köstepen.',
        'Cartas de Estado does not separate the political argument from the family plot: censorship is not confined to a file or a press conference but forces the couple into decisions that shape their daughter\'s future. That double scale —the state and the kitchen table— connects the film to The Teachers\' Lounge, where Çatak already portrayed an institution under strain. Here the institution is the power that decides what can be represented, and the "yellow letters" of the original title work as a warning: bureaucracy is also violence. The result is a chamber drama that asks for patience and distrusts underlining.',
        'Critical reception is split, and that is part of the story too. El Mundo gives it four stars and describes it as a portrait of how "fascism ends everything, marriage included"; La Razón calls it "a soap opera against censorship" and grants it two and a half stars; Diario de Sevilla sums up the gesture with a sharp headline: "Turkey 2026, Germany 1933." In a December of box-office records and franchise launches, a film like this landing in theatres signals that auteur cinema still has an audience. In this zine we draw it with a stage, yellow letters and a golden bear: because freedom of expression is also defended from a seat.',
      ],
      quote: '"One play changes everything: censorship also opens in December."',
    },
  },
  {
    slug: 'supersubmarina-despertar-bichos-2027',
    category: 'conciertos',
    motif: 'submarino',
    kanji: '潜',
    date: '2026-12-17',
    sources: [
      {
        title: 'Europa FM — Así ha sido la venta de entradas para el concierto homenaje a Supersubmarina: caos inicial y entradas agotadas en menos de una hora',
        url: 'https://www.europafm.com/noticias/musica/ultima-hora-venta-entradas-supersubmarina-madrid-que-hora-empieza-donde-comprarlas-fecha-concierto-mas_202612166b2242ed13cce313d6128076.html',
      },
      {
        title: 'laSexta — Caos y retrasos en la venta de entradas para el único concierto de Supersubmarina por un fallo técnico en la web de compra',
        url: 'https://www.lasexta.com/noticias/cultura/venta-entradas-unico-concierto-supersubmarina-retrasa-30-minutos-fallo-tecnico-web-compra_202612166b22570313cce313d6128c3b.html',
      },
      {
        title: 'El País — Supersubmarina regresa solo para un concierto',
        url: 'https://elpais.com/cultura/2026-12-10/supersubmarina-regresa-para-un-unico-concierto.html',
      },
      {
        title: 'RTVE — Supersubmarina celebrará un concierto único el 2 de marzo de 2027',
        url: 'https://www.rtve.es/noticias/20261210/supersubmarina-celebrara-concierto-unico-2-marzo-2027-destino-devuelva-algo-quito/17351375.shtml',
      },
      {
        title: 'ABC — Supersubmarina: «Vamos a seguir apostando por intentar volver»',
        url: 'https://www.abc.es/cultura/musica/supersubmarina-vamos-seguir-apostando-intentar-volver-20261211190335-nt.html',
      },
    ],
    es: {
      title: 'Supersubmarina vuelven a los escenarios: un solo concierto, diez años después',
      deck: 'La banda de Baeza anuncia «El despertar de los bichos», un recital único el 2 de marzo de 2027 en el Movistar Arena de Madrid, con Viva Suecia, Lori Meyers, Arde Bogotá, Dani Martín y Zahara; las 17.000 entradas se agotaron ayer en menos de una hora tras media hora de retraso y una cola virtual de 100.000 personas.',
      body: [
        'Supersubmarina volverán a subirse a un escenario diez años después del accidente que truncó su carrera. La banda de Baeza anunció este jueves 10 de diciembre, en rueda de prensa en el Movistar Arena de Madrid, un concierto único titulado Supersubmarina: El despertar de los bichos, que se celebrará el 2 de marzo de 2027 en ese mismo recinto. Las 17.000 entradas salieron a la venta ayer miércoles 16 de diciembre a las 10:00 en baila.fm y en la web del Movistar Arena, con un máximo de seis por comprador y precios de 55 a 82,50 euros (77 la pista), y se agotaron en menos de una hora: las webs se cayeron, la venta se retrasó media hora y la cola virtual llegó a cerca de 100.000 personas. No es una gira: es una noche, y el grupo la ha presentado como un «broche final» a su historia.',
        'El formato sigue la lógica de The Last Waltz, el concierto de despedida de The Band que Martin Scorsese convirtió en película: sobre el escenario estarán los tres instrumentistas —Jaime Gandía en la guitarra, Antonio Cabrera «Pope» en el bajo y Juan Carlos Gómez «Juanca» en la batería— como banda residente, y por ahí irán desfilando invitados bajo la dirección musical de Ricky Falkner. La lista confirmada incluye a Viva Suecia, Lori Meyers, Arde Bogotá, Rufus T. Firefly, Dani Martín, Shinova, Morgan, Anni B. Sweet, Zahara, La M.O.D.A., La Habitación Roja, Sidecars, Ángeles Toledano e Iván Ferreiro. José Marín «Chino», el cantante, verá el concierto desde la primera fila, todavía recuperándose de las secuelas del accidente.',
        'El contexto pesa tanto como el cartel. La madrugada del 14 al 15 de agosto de 2016, al volver de una actuación en el festival Medusa de Cullera, la banda sufrió un accidente de tráfico cerca de Baeza: Juanca y Chino entraron en coma, Jaime pasó por más de treinta operaciones en la pierna y Pope se fracturó varias costillas. Diez años después, el regreso coincide con De las canciones infinitas, un disco de versiones que se publica el viernes 11 de diciembre con Love of Lesbian, Vetusta Morla, Rozalén, Dani Martín, Sidecars, Zahara y otros reinterpretando su repertorio. La misma semana, los músicos pasaron por La Revuelta para hablar de la vuelta.',
        'Que tres de los cuatro miembros vuelvan a tocar juntos, y que lo hagan en un pabellón de 17.000 personas que se agotó en menos de una hora, mide el tamaño del afecto: el indie español que creció con ellos convierte una despedida en una celebración. El propio grupo ha insistido en que se trata de algo excepcional, sin prometer continuidad, y tras el sold out escribió a quienes se quedaron fuera: «Nos fastidia enormemente que no todos podáis acompañarnos. Ojalá hubiera sitio para todos». En un calendario lleno de macrofestivales y giras interminables, un único concierto recuerda que la música en directo también se mide en reencuentros. En este zine lo dibujamos con un submarino que emerge entre olas y focos: porque «los bichos» han despertado.',
      ],
      quote: '«Diez años después, tres de los cuatro vuelven al escenario: entradas agotadas en menos de una hora.»',
    },
    en: {
      title: 'Supersubmarina return to the stage: one concert, ten years later',
      deck: 'The Baeza band announces "El despertar de los bichos," a one-off show on March 2, 2027 at Madrid\'s Movistar Arena with Viva Suecia, Lori Meyers, Arde Bogotá, Dani Martín and Zahara; all 17,000 tickets sold out yesterday in under an hour after a half-hour delay and a 100,000-person virtual queue.',
      body: [
        'Supersubmarina will return to a stage ten years after the crash that cut their career short. The Baeza band announced on Thursday, December 10, at a press conference at Madrid\'s Movistar Arena, a one-off concert titled Supersubmarina: El despertar de los bichos, to take place on March 2, 2027 at the same venue. The 17,000 tickets went on sale yesterday, Wednesday, December 16 at 10:00 via baila.fm and the Movistar Arena website, capped at six per buyer and priced from 55 to 82.50 euros (77 for standing), and sold out in under an hour: the websites crashed, the sale was delayed by half an hour and the virtual queue reached nearly 100,000 people. This is not a tour: it is one night, presented by the band as a "final bow" to their story.',
        'The format follows the logic of The Last Waltz, The Band\'s farewell concert that Martin Scorsese turned into a film: the three instrumentalists —Jaime Gandía on guitar, Antonio Cabrera "Pope" on bass and Juan Carlos Gómez "Juanca" on drums— will be the resident band while guests parade under the musical direction of Ricky Falkner. The confirmed list includes Viva Suecia, Lori Meyers, Arde Bogotá, Rufus T. Firefly, Dani Martín, Shinova, Morgan, Anni B. Sweet, Zahara, La M.O.D.A., La Habitación Roja, Sidecars, Ángeles Toledano and Iván Ferreiro. Singer José Marín "Chino" will watch from the front row, still recovering from the aftermath of the crash.',
        'The context weighs as much as the bill. In the early hours of August 14-15, 2016, on the way back from a show at the Medusa festival in Cullera, the band suffered a traffic accident near Baeza: Juanca and Chino fell into comas, Jaime underwent more than thirty leg operations and Pope broke several ribs. Ten years on, the return coincides with De las canciones infinitas, a tribute album out Friday, December 11, with Love of Lesbian, Vetusta Morla, Rozalén, Dani Martín, Sidecars, Zahara and others reworking their catalogue. That same week, the musicians appeared on La Revuelta to talk about coming back.',
        'That three of the four members will play together again, and that they will do it in a 17,000-capacity venue that sold out in under an hour, measures the scale of the affection: the Spanish indie scene that grew up with them turns a farewell into a celebration. The band has insisted this is something exceptional, without promising more, and after the sellout they wrote to those left out: "We are enormously sorry that not all of you can join us. We wish there were room for everyone." In a calendar packed with mega-festivals and endless tours, a single concert is a reminder that live music is also measured in reunions. In this zine we draw it with a submarine surfacing among waves and spotlights: because "the bugs" have woken up.',
      ],
      quote: '"Ten years on, three of the four return to the stage: sold out in under an hour."',
    },
  },
  {
    slug: 'caballero-siete-reinos-t2-febrero-2027',
    category: 'series',
    motif: 'espada',
    kanji: '剣',
    date: '2026-12-11',
    sources: [
      {
        title: 'HBO Max — La segunda temporada de El caballero de los Siete Reinos se estrena el 22 de febrero',
        url: 'https://press-spain.max.com/post/la-segunda-temporada-de-la-serie-dramatica-original-de-hbo-el-ca',
      },
      {
        title: 'AltaFidelidad — HBO Max lanza el primer avance de la segunda temporada de El caballero de los Siete Reinos',
        url: 'https://www.altafidelidad.org/hbo-max-lanza-el-primer-avance-de-la-segunda-temporada-de-el-caballero-de-los-siete-reinos/',
      },
    ],
    es: {
      title: 'El caballero de los Siete Reinos vuelve el 22 de febrero: Dunk y Egg, camino del Dominio',
      deck: 'HBO Max estrena la segunda temporada el lunes 22 de febrero de 2027, seis episodios basados en La espada leal, con Lucy Boynton como la Viuda Roja y Peter Mullan en el reparto.',
      body: [
        'HBO Max ya tiene fecha para su próximo regreso a Poniente: la segunda temporada de El caballero de los Siete Reinos se estrena el lunes 22 de febrero de 2027 en España (21 de febrero en Estados Unidos), con seis episodios que llegarán uno por semana hasta el final de temporada del 29 de marzo. Lo confirmó HBO en un comunicado del 10 de diciembre, el mismo día en que publicó el primer tráiler, después de que un avance se filtrara en internet.',
        'La nueva entrega adapta La espada leal, la segunda novela corta de Dunk y Egg de George R. R. Martin, y arranca año y medio después del final de la primera temporada, con Ser Duncan el Alto y su escudero Egg camino del Dominio. Allí, una tierra castigada por la sequía, la trama se enreda con la sombra de la rebelión Blackfyre y con un conflicto mucho más local que los grandes torneos del primer curso.',
        'El reparto vuelve a estar encabezado por Peter Claffey como Ser Duncan «Dunk» el Alto y Dexter Sol Ansell como Egg. Se suman Lucy Boynton como Lady Rohanne Webber, la Viuda Roja y nuevo interés amoroso de Dunk, Babou Ceesay como Ser Bennis y Peter Mullan como Ser Eustace Osgrey. George R. R. Martin figura como creador y productor ejecutivo, con Ira Parker como cocreador, showrunner y productor ejecutivo, y Ryan Condal y Vince Gerardis entre los productores.',
        'Que HBO mueva ficha con Dunk y Egg mientras prepara el desembarco de su serie de Harry Potter el 25 de diciembre dice mucho de su estrategia: dos franquicias de casa, un calendario de invierno y la misma promesa de fidelidad al material original. El tráiler enseña menos dragones y más barro, campesinos y espadas: el juego de tronos a ras de suelo. En este zine lo dibujamos con una espada, un escudo y un huevo: porque las grandes sagas también se cuentan en los caminos.',
      ],
      quote: '«Menos dragones, más barro: Dunk y Egg vuelven a Poniente por el camino largo.»',
    },
    en: {
      title: 'The Knight of the Seven Kingdoms returns February 22: Dunk and Egg head for the Reach',
      deck: 'HBO Max premieres season two on Monday, February 22, 2027, six episodes based on The Sworn Sword, with Lucy Boynton as the Red Widow and Peter Mullan joining the cast.',
      body: [
        'HBO Max now has a date for its next return to Westeros: season two of The Knight of the Seven Kingdoms premieres on Monday, February 22, 2027 in Spain (February 21 in the US), with six episodes rolling out weekly until the season finale on March 29. HBO confirmed it in a December 10 release, the same day it published the first trailer, shortly after a teaser leaked online.',
        'The new run adapts The Sworn Sword, George R. R. Martin\'s second Dunk and Egg novella, and picks up a year and a half after season one ended, with Ser Duncan the Tall and his squire Egg bound for the Reach. There, in a land scorched by drought, the story tangles with the shadow of the Blackfyre rebellion and with a much more local conflict than the great tourneys of the first season.',
        'The cast again leads with Peter Claffey as Ser Duncan "Dunk" the Tall and Dexter Sol Ansell as Egg. They are joined by Lucy Boynton as Lady Rohanne Webber, the Red Widow and Dunk\'s new love interest, Babou Ceesay as Ser Bennis and Peter Mullan as Ser Eustace Osgrey. George R. R. Martin is credited as creator and executive producer, with Ira Parker as co-creator, showrunner and executive producer, and Ryan Condal and Vince Gerardis among the EPs.',
        'That HBO is moving ahead with Dunk and Egg while preparing the launch of its Harry Potter series on December 25 says a lot about its strategy: two homegrown franchises, one winter calendar and the same promise of fidelity to the source material. The trailer shows fewer dragons and more mud, peasants and swords: the game of thrones at ground level. In this zine we draw it with a sword, a shield and an egg: because great sagas are also told on the road.',
      ],
      quote: '"Fewer dragons, more mud: Dunk and Egg take the long road back to Westeros."',
    },
  },
  {
    slug: 'bilbao-bbk-live-2027-cartel-dias',
    category: 'festivales',
    motif: 'bbk',
    kanji: '岳',
    date: '2026-12-11',
    sources: [
      {
        title: 'Jenesaispop — Bilbao BBK Live 2027 publica cartel por días',
        url: 'https://jenesaispop.com/2026/12/10/535070/bbk-cartel-por-dias/',
      },
      {
        title: 'AltaFidelidad — Bilbao BBK Live 2027 desvela su programación por días',
        url: 'https://www.altafidelidad.org/bilbao-bbk-live-2027-desvela-su-programacion-por-dias/',
      },
    ],
    es: {
      title: 'Bilbao BBK Live 2027 reparte su cartel por días: The xx, Pixies y The War on Drugs mandan en Kobetamendi',
      deck: 'Del 8 al 10 de julio, el festival bilbaíno ordena su XXI edición con Teddy Swims, Vetusta Morla, Bonobo, Of Monsters and Men y Amelie Lens; abonos a 190 euros y entradas de día a 79.',
      body: [
        'Bilbao BBK Live ha desvelado la distribución por días de su XXI edición, que se celebrará del 8 al 10 de julio de 2027 en Kobetamendi. El festival amplía horarios para ofrecer más horas de música y suma nombres como Mike D 5D, María Escarmiento y Sukena a un cartel que ya tenía a The xx, Pixies y The War on Drugs como grandes reclamos.',
        'El jueves 8 lo encabezan The xx, Bonobo y Jack Johnson, con Lykke Li (una de sus dos únicas fechas europeas), Viva Suecia, Sofia Isella, Womack Sisters, Ari Abdul, Fat Dog, María Escarmiento y el folk vasco de Nøgen. El viernes 9 llega la única fecha en España de Teddy Swims, junto a Vetusta Morla presentando Lo importante, Two Door Cinema Club, alt-J, Armin van Buuren, Mike D 5D, Triángulo de Amor Bizarro con Mi Catedral y DJ Shadow celebrando los treinta años de Endtroducing…..',
        'El sábado 10 cierran Pixies, los conciertos exclusivos en el Estado de The War on Drugs y Of Monsters and Men, y el espectáculo audiovisual de Amelie Lens presents AURA, con Alcalá Norte (Dejémoslo como estaba), Barry B, Sanguijuelas del Guadiana, Sexy Zebras, Merina Gris y Paris Jackson. La electrónica se reparte entre Basoa (Boys Noize, Olof Dreijer, Nicola Cruz, Nicolas Lutz, Ángel Molina) y Lasai (OK Williams, CCL, Toshiki Ohta, Katatonic Silentio), y Gorria vuelve a convertir el recinto en club con Six Sex, Dngdngdng b2b Florentino y POGO.',
        'La parte práctica también importa: los abonos generales cuestan 190 euros más gastos y las entradas de día, 79 más gastos, con precio promocional de día hasta el 12 de enero de 2027. En un verano de macrofestivales, Bilbao BBK Live apuesta por el cartel ecléctico y el horario largo —del techno de Basoa al rock de Pixies— sin mover el escenario de su colina. En este zine lo dibujamos con una montaña, focos y una multitud: porque el verano se planifica en diciembre.',
      ],
      quote: '«Del techno de Basoa a los Pixies: Kobetamendi ordena su verano en tres jornadas.»',
    },
    en: {
      title: 'Bilbao BBK Live 2027 lays out its day-by-day bill: The xx, Pixies and The War on Drugs lead Kobetamendi',
      deck: 'July 8-10, the Bilbao festival maps its 21st edition with Teddy Swims, Vetusta Morla, Bonobo, Of Monsters and Men and Amelie Lens; passes at €190 and day tickets at €79.',
      body: [
        'Bilbao BBK Live has revealed the day-by-day layout of its 21st edition, set for July 8-10, 2027 at Kobetamendi. The festival is extending its hours to offer more music and adding names such as Mike D 5D, María Escarmiento and Sukena to a bill that already had The xx, Pixies and The War on Drugs as headline draws.',
        'Thursday the 8th is led by The xx, Bonobo and Jack Johnson, with Lykke Li (one of only two European dates), Viva Suecia, Sofia Isella, Womack Sisters, Ari Abdul, Fat Dog, María Escarmiento and the Basque folk of Nøgen. Friday the 9th brings Teddy Swims\' only Spanish date, alongside Vetusta Morla presenting Lo importante, Two Door Cinema Club, alt-J, Armin van Buuren, Mike D 5D, Triángulo de Amor Bizarro with Mi Catedral and DJ Shadow marking thirty years of Endtroducing…..',
        'Saturday the 10th closes with Pixies, exclusive Spanish shows by The War on Drugs and Of Monsters and Men, and the audiovisual show Amelie Lens presents AURA, plus Alcalá Norte (Dejémoslo como estaba), Barry B, Sanguijuelas del Guadiana, Sexy Zebras, Merina Gris and Paris Jackson. Electronic music is split between Basoa (Boys Noize, Olof Dreijer, Nicola Cruz, Nicolas Lutz, Ángel Molina) and Lasai (OK Williams, CCL, Toshiki Ohta, Katatonic Silentio), while Gorria turns the site into a club again with Six Sex, Dngdngdng b2b Florentino and POGO.',
        'The practical side matters too: general passes cost €190 plus fees and day tickets €79 plus fees, with promotional day pricing until January 12, 2027. In a summer of mega-festivals, Bilbao BBK Live bets on an eclectic bill and long hours —from Basoa techno to Pixies rock— without moving from its hill. In this zine we draw it with a mountain, spotlights and a crowd: because summer is planned in December.',
      ],
      quote: '"From Basoa techno to Pixies: Kobetamendi orders its summer in three days."',
    },
  },
  {
    slug: 'en-nombre-de-otro-oriol-paulo-netflix',
    category: 'cine',
    motif: 'otro',
    kanji: '告',
    date: '2026-12-11',
    sources: [
      {
        title: 'Netflix — Oriol Paulo vuelve a Netflix con En nombre de otro, que se estrena el 11 de diciembre',
        url: 'https://about.netflix.com/es_es/news/oriol-paulo-returns-to-netflix-with-proxies-premiering-on-11-december',
      },
      {
        title: 'El País — Crítica de En nombre de otro: los excesos de Oriol Paulo, un prestidigitador del juego criminal',
        url: 'https://elpais.com/cultura/cine/2026-12-11/en-nombre-de-otro-los-excesos-de-oriol-paulo-un-prestidigitador-del-juego-criminal.html',
      },
      {
        title: 'Otros Cines — Crítica de En nombre de otro, película de Oriol Paulo con Eduard Fernández y Mario Casas',
        url: 'https://www.otroscines.com/post/critica-de-en-nombre-de-otro-pelicula-de-oriol-paulo-con-eduard-fernandez-mario-casas-blanca-suarez-y-nicolas-francella-netflix',
      },
      {
        title: 'SensaCine — 10 estrenos en Netflix: esta semana, uno de los casos criminales sin resolver más conocidos de la historia de Estados Unidos',
        url: 'https://www.sensacine.com/noticias/cine/noticia-1000234934/',
      },
      {
        title: 'Noche de Cine — En nombre de otro estrena el tráiler del thriller de Oriol Paulo para Netflix',
        url: 'https://www.nochedecine.com/2026/12/01/en-nombre-de-otro-estrena-el-trailer-del-thriller-de-oriol-paulo-para-netflix/',
      },
    ],
    es: {
      title: 'En nombre de otro: Oriol Paulo regresa a Netflix con una confesión de Nochebuena',
      deck: 'Eduard Fernández, Mario Casas, Blanca Suárez, Nicolás Francella y Alexandra Jiménez protagonizan el nuevo thriller del director de Contratiempo, ya disponible en Netflix en todo el mundo.',
      body: [
        'Netflix ya tiene en su catálogo En nombre de otro, el nuevo thriller de Oriol Paulo, uno de los cineastas que han redefinido el género en España en la última década. El estreno mundial llegó este viernes 11 de diciembre, y el director de Contratiempo, El inocente y Los renglones torcidos de Dios vuelve a firmar el guion junto a Guillem Clua y a rodar en Cataluña, esta vez con producción de su propia casa, Juanita Films, fundada con Libertad Ribera.',
        'El punto de partida cabe en una frase: la mañana de Nochebuena, un hombre entra en una comisaría y confiesa haber matado a dos personas… o tres. La película no se queda en el quién, sino en el porqué: qué busca quien se entrega justo ahora y qué pretende con una confesión que, poco a poco, se enreda con otro caso que parecía cerrado y que desafía toda lógica.',
        'El reparto es la carta de presentación: Eduard Fernández, Mario Casas, Blanca Suárez, Nicolás Francella y Alexandra Jiménez, con fotografía de Bernat Bosch y música de Fernando Velázquez. Paulo reúne así a dos actores fetiche del thriller español reciente —Fernández y Casas— y a una Suárez que vuelve al género: caras conocidas para un mecanismo de relojería que el director domina como pocos.',
        'La acogida crítica llega dividida y eso también cuenta: El País habla de «los excesos de Oriol Paulo, un prestidigitador del juego criminal» y elogia las interpretaciones, la persecución a pie y los primeros giros, pero reprocha las explicaciones de más y los trucos que se acumulan; Otros Cines lo ve «de a ratos inquietante y atrapante», aunque advierte de que pierde encanto por la compulsión a sumar capas. Más allá del titular, la operación importa: Netflix consolida el thriller español de autor como marca global y Paulo demuestra que se puede tener un sello —el giro, la culpa, la trampa— y producir desde casa. En este zine lo dibujamos con una comisaría, una lámpara y una confesión sobre la mesa: porque aquí el crimen empieza por una frase.',
      ],
      quote: '«Una confesión a las puertas de la Nochebuena: el thriller español vuelve a casa por Navidad.»',
    },
    en: {
      title: 'En nombre de otro: Oriol Paulo returns to Netflix with a Christmas Eve confession',
      deck: 'Eduard Fernández, Mario Casas, Blanca Suárez, Nicolás Francella and Alexandra Jiménez star in the new thriller from the director of Contratiempo, now available on Netflix worldwide.',
      body: [
        'Netflix now has En nombre de otro in its catalogue, the new thriller from Oriol Paulo, one of the filmmakers who have redefined the genre in Spain over the past decade. The worldwide release landed this Friday, December 11, and the director of Contratiempo, The Innocent and Los renglones torcidos de Dios again writes the script with Guillem Clua and shoots in Catalonia, this time through his own company, Juanita Films, founded with Libertad Ribera.',
        'The starting point fits in one sentence: on Christmas Eve morning, a man walks into a police station and confesses to killing two people… or three. The film does not stop at the who but at the why: what is the man who turns himself in now after, and what does he expect from a confession that, little by little, tangles with another case that seemed closed and defies all logic.',
        'The cast is the calling card: Eduard Fernández, Mario Casas, Blanca Suárez, Nicolás Francella and Alexandra Jiménez, with cinematography by Bernat Bosch and music by Fernando Velázquez. Paulo brings together two favourite actors of recent Spanish thriller —Fernández and Casas— and a Suárez returning to the genre: familiar faces for a clockwork mechanism the director masters like few others.',
        'Critical reception arrives split, and that counts too: El País calls it "the excesses of Oriol Paulo, a sleight-of-hand artist of the criminal game," praising the performances, the foot chase and the early twists while faulting the over-explanation and the piling-up of tricks; Otros Cines finds it "at times unsettling and gripping" but warns it loses charm to its compulsion to add layers. Beyond the headline, the move matters: Netflix consolidates auteur Spanish thriller as a global brand, and Paulo proves you can keep a signature —the twist, the guilt, the trap— while producing from home. In this zine we draw it with a police station, a lamp and a confession on the table: because here the crime begins with a sentence.',
      ],
      quote: '"A confession on the doorstep of Christmas Eve: Spanish thriller comes home for the holidays."',
    },
  },
  {
    slug: 'little-barrie-gravity-freeze-madrid',
    category: 'conciertos',
    motif: 'guitarra',
    kanji: '英',
    date: '2026-12-10',
    sources: [
      {
        title: 'Houston Party — Little Barrie agotan las entradas para el 10 de diciembre en Madrid',
        url: 'https://houstonpartymusic.com/news/3528/little-barrie-agotan-las-entradas-para-el-10-de-diciembre-en-madrid/',
      },
      {
        title: 'QConciertos — Little Barrie presentan Gravity Freeze en una gira por siete ciudades que cierra el aniversario de Houston Party',
        url: 'https://qconciertos.es/little-barrie-presentan-gravity-freeze-en-una-gira-por-siete-ciudades-que-cierra-el-aniversario-de-houston-party/',
      },
      {
        title: 'Rockandaluz — Little Barrie presenta «Gravity Freeze» en la Sala X de Sevilla',
        url: 'https://www.rockandaluz.com/articulo/n.php?subaction=showfull&id=1795776987&ucat=4&',
      },
    ],
    es: {
      title: 'Little Barrie cierra en Madrid un Gravity Freeze Tour de siete salas y entradas agotadas',
      deck: 'El trío británico de psych-funk y garage rock actúa esta noche en Canopy (Madrid), sold out y fiesta del 28º aniversario de Houston Party, tras pasar por Zaragoza, Oviedo, León, Barcelona, València y Sevilla.',
      body: [
        'Little Barrie cierran esta noche en Madrid su Gravity Freeze Tour, la gira española de siete ciudades con la que presentan su nuevo disco, Gravity Freeze (publicado el 22 de mayo). El concierto, en Canopy, está agotado y hace doblete como fiesta del 28º aniversario de Houston Party, la promotora que ha traído al trío británico: una noche de guitarras que arrancó el 3 de diciembre en Zaragoza y ha pasado por Oviedo, León, Barcelona, València y Sevilla.',
        'Little Barrie son un power trio —Barrie Cadogan a la voz y la guitarra, Lewis Wharton al bajo y la voz, Malcom Catto a la batería— que mezcla freakbeat, garage, psicodelia, surf y funk sin pedir permiso. Su nombre suena a serie para medio mundo: compusieron el tema principal de Better Call Saul. Pero su historia es más larga que ese riff: debutaron en 2005 con We Are Little Barrie, producido por Edwyn Collins, y llevan una carrera de culto entre Londres y las carreteras.',
        'El tour español es también una declaración de escala: siete salas, no pabellones. Zaragoza (La Lata de Bombillas), Oviedo (Sala Gong), León (Purple Weekend), Barcelona (Aclam Club), València (16 Toneladas), Sevilla (Sala X) y Madrid (Canopy). En un invierno de macroconciertos, Little Barrie defienden el formato que mejor les sienta: sudor, distancia corta y un repertorio que se toca, no se reproduce. Que dos de esas fechas hayan colgado el cartel de sold out —Barcelona y Madrid— dice algo del público.',
        'Que una banda con veinte años de carrera y un catálogo de culto cierre su gira en una sala de Madrid, en pleno diciembre, es la otra cara de la industria: la que no sale en las listas de récords pero sostiene la escena. Además del aniversario de Houston Party, la fecha celebra una forma de escuchar: el directo como experiencia irrepetible. En este zine lo dibujamos con una guitarra, un ampli y un rayo: porque el rock no se mide en butacas, se mide en decibelios.',
      ],
      quote: '«Siete salas, dos sold out y un aniversario: Little Barrie cierran el año a todo volumen.»',
    },
    en: {
      title: 'Little Barrie close a seven-club Gravity Freeze Tour in Madrid with sold-out rooms',
      deck: "The British psych-funk and garage-rock trio play Canopy in Madrid tonight, sold out and doubling as Houston Party's 28th-anniversary party, after stops in Zaragoza, Oviedo, León, Barcelona, València and Sevilla.",
      body: [
        'Little Barrie close in Madrid tonight their Gravity Freeze Tour, the seven-city Spanish run presenting their new album, Gravity Freeze (released May 22). The show, at Canopy, is sold out and doubles as the 28th-anniversary party of Houston Party, the promoter that brought the British trio over: a guitar night that began on December 3 in Zaragoza and has passed through Oviedo, León, Barcelona, València and Sevilla.',
        'Little Barrie are a power trio —Barrie Cadogan on vocals and guitar, Lewis Wharton on bass and vocals, Malcom Catto on drums— mixing freakbeat, garage, psychedelia, surf and funk without asking permission. Their name rings a bell for half the world: they composed the main theme for Better Call Saul. But their story is longer than that riff: they debuted in 2005 with We Are Little Barrie, produced by Edwyn Collins, and have built a cult career between London and the road.',
        'The Spanish tour is also a statement of scale: seven clubs, not arenas. Zaragoza (La Lata de Bombillas), Oviedo (Sala Gong), León (Purple Weekend), Barcelona (Aclam Club), València (16 Toneladas), Sevilla (Sala X) and Madrid (Canopy). In a winter of mega-concerts, Little Barrie defend the format that suits them best: sweat, short distance and a setlist that is played, not reproduced. That two of those dates have hung the sold-out sign —Barcelona and Madrid— says something about the audience.',
        "That a band with twenty years of career and a cult catalogue closes its tour in a Madrid club, in mid-December, is the other face of the industry: the one that does not make record-book lists but sustains the scene. Alongside Houston Party's anniversary, the date celebrates a way of listening: live music as an unrepeatable experience. In this zine we draw it with a guitar, an amp and a bolt of lightning: because rock is not measured in seats, it is measured in decibels.",
      ],
      quote: '"Seven clubs, two sold-outs and an anniversary: Little Barrie close the year at full volume."',
    },
  },
  {
    slug: 'cine-espanol-record-taquilla-2026',
    category: 'cine',
    motif: 'taquilla',
    kanji: '億',
    date: '2026-12-10',
    sources: [
      {
        title: 'La Voz de Galicia — Récord histórico de recaudación en los cines españoles en 2026 al superar los 133 millones de euros',
        url: 'https://www.lavozdegalicia.es/noticia/cultura/2026/12/10/record-historico-recaudacion-cines-2026-superar-133-millones-euros/0003_202612G10P32992.htm',
      },
      {
        title: 'EFE — Récord histórico de recaudación en cines en 2026 tras superar los 133 millones de euros',
        url: 'https://efe.com/cultura/2026-12-09/record-historico-recaudacion-cines-espana-bola-negra/',
      },
      {
        title: 'elDiario.es — El éxito de \'La bola negra\' y \'Torrente\' llevan al cine español al mejor dato en taquilla de su historia',
        url: 'https://www.eldiario.es/cultura/cine/exito-bola-negra-torrente-llevan-cine-espanol-mejor-dato-taquilla-historia_1_13723303.html',
      },
      {
        title: 'Cine con Ñ — 2026 ya es el mejor año en taquilla del cine español al superar los 131 millones de euros',
        url: 'https://cineconn.es/taquilla-cine-espanol-2026-mejor-ano-historia-2014/',
      },
      {
        title: 'La Vanguardia — El cine español logra una cifra histórica en taquilla gracias al éxito de \'La bola negra\' y \'Torrente presidente\'',
        url: 'https://www.lavanguardia.com/cultura/20261209/11703932/cine-espanol-logra-cifra-historica-taquilla-gracias-exito-bola-negra-torrente-presidente.html',
      },
    ],
    es: {
      title: 'El cine español firma su mejor año de taquilla: 133 millones y un récord que esperaba desde 2014',
      deck: 'La bola negra (41,5 millones y más de seis millones de entradas) y Torrente, presidente (28 y 3,7) empujan una recaudación histórica: Rentrak sitúa 2026 en 133 millones, por encima de los 131,8 de 2014. Las entradas, 19,5 millones, aún no alcanzan las 22,4 de aquel año.',
      body: [
        'El cine español ya tiene el mejor año de taquilla de su historia en euros. Las fuentes de Rentrak Spain confirmaban este 9 de diciembre que la recaudación de 2026 ha superado los 133 millones de euros, por encima de los 131,79 millones de 2014, el techo que parecía inalcanzable desde hacía una década. La otra cara del dato: en espectadores no hay récord. Con 19,5 millones de entradas vendidas, 2026 sigue por debajo de las 22,4 millones de hace doce años, cuando Ocho apellidos vascos sola sumó 9,5 millones. Diciembre aún puede recortar la distancia, pero el hito es de caja, no de butaca.',
        'Los dos motores tienen nombre. La bola negra, de Javier Calvo y Javier Ambrossi, acumula cerca de 41 millones de euros y más de seis millones de espectadores desde su estreno el 25 de noviembre, y seguirá en cartel hasta final de año antes de pasar a las plataformas. Torrente, presidente suma 28 millones y 3,7 millones de entradas. Entre las dos rozan los 70 millones: sin ellas, el resto del cine español sumaría unos 60, una cifra parecida a la de 2025. El Top 5 lo completan Tadeo Jones y la lámpara maravillosa (8 millones y 1,2 de espectadores), Aída y vuelta (5 y 734.000) y El ser querido (4,5 y 686.000).',
        'El récord tiene otra lectura: La bola negra ha superado en recaudación dentro de España a dos fenómenos globales como Spiderman: Brand New Day (40,1 millones y 4,48 millones de espectadores) y La Odisea, de Christopher Nolan (39,6 y 3 millones), y se ha convertido en la tercera película española más taquillera de la historia, con 41,5 millones: por delante solo quedan Ocho apellidos vascos (56) y Lo imposible (42), a la que probablemente supere en los próximos días. El analista Pau Brunet avanzó los datos del fin de semana y el marco del ICAA sigue siendo el mismo: cinco años por debajo de los 100 millones y una recuperación que parecía estancada en los 80. El 18 de diciembre llegan Los Vengadores y Dune 3; el margen debería aguantar.',
        'La industria celebra, pero el dibujo es de dos películas-evento sosteniendo el año. El propio Cine con Ñ advierte de la dependencia de los taquillazos y de una comedia local que sigue mandando cuando no hay fenómeno. La temporada de premios —nominaciones Goya el 15 de diciembre, gala el 6 de febrero— puede estirar la vida en salas de La bola negra y El ser querido. En este zine lo dibujamos como una taquilla con flecha ascendente y monedas: porque un récord también es una cola de gente.',
      ],
      quote: '«133 millones de euros: el cine español bate su récord de caja, aunque no el de espectadores.»',
    },
    en: {
      title: 'Spanish cinema posts its best box-office year: €133m and a record it had waited for since 2014',
      deck: 'La bola negra (€41.5m and more than six million admissions) and Torrente, presidente (€28m and 3.7m) drive a historic haul: Rentrak puts 2026 at €133m, above 2014\'s €131.8m. Admissions, at 19.5 million, still lag that year\'s 22.4 million.',
      body: [
        'Spanish cinema now has what is, in euros, the best box-office year in its history. Rentrak Spain sources confirmed on December 9 that 2026 receipts have passed €133 million, above 2014\'s €131.79 million, a ceiling that had seemed out of reach for a decade. The other side of the figure: there is no admissions record. With 19.5 million tickets sold, 2026 remains below the 22.4 million of twelve years ago, when Ocho apellidos vascos alone drew 9.5 million. December can still narrow the gap, but the milestone is one of cash, not seats.',
        'The two engines have names. La bola negra, by Javier Calvo and Javier Ambrossi, has taken close to €41 million and more than six million admissions since its November 25 release, and will stay in theatres until the end of the year before moving to streaming. Torrente, presidente adds €28 million and 3.7 million tickets. Together they approach €70 million: without them, the rest of Spanish cinema would total around €60 million, similar to 2025. The top five is completed by Tadeo Jones y la lámpara maravillosa (€8m and 1.2m admissions), Aída y vuelta (€5m and 734,000) and El ser querido (€4.5m and 686,000).',
        'The record has another reading: La bola negra has out-grossed in Spain two global phenomena, Spider-Man: Brand New Day (€40.1m and 4.48 million admissions) and Christopher Nolan\'s The Odyssey (€39.6m and 3 million), and is now the third highest-grossing Spanish film ever, at €41.5 million: only Ocho apellidos vascos (€56m) and Lo imposible (€42m) remain ahead, and it will likely pass the latter within days. Analyst Pau Brunet advanced the weekend figures, and the ICAA frame is unchanged: five years below €100 million and a recovery that seemed stuck around €80 million. On December 18 arrive The Avengers and Dune 3; the margin should hold.',
        'The industry celebrates, but the picture is two event films carrying the year. Cine con Ñ itself warns about dependence on blockbusters and a local comedy that still rules when there is no phenomenon. Awards season —Goya nominations on December 15, the gala on February 6— may stretch the theatrical life of La bola negra and El ser querido. In this zine we draw it as a box office with a rising arrow and coins: because a record is also a queue.',
      ],
      quote: '"€133 million: Spanish cinema breaks its box-office record — though not its admissions record."',
    },
  },
  {
    slug: 'canela-party-2027-20-aniversario',
    category: 'festivales',
    motif: 'canela',
    kanji: '祝',
    date: '2026-12-09',
    sources: [
      {
        title: 'Rock and Roll Army — Canela Party 2027 anuncia segunda tanda de confirmaciones',
        url: 'https://www.rockandrollarmy.com/magazine/2026/12/09/canela-party-2027-anuncia-segunda-tanda-de-confirmaciones/',
      },
      {
        title: 'La Opinión de Málaga — El Canela 2027 sigue afinando su cartel con nuevos nombres',
        url: 'https://www.laopiniondemalaga.es/cultura-espectaculos/2026/12/09/canela-2027-sigue-afinando-cartel-137311208.html',
      },
      {
        title: 'Crazy Minds — Canela Party 2027: cartel, entradas y fechas',
        url: 'https://crazyminds.es/festivales/canela-party/',
      },
    ],
    es: {
      title: 'Canela Party 2027: 20 años, dos escenarios y una segunda tanda que mira a The Rapture',
      deck: 'Del 26 al 28 de agosto en el Recinto Ferial de Torremolinos: Alcalá Norte, Gurriers, Mujeres, Los Punsetes, The Rapture, Slow Pulp y Triángulo de Amor Bizarro se suman a un cartel que ya tenía a Rodrigo Cuevas y Maria Arnal.',
      body: [
        'Canela Party anunció este miércoles 9 de diciembre la segunda tanda de nombres para su edición de 2027, la del vigésimo aniversario. El festival volverá al Recinto Ferial de Torremolinos del jueves 26 al sábado 28 de agosto, tres jornadas con dos escenarios —Fistro y Jarl— y una regla que ya es marca de la casa: cero solapes entre conciertos. La edición de 2026 reunió a 16.500 personas; la de 2027 quiere celebrar dos décadas con la misma mezcla de cercanía y cartel imposible.',
        'A la primera ronda —Agriculture, DITZ, Maria Arnal, Nothing, paco te quiero, Perfecto Miserable, Rodrigo Cuevas, Ratboys y Rolling Blackouts C.F.— se suman ahora Alcalá Norte, Citizen (EE UU), Gurriers (Irlanda), Hofe, Mujeres, Los Punsetes, The Rapture (EE UU), Slow Pulp (EE UU) y Triángulo de Amor Bizarro. El anuncio incluye además los primeros conciertos en España de Mrs. Magician (EE UU), Swapmeet (Australia) y Tigers Jaw (EE UU): guitarras, ruido y melodía en la misma playa.',
        'El formato es la tesis: dos escenarios sin solapes, tres días y una fiesta de disfraces para cerrar el sábado. Los abonos ya están a la venta y los packs de descuento dejan el pase en 99 euros si se compran dos, o 95 si son cuatro. SON Estrella Galicia vuelve a presentar una edición que se piensa como quedada más que como macroevento: allí caben el post-punk de Gurriers y la verbena de Rodrigo Cuevas sin que ninguno tenga que esperar turno.',
        'En un verano cada vez más dominado por festivales de carteles gigantes y recintos intercambiables, Canela defiende lo contrario: capacidad contenida, programación de autor y Torremolinos como casa. Veinte años después, el festival que empezó como una fiesta de amigos sigue afinando su cartel con nombres que no salen en todos los titulares pero llenan todas las conversaciones. En este zine lo dibujamos con una piña, confeti y dos torres de escenario: porque cumplir 20 años también es montar una fiesta.',
      ],
      quote: '«Dos escenarios, cero solapes y 16.500 personas: Canela Party cumple 20 años a su manera.»',
    },
    en: {
      title: 'Canela Party 2027: 20 years, two stages and a second wave eyeing The Rapture',
      deck: 'August 26-28 at Torremolinos\' Recinto Ferial: Alcalá Norte, Gurriers, Mujeres, Los Punsetes, The Rapture, Slow Pulp and Triángulo de Amor Bizarro join a bill that already had Rodrigo Cuevas and Maria Arnal.',
      body: [
        'Canela Party announced on Wednesday, December 9 its second wave of names for 2027, the twentieth-anniversary edition. The festival returns to Torremolinos\' Recinto Ferial from Thursday, August 26 to Saturday, August 28: three days, two stages —Fistro and Jarl— and a rule that is now house style: no overlaps between concerts. The 2026 edition drew 16,500 people; the 2027 one wants to celebrate two decades with the same mix of closeness and impossible lineup.',
        'To the first round —Agriculture, DITZ, Maria Arnal, Nothing, paco te quiero, Perfecto Miserable, Rodrigo Cuevas, Ratboys and Rolling Blackouts C.F.— now add Alcalá Norte, Citizen (USA), Gurriers (Ireland), Hofe, Mujeres, Los Punsetes, The Rapture (USA), Slow Pulp (USA) and Triángulo de Amor Bizarro. The announcement also includes the first Spanish shows by Mrs. Magician (USA), Swapmeet (Australia) and Tigers Jaw (USA): guitars, noise and melody on the same beach.',
        'The format is the thesis: two stages without overlaps, three days and a costume party to close Saturday. Passes are already on sale and discount packs bring the pass to €99 when buying two, or €95 for four. SON Estrella Galicia again presents an edition conceived as a gathering rather than a mega-event: Gurriers\' post-punk and Rodrigo Cuevas\' street party both fit without anyone waiting their turn.',
        'In a summer increasingly dominated by giant lineups and interchangeable sites, Canela defends the opposite: contained capacity, auteur programming and Torremolinos as home. Twenty years on, the festival that began as a friends\' party keeps refining a bill with names that don\'t make every headline but fill every conversation. In this zine we draw it with a pineapple, confetti and two stage towers: because turning 20 also means throwing a party.',
      ],
      quote: '"Two stages, zero overlaps and 16,500 people: Canela Party turns 20 its own way."',
    },
  },
  {
    slug: 'goya-2027-232-peliculas-pamplona',
    category: 'cine',
    motif: 'goya',
    kanji: '賞',
    date: '2026-12-27',
    sources: [
      {
        title: "Heraldo — La bola negra, El ser querido y Amarga Navidad, favoritas en las nominaciones de los Goya 2027",
        url: 'https://www.heraldo.es/noticias/ocio-y-cultura/2026/12/15/bola-negra-ser-querido-amarga-navidad-favoritas-las-nominaciones-los-goya-2027-2077264.html',
      },
      {
        title: "20minutos / Cinemanía — Premios Goya 2027: 'La bola negra' arrasa con 20 nominaciones por delante de 'El ser querido' y 'Amarga Navidad'",
        url: 'https://www.20minutos.es/cinemania/noticias/premios-goya-2027-directo-nominaciones-mejor-cine-espanol_7073270_6.html',
      },
      {
        title: "eCartelera — Nominaciones a los Goya 2027: 'La bola negra' iguala el récord de 'El buen patrón' con 20 candidaturas",
        url: 'https://www.ecartelera.com/noticias/nominaciones-premios-goya-2027-84158/',
      },
      {
        title: 'No Solo Cine — Lista completa de nominaciones de los premios Goya 2027',
        url: 'https://www.nosolocine.net/lista-completa-de-nominaciones-de-los-premios-goya-2027-se-han-dado-a-conocer-hoy-martes-15-de-diciembre-de-2026/',
      },
      {
        title: 'Academia de Cine — 232 largometrajes españoles aspiran a los Goya 2027',
        url: 'https://www.academiadecine.com/2026/11/24/232-largometrajes-espanoles-aspiran-a-los-premios-goya-2027/',
      },
      {
        title: 'Box Office ES — Los nominados se anunciarán el 15 de diciembre',
        url: 'https://box-office.es/news/los-nominados-a-los-premios-goya-2027-se-anunciaran-el-proximo-15-de-diciembre/',
      },
      {
        title: 'Academia de Cine — Carmen Machi presentará los Premios Goya 2027',
        url: 'https://www.academiadecine.com/2026/12/09/carmen-machi-presentara-los-premios-goya-2027/',
      },
      {
        title: 'ABC — Carmen Machi presentará la Gala de los Premios Goya 2027 con guión de Félix Sabroso',
        url: 'https://www.abc.es/cultura/carmen-machi-presentara-gala-premios-goya-2027-20261209121839-nt.html',
      },
      {
        title: 'Academia de Cine — Carmen Maura, Goya de Honor 2027',
        url: 'https://www.academiadecine.com/2026-12-21/carmen-maura-goya-de-honor-2027/',
      },
      {
        title: "eCartelera — Carmen Maura, reconocida con el Goya de Honor 2027 por una carrera referente",
        url: 'https://www.ecartelera.com/noticias/carmen-maura-goya-honor-2027-84170/',
      },
      {
        title: 'Premios Goya — 41 edición',
        url: 'https://www.premiosgoya.com/41-edicion/',
      },
    ],
    es: {
      title: "Goya 2027: 'La bola negra' iguala el récord con 20 nominaciones y el 6 de febrero se juega en Pamplona",
      deck: "La película de Los Javis lidera la carrera de la 41ª edición con 20 candidaturas —récord compartido con El buen patrón— por delante de El ser querido (14) y Amarga Navidad (9); 5 minutos más suma 7, Sacamantecas 6 y Yo no moriré de amor 5.",
      body: [
        'La Academia de Cine ha confirmado que 232 largometrajes españoles aspiran a los Goya 2027: 139 de ficción, 85 documentales y 8 de animación. Son catorce más que el año pasado, y entre ellos hay 75 óperas primas: casi un tercio de la carrera lo firman cineastas que van a por su primer cabezón.',
        'El desglose completo da la medida del año: 145 guiones originales y 44 adaptados, 19 películas europeas y 19 iberoamericanas compitiendo en sus categorías, y 45 cortometrajes repartidos a partes iguales entre ficción, documental y animación. En la lista larga conviven los nombres esperados —La bola negra, Amarga Navidad, Karateka— con debuts que nadie tenía apuntados.',
        'La lista que leyeron Irene Escolar y Ricardo Gómez el martes 15 de diciembre confirmó el favoritismo: La bola negra, de Javier Ambrossi y Javier Calvo, suma 20 nominaciones e iguala el récord que El buen patrón firmó en 2021. Le siguen El ser querido, de Rodrigo Sorogoyen, con 14; Amarga Navidad, de Pedro Almodóvar, con 9; 5 minutos más, de Javier Ruiz Caldera, con 7; Sacamantecas, con 6; y Yo no moriré de amor, de Marta Matute, con 5. Mejor película se decide entre 5 minutos más, El director, El ser querido, La bola negra y Tres adioses. En dirección compiten Ruiz Caldera, Almodóvar, Sorogoyen, Ambrossi y Calvo e Isabel Coixet. En interpretación, Bárbara Lennie, Carmen Maura, Victoria Luengo, Marina Salas y Aina Clotet; y Álvaro Cervantes, David Verdaguer, Eduard Fernández, Javier Bardem y Alberto San Juan. La bola negra coloca además a Lola Dueñas, Penélope Cruz, Carlos González, Miguel Bernardeau, Yenesi y Guitarricadelafuente entre sus candidatos.',
        'Con la lista ya sobre la mesa, la gala mantiene presentadora con nombre propio: Carmen Machi conducirá la 41ª edición el sábado 6 de febrero de 2027 en el Navarra Arena de Pamplona, con guion de Félix Sabroso y dirección de Ángel Custodio y Tinet Rubira. La actriz vuelve al escenario de los Goya dieciocho años después de presentarlos en 2009 y llega con un mensaje de celebración: «Estamos viviendo un año de cine español esplendoroso». El 21 de diciembre se confirmó también quién abre la noche: Carmen Maura recibirá el Goya de Honor 2027. Madrileña de septiembre de 1945, casi sesenta años de carrera y más de 150 películas a la espalda, la Academia la define como «la mejor comediante viva del cine europeo»; y como además sigue nominada este año por Calle Málaga, puede acabar la gala con dos cabezones bajo el brazo. En la misma jornada del 15, La bola negra pasó el corte de los Oscar en cinco categorías —película internacional, casting, fotografía, banda sonora y canción original—, así que diciembre y enero van a ser un serial en sí mismos: Goya, shortlist, Feroz, campaña y alfombra roja.',
      ],
      quote: '«20 nominaciones: La bola negra no rompe el récord de El buen patrón, lo comparte —y convierte los Goya en una carrera de tres.»',
    },
    en: {
      title: "Goya 2027: 'La bola negra' ties the record with 20 nominations, and the race is settled in Pamplona on February 6",
      deck: "Los Javis' film leads the 41st edition with 20 nominations —a record shared with El buen patrón— ahead of El ser querido (14) and Amarga Navidad (9); 5 minutos más takes 7, Sacamantecas 6 and Yo no moriré de amor 5.",
      body: [
        'Spain\'s Film Academy has confirmed 232 Spanish features in the race for the 2027 Goya Awards: 139 fiction films, 85 documentaries and 8 animated works. That is fourteen more than last year, and 75 of them are first features: nearly a third of the field is chasing a first-ever bust of Goya.',
        'The full breakdown measures the year: 145 original screenplays and 44 adapted, 19 European and 19 Ibero-American films competing in their categories, and 45 shorts split evenly between fiction, documentary and animation. The longlist mixes the expected names —La bola negra, Amarga Navidad, Karateka— with debuts nobody had pencilled in.',
        'The list read by Irene Escolar and Ricardo Gómez on Tuesday, December 15 confirmed the favourites: La bola negra, by Javier Ambrossi and Javier Calvo, takes 20 nominations and matches the record El buen patrón set in 2021. Behind come El ser querido, by Rodrigo Sorogoyen, with 14; Amarga Navidad, by Pedro Almodóvar, with 9; 5 minutos más, by Javier Ruiz Caldera, with 7; Sacamantecas, with 6; and Yo no moriré de amor, by Marta Matute, with 5. Best picture is between 5 minutos más, El director, El ser querido, La bola negra and Tres adioses. Directing nominees are Ruiz Caldera, Almodóvar, Sorogoyen, Ambrossi and Calvo, and Isabel Coixet. In acting: Bárbara Lennie, Carmen Maura, Victoria Luengo, Marina Salas and Aina Clotet; and Álvaro Cervantes, David Verdaguer, Eduard Fernández, Javier Bardem and Alberto San Juan. La bola negra also places Lola Dueñas, Penélope Cruz, Carlos González, Miguel Bernardeau, Yenesi and Guitarricadelafuente among its nominees.',
        'With the list now on the table, the gala still has a host with a name: Carmen Machi will emcee the 41st edition on Saturday, February 6, 2027 at Navarra Arena in Pamplona, with a script by Félix Sabroso and direction by Ángel Custodio and Tinet Rubira. The actress returns to the Goya stage eighteen years after hosting in 2009, carrying a message of celebration: "We are living a splendid year for Spanish cinema." On December 21 the academy also confirmed who opens the night: Carmen Maura will receive the 2027 Goya de Honor. Born in Madrid in September 1945, with almost sixty years of career and more than 150 films behind her, the academy calls her "the best living comedienne in European cinema"; and since she is also nominated this year for Calle Málaga, she could leave the gala with two busts under her arm. On the same day, December 15, La bola negra cleared the Oscars shortlist in five categories —international feature, casting, cinematography, score and original song—, so December and January will be a serial in themselves: Goya, shortlist, Feroz, campaign trail and red carpet.',
      ],
      quote: '"20 nominations: La bola negra does not break El buen patrón\'s record, it shares it — and turns the Goyas into a three-way race."',
    },
  },
  {
    slug: 'matar-a-un-oso-cachou-valle-aran',
    category: 'series',
    motif: 'oso',
    kanji: '熊',
    date: '2026-12-10',
    sources: [
      {
        title: 'Movistar Plus+ — Tráiler y cartel de Matar a un oso, que se estrena el 10 de diciembre',
        url: 'https://www.movistarplus.es/comunicacion/notas-de-prensa/trailer-cartel-matar-a-un-oso-serie-original-movistar-plus-creada-por-jorge-y-alberto-sanchez-cabezudo-se-estrenara-el-10-de-diciembre/',
      },
      {
        title: 'Audiovisual451 — Matar a un oso, estreno 10 de diciembre en Movistar Plus+',
        url: 'https://www.audiovisual451.com/matar-a-un-oso-estreno-10-de-diciembre-en-movistar-plus/',
      },
      {
        title: 'Fuera de Series — Crítica de Matar a un oso (sin spoilers)',
        url: 'https://fueradeseries.com/critica-de-matar-a-un-oso-sin-spoilers-movistar-plus/',
      },
      {
        title: 'elDiario.es Vertele — Las 10 grandes series de diciembre: calendario de estrenos',
        url: 'https://www.eldiario.es/vertele/noticias/10-grandes-series-diciembre-calendario-estrenos-nuevo-harry-potter-final-emily-in-paris_1_13697774.html',
      },
    ],
    es: {
      title: 'Matar a un oso: el caso Cachou convierte el Valle de Arán en el thriller del 10 de diciembre',
      deck: 'Movistar Plus+ estrena hoy la serie de los hermanos Sánchez-Cabezudo con Eduard Fernández: seis episodios ya disponibles, seis puntos de vista sobre la muerte de un oso que se investigó como un homicidio.',
      body: [
        'Movistar Plus+ estrena hoy, 10 de diciembre, Matar a un oso, la nueva serie de Jorge y Alberto Sánchez-Cabezudo, los creadores de Nos vemos en otra vida. Los seis episodios llegan completos a la plataforma y parten de un caso real que parecía imposible de ficcionalizar: la muerte del oso Cachou en el Valle de Arán durante el confinamiento, investigada por la justicia como si se tratara de un asesinato. La crítica la recibe como un thriller rural que mide el choque entre la modernidad y el mundo de siempre.',
        'La estructura es la firma de la casa: seis episodios y cada uno contado desde una perspectiva distinta —la jueza, el jefe policial, el político y ganadero sospechoso, los agentes rurales, la técnica de medio ambiente—. Nadie tiene la historia completa; el espectador la monta como un puzle donde cada pieza esconde algo.',
        'Eduard Fernández encabeza un reparto con Nora Navas, en otra incursión del actor en el thriller de autor después de una década de papeles que ya son historia del cine español. Los Cabezudo vuelven al formato que mejor dominan: el crimen real contado sin morbo, con el paisaje —aquí, un Pirineo nevado y cerrado sobre sí mismo— como un personaje más.',
        'Que la muerte de un animal protegido llegara a instruirse como homicidio dice mucho del caso y de la serie: el oso no es la excusa, es el espejo. Ganaderos, conservacionistas, política local y Guardia Civil compartían un valle pequeño donde todos se conocían. Diciembre estrena muchas series; pocas tienen un sumario real detrás.',
      ],
      quote: '«Un oso muerto, un valle cerrado y seis versiones: el true crime español ya no necesita mirar fuera.»',
    },
    en: {
      title: 'Matar a un oso: the Cachou case turns the Aran Valley into December 10\'s thriller',
      deck: 'Movistar Plus+ premieres today the Sánchez-Cabezudo brothers\' series with Eduard Fernández: six episodes available now, six points of view on a bear\'s death investigated like a homicide.',
      body: [
        'Movistar Plus+ premieres today, December 10, Matar a un oso (To Kill a Bear), the new series from Jorge and Alberto Sánchez-Cabezudo, the creators of Nos vemos en otra vida. All six episodes arrive at once on the platform, starting from a true case that seemed impossible to fictionalize: the death of the bear Cachou in the Aran Valley during lockdown, investigated by the courts as if it were a murder. Reviewers greet it as a rural thriller measuring the clash between modernity and the old world.',
        'The structure is the house signature: six episodes, each told from a different perspective —the judge, the police chief, the politician-rancher suspect, the rural agents, the environmental technician. Nobody holds the whole story; the viewer assembles it like a puzzle where every piece hides something.',
        'Eduard Fernández heads a cast that includes Nora Navas, another turn into auteur thriller for an actor whose last decade of roles is already Spanish film history. The Cabezudos return to the format they master best: real crime told without morbidness, with the landscape —here, a snowed-in Pyrenees closed in on itself— as one more character.',
        'That the death of a protected animal was ever prosecuted like a homicide says a lot about the case and the series: the bear is not the excuse, it is the mirror. Ranchers, conservationists, local politics and the Guardia Civil shared one small valley where everyone knew everyone. December premieres many series; few have a real case file behind them.',
      ],
      quote: '"One dead bear, one closed valley, six versions: Spanish true crime no longer needs to look abroad."',
    },
  },
  {
    slug: 'caldas-el-ultimo-barco-vigo',
    category: 'series',
    motif: 'barco',
    kanji: '船',
    date: '2026-12-04',
    sources: [
      {
        title: 'elDiario.es Vertele — Las 10 grandes series de diciembre: calendario de estrenos',
        url: 'https://www.eldiario.es/vertele/noticias/10-grandes-series-diciembre-calendario-estrenos-nuevo-harry-potter-final-emily-in-paris_1_13697774.html',
      },
    ],
    es: {
      title: 'Caldas: El último barco — Vigo amanece en Disney+ con su noir más querido',
      deck: 'Javier Gutiérrez es el inspector Leo Caldas y Hovik Keuchkerian su ayudante Estévez en la adaptación de la novela de Domingo Villar, estrenada el 2 de diciembre.',
      body: [
        'Desde el 2 de diciembre, Disney+ tiene ría: Caldas: El último barco adapta la tercera novela del inspector Leo Caldas, escrita por el vigués Domingo Villar, fallecido en 2022. El autor participó en el desarrollo temprano de la serie, y eso se nota en el respeto al material: esto es adaptación, no reinterpretación.',
        'Javier Gutiérrez (Campeones, La línea invisible) da vida a Caldas, el inspector melancólico que cocina para uno y escucha jazz en la radio; Hovik Keuchkerian es Estévez, su ayudante de Ourense, todo impulso donde Caldas es pausa. La desaparición de Mónica Andrade, hija de un prestigioso cirujano vigués, los mete en una Vigo de mareas, bateas y silencios de familia.',
        'Seis capítulos para un caso que en la novela se resuelve con paciencia de pescador. El noir gallego tiene una gramática propia —la lluvia no es decorado, es horario; el mar no es postal, es industria— y la serie la filma en localización real, con el acento y el tempo de la ría intactos.',
        'Villar vendió más de un millón de libros con Caldas y convirtió Vigo en parada obligatoria del género. Que su último barco zarpe ahora en una plataforma global es la clase de justicia poética que el cine español suele reservar para sus guiones: el escritor que puso una ciudad en el mapa del noir la ve, póstumamente, en pantalla.',
      ],
      quote: '«Caldas no corre: espera. El noir gallego consiste en saber que la marea siempre devuelve algo.»',
    },
    en: {
      title: 'Caldas: El último barco — Vigo wakes up on Disney+ with its most beloved noir',
      deck: 'Javier Gutiérrez is inspector Leo Caldas and Hovik Keuchkerian his aide Estévez in the adaptation of Domingo Villar\'s novel, premiered December 2.',
      body: [
        'Since December 2, Disney+ has an estuary: Caldas: El último barco (The Last Boat) adapts the third Leo Caldas novel by Vigo-born writer Domingo Villar, who died in 2022. The author joined the series\' early development, and the respect for the material shows: this is adaptation, not reinvention.',
        'Javier Gutiérrez (Champions, The Invisible Line) plays Caldas, the melancholy inspector who cooks for one and listens to jazz on the radio; Hovik Keuchkerian is Estévez, his aide from Ourense, all impulse where Caldas is pause. The disappearance of Mónica Andrade, daughter of a prestigious Vigo surgeon, pulls them into a Vigo of tides, mussel rafts and family silences.',
        'Six chapters for a case the novel solves with a fisherman\'s patience. Galician noir has its own grammar —rain is not set dressing, it is a timetable; the sea is not a postcard, it is an industry— and the series shoots on real locations with the estuary\'s accent and tempo intact.',
        'Villar sold over a million Caldas books and made Vigo a mandatory stop for the genre. That his last boat now sails on a global platform is the kind of poetic justice Spanish cinema usually reserves for its scripts: the writer who put a city on the noir map sees it, posthumously, on screen.',
      ],
      quote: '"Caldas doesn\'t run: he waits. Galician noir is knowing the tide always returns something."',
    },
  },
  {
    slug: 'marusia-escuela-naval-marin',
    category: 'series',
    motif: 'ancla',
    kanji: '海',
    date: '2026-12-02',
    sources: [
      {
        title: 'elDiario.es Vertele — Las 10 grandes series de diciembre: calendario de estrenos',
        url: 'https://www.eldiario.es/vertele/noticias/10-grandes-series-diciembre-calendario-estrenos-nuevo-harry-potter-final-emily-in-paris_1_13697774.html',
      },
    ],
    es: {
      title: 'Marusía. Viento de honor: Telecinco entra en la Escuela Naval donde se formaron Felipe VI y Leonor',
      deck: 'Lucía Jiménez y Alfonso Bassave mandan en la primera ficción nacional rodada dentro de la Armada: un suicidio oficial con demasiadas preguntas abiertas.',
      body: [
        'Telecinco estrenó el 2 de diciembre Marusía. Viento de honor, la primera ficción española rodada íntegramente dentro de la Escuela Naval Militar de Marín (Pontevedra), con asesoramiento directo de la Armada. Es el mismo patio de armas donde se formaron Felipe VI y la princesa Leonor: el decorado no se construyó, se heredó.',
        'La trama arranca donde duelen las instituciones: la muerte de un alumno, archivada oficialmente como suicidio, deja preguntas que nadie quiere responder. La comandante directora Teresa Ibarra (Lucía Jiménez) y el teniente coronel Jorge Carvajal (Alfonso Bassave) tiran de hilos opuestos —el honor del cuerpo y la verdad del caso— con Miquel Fernández completando el triángulo.',
        'El título no es casual: marusía es el viento súbito y traicionero que entra por la ría de Pontevedra y voltea embarcaciones en minutos. La serie lo usa como tesis: dentro de una institución centenaria, la calma es superficie y el golpe viene de donde menos se espera.',
        'Es la apuesta más arriesgada de la ficción generalista en años: un thriller militar en horario de máxima audiencia, con la Armada como coprotagonista y sin red de género previo en España. Si funciona, abre una puerta —la de las instituciones como escenario— que las plataformas llevaban tiempo tocando desde fuera.',
      ],
      quote: '«Marusía: el viento que voltea barcos en minutos. También instituciones.»',
    },
    en: {
      title: 'Marusía. Viento de honor: Telecinco enters the Naval School where Felipe VI and Leonor trained',
      deck: 'Lucía Jiménez and Alfonso Bassave command the first Spanish fiction shot inside the Navy: an official suicide with too many open questions.',
      body: [
        'On December 2, Telecinco premiered Marusía. Viento de honor (Wind of Honor), the first Spanish fiction filmed entirely inside the Naval Military School of Marín (Pontevedra), with direct advisory from the Navy. It is the same parade ground where Felipe VI and Princess Leonor trained: the set was not built, it was inherited.',
        'The plot starts where institutions hurt: a cadet\'s death, officially filed as suicide, leaves questions nobody wants answered. Commanding director Teresa Ibarra (Lucía Jiménez) and lieutenant colonel Jorge Carvajal (Alfonso Bassave) pull opposite threads —the corps\' honor and the case\'s truth— with Miquel Fernández completing the triangle.',
        'The title is no accident: a marusía is the sudden, treacherous wind that sweeps into the Pontevedra estuary and capsizes boats in minutes. The series uses it as thesis: inside a centuries-old institution, calm is surface and the blow comes from where you least expect.',
        'It is the riskiest bet in Spanish broadcast fiction in years: a military thriller in prime time, with the Navy as co-star and no prior genre safety net in Spain. If it works, it opens a door —institutions as a stage— that streaming platforms have been knocking on from outside.',
      ],
      quote: '"Marusía: the wind that capsizes boats in minutes. Institutions too."',
    },
  },
  {
    slug: 'hormiguero-revuelta-guerra-access-diciembre',
    category: 'tv',
    motif: 'late',
    kanji: '夜',
    date: '2026-12-12',
    sources: [
      {
        title: 'FormulaTV — Audiencias del jueves 10 de diciembre: El Hormiguero (15,2%) doblega a La Revuelta con Arguiñano',
        url: 'https://www.formulatv.com/noticias/audiencias-jueves-10-diciembre-perro-andaluz-138956/',
      },
      {
        title: 'Barlovento Comunicación — Audiencias 10 de diciembre 2026',
        url: 'https://barloventocomunicacion.es/audiencias-diarias/audiencias-10-de-diciembre-2026/',
      },
      {
        title: 'elDiario.es Vertele — Audiencias del jueves 3 de diciembre: El Hormiguero cierra su mejor semana del curso',
        url: 'https://www.eldiario.es/vertele/audiencias-tv/jueves-3-diciembre-2026-hormiguero-cierra-triunfo-mejor-semana-curso-tierras-no-aprovecha-despues-antena-3_1_13716086.html',
      },
      {
        title: 'elDiario.es Vertele — Audiencias del martes 1 de diciembre: El Hormiguero lidera con los mejores datos del curso',
        url: 'https://www.eldiario.es/vertele/audiencias-tv/martes-1-diciembre-2026-hormiguero-lidera-mejores-datos-curso-horizonte-supera-entrega-nevera-revuelta-rtve_1_13710036.html',
      },
      {
        title: 'Las Provincias — Broncano se pronuncia sobre las audiencias de La Revuelta y El Hormiguero',
        url: 'https://www.lasprovincias.es/culturas/tv/broncano-pronuncia-sobre-audiencias-revuelta-hormiguero-sigue-20261204082744-nt.html',
      },
    ],
    es: {
      title: 'El Hormiguero contra La Revuelta: la guerra del access ya se cuenta en directo',
      deck: 'Karlos Arguiñano lleva a El Hormiguero al 15,2% el jueves 10 y Marc Márquez firmó el techo del curso (16,5%) el día 3; enfrente, La Revuelta responde con Supersubmarina y un papel arrancado de una agenda. El access prime time es el último campo de batalla de la tele en abierto.',
      body: [
        'El access prime time sigue con el contador encendido. El jueves 10 de diciembre El Hormiguero firmó un 15,2% y 1.818.000 espectadores con Karlos Arguiñano, muy por delante de La Revuelta, que con Supersubmarina se quedó en un 11,9% y 1.410.000. Una semana antes, el jueves 3, el programa de Pablo Motos había alcanzado su mejor dato del curso con Marc Márquez, en su primera entrevista tras anunciar la retirada: 16,5% y 1.997.000, su tercera emisión más vista de la temporada. Dos noches, una misma tendencia: Motos gana el duelo directo y Broncano convierte cada derrota en contenido.',
        'La semana del 3 había empezado al revés: el lunes 30 de noviembre La Revuelta ganó con la reacción de Broncano a las elecciones del 29N, y el martes 1 El Hormiguero respondió con un 15,5% y 1.896.000 (Pablo Chiapella y Salva Reina). Los techos de la temporada siguen siendo políticos: Feijóo el 11 de noviembre (19%, 2.455.000) y Ayuso el 2 de diciembre (17,3%, 2.246.000). La política pone el récord; el entretenimiento pelea cada noche por el suelo.',
        'El viernes 4 Broncano convirtió la derrota en contenido: negó en directo que El Hormiguero hubiera sido lo más visto de noviembre y sacó un papel arrancado de una agenda para «desmentirlo». «Voy a dar el dato real. \'El Hormiguero\' tuvo un 12,6% de share y más de 1.700.000 espectadores, muy buena audiencia. Pero nosotros, un 16% y 2 millones de espectadores. Terminamos el año por todo lo alto», afirmó, tras ironizar: «Ganan todos los meses y para dos que no lo hacen». La guerra de audiencias ya es parte del programa.',
        'Por debajo del titular, la parrilla cruje: en la noche del 10, El perro andaluz (La 1) se impuso con un 14% frente al 12,5% de GH VIP. El 3 de diciembre el minuto de oro había sido para Pasapalabra a las 21:04 (2.601.100, 22,7%), y aquel día Antena 3 mandó con un 14,1% frente al 12,1% de La 1; el 10, Antena 3 volvió a liderar el día con un 13,4%. Dos platós, dos micrófonos y un país entero mirando el contador: el access es lo último que la tele en abierto hace en masa.',
      ],
      quote: '«16,5% contra 12,1%: el access prime time es el último campo de batalla de la tele en abierto.»',
    },
    en: {
      title: 'El Hormiguero vs La Revuelta: the access-slot war is now told live',
      deck: 'Karlos Arguiñano takes El Hormiguero to 15.2% on Thursday the 10th and Marc Márquez set the season\'s ceiling (16.5%) on the 3rd; opposite, La Revuelta answers with Supersubmarina and a page torn from an agenda. Access prime time is free-to-air TV\'s last battlefield.',
      body: [
        'Access prime time keeps the counter running. On Thursday, December 10, El Hormiguero posted a 15.2% share and 1,818,000 viewers with Karlos Arguiñano, well ahead of La Revuelta, which with Supersubmarina settled for 11.9% and 1,410,000. A week earlier, on Thursday the 3rd, Pablo Motos\'s show had hit its best figure of the course with Marc Márquez, in his first interview after announcing his retirement: 16.5% and 1,997,000, its third most-watched broadcast of the season. Two nights, one same trend: Motos wins the head-to-head and Broncano turns every defeat into content.',
        'The week of the 3rd had started the other way round: on Monday, November 30, La Revuelta won with Broncano\'s reaction to the November 29 elections, and on Tuesday the 1st El Hormiguero answered with 15.5% and 1,896,000 (Pablo Chiapella and Salva Reina). The season\'s ceilings remain political: Feijóo on November 11 (19%, 2,455,000) and Ayuso on December 2 (17.3%, 2,246,000). Politics sets the record; entertainment fights for the floor every night.',
        'On Friday the 4th Broncano turned defeat into content: he denied on air that El Hormiguero had been November\'s most-watched show and pulled a page torn from an agenda to "debunk" it. "I\'ll give you the real number. \'El Hormiguero\' had a 12.6% share and over 1,700,000 viewers, a very good audience. But we had 16% and 2 million viewers. We\'re ending the year on a high," he said, after the quip: "They win every month, and the two times they don\'t..." The ratings war is now part of the show.',
        'Under the headline, the grid creaks: on the night of the 10th, El perro andaluz (La 1) led with 14% against GH VIP\'s 12.5%. On December 3 the day\'s golden minute had gone to Pasapalabra at 21:04 (2,601,100, 22.7%), and that day Antena 3 led with 14.1% against La 1\'s 12.1%; on the 10th, Antena 3 led the day again with 13.4%. Two studios, two microphones and a whole country watching the counter: access is the last thing free-to-air television still does en masse.',
      ],
      quote: '"16.5% against 12.1%: access prime time is free-to-air TV\'s last battlefield."',
    },
  },
  {
    slug: 'gh-vip-9-primera-expulsion-porta-esteban',
    category: 'tv',
    motif: 'casa',
    kanji: '目',
    date: '2026-12-04',
    sources: [
      {
        title: 'elDiario.es Vertele — Terremoto en GH VIP 9: primera expulsión y la gran mentira de Belén Esteban',
        url: 'https://www.eldiario.es/vertele/noticias/terremoto-gh-vip-9-primera-expulsion-gran-mentira-belen-esteban-luz-tristeza-pais_1_13715756.html',
      },
      {
        title: 'elDiario.es Vertele — Audiencias del jueves 3 de diciembre: GH VIP, mínimo de espectadores',
        url: 'https://www.eldiario.es/vertele/audiencias-tv/jueves-3-diciembre-2026-hormiguero-cierra-triunfo-mejor-semana-curso-tierras-no-aprovecha-despues-antena-3_1_13716086.html',
      },
      {
        title: 'elDiario.es Vertele — Telecinco recula y mantiene GH VIP en su horario tras las quejas del público',
        url: 'https://www.eldiario.es/vertele/noticias/telecinco-recula-mantiene-gh-vip-horario-jueves-quejas-publico-cambio-programacion_1_13710180.html',
      },
    ],
    es: {
      title: 'GH VIP 9: primera expulsión, la infiltrada Esteban y un reality que pelea por no hundirse',
      deck: 'Cristina Porta sale por 55,1% contra 44,9% ante Onestini y Belén Esteban confiesa que nunca fue concursante real. La gala del jueves fue la menos vista de la edición: 13,8% y 770.000.',
      body: [
        'La gala del jueves 3 de diciembre dio a GH VIP 9 su primera expulsión real —tras la salida ficticia de Belén Esteban— y la enfrentó a sus dos mayores rivales: Cristina Porta y Gianmarco Onestini, con porcentajes ciegos ajustadísimos, 55,1% contra 44,9%. Porta salió con un «qué tristeza de país» y, ya en plató, remató: «Mi equivocación ha sido volver a Telecinco, donde nunca se me dio mi lugar». Onestini celebró la salvación corriendo por la sala.',
        'El mismo día Belén Esteban desveló su «gran mentira»: volvió a la casa como supuesta repescada y, cuando todos aceptaron su regreso, confesó que había sido una infiltrada desde el primer día. «Me llamó Gran Hermano para concursar, pero no lo tenía claro. Entré una semana y cuando me fui me propusieron quedarme como concursante», explicó, antes de rematar: «Mis nominaciones eran falsas». El giro del reality se comió al reality.',
        'Los números explican la prisa por el giro: la gala del jueves fue la menos vista de la edición, con un 13,8% y 770.000 espectadores. Telecinco incluso reculó con el cambio de horario que había anunciado para el formato, tras las quejas del público, y lo mantuvo en su noche de siempre. La nueva lista de nominados —Corbacho, Roberto, Karmele y Náyades, con Paloma inmune— llega con la edición obligada a remontar.',
        'Gran Hermano inventó el reality español en el año 2000; veintiséis años después, su versión VIP pelea en una parrilla fragmentada donde el escándalo viaja más lejos que el programa. Pero la casa sigue siendo el plató más reconocible de la tele: una puerta, un ojo y un país votando. En este zine la dibujamos con su ojo encima del tejado: porque en GH la casa siempre devuelve la mirada.',
      ],
      quote: '«La casa siempre devuelve la mirada: 26 años después, GH sigue siendo el ojo de la tele.»',
    },
    en: {
      title: 'GH VIP 9: first eviction, Esteban the mole, and a reality fighting to stay afloat',
      deck: 'Cristina Porta leaves by 55.1% to 44.9% against Onestini and Belén Esteban confesses she was never a real contestant. Thursday\'s gala was the edition\'s least-watched: 13.8% and 770,000.',
      body: [
        'Thursday, December 3\'s gala gave GH VIP 9 its first real eviction —after Belén Esteban\'s fake exit— and pitted its two biggest rivals against each other: Cristina Porta and Gianmarco Onestini, with razor-thin blind percentages, 55.1% to 44.9%. Porta left with a "what a sad country" and, back in the studio, finished the thought: "My mistake was coming back to Telecinco, where I was never given my place." Onestini celebrated his save by running laps of the room.',
        'The same night Belén Esteban revealed her "big lie": she returned to the house as a supposed re-entry and, once everyone had accepted her back, confessed she had been a mole from day one. "Gran Hermano called me to compete, but I wasn\'t sure. I went in for a week and when I left they offered me to stay as a contestant," she explained, before the kicker: "My nominations were fake." The reality\'s twist ate the reality.',
        'The numbers explain the rush for the twist: Thursday\'s gala was the edition\'s least-watched, at 13.8% and 770,000 viewers. Telecinco even backed down on the schedule change it had announced for the format, after viewer complaints, and kept it on its usual night. The new nomination list —Corbacho, Roberto, Karmele and Náyades, with Paloma immune— arrives with the edition obliged to climb back.',
        'Gran Hermano invented the Spanish reality in 2000; twenty-six years on, its VIP version fights in a fragmented grid where scandal travels further than the show. But the house remains television\'s most recognisable set: a door, an eye and a country voting. In this zine we draw it with that eye above the roof: because in GH the house always watches back.',
      ],
      quote: '"The house always watches back: 26 years on, GH is still television\'s eye."',
    },
  },
  {
    slug: 'benidorm-fest-2027-18-candidatos-enero',
    category: 'tv',
    motif: 'beni',
    kanji: '星',
    date: '2026-12-07',
    sources: [
      {
        title: 'Visit Benidorm — Benidorm Fest 2027: fechas oficiales, artistas confirmados y venta de entradas',
        url: 'https://www.visitbenidorm.es/ver/10274/-benidorm-fest-2027-fechas-oficiales---artistas-confirmados-y-venta-de-entradas.html',
      },
      {
        title: 'RTVE — Las entradas del Benidorm Fest 2027 saldrán a la venta los días 24, 25 y 26 de noviembre',
        url: 'https://www.rtve.es/play/noticias/20261118/entradas-del-benidorm-fest-2027-saldran-a-venta-dias-24-25-26-noviembre/17319369.shtml',
      },
      {
        title: 'elEconomista — Benidorm Fest: fechas, precios y cómo comprar las entradas para las tres galas',
        url: 'https://www.eleconomista.es/informalia/television/noticias/14028775/11/26/benidorm-fest-fechas-precios-y-como-comprar-las-entradas-para-las-tres-galas.html',
      },
    ],
    es: {
      title: 'Benidorm Fest 2027: 18 candidatos, tres galas y el billete a Eurovisión en juego',
      deck: 'Del 23 al 30 de enero en el Palau d\'Esports L\'Illa: semifinales el 26 y el 28, final el 30. Vicco, Merche, Bombai, Ladilla Rusa e Isabel Aaiún encabezan una lista que cruza pop, indie y verbena.',
      body: [
        'El Benidorm Fest 2027 ya tiene calendario completo: del 23 al 30 de enero en el Palau d\'Esports L\'Illa, con gala inaugural el sábado 23, semifinales el martes 26 y el jueves 28 y gran final el sábado 30. Es la preselección de RTVE para Eurovisión 2027: quien gane esas tres noches representará a España en mayo, y enero se convierte en el mes más eurovisivo del año.',
        'Los 18 candidatos confirmados mezclan nombres de primera fila y escena: Alba Morena, Andrés Koi, Bombai, Chema Rivas, Dani Dicostas, Fran Tuduri, Gale, Isabel Aaiún, Ladilla Rusa, Merche, Pipiolas, Polo Nández & Sebastián Llosa, Rossa, Sara Abad, Sev\'s, Suzete, Tami Tamako y Vicco. Conviven el pop de estadio (Merche, Bombai, Vicco), la verbena electrónica (Ladilla Rusa) y el indie con raíz (Pipiolas, Isabel Aaiún): un cartel que busca tanto el voto del sofá como el del festival.',
        'Las entradas se pusieron a la venta los días 24, 25 y 26 de noviembre a las 12:00 por Vivaticket, de forma escalonada por gala: 40 euros las semifinales y 75 la final, más gastos. El detalle que define la edición: cada entrada incluye un CD con las 18 canciones. En plena era del streaming, Benidorm sigue regalando un objeto físico que se puede coleccionar.',
        'Desde el SloMo de Chanel en 2022, el Benidorm Fest convirtió la preselección eurovisiva en un acontecimiento de prime time de enero, con el país entero discutiendo puestas en escena. La edición de 2027 apuesta por mezclar reconocimiento y escena, y por una sede —el Palau d\'Esports L\'Illa— que ya sabe mover a miles de personas en pleno invierno. En este zine lo dibujamos con palmeras y una estrella: porque Benidorm en enero es lo más parecido a un verano televisado.',
      ],
      quote: '«18 canciones, tres galas y un billete a Eurovisión: enero ya tiene escenario.»',
    },
    en: {
      title: 'Benidorm Fest 2027: 18 contenders, three galas and the Eurovision ticket at stake',
      deck: 'January 23-30 at the Palau d\'Esports L\'Illa: semifinals on the 26th and 28th, final on the 30th. Vicco, Merche, Bombai, Ladilla Rusa and Isabel Aaiún head a list crossing pop, indie and street party.',
      body: [
        'Benidorm Fest 2027 now has its full calendar: January 23 to 30 at the Palau d\'Esports L\'Illa, with an opening gala on Saturday the 23rd, semifinals on Tuesday the 26th and Thursday the 28th, and the grand final on Saturday the 30th. It is RTVE\'s preselection for Eurovision 2027: whoever wins those three nights represents Spain in May, and January becomes the most Eurovision month of the year.',
        'The 18 confirmed contenders mix front-row names and scene: Alba Morena, Andrés Koi, Bombai, Chema Rivas, Dani Dicostas, Fran Tuduri, Gale, Isabel Aaiún, Ladilla Rusa, Merche, Pipiolas, Polo Nández & Sebastián Llosa, Rossa, Sara Abad, Sev\'s, Suzete, Tami Tamako and Vicco. Stadium pop (Merche, Bombai, Vicco), electronic street party (Ladilla Rusa) and rooted indie (Pipiolas, Isabel Aaiún) coexist: a bill courting both the sofa vote and the festival vote.',
        'Tickets went on sale on November 24, 25 and 26 at 12:00 via Vivaticket, staggered per gala: 40 euros for the semifinals and 75 for the final, plus fees. The detail that defines the edition: every ticket includes a CD with the 18 songs. Deep into the streaming era, Benidorm still hands out a physical object you can collect.',
        'Since Chanel\'s SloMo in 2022, Benidorm Fest has turned the Eurovision preselection into a January prime-time event, with the whole country arguing about staging. The 2027 edition bets on mixing recognition and scene, and on a venue —the Palau d\'Esports L\'Illa— that already knows how to move thousands of people in midwinter. In this zine we draw it with palms and a star: because Benidorm in January is the closest thing to a televised summer.',
      ],
      quote: '"18 songs, three galas and a ticket to Eurovision: January already has its stage."',
    },
  },
  {
    slug: 'bunbury-nuevas-mutaciones-tour',
    category: 'conciertos',
    motif: 'micro',
    kanji: '変',
    date: '2026-12-07',
    sources: [
      { title: 'Giras — Bunbury (web oficial)', url: 'https://www.enriquebunbury.com/giras' },
      { title: 'Nuevas Mutaciones Tour 2026 — Roig Arena', url: 'https://www.roigarena.com/es/event/nuevas-mutaciones-tour-2026-20261207/' },
    ],
    es: {
      title: 'Bunbury: Nuevas Mutaciones Tour pasa esta noche por el Roig Arena',
      deck: 'La gira con banda de diez músicos cruza España en diciembre: Madrid, Valencia, A Coruña y Zaragoza. Hoy Valencia, puertas 19:00 y escenario 20:30.',
      body: [
        'El Nuevas Mutaciones Tour 2026 es la gira con la que Enrique Bunbury vuelve a España tras su paso por América, y lo hace con una banda de diez músicos y un espectáculo completamente nuevo, según el anuncio oficial del tour. Diciembre concentra cuatro paradas: el 4 en el Movistar Arena de Madrid, el 7 en el Roig Arena de Valencia, el 10 en el Coliseum de A Coruña y el 12 en el Pabellón Príncipe Felipe de Zaragoza.',
        'Esta noche, Valencia: puertas a las 19:00 y concierto a las 20:30, según el horario publicado por el propio Roig Arena. La cifra de músicos no es un adorno: diez personas en escena significan arreglos que pueden permitirse metales, cuerdas y percusión a la vez, y un repertorio que reordena cuarenta años de canciones —de Héroes del Silencio al último disco— sin pedir permiso a la nostalgia.',
        'Bunbury lleva décadas siendo la prueba de que el rock en español puede mutar sin perder el acento: del rock de estadio de Héroes a la canción de autor con mariachi, del cabaret al electrónico. El título del tour lo declara: nuevas mutaciones. No una retrospectiva sino un organismo que sigue cambiando de piel delante del público.',
        'Para el calendario de este zine, diciembre es el mes del directo: Bunbury hoy, Fito & Fitipaldis en teatros desde enero, Arde Bogotá en clubs hasta fin de año. La escena no se premia: se suda. Y esta noche, en Valencia, el termómetro es una pista llena.',
      ],
      quote: 'Diez músicos en escena y un repertorio que muta: esta noche, Roig Arena.',
    },
    en: {
      title: 'Bunbury: Nuevas Mutaciones Tour lands tonight at Roig Arena',
      deck: 'The ten-piece band tour crosses Spain in December: Madrid, Valencia, A Coruña and Zaragoza. Tonight Valencia, doors 19:00, stage 20:30.',
      body: [
        'The Nuevas Mutaciones Tour 2026 is the tour with which Enrique Bunbury returns to Spain after his American leg, and he does it with a ten-piece band and a completely new show, according to the tour\u2019s official announcement. December concentrates four stops: the 4th at Madrid\u2019s Movistar Arena, the 7th at Valencia\u2019s Roig Arena, the 10th at A Coruña\u2019s Coliseum and the 12th at Zaragoza\u2019s Pabellón Príncipe Felipe.',
        'Tonight, Valencia: doors at 19:00 and show at 20:30, per the schedule published by the Roig Arena itself. The headcount is not decoration: ten people on stage means arrangements that can afford horns, strings and percussion at once, and a setlist rearranging forty years of songs \u2014 from Héroes del Silencio to the latest record \u2014 without asking nostalgia for permission.',
        'Bunbury has spent decades proving that rock in Spanish can mutate without losing its accent: from Héroes\u2019 stadium rock to mariachi-tinged songwriter fare, from cabaret to electronics. The tour\u2019s title declares it: new mutations. Not a retrospective but an organism still shedding skin in front of an audience.',
        'For this zine\u2019s calendar, December is the live month: Bunbury tonight, Fito & Fitipaldis in theatres from January, Arde Bogotá in clubs until year\u2019s end. The scene is not awarded: it is sweated. And tonight, in Valencia, the thermometer is a full floor.',
      ],
      quote: 'Ten musicians on stage and a mutating setlist: tonight, Roig Arena.',
    },
  },
  {
    slug: 'la-bola-negra-lorca-tres-epocas',
    category: 'cine',
    motif: 'bola',
    kanji: 'クロダマ',
    date: '2026-12-29',
    sources: [
      { title: 'La bola negra (película) — Wikipedia', url: 'https://es.wikipedia.org/wiki/La_bola_negra_(pel%C3%ADcula)' },
      { title: 'Los Javis desvelan qué dijo Almodóvar al leer el guion — Elle España', url: 'https://www.elle.com/es/living/ocio-cultura/a73880888/javis-pedro-almodovar-la-bola-negra/' },
      { title: 'Movistar Plus+ anuncia fecha de estreno de La bola negra — elDiario.es Vertele', url: 'https://www.eldiario.es/vertele/noticias/movistar-plus-anuncia-fecha-estreno-la-bola-negra-javis-historia-cines_1_13721162.html' },
      { title: 'Nominaciones Premios Goya 2027: La bola negra suma 20 — 20minutos / Cinemanía', url: 'https://www.20minutos.es/cinemania/noticias/premios-goya-2027-directo-nominaciones-mejor-cine-espanol_7073270_6.html' },
      { title: 'Shortlist Óscar 2027: La bola negra pasa en cinco categorías — eCartelera', url: 'https://www.ecartelera.com/noticias/shortlist-oscar-2027-la-bola-negra-84160/' },
      { title: "El Confidencial — Juan Antonio Bayona reacciona a que 'La bola negra' haya adelantado a 'Lo imposible' en la taquilla histórica: «Me alegro de que me superen»", url: 'https://www.elconfidencial.com/cultura/cine/2026-12-19/juan-antonio-bayona-la-bola-negra-supera-1qrt_4487395/' },
      { title: "Merca2 — Los cines de España se abrazan al doble estreno de 'Avengers' y 'Dune 3' para batir su récord de taquilla", url: 'https://www.merca2.es/2026/12/18/avengers-dune-cine-taquilla-2580537/' },
      { title: "El País — 'La bola negra', la serie 'El castillo' y Javier Bardem y Victoria Luengo triunfan en los premios Forqué 2026", url: 'https://elpais.com/cultura/cine/2026-12-19/la-bola-negra-la-serie-el-castillo-y-javier-bardem-y-victoria-luengo-triunfan-en-los-premios-forque-2026.html' },
      { title: "Vertele / elDiario.es (exclusiva) — Atresmedia hará un sorprendente homenaje a 'La bola negra' en sus Campanadas", url: 'https://www.eldiario.es/vertele/noticias/atresmedia-cambia-estrategia-campanadas-sorprendente-homenaje-la-bola-negra_1_13762837.html' },
      { title: 'eCartelera — Taquilla de cine en España: La bola negra, 42,10 M€ y 6.198.652 espectadores (fin de semana del 18 al 20 de diciembre de 2026)', url: 'https://www.ecartelera.com/taquilla/espana/' },
    ],
    es: {
      title: 'La bola negra: Lorca inacabado, tres épocas y un siglo de deseo',
      deck: 'La película de Los Javis parte de una obra que Lorca nunca terminó y la convierte en tres historias: 1932, 1937 y 2017. Un siglo de homosexualidad en España y ya la segunda película española más taquillera de la historia.',
      body: [
        'Federico García Lorca dejó inacabada La bola negra, un proyecto teatral que nunca llegó a estrenarse. Ochenta y tantos años después, Javier Ambrossi y Javier Calvo lo han terminado por él: su segundo largometraje como directores toma ese título y esa deuda y los convierte en una película de tres historias ambientadas en 1932, 1937 y 2017, tres hombres y un mismo país aprendiendo, a golpes, cuánto cuesta ser uno mismo.',
        'La estructura es la tesis: cortar un siglo en tres tajadas y dejar que el eco entre ellas haga el trabajo. La España que ensayaba la libertad, la España que la fusiló y la España que la volvió a nombrar no se explican con voz en off; se riman. Por eso la película funciona como memoria histórica sin ponerse el uniforme de la memoria histórica: es deseo, es miedo y es una canción.',
        'El reparto musical es parte del guion: Guitarricadelafuente actúa y firma La nieve junto a Lucas Durán y Raül Refree, que también compone la banda sonora. Esa doble presencia —cuerpo y canción— le ha dado a la película dos de sus siete nominaciones a los Globos de Oro, algo que casi nunca ocurre: que el mismo título compita por interpretar y por sonar.',
        'En mayo, Cannes le dio el premio de dirección, compartido con Pawel Pawlikowski; en septiembre, la Academia española la eligió para el Oscar internacional; en diciembre, los Globos la colocaron en drama y en habla no inglesa a la vez. El 15 de diciembre llegaron dos golpes el mismo día: la Academia española la nominó 20 veces a los Goya 2027 —récord igualado con El buen patrón— y la shortlist del Oscar la dejó pasar en cinco categorías, entre ellas mejor película internacional, fotografía, banda sonora y canción original por La nieve, solo por detrás de las siete de La Odisea de Nolan; se une así a los 11 Critics Choice del 4 de diciembre. La última noticia es de campanas: verTele contó el 28 que Atresmedia ha convertido el «comeuvas» de sus Campanadas —la retransmisión del 31 de diciembre en Antena 3, laSexta y Atresplayer con Cristina Pedroche y Alberto Chicote— en un homenaje animado a la película, una alianza con Movistar Plus+ para recordar que llega a la plataforma el viernes 1 de enero; Netflix se ha quedado los derechos internacionales. En salas el sorpasso está consolidado: eCartelera le atribuye 42,10 millones de euros y 6.198.652 espectadores hasta el 20 de diciembre, segunda película española más taquillera de la historia tras Ocho apellidos vascos, mientras el puente del 25 al 27 cerraba 2026 como el mejor año de la taquilla española. Juan Antonio Bayona, cuyo Lo imposible había mantenido esa posición, celebró el adelanto en La revuelta: «Está arrasando, lo van a conseguir. Me alegro de que me superen». El sábado 19 de diciembre cerró la temporada de premios con el Forqué a mejor largometraje de ficción en su 32ª edición, único galardón de sus cinco candidaturas, en una gala en la que Javier Bardem y Victoria Luengo ganaron interpretación por «El ser querido» y «El castillo» se impuso en series. Lorca escribió sobre una bola negra que nadie sabía qué era. La película responde: era todo lo que este país no se atrevió a decir durante un siglo.',
      ],
      quote: 'Tres épocas —1932, 1937 y 2017— y una misma pregunta: cuánto cuesta ser uno mismo.',
    },
    en: {
      title: 'La bola negra: unfinished Lorca, three eras and a century of desire',
      deck: 'Los Javis\u2019 film starts from a play Lorca never finished and turns it into three stories: 1932, 1937 and 2017. A century of homosexuality in Spain — and already the second highest-grossing Spanish film ever.',
      body: [
        'Federico García Lorca left La bola negra unfinished, a theatre project that never reached a stage. Eighty-odd years later, Javier Ambrossi and Javier Calvo have finished it for him: their second feature as directors takes that title and that debt and turns them into a film of three stories set in 1932, 1937 and 2017 \u2014 three men and one country learning, the hard way, what it costs to be yourself.',
        'The structure is the thesis: cut a century into three slices and let the echo between them do the work. The Spain rehearsing freedom, the Spain that shot it and the Spain that named it again are not explained by voice-over; they rhyme. That is why the film works as historical memory without putting on historical memory\u2019s uniform: it is desire, it is fear and it is a song.',
        'The musical cast is part of the screenplay: Guitarricadelafuente acts and signs La nieve with Lucas Durán and Raül Refree, who also composes the score. That double presence \u2014 body and song \u2014 has earned the film two of its seven Golden Globe nominations, something that almost never happens: the same title competing for performing and for sounding.',
        'In May, Cannes gave it the directing prize, shared with Pawel Pawlikowski; in September, the Spanish Academy chose it for the international Oscar; in December, the Globes placed it in drama and non-English language at once. On December 15 two blows landed on the same day: the Spanish Academy nominated it 20 times for the 2027 Goyas — a record tied with El buen patrón — and the Oscar shortlist advanced it in five categories, including best international film, cinematography, score and original song for La nieve, behind only the seven for Nolan\u2019s La Odisea; it thus joins the 11 Critics Choice nods of December 4. The latest news rings a bell: verTele reported on the 28th that Atresmedia has turned the grape-eating graphic of its New Year\u2019s Eve broadcast — December 31 on Antena 3, laSexta and Atresplayer, with Cristina Pedroche and Alberto Chicote — into an animated tribute to the film, a tie-up with Movistar Plus+ to remind viewers it lands on the platform on Friday, January 1; Netflix has taken the international rights. At the box office the overtaking is now solid: eCartelera credits it with €42.10 million and 6,198,652 tickets through December 20, making it the second highest-grossing Spanish film ever behind Ocho apellidos vascos, while the December 25–27 bridge closed 2026 as the best year in Spanish box-office history. Juan Antonio Bayona, whose Lo imposible had held that spot, welcomed the move on La revuelta: \u201cIt\u2019s sweeping everything, they\u2019re going to do it. I\u2019m glad they overtake me.\u201d On Saturday, December 19 it closed the awards season with the Forqué for best fiction feature at its 32nd edition — its only win from five nominations — at a gala where Javier Bardem and Victoria Luengo took the acting prizes for \u201cEl ser querido\u201d and \u201cEl castillo\u201d won the series categories. Lorca wrote about a black ball nobody knew what it was. The film answers: it was everything this country did not dare to say for a century.',
      ],
      quote: 'Three eras \u2014 1932, 1937 and 2017 \u2014 and one same question: what does it cost to be yourself.',
    },
  },
  {
    slug: 'arde-bogota-oro-y-recuerdo',
    category: 'rock',
    motif: 'ampli',
    kanji: '燃',
    date: '2026-12-02',
    sources: [
      { title: 'Arde Bogotá: «Que el público acepte el riesgo experimental…» — Levante-EMV', url: 'https://www.levante-emv.com/cultura/2026/12/02/arde-bogota-publico-acepte-riesgo-137061925.html' },
      { title: 'Arde Bogotá consigue el Disco de Oro con MCGS — Europa FM', url: 'https://www.europafm.com/noticias/musica/arde-bogota-consigue-disco-oro-manufacturas-club-gente-sola-mcgs_202611186afdc38d18c34d33accdef9f.html' },
      { title: 'Arde Bogotá anuncian la gira «Cómo construir un recuerdo» — MondoSonoro', url: 'https://www.mondosonoro.com/noticias-actualidad-musical/arde-bogota-gira-como-construir-un-recuerdo/' },
      { title: 'Arde Bogotá cierra su gira americana ABT002 — Cadena SER', url: 'https://cadenaser.com/murcia/2026/11/24/arde-bogota-cierra-su-gira-americana-tras-pasar-por-estados-unidos-y-mexico-radio-cartagena/' },
    ],
    es: {
      title: 'Arde Bogotá: Disco de Oro y quince noches para construir un recuerdo',
      deck: 'Manufacturas del Club de la Gente Sola certifica oro en noviembre; la gira Cómo construir un recuerdo llenará grandes recintos de mayo a septiembre de 2027.',
      body: [
        'El tercer álbum de Arde Bogotá, Manufacturas del Club de la Gente Sola (MCGS), consiguió el Disco de Oro en poquito más de un mes, según certificó la industria y celebró la banda en noviembre. El grupo cartagenero suma así un hito comercial a un disco que nació como un riesgo: producción densa, letras de club y una estructura que se niega a sonar a single de radio.',
        'Antes de dar el salto a los grandes recintos, la banda termina el año en la distancia corta: Hervideros, dentro de la Gira Vibra Mahou, es un formato íntimo pensado para recuperar la proximidad, el sudor y la intensidad de los clubs, con fechas hasta diciembre. En entrevista con Levante-EMV el 2 de diciembre, el grupo lo resumía: que el público acepte el riesgo experimental de un creador es el mayor privilegio que puede tener una banda.',
        'El salto ya tiene fecha y mapa: la gira Cómo construir un recuerdo son quince conciertos en grandes recintos de once poblaciones, arrancando entre el 7 y el 15 de mayo con cuatro conciertos en Cartagena y concluyendo el 11 de septiembre en Sevilla. De la sala al pabellón sin escalas intermedias: la banda que llenaba clubs llenará recintos de miles.',
        'Noviembre también cerró su gira americana ABT002, cuatro conciertos entre Estados Unidos y México. El dibujo de este número lo cuenta con un amplificador y un rayo de ámbar: porque el oro certifica ventas, pero el recuerdo se construye noche a noche, con el público delante.',
      ],
      quote: 'Que el público acepte el riesgo experimental de un creador es el mayor privilegio que puede tener una banda.',
    },
    en: {
      title: 'Arde Bogotá: Gold record and fifteen nights to build a memory',
      deck: 'Manufacturas del Club de la Gente Sola certifies gold in November; the Cómo construir un recuerdo tour fills big venues from May to September 2027.',
      body: [
        'Arde Bogotá\u2019s third album, Manufacturas del Club de la Gente Sola (MCGS), earned its Gold record in a little over a month, as the industry certified and the band celebrated in November. The Cartagena group thus adds a commercial milestone to a record born as a risk: dense production, club-born lyrics and a structure that refuses to sound like a radio single.',
        'Before jumping to the big venues, the band ends the year at short distance: Hervideros, within the Gira Vibra Mahou, is an intimate format designed to recover the closeness, sweat and intensity of clubs, with dates through December. In a December 2 interview with Levante-EMV, the group summed it up: that an audience accepts a creator\u2019s experimental risk is the greatest privilege a band can have.',
        'The jump already has dates and a map: the Cómo construir un recuerdo tour is fifteen concerts in big venues across eleven towns, starting between May 7 and 15 with four concerts in Cartagena and closing on September 11 in Seville. From club to arena with no intermediate stops: the band that filled clubs will fill venues of thousands.',
        'November also closed their American tour ABT002, four concerts across the United States and Mexico. This issue\u2019s drawing tells it with an amplifier and an amber lightning bolt: because gold certifies sales, but memory is built night by night, with the audience in front.',
      ],
      quote: 'That an audience accepts a creator\u2019s experimental risk is the greatest privilege a band can have.',
    },
  },
  {
    slug: 'los-javis-de-la-llamada-a-cannes',
    category: 'cine',
    motif: 'javis',
    kanji: 'ハビス',
    date: '2026-11-30',
    sources: [
      { title: 'Cannes encumbra a los Javis con el Premio de Dirección — Diario Libre', url: 'https://www.diariolibre.com/revista/cine/2026/05/24/festival-de-cine-de-cannes-encumbra-a-los-javis/3543923' },
      { title: 'Los Javis desvelan qué dijo Almodóvar al leer el guion — Elle España', url: 'https://www.elle.com/es/living/ocio-cultura/a73880888/javis-pedro-almodovar-la-bola-negra/' },
    ],
    es: {
      title: 'Los Javis: de la tele de madrugada al premio de dirección en Cannes',
      deck: 'Javier Calvo y Javier Ambrossi entraron por primera vez en la competición de Cannes y salieron con el premio de dirección. El salto más raro y más lógico del cine español.',
      body: [
        'Durante una década, Los Javis fueron la pareja que demostró que la televisión española podía ser rara, libre y enorme a la vez: La llamada en el cine, Veneno y Cardo en la tele, Mariliendre ya en la era de las plataformas. Su firma era reconocible: melodrama sin vergüenza, canción como columna vertebral y una mirada que nunca pide permiso para existir.',
        'En mayo de 2026 entraron por primera vez en la competición oficial de Cannes con La bola negra, y la 79ª edición les dio el premio de dirección, compartido con Pawel Pawlikowski por Fatherland. La Palma de Oro fue para Fjord, de Cristian Mungiu, su segunda Palma; pero la foto de la noche fue la de dos directores españoles que habían empezado montando musicales en un colegio de Madrid sosteniendo un galardón que Cannes no regala.',
        'El camino tuvo padrino: Pedro Almodóvar leyó el guion de La bola negra y les dio consejos de rodaje que ellos mismos han contado en entrevistas de septiembre. No es un detalle anecdótico: es el relevo contando cómo se hace. El cine español de los últimos cuarenta años cabe en esa conversación entre el maestro y los dos alumnos que ya no lo son.',
        'Lo que viene ahora es la parte difícil: convertir el prestigio de festival en carrera de premios y la carrera de premios en público. Siete Globos de Oro y la candidatura española al Oscar dicen que la industria ya lo ha decidido. Falta que las salas de febrero lo confirmen. Mientras tanto, en este zine, dos sillas de director con el mismo nombre siguen siendo nuestra viñeta favorita del año.',
      ],
      quote: 'De la tele de madrugada al premio de dirección en Cannes: el salto más raro y más lógico del cine español.',
    },
    en: {
      title: 'Los Javis: from late-night TV to Cannes\u2019 directing prize',
      deck: 'Javier Calvo and Javier Ambrossi entered Cannes competition for the first time and left with the directing award. The strangest and most logical leap in Spanish cinema.',
      body: [
        'For a decade, Los Javis were the couple who proved Spanish television could be strange, free and enormous at once: La llamada in film, Veneno and Cardo on TV, Mariliendre already in the platform era. Their signature was recognisable: shameless melodrama, song as backbone, and a gaze that never asks permission to exist.',
        'In May 2026 they entered Cannes\u2019 official competition for the first time with La bola negra, and the 79th edition gave them the directing prize, shared with Pawel Pawlikowski for Fatherland. The Palme d\u2019Or went to Fjord, by Cristian Mungiu, his second Palme; but the photo of the night was two Spanish directors who started out staging musicals in a Madrid school holding an award Cannes does not give away.',
        'The road had a godfather: Pedro Almodóvar read La bola negra\u2019s screenplay and gave them shooting advice they themselves have recounted in September interviews. It is not an anecdotal detail: it is the relay explaining how it is done. Forty years of Spanish cinema fit inside that conversation between the master and the two pupils who no longer are.',
        'What comes now is the hard part: turning festival prestige into an awards race and the awards race into an audience. Seven Golden Globes and Spain\u2019s Oscar candidacy say the industry has already decided. February\u2019s theatres still have to confirm it. Meanwhile, in this zine, two director\u2019s chairs with the same name remain our favourite panel of the year.',
      ],
      quote: 'From late-night TV to Cannes\u2019 directing prize: the strangest and most logical leap in Spanish cinema.',
    },
  },
  {
    slug: 'fito-fitipaldis-aullidos-teatros',
    category: 'conciertos',
    motif: 'entradas',
    kanji: '狼',
    date: '2026-11-27',
    sources: [
      { title: 'Guía de conciertos de Fito & Fitipaldis 2026-2027 — Europa FM', url: 'https://www.europafm.com/noticias/musica/guia-conciertos-fito-fitipaldis-2026-2027-fechas-ciudades-donde-comprar-entradas-precios_202606296a423c7bdcb2092ca8bf037e.html' },
      { title: 'Fito & Fitipaldis · 30.01.2027 · Teatro Circo Price — Inverfest', url: 'https://inverfest.com/conciertos/fito-fitipaldis-2027-01-30/' },
      { title: 'Entradas Fito & Fitipaldis 2027 · Aullidos Tour — Rebel Tickets', url: 'https://www.rebeltickets.es/c/entradas-fito-fitipaldis-2027' },
    ],
    es: {
      title: 'Fito & Fitipaldis: el Aullidos Tour se muda a teatros y auditorios',
      deck: '32 conciertos en 15 ciudades del 27 de noviembre de 2026 al 1 de mayo de 2027. Tras las plazas, el rock de Fito se sienta: butaca, silencio y aullido.',
      body: [
        'El Aullidos Tour de Fito & Fitipaldis encara su segunda vida: tras una de las giras más multitudinarias de su carrera, la banda anunció 42 nuevos conciertos en teatros y auditorios para 2026-2027, y el tramo que ahora corre suma 32 conciertos en 15 ciudades del 27 de noviembre de 2026 al 1 de mayo de 2027.',
        'El cambio de recinto no es un paso atrás sino un experimento de escucha: el mismo repertorio que llenaba plazas suena distinto con butaca y techo. Fito lleva veinte años escribiendo canciones de bar y de carretera que funcionan igual de bien susurradas; el teatro les pone el marco de cámara que nunca tuvieron.',
        'Una parada con nombre propio: el 30 de enero de 2027, Teatro Circo Price de Madrid, dentro de Inverfest, a las 19:30. El ciclo invernal madrileño lleva años programando rock de autor en salas donde el eco es corto y la letra se entiende entera: ahí cabe el aullido sin perder los dientes.',
        'Mientras Bunbury llena pabellones y Arde Bogotá anuncia recintos grandes, Fito hace el camino inverso: de la multitud al patio de butacas. Tres direcciones distintas para una misma escena que este invierno se niega a hibernar. En este zine lo dibujamos con dos entradas troqueladas: porque al final todo concierto empieza por un papelito.',
      ],
      quote: 'De la plaza al teatro: 32 conciertos en 15 ciudades hasta mayo de 2027.',
    },
    en: {
      title: 'Fito & Fitipaldis: the Aullidos Tour moves into theatres and auditoriums',
      deck: '32 concerts in 15 cities from November 27, 2026 to May 1, 2027. After the squares, Fito\u2019s rock sits down: seat, silence and howl.',
      body: [
        'Fito & Fitipaldis\u2019 Aullidos Tour faces its second life: after one of the most massive tours of their career, the band announced 42 new concerts in theatres and auditoriums for 2026-2027, and the leg now running adds 32 concerts in 15 cities from November 27, 2026 to May 1, 2027.',
        'The venue change is not a step back but a listening experiment: the same setlist that filled squares sounds different with a seat and a roof. Fito has spent twenty years writing bar and road songs that work just as well whispered; the theatre gives them the chamber frame they never had.',
        'One stop with a name of its own: January 30, 2027, Teatro Circo Price in Madrid, within Inverfest, at 19:30. Madrid\u2019s winter cycle has spent years programming songwriter rock in rooms where the echo is short and every lyric lands whole: the howl fits there without losing its teeth.',
        'While Bunbury fills arenas and Arde Bogotá announces big venues, Fito walks the opposite way: from the crowd to the stalls. Three different directions for one same scene that refuses to hibernate this winter. In this zine we draw it with two perforated tickets: because in the end every gig starts with a little paper.',
      ],
      quote: 'From the square to the theatre: 32 concerts in 15 cities until May 2027.',
    },
  },
  {
    slug: 'almodovar-amarga-navidad-y-padrinazgo',
    category: 'cine',
    motif: 'almodovar',
    kanji: 'アルモドバル',
    date: '2026-11-24',
    sources: [
      { title: 'Primeras imágenes de Amarga Navidad — HuffPost España', url: 'https://www.huffingtonpost.es/life/cultura/primeras-imagenes-amarga-navidad-proxima-pelicula-almodovar.html' },
      { title: 'Los Javis, sobre el consejo de Almodóvar para La bola negra — Fotogramas', url: 'https://www.fotogramas.es/noticias-cine/a73921628/la-bola-negra-pelicula-javis-pedro-almodovar-consejo-deseo/' },
    ],
    es: {
      title: 'Almodóvar en 2026: Amarga Navidad en cartel y un consejo que vale un premio',
      deck: 'Su película llegó a los cines el 20 de marzo, rodada entre Madrid y Lanzarote. Y su otra obra del año fue leer un guion ajeno y decir cómo se rueda.',
      body: [
        'Amarga Navidad llegó a los cines españoles el 20 de marzo de 2026 con un reparto que mezcla generaciones: Bárbara Lennie, Leonardo Sbaraglia, Aitana Sánchez-Gijón y Victoria Luengo. Rodada entre Madrid y Lanzarote, la película volvió a territorio reconocible —el melodrama de habitaciones y volcanes— con la diferencia de que ahora el maestro rueda sabiendo que cada plano suyo se compara con cuarenta años de planos suyos.',
        'Pero la noticia almodovariana del año no fue solo su estreno. En septiembre, Los Javis contaron que Pedro Almodóvar había leído el guion de La bola negra y les había dado consejos de rodaje: qué sostener, qué soltar, dónde dejar que la escena respire. El director que definió el deseo en pantalla durante cuatro décadas dedicó su 2026, en parte, a explicar el oficio a los dos directores que lo heredaron.',
        'Hay una lectura fácil —el padrino bendice a los ahijados— y una lectura mejor: el cine español funciona como un taller donde el maestro sigue entrando a mirar el torno. Almodóvar no produjo La bola negra ni aparece en sus créditos; hizo algo más raro y más valioso: prestar su ojo sin cobrar peaje. En una industria de despachos, eso es artesanía.',
        'Mientras la temporada de premios coloca a Los Javis en el centro, conviene recordar de dónde viene el centro: de un pueblo de Calzada de Calatrava, de una filmoteca, de una movida y de un hombre que decidió que el melodrama era un género político. Amarga Navidad en cartel y un consejo en una entrevista: dos obras del mismo autor en el mismo año.',
      ],
      quote: 'Rodada entre Madrid y Lanzarote, Amarga Navidad llegó a los cines el 20 de marzo de 2026.',
    },
    en: {
      title: 'Almodóvar in 2026: Amarga Navidad in theatres and advice worth a prize',
      deck: 'His film reached cinemas on March 20, shot between Madrid and Lanzarote. And his other work of the year was reading someone else\u2019s screenplay and saying how to shoot it.',
      body: [
        'Amarga Navidad reached Spanish cinemas on March 20, 2026 with a cast mixing generations: Bárbara Lennie, Leonardo Sbaraglia, Aitana Sánchez-Gijón and Victoria Luengo. Shot between Madrid and Lanzarote, the film returned to recognisable territory \u2014 melodrama of rooms and volcanoes \u2014 with the difference that the master now shoots knowing every frame of his is compared against forty years of frames of his.',
        'But the Almodóvar news of the year was not only his release. In September, Los Javis recounted that Pedro Almodóvar had read La bola negra\u2019s screenplay and given them shooting advice: what to hold, what to let go, where to let the scene breathe. The director who defined desire on screen for four decades spent part of his 2026 explaining the craft to the two directors who inherited it.',
        'There is an easy reading \u2014 the godfather blesses the godsons \u2014 and a better one: Spanish cinema works like a workshop where the master still walks in to check the lathe. Almodóvar did not produce La bola negra nor appear in its credits; he did something rarer and more valuable: lend his eye without charging toll. In an industry of offices, that is craftsmanship.',
        'While awards season places Los Javis at the centre, it is worth remembering where the centre comes from: a village called Calzada de Calatrava, a film library, a movida and a man who decided melodrama was a political genre. Amarga Navidad in theatres and a piece of advice in an interview: two works by the same author in the same year.',
      ],
      quote: 'Shot between Madrid and Lanzarote, Amarga Navidad reached cinemas on March 20, 2026.',
    },
  },
  {
    slug: 'vetusta-morla-lo-importante-2027',
    category: 'rock',
    motif: 'vinilo',
    kanji: '亀',
    date: '2026-11-23',
    sources: [
      { title: 'Vetusta Morla — web oficial (nuevo álbum y gira)', url: 'https://www.vetustamorla.com/' },
      { title: 'Vetusta Morla anuncia su gira de festivales para 2027 — Marca', url: 'https://www.marca.com/tiramillas/musica/2026/11/24/vetusta-morla-anuncia-gira-festivales-2027-todas-fechas-ciudades-escuchar-directo-importante.html' },
      { title: 'Conciertos de Vetusta Morla 2026-2027 — Flyventis', url: 'https://www.flyventis.com/es/blog/vetusta-morla-conciertos' },
    ],
    es: {
      title: 'Vetusta Morla: «Lo importante» llega en 2027 y la gira ya tiene mapa',
      deck: 'Nuevo álbum a comienzos de 2027 y una gira de festivales anunciada en noviembre: SanSan, Vive Linares y una parada especial de verano en Calahorra.',
      body: [
        'Vetusta Morla publicará su nuevo álbum, Lo importante, a comienzos de 2027, según anuncia la propia banda en su web. Dos décadas después de Mapas, el grupo sigue afinando su fórmula: canción de autor con estructura de banda de rock, letra que mira lo pequeño y un directo que funciona como ceremonia colectiva.',
        'La gira de 2027 ya tiene mapa: el 23 de noviembre la banda anunció sus festivales, con SanSan de Benicàssim los días 25-27 de marzo, Vive Linares los días 7-8 de mayo y una parada especial de verano en Calahorra (La Rioja) los días 25 y 26 de junio. De la costa al interior: el mapa de la gira dibuja una España que se recorre en furgoneta y se canta en coro.',
        'Antes del disco, el rodaje: noviembre de 2026 llevó al grupo por A Coruña, Sevilla y el Movistar Arena de Madrid, la antesala de un año con álbum nuevo. La banda madrileña lleva años haciendo algo raro en el rock español: llenar recintos grandes sin dejar de sonar a grupo de ensayo, con los músicos mirándose de frente.',
        'En este zine lo dibujamos con un vinilo de tinta y etiqueta de ámbar: porque Lo importante se publicará en todos los formatos, pero se va a entender, como todo lo de Vetusta, en un escenario con el público cantando la parte que la radio no pincha.',
      ],
      quote: 'Nuestro nuevo álbum, «Lo importante», se publicará a comienzos de 2027.',
    },
    en: {
      title: 'Vetusta Morla: «Lo importante» arrives in 2027 and the tour already has a map',
      deck: 'New album in early 2027 and a festival tour announced in November: SanSan, Vive Linares and a special summer stop in Calahorra.',
      body: [
        'Vetusta Morla will release their new album, Lo importante, in early 2027, as the band itself announces on its website. Two decades after Mapas, the group keeps refining its formula: songwriter craft with a rock band\u2019s structure, lyrics that look at the small things and a live show that works as collective ceremony.',
        'The 2027 tour already has a map: on November 23 the band announced its festivals, with Benicàssim\u2019s SanSan on March 25-27, Vive Linares on May 7-8 and a special summer stop in Calahorra (La Rioja) on June 25-26. From the coast to the interior: the tour\u2019s map draws a Spain crossed by van and sung in chorus.',
        'Before the record, the road: November 2026 took the group through A Coruña, Seville and Madrid\u2019s Movistar Arena, the anteroom of a year with a new album. The Madrid band has spent years doing something rare in Spanish rock: filling big venues without ceasing to sound like a rehearsal room, musicians facing each other.',
        'In this zine we draw it with an ink vinyl and an amber label: because Lo importante will arrive in every format, but it will be understood, like everything Vetusta do, on a stage with the audience singing the part radio never plays.',
      ],
      quote: 'Our new album, «Lo importante», will be released in early 2027.',
    },
  },
  {
    slug: 'resurrection-fest-2027-72-bandas',
    category: 'festivales',
    motif: 'luces',
    kanji: '蘇',
    date: '2026-11-05',
    sources: [
      { title: 'Resurrection Fest 2027 in Viveiro: line-up, dates and passes — Modo Festival', url: 'https://modofestival.es/en/festival/resurrection-fest/' },
      { title: 'Resurrection Fest 2027 — 30 June-3 July in Viveiro — Vibes Carpool', url: 'https://www.vibescarpool.com/en/festivals/resurrection-fest-viveiro-2027' },
    ],
    es: {
      title: 'Resurrection Fest 2027: 72 bandas de golpe y Evanescence al frente',
      deck: 'El primer anuncio del 5 de noviembre llega con cuatro cabezas de cartel —Evanescence, Mötley Crüe, Parkway Drive y Lorna Shore— y Helloween de invitado especial.',
      body: [
        'El Resurrection Fest de Viveiro no anuncia cartel: lo desembarca. El 5 de noviembre de 2026 el festival soltó su primer golpe con 72 bandas y cuatro cabezas de cartel: Evanescence, que debuta en el festival, Mötley Crüe, Parkway Drive y Lorna Shore. La edición de 2027 se celebrará del 30 de junio al 3 de julio.',
        'El detalle fino es Helloween como invitado especial con su show de 40º aniversario: los alemanes que definieron el power metal europeo celebran cuatro décadas en el festival que mejor entiende el metal como comunidad. El resto del primer anuncio mezcla metalcore, death y heavy clásico: varias escenas que solo coinciden en un mismo monte de la Mariña lucense.',
        'Viveiro en julio es una anomalía logística que funciona: un pueblo de la Mariña lucense multiplicando su población durante cuatro días, con camping, playa y un recinto que lleva veinte años aprendiendo a mover decenas de miles de personas sin perder el trato de romería. El Resurrection es, junto a Viña Rock y Azkena, la prueba de que el rock español se organiza mejor fuera de las capitales.',
        'Para quien planifica el verano: el festival ya vende abonos y la lista completa llegará por tandas hasta la primavera. En este zine lo dibujamos con un truss de focos y tres haces de luz sobre manos alzadas: porque un cartel de 72 bandas no se lee, se ilumina.',
      ],
      quote: '72 bandas de golpe: Evanescence, Mötley Crüe, Parkway Drive y Lorna Shore encabezan Viveiro.',
    },
    en: {
      title: 'Resurrection Fest 2027: 72 bands at once and Evanescence up front',
      deck: 'The November 5 first announcement lands with four headliners \u2014 Evanescence, Mötley Crüe, Parkway Drive and Lorna Shore \u2014 and Helloween as special guest.',
      body: [
        'Viveiro\u2019s Resurrection Fest does not announce a lineup: it lands one. On November 5, 2026 the festival dropped its first strike with 72 bands and four headliners: Evanescence, debuting at the festival, Mötley Crüe, Parkway Drive and Lorna Shore. The 2027 edition runs from June 30 to July 3.',
        'The fine detail is Helloween as special guest with their 40th-anniversary show: the Germans who defined European power metal celebrate four decades at the festival that best understands metal as community. The rest of the first announcement mixes metalcore, death and classic heavy: several scenes that only coincide on the same hillside of the Mariña lucense.',
        'Viveiro in July is a logistical anomaly that works: a town on the Galician coast multiplying its population for four days, with camping, beach and a site that has spent twenty years learning to move tens of thousands of people without losing its village-fair manners. Resurrection is, alongside Viña Rock and Azkena, proof that Spanish rock organises itself better outside the capitals.',
        'For anyone planning the summer: the festival already sells passes and the full list will arrive in waves until spring. In this zine we draw it with a lighting truss and three beams over raised hands: because a 72-band lineup is not read, it is lit.',
      ],
      quote: '72 bands at once: Evanescence, Mötley Crüe, Parkway Drive and Lorna Shore headline Viveiro.',
    },
  },
  {
    slug: 'primavera-sound-2027-25-aniversario',
    category: 'festivales',
    motif: 'carpa',
    kanji: '春',
    date: '2026-10-05',
    sources: [
      { title: 'El Primavera Sound desvela su cartel para 2027 — RockZone', url: 'https://www.rockzonemag.com/el-primavera-sound-desvela-su-cartel-para-2027-con-turnstile-hayley-williams-phoebe-bridgers/' },
      { title: 'Primavera Sound 2027: 25º aniversario, del 2 al 6 de junio — Metal Magazine', url: 'https://metalmagazine.eu/es/post/primavera-sound-2027-ya-esta-el-cartel' },
      { title: 'Primavera Sound — web oficial (cartel por días de Porto)', url: 'https://www.primaverasound.com/es/home' },
    ],
    es: {
      title: 'Primavera Sound 2027: 25 aniversario con Turnstile, Massive Attack y Doechii',
      deck: 'Del 2 al 6 de junio en el Parc del Fòrum: el festival celebra su cuarto de siglo con un cartel que cruza rock, electrónica y pop de autor.',
      body: [
        'Primavera Sound celebra su 25º aniversario del 2 al 6 de junio de 2027 en el Parc del Fòrum de Barcelona, y el cartel anunciado en octubre lo celebra cruzando fronteras: Turnstile, Hayley Williams y Phoebe Bridgers por el lado del rock y el indie; Doechii, Massive Attack, Arca y Robyn por el de la electrónica y el pop de autor; FKA twigs y The Chemical Brothers completando un mapa que ya no cabe en una sola escena.',
        'La presencia de Turnstile importa para esta sección: la banda de Baltimore que convirtió el hardcore en un género de estadio abre la puerta del Primavera a un público que viene del rock duro y se queda por lo demás. Junto a Hayley Williams —voz de Paramore y ya autora de pleno derecho— el cartel declara que el rock de guitarras sigue siendo columna vertebral del festival, no pieza de museo.',
        'El modelo Primavera sigue siendo el que copia media Europa: cartel por días, ciudad como recinto y una edición en Porto que ya publicó su propio reparto por días con Fontaines D.C., FKA twigs, The Chemical Brothers, Lola Young y beabadoobee. Dos ciudades, un mismo criterio: la escena no se programa por géneros sino por conversación.',
        'Las entradas pasan por el Fan Sale y por los canales habituales del festival; el cartel completo, como siempre, llegará por tandas. En este zine lo dibujamos con una carpa de rayas y banderines: porque un cuarto de siglo se celebra como se celebran las ferias: con todo el mundo dentro.',
      ],
      quote: '25 aniversario: del 2 al 6 de junio de 2027, el Parc del Fòrum vuelve a ser el centro.',
    },
    en: {
      title: 'Primavera Sound 2027: 25th anniversary with Turnstile, Massive Attack and Doechii',
      deck: 'June 2-6 at the Parc del Fòrum: the festival celebrates its quarter century with a lineup crossing rock, electronics and auteur pop.',
      body: [
        'Primavera Sound celebrates its 25th anniversary from June 2 to 6, 2027 at Barcelona\u2019s Parc del Fòrum, and the lineup announced in October celebrates it by crossing borders: Turnstile, Hayley Williams and Phoebe Bridgers on the rock and indie side; Doechii, Massive Attack, Arca and Robyn on the electronics and auteur pop side; FKA twigs and The Chemical Brothers completing a map that no longer fits in a single scene.',
        'Turnstile\u2019s presence matters for this section: the Baltimore band that turned hardcore into a stadium genre opens Primavera\u2019s door to an audience coming from hard rock and staying for everything else. Alongside Hayley Williams \u2014 Paramore\u2019s voice and now a full-rights author \u2014 the lineup declares that guitar rock remains the festival\u2019s backbone, not a museum piece.',
        'The Primavera model remains the one half of Europe copies: day-by-day lineup, city as venue, and a Porto edition that already published its own per-day bill with Fontaines D.C., FKA twigs, The Chemical Brothers, Lola Young and beabadoobee. Two cities, one same criterion: the scene is programmed by conversation, not by genre.',
        'Tickets go through the Fan Sale and the festival\u2019s usual channels; the full lineup, as always, will arrive in waves. In this zine we draw it with a striped tent and bunting: because a quarter century is celebrated the way fairs are: with everyone inside.',
      ],
      quote: '25th anniversary: from June 2 to 6, 2027, the Parc del Fòrum is the centre again.',
    },
  },
];

export interface AgendaEvent {
  name: string;
  kanji: string;
  place: string;
  window: { es: string; en: string };
  url: string;
}

export const CULTURA_AGENDA: AgendaEvent[] = [
  {
    name: 'La casa de la música · RTVE (Nochevieja)',
    kanji: '楽',
    place: 'La 1 · RTVE Play · 23:00',
    window: { es: '31 DIC 2026 · 23:00', en: 'DEC 31, 2026 · 11:00 p.m.' },
    url: 'https://www.rtve.es/play/noticias/20261230/bisbal-estopa-judeline-casa-musica-2026/17375945.shtml',
  },
  {
    name: 'Campanadas · Atresmedia (Pedroche y Chicote)',
    kanji: '鐘',
    place: 'Antena 3 · laSexta · Atresplayer',
    window: { es: '31 DIC 2026 · confirmado', en: 'DEC 31, 2026 · confirmed' },
    url: 'https://www.eldiario.es/vertele/noticias/atresmedia-cambia-estrategia-campanadas-sorprendente-homenaje-la-bola-negra_1_13762837.html',
  },
  {
    name: 'La bola negra · Movistar Plus+',
    kanji: '黒',
    place: 'España · Netflix internacional',
    window: { es: '1 ENE 2027 · confirmado', en: 'JAN 1, 2027 · confirmed' },
    url: 'https://www.eldiario.es/vertele/noticias/movistar-plus-anuncia-fecha-estreno-la-bola-negra-javis-historia-cines_1_13721162.html',
  },
  {
    name: 'Animal · T2 · Netflix',
    kanji: '獣',
    place: 'Netflix · España',
    window: { es: '1 ENE 2027 · confirmado', en: 'JAN 1, 2027 · confirmed' },
    url: 'https://about.netflix.com/es_es/news/netflix-presents-the-official-trailer-and-new-images-of-the-second-season-of-old-dog-new-tricks',
  },
  {
    name: 'El problema de los 3 cuerpos · T2 · Netflix',
    kanji: '星',
    place: 'Netflix · España',
    window: { es: '14 ENE 2027 · confirmado', en: 'JAN 14, 2027 · confirmed' },
    url: 'https://cincodias.elpais.com/smartlife/smart-tv/2026-12-29/todos-los-estrenos-de-netflix-en-enero-de-2027-peliculas-y-series-que-no-debes-perderte.html',
  },
  {
    name: 'Oscar 2027 · 99ª edición: nominaciones y gala',
    kanji: '金',
    place: 'Los Ángeles · Dolby Theatre',
    window: { es: '21 ENE · 14 MAR 2027', en: 'JAN 21 · MAR 14, 2027' },
    url: 'https://www.ecartelera.com/noticias/shortlist-oscar-2027-la-bola-negra-84160/',
  },
  {
    name: 'Sira · Atresplayer',
    kanji: '針',
    place: 'Atresplayer · España',
    window: { es: '24 ENE 2027 · confirmado', en: 'JAN 24, 2027 · confirmed' },
    url: 'https://www.eldiario.es/vertele/series/atresmedia-pone-fecha-estreno-sira-continuacion-el-tiempo-entre-costuras-adriana-ugarte_1_13748343.html',
  },
  {
    name: 'Benidorm Fest 2027 · Galas',
    kanji: '星',
    place: 'Benidorm · Palau d’Esports L’Illa',
    window: { es: '26–30 ENE 2027 · confirmado', en: 'JAN 26–30, 2027 · confirmed' },
    url: 'https://www.visitbenidorm.es/ver/10274/-benidorm-fest-2027-fechas-oficiales---artistas-confirmados-y-venta-de-entradas.html',
  },
  {
    name: 'Fito & Fitipaldis · Inverfest',
    kanji: '狼',
    place: 'Madrid · Teatro Circo Price',
    window: { es: '30 ENE 2027 · confirmado', en: 'JAN 30, 2027 · confirmed' },
    url: 'https://inverfest.com/conciertos/fito-fitipaldis-2027-01-30/',
  },
  {
    name: 'Goya 2027 · Gala 41ª edición',
    kanji: '輝',
    place: 'Pamplona · Navarra Arena',
    window: { es: '6 FEB 2027 · confirmado', en: 'FEB 6, 2027 · confirmed' },
    url: 'https://www.premiosgoya.com/41-edicion/',
  },
  {
    name: 'El caballero de los Siete Reinos · T2',
    kanji: '剣',
    place: 'HBO Max · España',
    window: { es: '22 FEB 2027 · confirmado', en: 'FEB 22, 2027 · confirmed' },
    url: 'https://press-spain.max.com/post/la-segunda-temporada-de-la-serie-dramatica-original-de-hbo-el-ca',
  },
  {
    name: 'Supersubmarina · El despertar de los bichos',
    kanji: '潜',
    place: 'Madrid · Movistar Arena',
    window: { es: '2 MAR 2027 · agotado', en: 'MAR 2, 2027 · sold out' },
    url: 'https://www.movistararena.es/programacion/evento/supersubmarina-el-despertar-de-los-bichos',
  },
  {
    name: 'Vetusta Morla · SanSan Festival',
    kanji: '亀',
    place: 'Benicàssim · SanSan',
    window: { es: '25–27 MAR 2027 · confirmado', en: 'MAR 25–27, 2027 · confirmed' },
    url: 'https://www.vetustamorla.com/gira/',
  },
  {
    name: 'Arde Bogotá · Cómo construir un recuerdo',
    kanji: '燃',
    place: 'Cartagena → Sevilla · 11 ciudades',
    window: { es: '7 MAY–11 SEP 2027 · confirmado', en: 'MAY 7–SEP 11, 2027 · confirmed' },
    url: 'https://www.mondosonoro.com/noticias-actualidad-musical/arde-bogota-gira-como-construir-un-recuerdo/',
  },
  {
    name: 'Murmura Festival 2027 · 7ª edición',
    kanji: '祭',
    place: 'Alpujarra almeriense · Laujar de Andarax',
    window: { es: '14–16 MAY 2027 · confirmado', en: 'MAY 14–16, 2027 · confirmed' },
    url: 'https://entradas.crashmusic.es/event/festival-murmura-2027-laujar-de-andarax-sabado-15-de-mayo',
  },
  {
    name: 'Al cielo con · Carolina Durante (Barcelona)',
    kanji: '天',
    place: 'Barcelona · Parc del Fòrum',
    window: { es: '22 MAY 2027 · confirmado', en: 'MAY 22, 2027 · confirmed' },
    url: 'https://alcieloconcarolinadurante.com/',
  },
  {
    name: 'Primavera Sound 2027',
    kanji: '春',
    place: 'Barcelona · Parc del Fòrum',
    window: { es: '2–6 JUN 2027 · 25º aniversario', en: 'JUN 2–6, 2027 · 25th anniversary' },
    url: 'https://www.primaverasound.com/',
  },
  {
    name: 'La Cura Fest Madrid',
    kanji: '癒',
    place: 'Rivas-Vaciamadrid · Auditorio Miguel Ríos',
    window: { es: '12 JUN 2027 · confirmado', en: 'JUN 12, 2027 · confirmed' },
    url: 'https://www.ticketmaster.es/artist/la-cura-fest-entradas/1414064',
  },
  {
    name: 'Sónar 2027',
    kanji: '音',
    place: 'Barcelona · Fira Gran Via',
    window: { es: '17–19 JUN 2027 · confirmado', en: 'JUN 17–19, 2027 · confirmed' },
    url: 'https://sonar.es/es',
  },
  {
    name: 'La Carbonería del Galván 2027',
    kanji: '炉',
    place: 'Madrid · Parque Enrique Tierno Galván',
    window: { es: '26 JUN–10 JUL 2027 · confirmado', en: 'JUN 26–JUL 10, 2027 · confirmed' },
    url: 'https://lacarboneriadelgalvan.com/agenda/',
  },
  {
    name: 'Resurrection Fest 2027',
    kanji: '蘇',
    place: 'Viveiro · A Mariña lucense',
    window: { es: '30 JUN–3 JUL 2027 · confirmado', en: 'JUN 30–JUL 3, 2027 · confirmed' },
    url: 'https://www.resurrectionfest.es/',
  },
  {
    name: 'Holika Festival 2027 · Chapter IX',
    kanji: '神',
    place: 'Calahorra · Parking de la Catedral',
    window: { es: '1–3 JUL 2027 · confirmado', en: 'JUL 1–3, 2027 · confirmed' },
    url: 'https://www.holikafestival.com/',
  },
  {
    name: 'Festival Cueva de Nerja 2027 · 64ª edición',
    kanji: '洞',
    place: 'Nerja · Auditorio Manuel del Campo',
    window: { es: '2 JUL–1 AGO 2027 · confirmado', en: 'JUL 2–AUG 1, 2027 · confirmed' },
    url: 'https://cuevadenerja.es/festival-de-musica-2027/',
  },
  {
    name: 'Hombres G · Gira Acojonante',
    kanji: '恋',
    place: 'Madrid · Riyadh Air Metropolitano',
    window: { es: '3 JUL 2027 · confirmado', en: 'JUL 3, 2027 · confirmed' },
    url: 'https://los40.com/2026/12/09/hombres-g-anuncia-un-unico-concierto-para-2027-con-su-gira-acojonante-cuando-es-y-cuando-salen-las-entradas-a-la-venta/',
  },
  {
    name: 'Mad Cool 2027',
    kanji: '都',
    place: 'Madrid',
    window: { es: '7–10 JUL 2027 · confirmado', en: 'JUL 7–10, 2027 · confirmed' },
    url: 'https://madcoolfestival.es/',
  },
  {
    name: 'Bilbao BBK Live 2027',
    kanji: '岳',
    place: 'Bilbao · Kobetamendi',
    window: { es: '8–10 JUL 2027 · confirmado', en: 'JUL 8–10, 2027 · confirmed' },
    url: 'https://bilbaobbklive.com/',
  },
  {
    name: 'Leyendas del Rock 2027 · Unbreakable',
    kanji: '雷',
    place: 'Villena · Alicante',
    window: { es: '11–14 AGO 2027 · confirmado', en: 'AUG 11–14, 2027 · confirmed' },
    url: 'https://www.leyendasdelrockfestival.com/cartel-completo-leyendas-del-rock-2027/',
  },
  {
    name: 'Canela Party 2027 · 20 aniversario',
    kanji: '祝',
    place: 'Torremolinos · Recinto Ferial',
    window: { es: '26–28 AGO 2027 · confirmado', en: 'AUG 26–28, 2027 · confirmed' },
    url: 'https://www.rockandrollarmy.com/magazine/2026/12/09/canela-party-2027-anuncia-segunda-tanda-de-confirmaciones/',
  },
  {
    name: 'Vive Latino España 2027',
    kanji: '祭',
    place: 'Zaragoza · Espacio Expo',
    window: { es: '3–4 SEP 2027 · confirmado', en: 'SEP 3–4, 2027 · confirmed' },
    url: 'https://vivelatino.es/',
  },
  {
    name: 'Al cielo con · Carolina Durante (Fuenlabrada)',
    kanji: '天',
    place: 'Madrid · Fuenlabrada',
    window: { es: '4 SEP 2027 · confirmado', en: 'SEP 4, 2027 · confirmed' },
    url: 'https://alcieloconcarolinadurante.com/',
  },
];

export const CULTURA_UI = {
  es: {
    nav: 'Cultura',
    issue: 'Nº 12 · Diciembre 2026',
    price: 'Gratis · open source',
    heroKicker: 'HubPunk presenta',
    heroTitle: 'CULTURA',
    heroJp: 'ブンカ',
    heroTagline: 'Cine español · Series · TV · Rock · Festivales · Conciertos — la escena de aquí, dibujada en manga.',
    heroBubble: '¡El rock está vivo!',
    heroCta: 'Leer el zine',
    heroCta2: 'La temporada',
    heroVertical: 'シネマ・ドラマ・テレビ',
    ticker: [
      'Gala Inocente 2026 · mínimo histórico: 11,3% y 768.000 espectadores en La 1',
      'En tierra lejana · 11,3% y 842.000 ganan la noche del lunes por 9 décimas',
      '28 dic · Antena 3 12,7% líder y La hora de La 1 23,1% con el ataque a Cuba',
      'Audiencias 2026 · La 1 cierra el año como líder con 12,8%, primera vez en 15 años',
      'La casa de la música · 31 dic, 23:00: Estopa, Bisbal, Alborán, Turizo, Cuevas y Judeline',
      'Harry Potter · récord: 46,8 M de espectadores globales en sus tres primeros días',
      'Taquilla 25–27 dic · 10.287.854 € el último fin de semana de 2026',
      'Doomsday · número 1 por segundo finde y ya 21.088.007 € en España',
      'Campanadas · Atresmedia homenajea La bola negra en el gráfico de las uvas',
      'La 2 · 4,3% de día: Sin perdón (8,2%) supera a Uncharted en Telecinco',
      'Juego de pelotas · 10,7% y 1.024.000 gana el sábado de San Esteban',
      'Navidad · La 1 14,0% del día con El rey león (20,6%) y Mufasa (13,5%)',
      'Clint Eastwood 1930-2026 · Hollywood le despide y TRECE le repone',
      'Discurso del Rey · mínimo histórico: 5.539.000 y 66,1% en 31 cadenas',
      '¡De viernes! · mínimo del año de Telecinco: 8,1% y 536.000',
      'Goya 2027 · Carmen Maura, Goya de Honor',
      'Nochebuena · Telepasión 24% y Raphael 22,1% dan el día a La 1',
      'Audiencias 24 dic · La 1 14,3% y Antena 3 12,7%',
      'Holika 2027 · Marco Carola, Paco Osuna y 4 Of A Kind',
      'Harry Potter · estreno 25 dic: críticas divididas y resto desde el 4 ene',
      'El Hormiguero 13,5% · último duelo del año ante La Revuelta',
      '23 dic · Como Dios manda 11,7% lidera sobre Hitster 10,6%',
      'Cueva de Nerja 2027 · Malú, Rosana, Pablo López y Mercé',
      'Doomsday · 1.000 M$ en seis días',
      'Forqué 2026 · La bola negra, El castillo, Bardem y Luengo',
      'Audiencias 19 dic · Juego de pelotas 9,5% y Telecinco 6,4%',
      'Asecan 2026 · La luz de Fernando Franco triunfa en Sevilla',
      'Una perra andaluza · tres Asecan, incluida serie de TV',
      'La Voz 13 · final récord de temporada: 14,2% y 1.105.000',
      'Sira · 24 ene en Atresplayer con Adriana Ugarte',
      '2026 · 1.134 estrenos, récord absoluto',
      'Doomsday · 101,3 M$ en su primer día internacional y 42% en RT',
      'El perro andaluz · 15,2% y 924.000 en su último jueves de 2026',
      'GH VIP 9 · gala 5 cae a mínimo histórico: 11,4%',
      'La Carbonería del Galván 2027 · Alice Cooper, Morello y Skynyrd',
      'La bola negra · segunda película española más taquillera',
      'Doomsday · récord de estreno: 3,4 M€ en un día',
      'Bayona dirigirá Ataque a los Titanes para Warner',
      'Vive Latino 2027 · Bunbury, Vetusta Morla y Caifanes',
      'Valley High · Netflix, 10 capítulos de 15 min',
      'Goya 2027 · La bola negra suma 20 nominaciones',
      'Harry Potter · HBO Max 25 dic, sin Rowling en Londres',
      'Hombres G · 3 jul en el Metropolitano',
      'Cine español · récord: 133 M€',
      'Salen las lobas · debut con premio en Seminci',
      '50 años de Iron Maiden · ya en Movistar+',
      'En nombre de otro · ya en Netflix',
      'El caballero de los Siete Reinos · 22 feb',
      'Bilbao BBK Live · The xx y Pixies',
      'Leyendas del Rock 2027 · Saxon y Mercyful Fate',
      'Cartas de Estado · Oso de Oro en salas',
      'Supersubmarina · sold out en menos de una hora',
      'Canela Party · 20 aniversario',
      'Carolina Durante · festival Al cielo con 2027',
      'Goya 2027 · Carmen Machi presentará',
      'La bola negra · 20 Goya y shortlist Oscar en 5',
      'Matar a un oso · ya disponible',
      'Little Barrie · Madrid sold out',
      'Caldas · noir vigués en Disney+',
      'Marusía · la Armada en Telecinco',
      'El Hormiguero · 15,2% con Arguiñano',
      'Broncano · el papel de la agenda',
      'GH VIP 9 · primera expulsión',
      'Benidorm Fest · 18 candidatos',
      'Bunbury · gira Nuevas Mutaciones',
      'Arde Bogotá · Disco de Oro',
      'Fito & Fitipaldis · Aullidos Tour',
      'Vetusta Morla · Lo importante 2027',
      'Primavera Sound · 25 aniversario',
      'Resurrection Fest · 72 bandas',
      'Los Javis · dirección en Cannes',
    ],
    zineTitle: 'El zine',
    zineNote: 'Toca una viñeta para leer la pieza completa.',
    tabAll: 'Todo',
    pieces: 'piezas',
    piece: 'pieza',
    read: 'Leer',
    minRead: 'min de lectura',
    agendaTitle: 'La temporada',
    agendaNote: 'Fechas confirmadas donde las hay · el resto, ventanas habituales pendientes de anuncio oficial.',
    agendaCta: 'Web oficial',
    manifestoTitle: 'Por qué un chaval de pelo azul cubre el cine, las series, la tele y el rock de aquí',
    manifesto: [
      'HubPunk cubre las máquinas. Cultura cubre lo que se rueda, se emite y suena aquí: cine español que gana en Cannes y llena salas, series que convierten un caso real o una novela en la cita de la semana, televisión que pelea cada noche el access y realities que se cuentan en directo, rock que va del club al pabellón, festivales que ordenan el verano y conciertos que se agotan en una mañana. De Lorca a Bunbury, del Valle de Arán a Benidorm: la escena es el argumento.',
      'El manga es el lenguaje: tinta negra, papel crema, tramas de puntos y un chaval de pelo azul que corre de concierto en concierto. Arte barato de reproducir, caro de olvidar. Este zine se dibuja con la misma filosofía que el resto del ecosistema: open source, fuentes citadas y cero respeto por las fronteras entre géneros.',
    ],
    manifestoBubble: '¡ESTO ES CULTURA!',
    manifestoLinks: { comics: 'Las viñetas de Dr. Punkarra', about: 'Qué es HubPunk', sister: 'Economía Chanante' },
    comicKicker: 'Viñeta diaria',
    comicTitle: 'HombrePlaneta e IndiXoXo',
    comicNote: 'Él: Los Planetas y Alcalá Norte, nada más. Ella: toda la música del mundo… y él.',
    disclosure: 'Contenido generado por IA y verificado contra las fuentes citadas. HubPunk declara su uso de IA en cada pieza.',
    back: 'Volver a la portada',
    sources: 'Fuentes',
    prev: 'Anterior',
    next: 'Siguiente',
    related: 'En la misma sección',
    published: 'Publicado',
    byline: 'Redacción Cultura · IA',
    articleKicker: 'Cultura',
  },
  en: {
    nav: 'Culture',
    issue: 'No. 12 · December 2026',
    price: 'Free · open source',
    heroKicker: 'HubPunk presents',
    heroTitle: 'CULTURE',
    heroJp: 'ブンカ',
    heroTagline: 'Spanish film · Series · TV · Rock · Festivals · Gigs — the scene from here, drawn in manga.',
    heroBubble: 'Rock is alive!',
    heroCta: 'Read the zine',
    heroCta2: 'The season',
    heroVertical: 'シネマ・ドラマ・テレビ',
    ticker: [
      'Gala Inocente 2026 · all-time low: 11.3% and 768,000 viewers on La 1',
      'En tierra lejana · 11.3% and 842,000 take Monday night by nine tenths',
      'Dec 28 · Antena 3 leads with 12.7%; La hora de La 1 hits 23.1% on the Cuba strike',
      '2026 ratings · La 1 ends the year as leader at 12.8%, its first time in 15 years',
      'La casa de la música · Dec 31, 11 p.m.: Estopa, Bisbal, Alborán, Turizo, Cuevas, Judeline',
      'Harry Potter · record: 46.8 M global viewers in its first three days',
      'Box office Dec 25-27 · €10,287,854 in the last weekend of 2026',
      'Doomsday · number one for a second weekend, €21,088,007 in Spain',
      "New Year's Eve · Atresmedia toasts La bola negra in the grapes sketch",
      'La 2 · 4.3% daily: Unforgiven (8.2%) beats Uncharted on Telecinco',
      'Juego de pelotas · 10.7% and 1,024,000 wins St Stephen\'s Day Saturday',
      'Christmas · La 1 takes Dec 25 with 14.0%: The Lion King 20.6%, Mufasa 13.5%',
      'Clint Eastwood 1930-2026 · Hollywood says goodbye, TRECE re-runs him',
      "King's speech · record low: 5,539,000 viewers and 66.1% across 31 channels",
      "¡De viernes! · Telecinco's yearly low: 8.1% and 536,000",
      'Goya 2027 · Carmen Maura to receive the Goya de Honor',
      'Christmas Eve · Telepasión 24% and Raphael 22.1% lead La 1',
      'Ratings Dec 24 · La 1 14.3% and Antena 3 12.7%',
      'Holika 2027 · Marco Carola, Paco Osuna & 4 Of A Kind',
      'Harry Potter · Dec 25 premiere: split reviews, rest from Jan 4',
      'El Hormiguero 13.5% · year\'s last duel against La Revuelta',
      'Dec 23 · Como Dios manda 11.7% tops Hitster 10.6%',
      'Cueva de Nerja 2027 · Malú, Rosana, Pablo López & Mercé',
      'Doomsday · $1bn in six days',
      'Forqué 2026 · La bola negra, El castillo, Bardem & Luengo',
      'Ratings Dec 19 · Juego de pelotas 9.5% as Telecinco hits 6.4%',
      'Asecan 2026 · La luz by Fernando Franco wins in Seville',
      'Una perra andaluza · three Asecan, including TV series',
      'La Voz 13 · season-record final: 14.2% and 1,105,000',
      'Sira · Jan 24 on Atresplayer with Adriana Ugarte',
      '2026 · 1,134 releases, all-time record',
      'Doomsday · $101.3m on first international day, 42% on RT',
      'El perro andaluz · 15.2% and 924,000 on its last Thursday of 2026',
      'GH VIP 9 · gala 5 hits record low of 11.4%',
      'La Carbonería del Galván 2027 · Alice Cooper, Morello & Skynyrd',
      'La bola negra · second highest-grossing Spanish film ever',
      'Doomsday · record opening: €3.4m in one day',
      'Bayona to direct Attack on Titan for Warner',
      'Vive Latino 2027 · Bunbury, Vetusta Morla & Caifanes',
      'Valley High · Netflix, ten 15-min episodes',
      'Goya 2027 · La bola negra takes 20 nominations',
      'Harry Potter · HBO Max Dec 25, Rowling absent',
      'Hombres G · Jul 3 at the Metropolitano',
      'Spanish cinema · record: €133m',
      'Salen las lobas · award-winning debut',
      'Iron Maiden at 50 · now on Movistar+',
      'En nombre de otro · now on Netflix',
      'The Knight of the Seven Kingdoms · Feb 22',
      'Bilbao BBK Live · The xx & Pixies',
      'Leyendas del Rock 2027 · Saxon & Mercyful Fate',
      'Cartas de Estado · Golden Bear in cinemas',
      'Supersubmarina · sold out in under an hour',
      'Canela Party · 20th anniversary',
      'Carolina Durante · Al cielo con festival 2027',
      'Goya 2027 · Carmen Machi to host',
      'La bola negra · 20 Goyas and Oscar shortlist in 5',
      'Matar a un oso · streaming now',
      'Little Barrie · Madrid sold out',
      'Caldas · Vigo noir on Disney+',
      'Marusía · the Navy on Telecinco',
      'El Hormiguero · 15.2% with Arguiñano',
      'Broncano · the agenda paper',
      'GH VIP 9 · first eviction',
      'Benidorm Fest · 18 contenders',
      'Bunbury · Nuevas Mutaciones tour',
      'Arde Bogotá · Gold record',
      'Fito & Fitipaldis · Aullidos Tour',
      'Vetusta Morla · Lo importante 2027',
      'Primavera Sound · 25th anniversary',
      'Resurrection Fest · 72 bands',
      'Los Javis · directing at Cannes',
    ],
    zineTitle: 'The zine',
    zineNote: 'Tap a panel to read the full piece.',
    tabAll: 'All',
    pieces: 'pieces',
    piece: 'piece',
    read: 'Read',
    minRead: 'min read',
    agendaTitle: 'The season',
    agendaNote: 'Confirmed dates where they exist · the rest, usual windows awaiting official announcement.',
    agendaCta: 'Official site',
    manifestoTitle: 'Why a blue-haired kid covers our film, series, TV and rock',
    manifesto: [
      'HubPunk covers the machines. Culture covers what shoots, airs and sounds here: Spanish film that wins at Cannes and fills theatres, series that turn a true case or a novel into the week\'s appointment, television that fights for the access slot every night and realities told live, rock that goes from club to arena, festivals that order the summer and gigs that sell out in a morning. From Lorca to Bunbury, from the Aran Valley to Benidorm: the scene is the plot.',
      'Manga is the language: black ink, cream paper, screentone dots and a blue-haired kid running from gig to gig. Art cheap to reproduce, expensive to forget. This zine is drawn with the same philosophy as the rest of the ecosystem: open source, cited sources, and zero respect for the borders between genres.',
    ],
    manifestoBubble: 'THIS IS CULTURE!',
    manifestoLinks: { comics: 'Dr. Punkarra\u2019s comics', about: 'What is HubPunk', sister: 'Economía Chanante' },
    disclosure: 'AI-generated content verified against the cited sources. HubPunk declares its use of AI on every piece.',
    comicKicker: 'Daily strip',
    comicTitle: 'HombrePlaneta & IndiXoXo',
    comicNote: 'Him: Los Planetas and Alcalá Norte, nothing else. Her: all the music in the world… and him.',
    back: 'Back to the cover',
    sources: 'Sources',
    prev: 'Previous',
    next: 'Next',
    related: 'In the same section',
    published: 'Published',
    byline: 'Culture desk · AI',
    articleKicker: 'Culture',
  },
} as const;

export type CulturaUIStrings = (typeof CULTURA_UI)[Locale];

export function culturaPath(lang: Locale): string {
  return `/${lang}/cultura/`;
}

export function culturaArticlePath(lang: Locale, slug: string): string {
  return `/${lang}/cultura/${slug}/`;
}

export function sortedCulturaArticles(): CulturaArticle[] {
  return [...CULTURA_ARTICLES].sort((a, b) => b.date.localeCompare(a.date));
}

export function culturaReadingMinutes(copy: CulturaCopy): number {
  return Math.max(1, Math.round(copy.body.join(' ').split(/\s+/).length / 200));
}