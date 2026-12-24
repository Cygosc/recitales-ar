# Tarea: actualizar los recitales de "Recitales AR"

Instrucciones para la tarea programada (corre **lunes, miércoles y viernes**). Las rutas son relativas a la raíz del
repositorio.

La app "Recitales AR" (Android) descarga `www/data/recitales.json` y `www/data/lugares.json` desde
https://raw.githubusercontent.com/Cygosc/recitales-ar/main/www/data/ cada vez que se abre, así que los cambios solo
les llegan a los usuarios cuando se suben a la rama **main**.

La app muestra los recitales y festivales de **toda la Argentina** (las 23 provincias y CABA) de los próximos
**180 días**, con fecha, hora, lugar y links a la venta de entradas. Los usuarios siguen bandas y reciben un aviso
cuando aparece una fecha nueva de una banda que siguen, así que **cada recital nuevo que cargues le puede llegar como
notificación a alguien**: no inventes nada y no cargues rumores.

## Formato

### `www/data/lugares.json`

Raíz `{"lugares": [...]}`. Cada lugar:

```json
{ "id": "movistar-arena", "nombre": "Movistar Arena", "direccion": "Humboldt 450",
  "ciudad": "Ciudad de Buenos Aires", "provincia": "CABA" }
```

- `id`: solo minúsculas, números y guiones. No cambies los `id` existentes (los recitales los usan).
- `provincia`: exactamente una de `CABA`, `Buenos Aires`, `Catamarca`, `Chaco`, `Chubut`, `Córdoba`, `Corrientes`,
  `Entre Ríos`, `Formosa`, `Jujuy`, `La Pampa`, `La Rioja`, `Mendoza`, `Misiones`, `Neuquén`, `Río Negro`, `Salta`,
  `San Juan`, `San Luis`, `Santa Cruz`, `Santa Fe`, `Santiago del Estero`, `Tierra del Fuego`, `Tucumán`.
- Agregá un lugar nuevo cuando un recital se haga en una sala, estadio o predio que todavía no está.

### `www/data/recitales.json`

JSON válido, UTF-8, indentado con 2 espacios. Raíz: `{"actualizado": "AAAA-MM-DD", "recitales": [...]}`. Cada recital:

```json
{ "id": "artista-ciudad-aaaa-mm-dd", "artista": "Nombre como lo escribe el artista",
  "titulo": "Nombre de la gira o 'Día 1' (opcional)",
  "generos": ["rock"], "lineup": ["solo en festivales: artistas de ese día"], "festival": false,
  "inicio": "AAAA-MM-DDTHH:MM:00-03:00", "horaConfirmada": true, "confirmado": true,
  "lugar": "<id de lugares.json>",
  "estado": "venta | proximamente | agotado | gratis | cancelado | reprogramado",
  "ventaDesde": "AAAA-MM-DDTHH:MM:00-03:00 (opcional: cuándo empieza la venta, si todavía no empezó)",
  "precioDesde": 45000,
  "entradas": [{ "vendedor": "Ticketek", "url": "https://..." }],
  "fuente": "https://...", "notas": "Dato útil corto (puertas, invitados, cambio de fecha)" }
```

- `lugar` o, si es un lugar de una sola vez, `"ubicacion": {"nombre", "direccion", "ciudad", "provincia"}`.
- `id`: único, sin acentos; para fechas repetidas en el mismo lugar el `id` cambia por la fecha. **No cambies el `id`
  de un recital existente** aunque corrijas otros datos: la app lo usa para los recordatorios y para saber qué ya avisó.
- `generos` en minúsculas y sin acentos. Usá estos cuando correspondan: `rock`, `pop`, `urbano`, `trap`, `metal`,
  `cumbia`, `cuarteto`, `folklore`, `tango`, `electronica`, `jazz`, `reggae`, `punk`, `indie`, `tributo`, `festival`,
  `clasica`, `hip-hop`, `blues`.
- `inicio`: si no se sabe la hora, poné 21:00 y `horaConfirmada: false`. Para festivales, la hora de apertura.
- Festivales: un registro **por día**, `festival: true`, `artista` = nombre del festival (ej. "Cosquín Rock 2027"),
  `titulo` = "Día 1", y en `lineup` los artistas **de ese día** (si la grilla por día no salió, la grilla completa en
  cada día y aclaralo en `notas`). Los usuarios que siguen a un artista de la grilla reciben el aviso.
- `entradas`: **solo links reales de venta** que hayas visto (ticketera oficial: All Access, Ticketek, Ticketportal,
  Enigma, Passline, Plateanet, EntradaUno, Autoentrada, Tu Entrada, Alpogo, Livepass, TuEntrada, Eventbrite, la web
  oficial del festival o de la sala). En este orden: 1) la **página del show** en la ticketera o la sala; 2) si no la
  encontrás pero sabés **quién vende** (lo dice una nota o es la ticketera oficial de la sala), la home de ese
  vendedor; 3) `[]` solo si no se sabe quién vende. Si en `notas` nombrás a un vendedor, su link tiene que estar en
  `entradas`. Todas las fechas de un artista en la misma sala llevan link. Nunca reventa ni agregadores (Viagogo,
  StubHub, Eventworld, etc.): tampoco sirven como única fuente de un recital. No adivines direcciones: varias
  ticketeras responden "200" aunque el evento no exista, así que mirá que la página muestre el artista y la fecha.
- `estado`: poné `venta` **solo si viste la venta abierta** (en la ticketera, la sala o una nota que lo diga). Si no
  hay link ni venta confirmada, va `proximamente`.
- `precioDesde`: entero en pesos, la entrada más barata publicada por la ticketera (sin cargo de servicio). Si no lo
  viste, no lo pongas.
- `confirmado: true` con 2 o más fuentes, o una fuente oficial (artista, productora, sala o ticketera).
- `fuente`: la URL que mejor respalda el recital (preferí la oficial).

## Pasos

1. Leé `www/data/recitales.json` y `www/data/lugares.json`. La fecha de hoy en Argentina se obtiene con
   `TZ=America/Argentina/Buenos_Aires date +%F` (no uses la fecha UTC).
2. Buscá en la web (WebSearch en español) recitales de los próximos 180 días. Hacé **al menos 15 búsquedas
   distintas**, cubriendo por separado:
   - anuncios nuevos de la semana ("anunció show en Argentina", "nueva fecha", "agotó y suma fecha");
   - estadios y arenas de CABA y AMBA (River, Vélez, Huracán, Movistar Arena, Estadio Obras, Luna Park, Hipódromos,
     Campo de Polo, Tecnópolis, Estadio Único de La Plata, Teatro Gran Rex, Teatro Ópera, C Art Media, Niceto);
   - Córdoba (Quality, Estadio Kempes, Plaza de la Música), Rosario (Metropolitano, Autódromo, La Segunda Arena),
     Mendoza, Tucumán, Mar del Plata, Neuquén, Salta y otras capitales;
   - festivales (Cosquín Rock, Lollapalooza, Quilmes Rock, Primavera Sound, Personal Fest, Festival de Cosquín
     de folklore, Jesús María, Baradero, Rock en Baradero, Pepsi Music, Buenos Aires Trap, Creamfields, etc.);
   - artistas internacionales que vienen ("gira Sudamérica 2027 Argentina");
   - y cada recital ya cargado con hora sin confirmar, sin link de entradas, `proximamente` o `confirmado: false`.
   Fuentes útiles: indiehoy.com/agenda, songkick, bandsintown, rockinchair, quehacemos.com.ar, misconciertos,
   timeout.com/es/buenos-aires, las ticketeras (allaccess.com.ar, ticketek.com.ar, ticketportal.com.ar,
   enigmatickets.com, passline.com, plateanet.com, livepass.com.ar), redes oficiales de artistas y productoras
   (DF Entertainment, Fénix, Popart, T4F/Move Concerts, 300), y diarios (La Nación, Clarín, Infobae, Página/12,
   La Voz, La Capital, Los Andes, La Gaceta). Si WebFetch no puede abrir un sitio, seguí con WebSearch y anotalo
   en el resumen.
   **Links de entradas (obligatorio en cada corrida):** repasá uno por uno los recitales con `entradas: []` y los que
   llevan a una portada, y buscá la página del show. Dónde está cada una:
   - Movistar Arena: `movistararena.com.ar/shows` → `/show/<código>` (una sola página por artista, para todas sus fechas).
   - Córdoba (Quality Arena/Espacio, Instituto): `qualitycenter.com` → `/shows/<artista>/`.
   - River, Hipódromo, Kempes, gira de Duki: `allaccess.com.ar/event/<artista>`.
   - Rosario (Metropolitano, Autódromo): `turboentrada.com`. Obras: `ticketing.coolco.io/tickets-ar/es/...`.
   - Mar del Plata (Bendu Arena) y Arena Maipú: `ticketek.com.ar/<artista>/<sala>`; `bendu.com.ar` lista los links.
   - Gran Rex: `teatro-granrex.com.ar/<artista>-tgr`. Cosquín Rock y Plaza de la Música: `edenentradas.com/event/...`.
   - Cosquín Folklore: `ventas.autoentrada.com`. Jesús María: `paseshow.com.ar`. Quilmes Rock: `enigmatickets.com`.
   Si la página muestra otra fecha, hora o sala, corregí el recital: manda la ticketera oficial. No cambies un link a
   la página de un show por una portada.
3. Actualizá `recitales.json`: agregá los nuevos, corregí fechas, horas, estados (agotado, reprogramado, cancelado),
   links y precios, y borrá los que ya pasaron (fecha anterior a hoy). Un recital **cancelado** dejalo con
   `estado: "cancelado"` hasta que pase la fecha (así quien lo tenía agendado se entera); uno **reprogramado** se
   corrige en el mismo registro (mismo `id`) con la fecha nueva y `estado: "reprogramado"` y una nota con la fecha
   original. Poné `actualizado` con la fecha de hoy (hora de Argentina). No inventes recitales: cada uno con una URL
   de fuente real que hayas visto. No cargues shows de más de 180 días en el futuro.
4. Si aparece un lugar nuevo, agregalo a `lugares.json` con dirección, ciudad y provincia.
5. Validá: `node scripts/validar.js`. Si da errores, corregilos y volvé a validar hasta que diga "Datos OK".
   También lista **avisos** (recitales sin link o con link a una portada): intentá resolverlos; no frenan la publicación.
6. Escribí el resultado en `tareas/estado.json` (JSON válido, UTF-8). Con este archivo una acción de GitHub le
   manda un mail al dueño de la app, así que tiene que quedar escrito y subido **siempre**, también si algo falló:
   ```json
   {"fecha": "AAAA-MM-DD", "resultado": "ok", "recitales": 0, "nuevos": 0, "resumen": "...", "detalle": ""}
   ```
   - `fecha`: hoy en hora de Argentina. `recitales`: cantidad que quedó en `recitales.json`. `nuevos`: cuántos
     agregaste en esta corrida.
   - `resultado`: `"ok"` si se completaron todos los pasos; `"error"` si alguno falló (JSON inválido que no pudiste
     arreglar, ninguna búsqueda funcionó, no se pudo leer un archivo). Que WebFetch no abra un sitio no es un error si
     igual pudiste actualizar con WebSearch.
   - El mail agrega solo cuántos recitales quedaron sin link y cuáles son: no hace falta que los listes.
   - `resumen`: dos o tres frases con lo que cambió (artistas agregados, cancelaciones, agotados).
   - `detalle`: vacío si salió bien; si falló, el paso que falló, el comando y el mensaje de error completo.
   - Si hubo error y los datos quedaron rotos, volvelos a como estaban
     (`git checkout -- www/data/recitales.json www/data/lugares.json`) y subí solo `tareas/estado.json`.
7. Publicá directamente en **main** (no abras PR ni uses otra rama):
   `git checkout main && git pull`, `git add www/data/recitales.json www/data/lugares.json tareas/estado.json`,
   `git commit -m "Recitales actualizados AAAA-MM-DD"` (o `"Error al actualizar recitales AAAA-MM-DD"`) y
   `git push origin main`. Hacé el commit aunque solo cambie `actualizado`. Si el push es rechazado, hacé
   `git pull --rebase` y probá de nuevo. No toques otros archivos.
8. Terminá con un resumen corto en español: qué agregaste o cambiaste (con fuentes), si el push salió bien y qué
   debería revisar a mano el dueño de la app.
