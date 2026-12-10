# Web de Juan Francisco González

Web estática (un solo `index.html`, sin compilación). Cloudflare Pages la publica sola en cada cambio de `main`.

- **Obras:** se editan en la lista `WORKS` al inicio del script de `index.html`. Fotos en `obras/` (WebP, 1600 px de lado largo).
- **Obra nueva:** descomenta la serie `nueva` en `SERIES` y añade sus obras con `serie:"nueva"`.
- **Logo y favicon:** archivos en `assets/` (provisionales hasta aprobar el logo).
- **Skills de diseño para Claude Code:** en `.claude/skills/` (Emil Kowalski, licencia MIT; `frontend-design` de Anthropic, Apache 2.0).

Cloudflare Pages: sin comando de compilación, directorio de salida `/`.

## SEO

- Metadatos, canonical y datos estructurados (schema.org `Person` y `WebSite`) en el `<head>` de `index.html`. Las fichas `VisualArtwork` de cada obra se generan solas desde `WORKS`.
- Todas las URL absolutas apuntan ya a `https://juanfranciscogonzalez.com/`: al cambiar el dominio no hay que tocar nada.
- `sitemap.xml`: al añadir una obra, añade su foto (una línea `image:image`).
- `_redirects`: las páginas de la web antigua redirigen (301) a las secciones nuevas.
- Imagen para compartir en redes: `assets/og-portada.jpg` (1200 × 630).
