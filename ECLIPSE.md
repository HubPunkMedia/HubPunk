# Estándar editorial del blog del eclipse (obligatorio para el agente del eclipse)

Blog **temporal** sobre el eclipse solar total del 2 de agosto de 2027 (totalidad en Cádiz ~10:45 CEST, 2 min 56 s). Cada ejecución produce **un par de artículos (ES + EN)** con imagen héroe IA, publicado solo en la colección `eclipse`. **Nunca** en el blog principal ni en su RSS.

## 0. Cadencia y fin de cobertura (comprobar ANTES de escribir)
- Mira el `pubDate` más reciente en `src/content/eclipse/es/`. Si han pasado **menos de 72 horas** desde ese momento, **no publiques nada**: termina reportando "aún no toca (última pieza: <fecha>)". Esto corrige el desfase del cron en los cambios de mes.
- Si la fecha actual es **posterior al 9 de agosto de 2027**, no publiques: reporta "fin de cobertura del eclipse" y termina. El blog queda como archivo.

## 1. Tema y fuentes
- Elige un tema relacionado con el eclipse de 2027: noticia verificable y reciente (≤ 7 días: preparativos, turismo, ciencia, meteorología, eventos) o pieza divulgativa evergreen (mecánica del eclipse, observación segura, fotografía, climatología de agosto, historia de eclipses, la franja de totalidad en el sur de España). Rota los ángulos.
- Comprueba los `translationKey` existentes en `src/content/eclipse/` y no repitas tema ni clave.
- Busca en la web y cita **2 fuentes reales y fiables** (NASA, AAS, timeanddate, IGN, AEMET, medio reputado) con URL comprobada. Prohibido inventar fuentes, cifras, horarios o citas. Los horarios locales deben salir de una efeméride publicada, no estimarse.
- Tono: riguroso y práctico; en temas de seguridad ocular, sin ambigüedad: las gafas deben cumplir ISO 12312-2 y la vista directa solo es segura durante la totalidad completa.

## 2. Archivos y frontmatter
- `src/content/eclipse/es/<slug-es>.md` y `src/content/eclipse/en/<slug-en>.md` (slugs traducidos, kebab-case). **No** uses `src/content/articles/`.
- Frontmatter exacto del esquema `eclipse` (`src/content.config.ts`):
  `title`, `description`, `pubDate` (fecha y hora UTC de la ejecución, `YYYY-MM-DDTHH:MM:SSZ`), `translationKey` (nuevo, compartido), `image: /images/eclipse-<translationKey>.png`, `imageAlt` (traducido por idioma), `sources` (2 entradas `{title, url}`), `draft: false`. **Sin `category`** (no existe en este esquema).
- Cuerpo: **700–900 palabras por idioma**. Estructura: entradilla + 4–6 secciones `##` + como mucho una lista y una cita `>`.
- ES en es-ES natural; EN en en-US natural (traducción de sentido, no literal). Sin palabras sueltas del otro idioma.

## 3. Imagen
- Genera una ilustración 1536x1024, neón sobre fondo oscuro `#0a0a12`, cian `#00e5ff` y magenta `#ff2ec4`, con acento ámbar `#ffb020` (color del blog del eclipse). Motivos: corona solar, disco lunar, franja de totalidad, gafas de eclipse. Sin texto ni marcas de agua.
- Guárdala en `public/images/eclipse-<translationKey>.png`.

## 4. Verificación antes de publicar
- Cuenta palabras de cada cuerpo: fuera de 650–950 → reescribe.
- `npm ci && npm run build` debe pasar sin errores.
- Revisa que ningún artículo existente (de `articles`, `daily` o `eclipse`) haya cambiado y que el RSS principal no incluya piezas del eclipse.

## 5. Publicación
- Commit único, autor `HubPunk Media <HubPunkMedia@gmail.com>`, mensaje `eclipse: <translationKey> (ES/EN)`.
- Push a `main` del repo `HubPunkMedia/HubPunk` con el token recibido en el prompt de la automatización. **Nunca imprimas el token ni lo incluyas en el resumen.**
- Prohibido: force-push, tocar código/esquemas/estilos, tocar `src/content/articles/`, `src/content/daily/`, `EDITORIAL.md`, `DAILY.md`, otros repos, crear ramas.
- Si el token del prompt sigue siendo el marcador `__GITHUB_TOKEN__`, detente y reporta "falta token" sin publicar.

## 6. Resumen de ejecución
Reporta: translationKey, las 2 URLs, palabras ES/EN, hash del commit (o el motivo de salto: cadencia / fin de cobertura / falta token). Cloudflare Pages reconstruye solo tras el push.