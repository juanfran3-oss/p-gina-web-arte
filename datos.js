/* ===== CONTENIDO EDITABLE =====
   Para añadir obra nueva: descomenta la serie "nueva" y añade sus obras al principio de WORKS
   con serie:"nueva". Foto en /obras (WebP, 1600 px de lado largo); fw y fh son el ancho y el alto
   de la foto en píxeles. alto y ancho son los del cuadro, en cm (0 si no se conocen).
   estado: "disponible" | "consultar" | "coleccion".
   Cada serie es una fila de la estantería. */
const SERIES = [
  // { id:"nueva", es:"Obra nueva", en:"New work", noteEs:"Pinturas recientes.", noteEn:"Recent paintings." },
  { id:"digital", es:"Arte digital es el Niño", en:"Digital art is El Niño", noteEs:"Obra creada en medios digitales.", noteEn:"Work made with digital media." },
  { id:"implicados", es:"Los Implicados", en:"Los Implicados",
    noteEs:"Expuesta en 2016 y 2017 en Pentasiete Art Studio y en el Aeropuerto Internacional Mariscal Sucre, Quito.",
    noteEn:"Shown in 2016 and 2017 at Pentasiete Art Studio and Mariscal Sucre International Airport, Quito." },
  { id:"anterior", es:"Obra anterior", en:"Earlier work", noteEs:"Pintura de 2004 a 2014, incluida la serie Espigas.", noteEn:"Paintings from 2004 to 2014, including the Espigas series." }
];
const WORKS = [
  {serie: "implicados", titulo:"Bailando en septiembre", anio:"2013", tecnica:"Óleo sobre lienzo", tecnicaEn:"Oil on canvas", alto:120, ancho:90, estado:"consultar", fw:1070, fh:1416, img:"obras/bailando-en-septiembre.webp?v=20"},
  {serie: "implicados", titulo:"Isabela", anio:"2015", tecnica:"Acrílico sobre lienzo", tecnicaEn:"Acrylic on canvas", alto:180, ancho:140, estado:"consultar", fw:1086, fh:1390, img:"obras/isabela.webp?v=20"},
  {serie: "implicados", titulo:"Bataclán", anio:"2016", tecnica:"Acrílico y carboncillo sobre lienzo", tecnicaEn:"Acrylic and charcoal on canvas", alto:100, ancho:100, estado:"consultar", fw:770, fh:766, img:"obras/bataclan.webp?v=20"},
  {serie: "implicados", titulo:"Lima", anio:"2016", tecnica:"Acrílico y carboncillo sobre lienzo", tecnicaEn:"Acrylic and charcoal on canvas", alto:140, ancho:155, estado:"consultar", fw:1068, fh:974, img:"obras/lima.webp?v=20"},
  {serie: "implicados", titulo:"El malo", anio:"2015", tecnica:"Acrílico sobre lienzo", tecnicaEn:"Acrylic on canvas", alto:180, ancho:100, estado:"consultar", fw:662, fh:1328, img:"obras/el-malo.webp?v=20"},
  {serie: "implicados", titulo:"La tienda", anio:"2016", tecnica:"Acrílico sobre lienzo", tecnicaEn:"Acrylic on canvas", alto:100, ancho:150, estado:"consultar", fw:1246, fh:830, img:"obras/la-tienda.webp?v=20"},
  {serie: "implicados", titulo:"Sinovial", anio:"2015", tecnica:"Acrílico sobre lienzo", tecnicaEn:"Acrylic on canvas", alto:100, ancho:100, estado:"consultar", fw:1028, fh:1022, img:"obras/sinovial.webp?v=20"},
  {serie: "implicados", titulo:"El desierto", anio:"2015", tecnica:"Acrílico y carboncillo sobre lienzo", tecnicaEn:"Acrylic and charcoal on canvas", alto:180, ancho:100, estado:"consultar", fw:726, fh:1286, img:"obras/el-desierto.webp?v=20"},
  {serie: "implicados", titulo:"Portada del próximo disco de los Arctic Monkeys (versión ojalá)", anio:"2016", tecnica:"Acrílico sobre lienzo", tecnicaEn:"Acrylic on canvas", alto:100, ancho:100, estado:"consultar", fw:1068, fh:1064, img:"obras/portada-del-proximo-disco-de-los-arctic.webp?v=20"},
  {serie: "implicados", titulo:"El puente", anio:"2016", tecnica:"Acrílico sobre lienzo", tecnicaEn:"Acrylic on canvas", alto:50, ancho:70, estado:"consultar", fw:1166, fh:842, img:"obras/el-puente.webp?v=20"},
  {serie: "implicados", titulo:"Carnevale", anio:"2016", tecnica:"Acrílico sobre lienzo", tecnicaEn:"Acrylic on canvas", alto:90, ancho:60, estado:"consultar", fw:862, fh:1286, img:"obras/carnevale.webp?v=20"},
  {serie: "implicados", titulo:"Humus", anio:"2016", tecnica:"Acrílico y carboncillo sobre lienzo", tecnicaEn:"Acrylic and charcoal on canvas", alto:120, ancho:80, estado:"consultar", fw:846, fh:1286, img:"obras/humus.webp?v=20"},
  {serie: "implicados", titulo:"La foto del sur", anio:"2016", tecnica:"Acrílico sobre lienzo", tecnicaEn:"Acrylic on canvas", alto:100, ancho:100, estado:"consultar", fw:940, fh:948, img:"obras/la-foto-del-sur.webp?v=20"},
  {serie: "implicados", titulo:"El tren de los desconocidos", anio:"2014", tecnica:"Acrílico y carboncillo sobre lienzo", tecnicaEn:"Acrylic and charcoal on canvas", alto:70, ancho:100, estado:"consultar", fw:1134, fh:784, img:"obras/el-tren-de-los-desconocidos.webp?v=20"},
  {serie: "implicados", titulo:"El lector de barras", anio:"2016", tecnica:"Acrílico y carboncillo sobre lienzo", tecnicaEn:"Acrylic and charcoal on canvas", alto:100, ancho:180, estado:"consultar", fw:1306, fh:750, img:"obras/el-lector-de-barras.webp?v=20"},
  {serie: "implicados", titulo:"Las almas", anio:"2016", tecnica:"Acrílico y carboncillo sobre lienzo", tecnicaEn:"Acrylic and charcoal on canvas", alto:70, ancho:100, estado:"consultar", fw:1272, fh:844, img:"obras/las-almas.webp?v=20"},
  {serie: "implicados", titulo:"Miaja", anio:"2016", tecnica:"Acrílico y carboncillo sobre lienzo", tecnicaEn:"Acrylic and charcoal on canvas", alto:80, ancho:120, estado:"consultar", fw:1160, fh:748, img:"obras/miaja.webp?v=20"},
  {serie: "anterior", titulo:"Espigas negras en fondo blanco", anio:"2013", tecnica:"Acrílico sobre lienzo", tecnicaEn:"Acrylic on canvas", alto:140, ancho:100, estado:"consultar", fw:930, fh:1316, img:"obras/espigas-negras-en-fondo-blanco.webp?v=20"},
  {serie: "anterior", titulo:"Espigas rojas en fondo verde", anio:"2014", tecnica:"Acrílico sobre lienzo", tecnicaEn:"Acrylic on canvas", alto:90, ancho:70, estado:"consultar", fw:1110, fh:1396, img:"obras/espigas-rojas-en-fondo-verde.webp?v=20"},
  {serie: "anterior", titulo:"Espigas amarillas en fondo oscuro", anio:"2013", tecnica:"Acrílico sobre lienzo", tecnicaEn:"Acrylic on canvas", alto:140, ancho:100, estado:"consultar", fw:1010, fh:1390, img:"obras/espigas-amarillas-en-fondo-oscuro.webp?v=20"},
  {serie: "anterior", titulo:"Espigas amarillas en fondo verde", anio:"2014", tecnica:"Acrílico y papel sobre lienzo", tecnicaEn:"Acrylic and paper on canvas", alto:120, ancho:90, estado:"consultar", fw:1034, fh:1400, img:"obras/espigas-amarillas-en-fondo-verde.webp?v=20"},
  {serie: "anterior", titulo:"Espigas blancas en fondo azul oscuro", anio:"2013", tecnica:"Acrílico sobre lienzo", tecnicaEn:"Acrylic on canvas", alto:100, ancho:80, estado:"consultar", fw:1120, fh:1410, img:"obras/espigas-blancas-en-fondo-azul-oscuro.webp?v=20"},
  {serie: "anterior", titulo:"Espigas negras en fondo celeste", anio:"2014", tecnica:"Acrílico y papel sobre lienzo", tecnicaEn:"Acrylic and paper on canvas", alto:100, ancho:180, estado:"consultar", fw:1432, fh:786, img:"obras/espigas-negras-en-fondo-celeste.webp?v=20"},
  {serie: "anterior", titulo:"Noche en el páramo", anio:"2005", tecnica:"Acrílico sobre lienzo", tecnicaEn:"Acrylic on canvas", alto:0, ancho:0, estado:"consultar", fw:1340, fh:1344, img:"obras/noche-en-el-paramo.webp?v=20"},
  {serie: "anterior", titulo:"Detrás de los cristales", anio:"2005", tecnica:"Óleo sobre lienzo", tecnicaEn:"Oil on canvas", alto:123, ancho:83, estado:"consultar", fw:938, fh:1430, img:"obras/detras-de-los-cristales.webp?v=20"},
  {serie: "anterior", titulo:"Caballo", anio:"2013", tecnica:"Óleo y carboncillo sobre lienzo", tecnicaEn:"Oil and charcoal on canvas", alto:90, ancho:120, estado:"consultar", fw:1430, fh:1068, img:"obras/caballo.webp?v=20"},
  {serie: "anterior", titulo:"Mujer que camina", anio:"2013", tecnica:"Óleo sobre lienzo", tecnicaEn:"Oil on canvas", alto:130, ancho:90, estado:"consultar", fw:936, fh:1360, img:"obras/mujer-que-camina.webp?v=20"},
  {serie: "anterior", titulo:"Trova", anio:"2009", tecnica:"Óleo sobre lienzo", tecnicaEn:"Oil on canvas", alto:180, ancho:130, estado:"consultar", fw:970, fh:1320, img:"obras/trova.webp?v=20"},
  {serie: "anterior", titulo:"Ordenanza", anio:"2013", tecnica:"Óleo y carboncillo sobre lienzo", tecnicaEn:"Oil and charcoal on canvas", alto:130, ancho:90, estado:"consultar", fw:920, fh:1344, img:"obras/ordenanza.webp?v=20"},
  {serie: "anterior", titulo:"Abstracto amarillo", anio:"2013", tecnica:"Acrílico y papel sobre lienzo", tecnicaEn:"Acrylic and paper on canvas", alto:90, ancho:60, estado:"consultar", fw:870, fh:1334, img:"obras/abstracto-amarillo.webp?v=20"},
  {serie: "anterior", titulo:"Bailarinas", anio:"2004", tecnica:"Acrílico sobre lienzo", tecnicaEn:"Acrylic on canvas", alto:100, ancho:80, estado:"consultar", fw:1170, fh:1438, img:"obras/bailarinas.webp?v=20"},
  {serie: "anterior", titulo:"Espejo", anio:"2006", tecnica:"Óleo sobre lienzo", tecnicaEn:"Oil on canvas", alto:176, ancho:140, estado:"consultar", fw:1066, fh:1342, img:"obras/espejo.webp?v=20"},
  {serie: "anterior", titulo:"Retrato", anio:"2009", tecnica:"Óleo sobre lienzo", tecnicaEn:"Oil on canvas", alto:90, ancho:60, estado:"consultar", fw:954, fh:1372, img:"obras/retrato.webp?v=20"},
  {serie: "anterior", titulo:"Montpellier", anio:"2011", tecnica:"Óleo sobre lienzo", tecnicaEn:"Oil on canvas", alto:150, ancho:100, estado:"consultar", fw:882, fh:1332, img:"obras/montpellier.webp?v=20"},
  {serie: "anterior", titulo:"Pescados raros", anio:"2011", tecnica:"Óleo sobre lienzo", tecnicaEn:"Oil on canvas", alto:50, ancho:90, estado:"consultar", fw:1420, fh:766, img:"obras/pescados-raros.webp?v=20"},
  {serie: "digital", digital:true, titulo:"Manabí 1", anio:"2026", tecnica:"Arte digital", tecnicaEn:"Digital art", alto:0, ancho:0, estado:"consultar", fw:1199, fh:1312, img:"obras/digital-atardecer-palmera.webp?v=12"},
  {serie: "digital", digital:true, titulo:"Manabí 2", anio:"2026", tecnica:"Arte digital", tecnicaEn:"Digital art", alto:0, ancho:0, estado:"consultar", fw:941, fh:1672, img:"obras/digital-rio-y-barranco.webp?v=12"},
  {serie: "digital", digital:true, titulo:"Manabí 3", anio:"2026", tecnica:"Arte digital", tecnicaEn:"Digital art", alto:0, ancho:0, estado:"consultar", fw:941, fh:1672, img:"obras/digital-manabi-3.webp?v=12"},
  {serie: "digital", digital:true, titulo:"Babahoyo 1", anio:"2026", tecnica:"Arte digital", tecnicaEn:"Digital art", alto:0, ancho:0, estado:"consultar", fw:1086, fh:1448, img:"obras/digital-babahoyo-1.webp?v=22"}
];
const SOLO = [
  { y:"2016–17", es:"<i>Los Implicados</i>, Aeropuerto Internacional Mariscal Sucre, Quito", en:"<i>Los Implicados</i>, Mariscal Sucre International Airport, Quito" },
  { y:"2016", es:"<i>Los Implicados</i>, Pentasiete Art Studio, Quito", en:"<i>Los Implicados</i>, Pentasiete Art Studio, Quito" },
  { y:"2013", es:"Studio Noa, Quito, Cumbayá y Guayaquil", en:"Studio Noa, Quito, Cumbayá and Guayaquil" },
  { y:"2012", es:"Galería Último Piso, Quito", en:"Último Piso Gallery, Quito" },
  { y:"2007", es:"Mumbai, Quito", en:"Mumbai, Quito" }
];
const GROUP = [
  { y:"2026", es:"<i>Solidaridad</i>, exposición colectiva, 23 de septiembre de 2026", en:"<i>Solidaridad</i>, group exhibition, 23 September 2026" },
  { y:"2017", es:"<i>San Violentín</i>, Pentasiete Art Studio, Quito", en:"<i>San Violentín</i>, Pentasiete Art Studio, Quito" },
  { y:"2015", es:"Galería Ghibli, Quito", en:"Ghibli Gallery, Quito" },
  { y:"2011", es:"<i>Arte a dos manos</i>, Quito", en:"<i>Arte a dos manos</i>, Quito" },
  { y:"2008", es:"Premio Mariano Aguilera, exposición de seleccionados, Quito", en:"Mariano Aguilera Prize, selected artists exhibition, Quito" }
];
const EDU = [
  { y:"2015", es:"Klein Artist Works, Estados Unidos", en:"Klein Artist Works, USA" },
  { y:"2005", es:"Fotografía, Alianza Francesa, Quito", en:"Photography, Alliance Française, Quito" },
  { y:"1999–2004", es:"Subespecialización en Artes Contemporáneas, Universidad San Francisco de Quito, con Marcelo Aguirre, Francisco Villareal y Mariola Kwasek", en:"Minor in Contemporary Arts, Universidad San Francisco de Quito, with Marcelo Aguirre, Francisco Villareal and Mariola Kwasek" },
  { y:"1998", es:"Dibujo y pintura con Mladen Karan, Florencia", en:"Drawing and painting with Mladen Karan, Florence" },
  { y:"1995", es:"Dibujo de figura con Howard Taikeff, Universidad San Francisco de Quito", en:"Figure drawing with Howard Taikeff, Universidad San Francisco de Quito" }
];
