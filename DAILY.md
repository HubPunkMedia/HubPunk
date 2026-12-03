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

## 3. Efemérides (`events`)

- Entre 2 y 5 hechos de ciencia o tecnología ocurridos un día como hoy (mismo mes y día,
  cualquier año), verificables con `source` (URL) por hecho.
- Textos `es` y `en` de 1–2 frases, con el año en el campo `year`.
- Prioriza hechos con fecha exacta documentada; evita fechas disputadas entre fuentes.

## 4. Viñeta (`comic`)

- Estilo cómic de periódico tipo Dilbert: 3 paneles horizontales, línea clara, colores planos,
  fondo blanco, chiste de ciencia/tecnología en el trabajo (laboratorio, servidores, gadgets…).
- Protagonista OBLIGATORIO: **Dr. Punkarra**, el personaje de `public/brand/punk-scientist.png`
  (cresta cian, bata blanca sobre camiseta de grupo, gafas en la frente). Usa esa imagen como
  referencia en el generador para mantener el diseño idéntico en todas las viñetas.
- El nombre es siempre «Dr. Punkarra» (igual en ES y EN); puede aparecer en globos o rótulos
  de la viñeta, pero nunca sustituye al diseño de referencia.
- Diálogos cortos (≤ 6 palabras por globo), humor blanco, sin personas reales ni contenido ofensivo.
- DOS imágenes por día, misma viñeta con diálogos en cada idioma:
  `public/images/comic/<YYYY-MM-DD>-es.png` y `public/images/comic/<YYYY-MM-DD>-en.png` (1536x1024).
- `altEs` / `altEn`: descripción de la viñeta y del chiste en cada idioma.
- Verifica que el texto renderizado en la imagen coincide exactamente con el guion;
  si sale mal escrito, regenera esa versión.

## 5. Verificación antes del commit

- El JSON valida contra el esquema; `npm ci && npm run build` sin errores.
- Ningún artículo, entrada diaria anterior, componente o estilo modificado.
- Las dos imágenes existen y pesan > 0.

## 6. Commit y push

- Commit único, autor `HubPunk Media <HubPunkMedia@gmail.com>`, mensaje `daily: <YYYY-MM-DD>`.
- Push a `main`. Si el push falla por non-fast-forward (carrera con el redactor de noticias),
  `git pull --rebase` y reintenta una vez; si vuelve a fallar, detente y repórtalo.