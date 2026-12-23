# Web de Juan Francisco González

Web estática, sin compilación. Cloudflare la publica sola en cada cambio de `main`.

- **Obras:** se editan en la lista `WORKS` de `datos.js`. Fotos en `obras/` (WebP, 1600 px de lado largo). Cada serie es una fila de la estantería.
- **Obra nueva:** en `datos.js`, descomenta la serie `nueva` en `SERIES` y añade sus obras con `serie:"nueva"`.
- **Exposiciones y formación:** listas `SOLO`, `GROUP` y `EDU` de `datos.js`.
- **Textos (español e inglés) y anuncio de la próxima serie:** en `index.html`.
- **Skills de diseño para Claude Code:** en `.claude/skills/` (Emil Kowalski, licencia MIT; `frontend-design` de Anthropic, Apache 2.0).

Cloudflare: sin comando de compilación, directorio de salida `/`.

## Diseño «De perfil»

Las pinceladas de JF, recortadas de sus cuadros, son letras vistas de frente y la pintura vistas de perfil. Las obras se guardan de canto en una estantería. El anuncio de 2027 es un mapa del Ecuador hecho con pinceladas que, al girar, muestra la cordillera de norte a sur.

| Archivo | Qué hace |
|---|---|
| `index.html` | Estructura, textos en dos idiomas y datos para buscadores |
| `estilo.css` | Colores, letra y composición |
| `datos.js` | Contenido editable |
| `trazo.js` | Motor de pinceladas (WebGL2, sin librerías) y dibujo de cada letra (`GLIFOS`) |
| `pagina.js` | Portada (`ESCENAS`), estantería, índice, ficha, idiomas |
| `ecuador.js` | Anuncio de 2027 |
| `assets/pinceladas/` | Pinceladas recortadas de cinco cuadros (`.webp` + `.json`) y mapa del Ecuador |

- Si el navegador no tiene WebGL2, se ven imágenes fijas (`assets/cartel*.jpg`, `assets/ecuador*.jpg`).
- `assets/` y `obras/` se guardan 30 días en el navegador: al cambiar un archivo, sube su `?v=N` (en `index.html`, `estilo.css`, `datos.js` y `VER` en `pagina.js`).
- Letra: Chivo, de Omnibus-Type (licencia SIL OFL 1.1). Alturas del mapa: SRTM de la NASA, vía Terrain Tiles de AWS. Contorno del Ecuador: Natural Earth. Ambos de dominio público.

## SEO

- Metadatos, canonical y datos estructurados (schema.org `Person` y `WebSite`) en el `<head>` de `index.html`. Las fichas `VisualArtwork` de cada obra se generan solas desde `WORKS` (en `pagina.js`).
- Todas las URL absolutas apuntan ya a `https://juanfranciscogonzalez.com/`: al cambiar el dominio no hay que tocar nada.
- `sitemap.xml`: al añadir una obra, añade su foto (una línea `image:image`).
- `_redirects`: las páginas de la web antigua redirigen (301) a las secciones nuevas.
- Imagen para compartir en redes: `assets/og-de-perfil.jpg` (1200 × 630).
