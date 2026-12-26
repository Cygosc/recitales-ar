# Guía para publicar Recitales AR en Google Play

Paso a paso, en orden. Es la misma guía de Cortes CABA, adaptada; incluye lo que aprendimos con Karen Cat Rescue y
Cortes CABA (marcado con 💡). Todo lo que hay que copiar y pegar está en bloques grises.

**Datos fijos de la app**

| Dato | Valor |
|---|---|
| Nombre | Recitales AR |
| ID del paquete (no se puede cambiar nunca) | `ar.cygosc.recitalesar` |
| Versión | 1.0 (versionCode 1) |
| Correo | `cygosc@gmail.com` |
| Sitio web | `https://xibosoluciones.com` |
| Política de privacidad | `https://cygosc.github.io/recitales-ar/privacidad.html` |
| Repositorio de datos | `https://github.com/Cygosc/recitales-ar` (público) |

---

## Paso 0 — Lo que hace falta antes de empezar ✅ (hecho el 2026-12-10)

1. ✅ **Repositorio público `Cygosc/recitales-ar` en GitHub** con este proyecto. La app descarga de ahí
   `www/data/recitales.json` y `www/data/lugares.json`; mientras no exista, usa la copia incluida en la app.
2. ✅ **Política de privacidad publicada** en `https://cygosc.github.io/recitales-ar/privacidad.html` (copiar
   [web/privacidad.html](web/privacidad.html) al repositorio de `cygosc.github.io`, carpeta `recitales-ar/`).
3. ✅ **Secretos para el mail de aviso** en el repo nuevo (Settings → Secrets and variables → Actions), los mismos tres
   que tiene Cortes CABA: `MAIL_USUARIO`, `MAIL_CLAVE` (contraseña de aplicación) y `MAIL_DESTINO`. Los cargás vos:
   no se pueden copiar de un repo a otro.
4. ✅ **Tarea programada en la nube** "Recitales AR" (lunes, miércoles y viernes a las 9:00 de Argentina) con las
   instrucciones de [../tareas/actualizar-recitales.md](../tareas/actualizar-recitales.md). Cuando exista, poné su
   link en `rutina=` de `.github/workflows/aviso-mail.yml`. ✅ Creada: https://claude.ai/code/routines/trig_01TZ2RNp9JDM5n94KWpQghVQ

---

## Paso 1 — AdMob: crear la app y el bloque de anuncios ✅ (hecho el 2026-12-10)

Usás la misma cuenta de AdMob de Karen, PesoTrack y Cortes CABA (ya tiene tu `app-ads.txt` publicado).

1. Entrá a https://admob.google.com → menú **Apps** → **Agregar app**.
2. Plataforma: **Android**.
3. "¿La app está publicada en una tienda de aplicaciones compatible?" → **No**.
4. Nombre: `Recitales AR` → **Agregar app**.

   💡 **No marques Galaxy Store, Xiaomi ni ninguna otra tienda** en ningún momento. En Karen eso hizo que AdMob no
   encontrara la app, la pasara a "publicación de anuncios limitada" y dejara de mostrar anuncios. La única tienda es
   Google Play, y se vincula recién en el Paso 9.

5. AdMob te muestra el **ID de la app**, del tipo `ca-app-pub-7512587545135575~XXXXXXXXXX` (con `~`).
6. **Agregar bloque de anuncios** → **Banner** → nombre `Banner inferior` → **Crear bloque de anuncios**.
7. Copiá el **ID del bloque de anuncios**, del tipo `ca-app-pub-7512587545135575/XXXXXXXXXX` (con `/`).
8. **Pasame los dos IDs.** Yo los pongo en la app (`android/app/src/main/res/values/strings.xml` y `ANUNCIOS` en
   `www/app.js`) y apago el modo prueba.
   - ✅ Bloque "Banner inferior": `ca-app-pub-7512587545135575/1404391941` (ya está en `www/app.js`).
   - ✅ ID de la app: `ca-app-pub-7512587545135575~1961573958` (en `strings.xml`). Modo prueba apagado.

**Dispositivo de prueba (importante):**

💡 **Nunca toques tus propios anuncios reales.** AdMob lo toma como fraude y puede suspender la cuenta, y la cuenta es la
misma de Karen, PesoTrack y Cortes CABA: se suspenderían todas. Tu teléfono ya está cargado como dispositivo de prueba
(lo hiciste con Cortes CABA); si sumás otro teléfono: **Ajustes → Google → Todos los servicios → Anuncios**, copiá el
ID de publicidad y cargalo en AdMob → **Configuración → Dispositivos de prueba**.

**Consentimiento (opcional):** la app solo se distribuye en Argentina, donde no hace falta. La app ya muestra el
formulario de Google si algún día la abrís a Europa.

---

## Paso 2 — Cafecito (aportes voluntarios)

Ya está puesto el mismo link de Cortes CABA (`https://cafecito.app/xibo3d`): aparece el botón
"☕ ¿Te sirve la app? Invitame un cafecito" al pie de la lista. Si querés otro, pasame el link.

---

## Paso 3 — Generar el AAB firmado (en Android Studio) ✅ (hecho el 2026-12-10)

✅ Listo para firmar: IDs reales de AdMob y modo prueba apagado (revisado dentro del AAB el 2026-12-10). Antes de entregártelo corro
`npm run release-check`, que compila la variante release con R8 y el lint de Android (si hay un error, no compila).

1. 💡 **Pausá OneDrive** (ícono de la nube → **Pausar sincronización → 2 horas**). La compilación ya va a
   `H:\AndroidBuild\RecitalesAR` (fuera de OneDrive), pero Android Studio igual toca archivos del proyecto.
2. Android Studio → **File → Open** → la carpeta `H:\OneDrive\Diego\Bandas y Recitales\android`. Esperá a que
   termine "Gradle sync".
3. **Build → Generate Signed App Bundle or APK** → **Android App Bundle** → **Next**.
4. Clave de firma (es una app nueva, va con su propia clave):
   - En **Key store path** tocá **Create new...** y guardala en `H:\OneDrive\Diego\Claves\Recitales-AR\recitales-ar-upload.jks`
     (junto a las de tus otras apps).
   - Inventá una contraseña para el archivo y otra para la clave (pueden ser la misma), alias `upload`, validez 25 años,
     y completá tu nombre en "First and Last Name".
   - **Next** → variante **release** → **Create**.
5. El AAB firmado queda en `H:\OneDrive\Diego\Bandas y Recitales\android\app\release\app-release.aab`
   (como en Cortes CABA). 💡 El de `H:\AndroidBuild\RecitalesAR\...\bundle\release\` es el **sin firmar** que
   arma `npm run release-check`: ese no se sube.
6. 💡 **Guardá el `.jks` y sus contraseñas con copia de seguridad** (pendrive o nube). Sin ellos no podés subir
   actualizaciones. El `.gitignore` impide que el `.jks` se suba a GitHub.
7. Avisame y reviso el AAB antes de subirlo (firma, versión, Android 16, IDs de AdMob reales y modo prueba apagado).

---

## Paso 4 — Play Console: crear la app ✅

https://play.google.com/console → **Crear app**

| Campo | Qué poner |
|---|---|
| Nombre de la app | `Recitales AR: shows y entradas` |
| Idioma predeterminado | Español (Latinoamérica) – es-419 |
| App o juego | **App** |
| Gratuita o pagada | **Gratuita** |
| Declaraciones | Marcá las dos casillas (políticas del programa y leyes de exportación de EE. UU.) |

→ **Crear app**. Te lleva al **Panel** con la lista "Configura tu app". Seguí los pasos 5 y 6 en ese orden.

---

## Paso 5 — Contenido de la app (Panel → "Configura tu app") ✅

### 5.1 Política de privacidad
```
https://cygosc.github.io/recitales-ar/privacidad.html
```

### 5.2 Acceso a la app
**Toda la funcionalidad está disponible sin acceso especial** (no hay login).

### 5.3 Anuncios
**Sí, mi app contiene anuncios.**

### 5.4 Clasificación del contenido
- Correo: `cygosc@gmail.com` · Categoría: **Todas las demás apps** (no es juego, ni red social, ni de noticias).
- Respondé **No** a todo: violencia, sexo, lenguaje, drogas, apuestas, contenido generado por usuarios, etc.
- "¿Los usuarios pueden interactuar o intercambiar contenido?" → **No** (compartir abre otras apps; dentro de la app
  no hay chat ni publicaciones).
- "¿Comparte la ubicación actual del usuario con otros usuarios?" → **No**.
- "¿Permite comprar productos digitales?" → **No** (los links de entradas abren la ticketera; la app no vende nada).
- "¿La app contiene anuncios?" (si lo pregunta) → **Sí**.
- Resultado esperado: apta para todo público.

### 5.5 Público objetivo
- Edades: **18 años o más**.
- 💡 Así no entra en las reglas para apps de chicos ("Familias"), que son mucho más estrictas con los anuncios.
- "¿Podría atraer a niños?" → **No**.

### 5.6 App de noticias
**No.**

### 5.7 ID de publicidad
💡 **Respondé "Sí"** y marcá **Publicidad o marketing**. AdMob usa el ID de publicidad; si respondés que no, Play
rechaza la versión al subirla.

### 5.8 Apps gubernamentales
**No.**

### 5.9 Funciones financieras / Salud
- Funciones financieras: **Mi app no ofrece ninguna de estas funciones**.
- Salud: **Mi app no tiene funciones relacionadas con la salud**.

### 5.10 Seguridad de los datos

Primera pantalla:

| Pregunta | Respuesta |
|---|---|
| ¿Tu app recopila o comparte alguno de los tipos de datos del usuario requeridos? | **Sí** |
| ¿Todos los datos se encriptan en tránsito? | **Sí** |
| Métodos de creación de cuentas | **Mi app no permite que los usuarios creen una cuenta** |
| ¿Acceso con cuentas creadas fuera de la app? | **No** |
| ¿Ofrecés una forma de pedir que se borren los datos? | **No** |
| Insignias adicionales | No marques nada |

Tipos de datos — marcá **solo estos cuatro** (todos los recopila y comparte AdMob; la app en sí no envía datos):

| Categoría → tipo | Recopilado | Compartido | ¿Efímero? | ¿Obligatorio? | Finalidades |
|---|---|---|---|---|---|
| **Ubicación → Ubicación aproximada** | Sí | Sí | No | Obligatorio | Publicidad o marketing · Estadísticas · Prevención de fraudes, seguridad y cumplimiento |
| **Actividad en la app → Interacciones con la app** | Sí | Sí | No | Obligatorio | Publicidad o marketing · Estadísticas |
| **Rendimiento e información de la app → Registros de fallas** y **Diagnóstico** | Sí | Sí | No | Obligatorio | Estadísticas |
| **Dispositivo u otros identificadores → Dispositivo u otros identificadores** | Sí | Sí | No | Obligatorio | Publicidad o marketing · Estadísticas · Prevención de fraudes, seguridad y cumplimiento |

- La "Ubicación aproximada" es la que AdMob deduce de la dirección IP. **La app no tiene permiso de ubicación.**
- 💡 A diferencia de Cortes CABA, **no marques "Historial de búsqueda"**: el buscador de Recitales AR filtra la lista
  dentro del teléfono y no envía el texto a ningún lado.
- Tampoco marques nombre, correo, fotos, contactos, ubicación precisa ni información financiera. Las bandas que
  seguís y los agendados quedan en el teléfono: no cuentan como "recopilados".

Al final, el resumen debería decir: "Datos compartidos: Ubicación, Actividad en la app, Rendimiento e información de la
app, Dispositivo u otros identificadores".

---

## Paso 6 — Ficha de Play Store ✅

### 6.1 Ficha principal (Crecimiento → Presencia en Play Store → Ficha de Play Store principal)

| Campo | Qué poner |
|---|---|
| Ícono (512 × 512) | `store/icon-512.png` |
| Gráfico destacado (1024 × 500) | `store/feature-graphic.png` |
| Capturas del teléfono | `store/screenshots/` → las 5, en orden del 1 al 5 |
| Video, capturas de tablet / Chromebook | Dejalos vacíos |

Las imágenes se regeneran con `node tools/store/arte.mjs` (ícono, gráfico, pantallas de inicio) y
`node tools/store/capturas.mjs` (capturas, con los datos de `www/data/`).

**Nombre de la app** (30/30):
```
Recitales AR: shows y entradas
```

**Descripción breve** (80/80):
```
Recitales y festivales de toda Argentina: fechas, lugares y links a las entradas
```

**Descripción completa** (2058/4000) — también está en [descripcion-completa.txt](descripcion-completa.txt):
```
¿Quién toca este finde? ¿Cuándo viene tu banda favorita? Recitales AR junta en un solo lugar los recitales y festivales de toda la Argentina, con fecha, hora, lugar y el link para comprar las entradas.

TODO EL PAÍS
• Recitales en estadios, arenas, teatros y salas de CABA, Buenos Aires, Córdoba, Rosario, Mendoza, Tucumán y el resto del país.
• Festivales día por día con su grilla: Cosquín Rock, Lollapalooza y muchos más.
• Filtrá por provincia, por fecha (este finde, los próximos 7 o 30 días) y por género: rock, pop, urbano, metal, cumbia, folklore, electrónica…
• Buscá por banda, artista o lugar. También encuentra a los artistas dentro de la grilla de los festivales.

SEGUÍ A TUS BANDAS
• Tocá ⭐ Seguir en un recital o en cualquier artista de la grilla de un festival.
• Cuando tu banda anuncia una fecha nueva, te llega un aviso y la ves marcada como "Nuevo".
• En "Mis bandas" tenés todas sus próximas fechas juntas.

AGENDÁ Y NO TE LO PIERDAS
• 🔔 Agendá un recital y te avisamos el día anterior, unas horas antes y cuando salen las entradas (si se conoce la fecha de venta).
• Agregalo a tu calendario de Google con un toque.
• "Cómo llegar" abre el lugar en Google Maps.

ENTRADAS
• Cada recital trae los links a la ticketera oficial (All Access, Ticketek, Enigma, Passline y otras), el estado (a la venta, agotado, próximamente, reprogramado) y el precio desde, cuando está publicado.

COMPARTÍ
• Mandale el recital a tus amigos por WhatsApp, Telegram, X, Facebook o cualquier app.

La información se actualiza los lunes, miércoles y viernes. Sin registro: tus bandas y tus agendados se guardan solo en tu teléfono. Solo un banner chico abajo, sin anuncios que interrumpan.

AVISO: Recitales AR no es una app oficial y no está afiliada a ningún artista, productora, sala ni ticketera. Los recitales se recopilan de fuentes públicas (anuncios oficiales, ticketeras, agendas y medios de prensa) y cada uno muestra su fuente. Las fechas y los precios pueden cambiar: confirmalos siempre en el sitio oficial antes de comprar. No vendemos entradas.
```

💡 No pongas nombres de artistas, festivales ni ticketeras en el **nombre** ni en el **ícono** de la app: Play lo puede
tomar como uso de marcas ajenas. En la descripción están solo como ejemplos de contenido, junto al aviso de que la app
no está afiliada.

### 6.2 Configuración de Play Store (Crecimiento → Presencia en Play Store → Configuración de Play Store)

| Campo | Qué poner |
|---|---|
| App o juego | App |
| Categoría | **Eventos** |
| Etiquetas | Hasta 5 de la lista (por ejemplo: Conciertos, Música, Eventos, Entradas) |
| Correo electrónico | `cygosc@gmail.com` |
| Sitio web | `https://xibosoluciones.com` |
| Teléfono | Vacío |

💡 En **Sitio web** va la raíz `https://xibosoluciones.com`, sin carpeta: AdMob busca ahí el `app-ads.txt` para
verificar que la app es tuya. Ya está publicado y tiene tu ID de editor
(`https://xibosoluciones.com/app-ads.txt` → `google.com, pub-7512587545135575, DIRECT, f08c47fec0942fa0`).
Si algún día cambiás de sitio, el `app-ads.txt` tiene que estar en la raíz del sitio nuevo.

---

## Paso 7 — Prueba cerrada (obligatoria: 12 testers, 14 días) ⏳ en curso

> ✅ Versión 1 (1.0) publicada en prueba cerrada el **2026-12-11**.
> ⚠️ **2026-12-26, 12:38: Google pidió pruebas adicionales.** Hay que mantener la prueba cerrada con 12 testers o más
> durante **14 días más desde esa fecha**. Volver a pedir producción (Paso 8) desde el **2027-01-10**. El plan está
> abajo, en "Segunda ronda".

Las cuentas personales tienen que probar cada app nueva con **al menos 12 testers durante 14 días seguidos** antes de
poder publicarla para todos.

1. **Probar y publicar → Pruebas → Prueba cerrada** → **Crear pista** (o usá la "Alpha") → **Administrar pista**.
2. **Países y regiones** → agregá **Argentina**.
3. **Testers** → **Crear lista de correo** → nombre `Testers Recitales AR` → pegá los Gmail de los testers →
   guardá y marcá la lista. Poné tu correo como "comentarios" (`cygosc@gmail.com`).
   💡 Podés reusar la lista de testers de Cortes CABA si siguen dispuestos: es la misma gente que ya sabe cómo es.
4. **Crear versión** → subí `app-release.aab`.
   - 💡 Si aparecen **avisos amarillos** por "archivo de desofuscación" o "símbolos de depuración nativos", ignoralos.
   - 💡 En la biblioteca la versión figura como **"1 (1.0)"**: el 1 es el número interno; la gente ve "1.0".
   - Nombre de la versión y notas de la versión: copialos de [notas-version-1.0.md](notas-version-1.0.md).
5. **Siguiente → Guardar** → **Descripción general de la publicación** → **Enviar cambios para revisión**.
   💡 Si no tocás este botón, los cambios quedan guardados pero nadie los revisa.
6. Cuando esté aprobada, en la pista → **Testers** → copiá el **link para unirse (Android)** y mandáselo a los testers
   con el mensaje de [mensaje-testers.md](mensaje-testers.md).

💡 Los 12 testers tienen que **aceptar la invitación e instalarla**, y no salirse de la prueba durante los 14 días.
Invitá a 15 o más. 💡 Publicá **al menos una actualización durante la prueba** con lo que reporten: es lo que más
ayuda en el cuestionario del Paso 8.

### Segunda ronda (2026-12-26 al 2027-01-09)

Según la [ayuda de Google](https://support.google.com/googleplay/android-developer/answer/14151465?hl=es-419), los
motivos habituales son **menos de 12 testers aceptados** o **poca participación**. El mensaje no dice cuál fue.

- [ ] **No pausar ni borrar la pista** de prueba cerrada, ni sacar testers de la lista.
- [ ] **Contar los testers:** el Panel tiene que mostrar 12 o más. Sumar gente hasta 15-20, por si alguno se baja.
- [ ] Confirmar que la **1.1 (versionCode 2)** figure como disponible en la pista.
- [ ] Mandar los mensajes de "Segunda ronda" de [mensaje-testers.md](mensaje-testers.md): días 0, 4, 8 y 12.
- [ ] Pedirles que comenten **desde Play Store** (ficha de la app → comentarios privados al desarrollador). Se ven en
      **Supervisa y mejora → Calificaciones y opiniones → Comentarios sobre pruebas**. Responder cada uno.
- [ ] Anotar cada comentario real con fecha y qué se hizo.
- [ ] Publicar **al menos una actualización** (1.2) con lo que pidan.
- [ ] Desde el 2027-01-10: rehacer las respuestas 1.3, 1.4, 3.1 y 3.2 con lo de esta ronda y volver a solicitar.

⚠️ No usar servicios que venden testers ni cuentas propias repetidas: Google busca uso real.

---

## Paso 8 — Pedir acceso a producción (después de los 14 días)

**Panel** → **Solicitar acceso a producción**. Las respuestas, con borradores listos para completar con lo que pase en
la prueba, están en [cuestionario-produccion-play.md](cuestionario-produccion-play.md).

Cuando Google aprueba: **Producción → Crear versión** → **Agregar desde biblioteca** (el último AAB) →
**Países: Argentina** → **Enviar cambios para revisión**.

---

## Paso 9 — Vincular AdMob con Google Play (cuando ya está publicada)

💡 Solo se puede vincular cuando la app está en **Producción y visible en Play Store**. Mientras está en prueba
cerrada, es normal que AdMob diga "configuración incompleta" y que haya pocos anuncios o ninguno.

1. Esperá 1 o 2 días después de que salga en Producción, hasta que aparezca buscándola en Play Store.
2. AdMob → **Apps → Recitales AR → Configuración de la app** → **Tiendas de aplicaciones → Agregar** → **Google Play**
   → buscá `ar.cygosc.recitalesar` → **Agregar**.
3. Revisá que en **Apps → Ver todas → app-ads.txt** figure como verificado (lo lee de `https://xibosoluciones.com/app-ads.txt`).
4. Sumá Recitales AR a la portada de https://xibosoluciones.com, junto a PesoTrack y Karen (carpeta
   `H:\OneDrive\Diego\XiboSolucionesWeb`).

---

## Paso 10 — Actualizaciones

- **Recitales nuevos:** no hace falta hacer nada. La tarea en la nube los carga lunes, miércoles y viernes y la app los
  descarga sola cada vez que se abre. Te llega un mail con el resultado de cada corrida.
- **Cambios en la app:** subo `versionCode` (1 → 2 → 3…) y `versionName` (1.0 → 1.1…) en `android/app/build.gradle`,
  escribo `store/notas-version-X.Y.md`, corro `npm run release-check`, generás el AAB con **la misma clave `.jks`**, y lo
  subís en **Producción → Crear versión → Enviar cambios para revisión**.
