# Cuestionario para pedir acceso a Producción — Recitales AR

Play Console lo pide en **Panel → Solicitar acceso a producción**, después de la prueba cerrada con 12 testers durante
14 días. Tiene 3 secciones y 9 preguntas. Las de texto admiten **hasta 300 caracteres** (contados con espacios). Las
respuestas no se muestran en Play Store. Mismo formato que el de Cortes CABA (enviado el 2026-12-02).

> ⚠️ **Estos son borradores.** Las partes entre `[corchetes]` se completan con lo que pase de verdad en la prueba
> cerrada (qué reportaron los testers, qué versión lo corrigió). No mandes comentarios inventados: Google valora los
> hechos concretos y puede pedir otros 14 días si las respuestas suenan genéricas. Antes de enviar, contá los
> caracteres de cada respuesta ya completada (máx. 300): `python -c "print(len('''texto'''))"`.

## Consejos generales

- Escribí **en primera persona y con hechos concretos**: qué probaron, qué reportaron, qué versión lo corrigió.
- Google valora que los cambios **hayan salido de los testers**. Si algo lo encontraste vos probando, decilo así
  ("los testers y yo encontramos…").
- Mantené **coherencia con lo declarado en Play Console**: 18+, sin cuenta, con anuncios, sin permiso de ubicación.
- No pongas afirmaciones que no puedas sostener (modelos de teléfono o versiones de Android que no probaste).

## Qué conviene juntar durante la prueba (para tener qué contar)

- [ ] Capturas o mensajes de WhatsApp de testers con fallas o pedidos (guardalos en una carpeta).
- [ ] Al menos **una actualización** publicada durante la prueba (1.1) con cambios pedidos por ellos.
- [ ] Recitales que faltaban y que un tester avisó (sirve para la 1.4 y la 3.1).
- [ ] Que alguien haya recibido un aviso de "fecha nueva" de una banda que sigue y un recordatorio de un agendado.
- [ ] Los modelos de teléfono de los testers que confirmaron que funciona.

---

## 1. Acerca de la prueba cerrada

### 1.1 ¿Cómo reclutaste usuarios para la prueba cerrada?
(máx. 300)

> Invité por WhatsApp y correo a amigos, familiares y conocidos que van seguido a recitales, en CABA y en el interior.
> Les mandé el link de la prueba con instrucciones para instalarla y qué probar. No usé ningún proveedor de pruebas pago.

### 1.2 ¿Qué tan fácil fue reclutar verificadores?
Opciones: Muy difícil · Difícil · Ni fácil ni difícil · Fácil · Muy fácil. Elegí la que refleje lo que pasó.

### 1.3 Nivel de participación de los verificadores
Si usaron todas las funciones y si el uso fue como el de un usuario real; si no, qué diferencias esperás. (máx. 300)

> Usaron las funciones principales: la lista con filtros por provincia, fecha y género, el buscador, seguir bandas,
> agendar recitales con avisos y los links a las entradas. Es el uso que espero de un usuario real: revisar quién toca
> y enterarse cuando su banda anuncia fecha.

### 1.4 Resumen de los comentarios de los verificadores y cómo los recopilaste
(máx. 300)

> Me escribieron por WhatsApp con capturas. Pidieron [completar: p. ej. sumar recitales de su ciudad, ver la grilla de
> los festivales por día, …]. Lo corregí en la versión [1.1], probada en emulador y teléfonos reales.

---

## 2. Acerca de tu app

### 2.1 ¿Cuál es el público objetivo de tu app?
Tiene que coincidir con **Contenido de la app → Público objetivo** (18+). (máx. 300)

> Adultos (18 años o más) de toda la Argentina que van a recitales y festivales y quieren saber con anticipación
> quién toca, dónde y cuándo salen las entradas, sobre todo de las bandas que siguen.

### 2.2 Describe cómo tu app ofrece un valor para los usuarios
Qué problema resuelve y qué la diferencia. (máx. 300)

> Junta en una lista los recitales de todo el país, que hoy están dispersos entre ticketeras, redes y medios, con
> fecha, lugar y link a la entrada oficial. Avisa cuando una banda que seguís anuncia fecha y antes del show. Es
> gratis, sin cuenta, y se actualiza 3 veces por semana.

### 2.3 ¿Cuántas instalaciones esperas en el primer año?
Opciones: entre 0 y 10,000 · entre 10,000 y 100,000 · entre 100,000 y 1 millón · Más de 1 millón · No lo sé.
Para una app nueva sin publicidad paga, lo realista es **entre 0 y 10,000**. No limita nada.

---

## 3. Nivel de preparación para publicar en producción

### 3.1 ¿Qué cambios hiciste en tu app según lo que aprendiste durante la prueba cerrada?
Lo ideal: cambios concretos con su origen (comentario de tester o prueba propia). (máx. 300)

> [Completar con los cambios reales, p. ej.: Sumé más ciudades del interior porque los testers de Córdoba y Rosario no
> encontraban sus shows. Agregué … y corregí … que un tester reportó en su teléfono. Todo salió en la versión 1.1.]

### 3.2 ¿Cómo decidiste que tu app está lista para producción?
Pruebas hechas, errores pendientes, estabilidad, cómo vas a detectar problemas. (máx. 300)

> Los testers la usaron 14 días y corregí lo que reportaron, sin errores pendientes. La probé en el emulador y en
> teléfonos reales, con avisos permitidos y denegados y sin internet. Los datos se validan solos en cada
> actualización y recibo un mail si algo falla.

---

## Después de enviarlo

- Google responde en unos días (por mail y en el Panel).
- Si lo aprueba: **Producción → Crear versión → Agregar desde biblioteca** (el último AAB) → Argentina → **Enviar
  cambios para revisión**.
- Si lo rechaza: suele pedir otros 14 días de prueba cerrada con más participación. Sumá testers activos, pediles
  comentarios concretos y publicá al menos una actualización durante la prueba.
- Con la app ya visible en Play Store, vinculá AdMob (paso 9 de la [guía](guia-google-play.md)).
