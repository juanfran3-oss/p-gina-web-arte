# Versiones de la web

Cada versión queda guardada en GitHub como una rama `versiones/vN` (por ejemplo `versiones/v2`). El servidor no acepta etiquetas de git, por eso se usan ramas. Para volver a una, basta pedírselo a Claude: restaura los archivos de esa etiqueta y la publica.

| Versión | Fecha | Qué cambió |
|---|---|---|
| v1 | 2026-12-10 | Primera publicación: el borrador original (tipografía Gloock y Albert Sans), 40 obras de la web vieja, favicon JFG. |
| v2 | 2026-12-10 | Rediseño "el muro": todas las obras a escala en la portada, Isabela en portada, series o índice, ficha a pantalla completa, declaración de artista, anuncio de la serie 2027. Tipografía Bricolage Grotesque. |
| v3 | 2026-12-10 | Tipografía más legible (Instrument Sans), «Obra anterior» pasa a «Primeras apariciones», exposición *Solidaridad* 2026, nuevo WhatsApp. |
| v4 | 2026-12-10 | Series en filas que se leen de izquierda a derecha, marcas de serie en el muro, la obra más grande en la ficha, enlace directo para compartir cada obra (#obra/nombre), pie con contactos y medidas de las fotos para que nada salte al cargar. |
| v5 | 2026-12-10 | El muro ya no captura la rueda del ratón (se recorre arrastrando, con flechas o con el trackpad). Además, cada versión se puede ver en su propia dirección: /v1/, /v2/, /v3/, /v4/ y /v5/. |
| v6 | 2026-12-10 | Foto de «Trova» retocada: luz pareja, sin el reflejo del foco (original guardado en originales/trova-original.webp). |
| v8 | 2026-12-10 | Quitadas de la web, a pedido de JF: Timbre agudo y constante, Drone, Ederfilia, Singularidad y Feral (quedan 35 obras; las fotos siguen en el repo). |
| v9 | 2026-12-10 | Espigas y Primeras apariciones se unen en una sola sección, «Obra anterior» (2004–2014). |
| v10 | 2026-12-12 | SEO (PR #1): título y descripción con palabras clave, datos estructurados del artista y de cada obra, sitemap con imágenes, imagen para compartir, redirecciones de la web vieja, página 404 y las copias /vN/ fuera de Google. (No hay v7: ese número se reservó para esta PR.) |
| v11 | 2026-12-13 | Retoques de JF: escala real corregida en el muro (suelo, obras colgadas con el centro a 1,50 m, figura de 1,70 m) y medidas alto/ancho corregidas en 4 obras; colores más intensos y definidos en todas las fotos (más en Bailarinas, Abstracto amarillo, Espigas negras en fondo celeste, Detrás de los cristales, Miaja, El tren, Humus, El desierto, El malo e Isabela); Trova sin el reflejo del centro izquierda; monograma con el brazo superior de la F alargado hasta pasar el círculo. Fotos anteriores en originales/obras-antes-retoque/. |
| v12 | 2026-12-13 | Monograma: brazo superior de la F mucho más largo, toca y pasa el círculo (logo-nuevo/f-larga-2/). Correo de contacto juanfran3@gmail.com. Forzar recarga de logo, favicons y fotos (?v=12) para que no se vea la versión en caché. |
| v13 | 2026-12-13 | Anuncio de la próxima colección: «Próximamente · 2027» / «Otra forma de mirar el Ecuador.» (reemplaza «Montañas, paisajes y emociones del Ecuador»). |
| v14 | 2026-12-13 | Medidas estimadas por proporción de la foto (pendientes de confirmar por JF): Bailarinas 100 × 80 cm (antes 100 × 40), Espigas negras en fondo celeste 100 × 180 cm (antes 130 × 180). |
| v15 | 2026-12-19 | Nueva sección «Arte digital» (fuera del muro físico) con 2 obras de JF: «Manabí 1» y «Manabí 2» (año provisional). |
| v16 | 2026-12-19 | Arte digital: títulos «Manabí 1» y «Manabí 2». |
| v17 | 2026-12-19 | La sección «Arte digital» pasa a ir antes de «Los Implicados». |
| v18 | 2026-12-19 | Título de la sección: «Arte digital es el Niño». |
| v19 | 2026-12-20 | Arte digital: nueva obra «Manabí 3». |
| v20 | 2026-12-23 | Fotos de las 35 obras ampliadas al doble (superresolución EDSR ×2 sobre el original, con el retoque de v11 aplicado antes); fotos anteriores en originales/obras-v19/. |
| v21 | 2026-12-23 | Nueva estética «De perfil», elegida por JF: su nombre y los títulos de cinco cuadros escritos con sus propias pinceladas, que al girar forman la pintura; obras guardadas de canto en una estantería a la misma escala; anuncio de 2027 con un mapa del Ecuador en pinceladas que gira hasta mostrar la cordillera; letra Chivo y colores planos. Se mantienen las 38 obras, español e inglés, índice, vista a escala, enlaces a cada obra y SEO. El contenido editable pasa a `datos.js`. |
| v22 | 2026-12-23 | Arte digital: nueva obra «Babahoyo 1». |

## Ver cada versión

https://p-gina-web-arte.juanfran3.workers.dev/v1/ … /v5/ (la portada principal siempre muestra la última).
