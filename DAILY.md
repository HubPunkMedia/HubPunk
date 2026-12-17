# Estándar diario HubPunk (agente diario)

Este documento es obligatorio para la automatización diaria (1 ejecución / 24 h).
Produce el bloque diario de la portada: frase célebre + viñeta + efemérides, en ES y EN.
No toca artículos de noticias ni entradas diarias anteriores.

## 1. Entrada diaria

- Un único fichero nuevo: `src/content/daily/<YYYY-MM-DD>.json` con la fecha de la ejecución
  (Europe/Madrid). Esquema exacto en `src/content.config.ts`, colección `daily`.
- La portada muestra siempre la entrada con `date` más reciente; si una ejecución falla,
  la portada conserva la del día anterior sin romperse.

## 2. Frase célebre (`quote`)

- Frase REAL de un científico o ingeniero histórico (cualquier época), atribuida y verificable.
- Versiones `es` y `en` (traducción fiel si la original es en otro idioma), `author` y `source`
  (URL de Wikiquote, biblioteca nacional, museo o publicación fiable).
- Prohibido inventar frases o atribuciones dudosas; si no hay fuente, cambia de frase.
- Rota de autor respecto a las entradas diarias anteriores del repo.
- Ideas propuestas: lee `FRASE_IDEAS.md` en la raíz del repo. Si hay líneas `- [ ]` en
  «Pendientes», usa la PRIMERA como frase de hoy (ES y EN) solo si la atribución y la fuente
  son verificables; si no lo son, descártala y pasa a la siguiente. En el mismo commit muévela
  a «Usadas» como `- [x] <YYYY-MM-DD> — <autor>`. Si no hay pendientes, elige frase como
  siempre. No borres ni reordenes el resto.

## 3. Efemérides (`events`)

- Entre 2 y 5 hechos de ciencia o tecnología ocurridos un día como hoy (mismo mes y día,
  cualquier año), verificables con `source` (URL) por hecho.
- Textos `es` y `en` de 1–2 frases, con el año en el campo `year`.
- Prioriza hechos con fecha exacta documentada; evita fechas disputadas entre fuentes.

## 4. Viñeta (`comic`)

- Estilo cómic de periódico tipo Dilbert: tira de 3 paneles apaisados en fila (proporción
  total ≈ 3,75:1, altura ≈ 40 % del ancho), línea clara, colores planos, fondo blanco,
  chiste de ciencia/tecnología en el trabajo (laboratorio, servidores, gadgets…).
- Cada panel es UNA imagen independiente de 1280x1024 (5:4), sin borde de panel; el componente
  los coloca en fila con separación negra. Genera los 3 paneles con la misma referencia y el
  mismo estilo para que la tira sea coherente.
- Protagonista OBLIGATORIO: **Dr. Punkarra**, el personaje de `public/brand/punk-scientist.png`
  (cresta cian, bata blanca sobre camiseta de grupo, gafas en la frente). Usa esa imagen como
  referencia en el generador para mantener el diseño idéntico en todas las viñetas.
- El nombre es siempre «Dr. Punkarra» (igual en ES y EN); puede aparecer en globos o rótulos
  de la viñeta, pero nunca sustituye al diseño de referencia.
- Escenario FIJO: **Aragon Institute of Technology (AIT)**, centro de investigación ficticio
  de Aragón. Dr. Punkarra es investigador permanente del AIT; las tiras ocurren en sus
  laboratorios, sala de servidores, despachos o cafetería. Rótulos, carteles o credenciales
  pueden llevar el texto exacto «Aragon Institute of Technology» o «AIT».
- Reparto de apoyo recurrente, coherente entre tiras: «El Director» del AIT y compañeros
  de laboratorio sin nombre propio. Sátira de oficina tipo Dilbert: burocracia, grants,
  revisiones por pares, demos que fallan, reuniones que pudieron ser un correo.
- El Director tiene referencia OBLIGATORIA: `public/brand/el-director.png` (calvo, corpulento,
  cara redonda, sin gafas ni barba, traje gris, camisa blanca, corbata granate, taza blanca
  con café, optimismo corporativo absurdo). Usa esa imagen como referencia en el generador
  en CADA panel en que aparezca, junto a la de Dr. Punkarra, y mantén el diseño idéntico
  entre paneles y entre tiras: prohibido añadir pelo, gafas o barba, o cambiar el traje.
- Temas propuestos: lee `COMIC_IDEAS.md` en la raíz del repo. Si hay líneas `- [ ]` en
  «Pendientes», usa la PRIMERA como tema de la tira de hoy (ES y EN), adaptada al escenario
  AIT, y en el mismo commit muévela a «Usadas» como `- [x] <YYYY-MM-DD> — <tema>`.
  Si no hay pendientes, inventa el tema como siempre. No borres ni reordenes el resto.
- Diálogos cortos (≤ 6 palabras por globo), humor blanco, sin personas reales ni contenido ofensivo.
- DOS tiras por día (ES y EN), cada una con 3 paneles = 6 imágenes:
  `public/images/comic/<YYYY-MM-DD>-es-1.png` … `-es-3.png` y `-en-1.png` … `-en-3.png` (1280x1024 cada una).
  Los arrays `comic.es` y `comic.en` del JSON listan las 3 rutas en orden de lectura.
- `altEs` / `altEn`: descripción de la viñeta y del chiste en cada idioma.
- Verifica que el texto renderizado en la imagen coincide exactamente con el guion;
  si sale mal escrito, regenera esa versión.

## 4bis. Viñeta de cultura (`comicCultura`): HombrePlaneta e IndiXoXo

- SEGUNDA tira diaria, publicada en la sección de cultura (`/es/cultura/` y `/en/cultura/`),
  el mismo día que la tira principal. Campo OPCIONAL del JSON diario: si una ejecución no
  puede producirla, omite el campo (la página oculta el bloque y conserva la última tira).
- Mismo formato: 3 paneles por idioma, PNG de 1280x1024 sin borde de panel:
  `public/images/comic-cultura/<YYYY-MM-DD>-es-1.png` … `-es-3.png` y `-en-1.png` … `-en-3.png`
  (6 imágenes). Los arrays `comicCultura.es` / `comicCultura.en` listan las 3 rutas en orden;
  `altEs` / `altEn` describen la viñeta y el chiste.
- Referencias OBLIGATORIAS en CADA panel: `public/brand/hombreplaneta.png` (HombrePlaneta:
  flequillo negro desgreñado, gafas redondas negras, camiseta negra con planeta anillado,
  vaqueros grises, zapatillas blancas, media sonrisa de suficiencia) y
  `public/brand/indixoxo.png` (IndiXoXo: bob rosa lila con flequillo, camiseta crema con
  casete, auriculares amarillos al cuello, tote con chapas, pantalón negro ancho, botas
  rojas). Diseño idéntico entre paneles y entre tiras; prohibido cambiar pelo, ropa o rasgos.
- Dinámica FIJA: HombrePlaneta es fan ultra de **Los Planetas** y **Alcalá Norte** y un pureta
  musical; IndiXoXo tiene una visión mucho más amplia del panorama musical y le propone
  grupos o estilos de cualquier parte; él responde con una salida pureta nombrando los
  GRUPOS, no las ciudades (Los Planetas, Alcalá Norte, vinilo, «eso no es indie»…); ella
  termina SIEMPRE frustrada
  (facepalm, ojos en blanco, brazos cruzados). En el fondo le gusta él: en la última viñeta
  puede aparecer un corazoncito o una mirada tierna, pero el remate del chiste es su
  frustración. Humor blanco.
- Escenarios rotatorios: tienda de discos, bar de conciertos, recinto de festival, sala de
  ensayo, feria de vinilos, salón con tocadiscos. Carteles y rótulos SIN texto legible.
- Se pueden nombrar grupos reales como referencia musical (Los Planetas, Alcalá Norte…);
  NUNCA personas reales como personajes.
- Globos ≤ 6 palabras, MAYÚSCULAS, tildes correctas (ALCALÁ lleva tilde en la Á);
  verifica con Read el texto renderizado y regenera el panel que salga mal.
- Temas: lee `COMIC_IDEAS_CULTURA.md`; la primera línea `- [ ]` de «Pendientes» es el tema
  de hoy (ES y EN); muévela a «Usadas» como `- [x] <YYYY-MM-DD> — <tema>` en el mismo commit.
  Sin pendientes, inventa un tema respetando la dinámica fija. No borres ni reordenes el resto.

## 5. Verificación antes del commit

- El JSON valida contra el esquema; `npm ci && npm run build` sin errores.
- Ningún artículo, entrada diaria anterior, componente o estilo modificado.
- Las 12 imágenes del día (6 de la tira principal + 6 de la tira de cultura) existen y pesan > 0.

## 6. Commit y push

- Commit único, autor `HubPunk Media <HubPunkMedia@gmail.com>`, mensaje `daily: <YYYY-MM-DD>`.
- Push a `main`. Si el push falla por non-fast-forward (carrera con el redactor de noticias),
  `git pull --rebase` y reintenta una vez; si vuelve a fallar, detente y repórtalo.