# Estándar editorial de HubPunk (obligatorio para el agente redactor)

Cada ejecución produce **un par de artículos nuevo (ES + EN)** con una imagen héroe IA, y lo publica en `main`. Nada más.

## 1. Tema y fuentes
- Elige un desarrollo verificable y reciente (≤ 7 días) en una de las secciones: `networks`, `quantum`, `computing`, `ai`, `gadgets`, `crypto`, `science`. Prioriza networks (~40% de las ejecuciones); rota el resto.
- Comprueba los `translationKey` existentes en `src/content/articles/` y no repitas tema ni clave.
- Ideas propuestas: lee `NEWS_IDEAS.md` en la raíz del repo. Si hay líneas `- [ ]` en
  «Pendientes», usa la PRIMERA como tema de esta ejecución solo si sigue siendo un desarrollo
  verificable y reciente (≤ 7 días); si ya no lo es, sáltala y pasa a la siguiente. En el mismo
  commit muévela a «Usadas» como `- [x] <YYYY-MM-DD> — <tema>`. Si no hay pendientes, elige
  tema como siempre. No borres ni reordenes el resto.
- Busca en la web y cita **2 fuentes reales y fiables** (blog oficial, paper, regulador, medio reputado) con URL comprobada. Prohibido inventar fuentes, cifras o citas.
- Tono: riguroso y escéptico con el hype; explica el mecanismo, no solo el titular; cierra con qué métrica vigilar.

## 2. Archivos y frontmatter
- `src/content/articles/es/<slug-es>.md` y `src/content/articles/en/<slug-en>.md` (slugs traducidos, kebab-case).
- Frontmatter exacto del esquema (`src/content.config.ts`):
  `title`, `description`, `pubDate` (fecha y hora UTC de la ejecución, formato `YYYY-MM-DDTHH:MM:SSZ`; la portada ordena por hora, no solo por día), `category`, `translationKey` (nuevo, compartido), `image: /images/<translationKey>.png`, `imageAlt` (traducido por idioma), `sources` (2 entradas `{title, url}`), `draft: false`.
- Cuerpo: **950–1100 palabras por idioma** (≈5 min a 200 ppm). Estructura: entradilla + 4–6 secciones `##` + como mucho una lista y una cita `>`.
- ES en es-ES natural; EN en en-US natural (traducción de sentido, no literal). Sin palabras sueltas del otro idioma.

## 3. Imagen
- Genera una ilustración 1536x1024, neón sobre fondo oscuro `#0a0a12`, cian `#00e5ff` y magenta `#ff2ec4`; acento ámbar `#ffb020` si es crypto, violeta `#a78bfa` si es science, blanco `#e8e8f2` si es gadgets, verde neón `#39ff14` si es ai. Sin texto ni marcas de agua.
- Guárdala en `public/images/<translationKey>.png`.

## 4. Verificación antes de publicar
- Cuenta palabras de cada cuerpo: fuera de 900–1100 → reescribe.
- `npm ci && npm run build` debe pasar sin errores.
- Revisa que ningún artículo existente haya cambiado.

## 5. Publicación
- Commit único, autor `HubPunk Media <HubPunkMedia@gmail.com>`, mensaje `content: <translationKey> (ES/EN)`.
- Push a `main` del repo `HubPunkMedia/HubPunk` con el token recibido en el prompt de la automatización. **Nunca imprimas el token ni lo incluyas en el resumen.**
- Prohibido: force-push, tocar código/esquemas/estilos/artículos ajenos, otros repos, crear ramas.
- Si el token del prompt sigue siendo el marcador `__GITHUB_TOKEN__`, detente y reporta "falta token" sin publicar.

## 6. Resumen de ejecución
Reporta: translationKey, sección, las 2 URLs, palabras ES/EN, hash del commit. Cloudflare Pages reconstruye solo tras el push.