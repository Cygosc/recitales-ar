# Cuestionario para pedir acceso a Producción — Recitales AR

Play Console lo pide en **Panel → Solicitar acceso a producción**, cuando se cumplen 14 días con 12 testers. Tiene 3
secciones y 9 preguntas. Las respuestas no se muestran en Play Store. Preparado el 2026-12-26, listo para copiar.

> ⚠️ **2026-12-26:** Google pidió 14 días más de prueba. Volver a enviarlo desde el **2027-01-10**. No reenviar las
> mismas respuestas: completar 1.3, 1.4, 3.1 y 3.2 con los comentarios reales y los cambios de la segunda ronda.

## ⚠️ Confirmá esto antes de enviar

Las respuestas se basan en lo registrado en el proyecto. Estos puntos solo los sabés vos: si alguno no es cierto,
corregí la respuesta indicada.

- [ ] Los testers son amigos, familiares o conocidos, los invitaste por WhatsApp y no pagaste a nadie (1.1).
- [ ] Los testers usaron de verdad las funciones de la lista. Borrá las que no (1.3).
- [ ] Lo de los links lo notaron los testers o vos durante la prueba. La respuesta no dice quién (1.4). Si fue un
      tester, conviene decirlo: "Un tester me avisó que…".
- [ ] La versión 1.1 ya está publicada en la prueba cerrada, no solo enviada (1.4 y 3.1).
- [ ] Nadie reportó otra falla que siga sin corregir (3.2).

Si los testers comentaron algo más, sumalo en la 1.4: es lo que más valora Google.

---

## 1. Acerca de la prueba cerrada

### 1.1 ¿Cómo reclutaste usuarios para la prueba cerrada?

```
Invité por WhatsApp a amigos, familiares y conocidos que van a recitales. Les mandé el link de la prueba con instrucciones para instalarla, una lista de qué probar y cómo avisarme si algo fallaba o faltaba un show. No usé ningún proveedor de pruebas pago.
```
(255 de 300 caracteres)

### 1.2 ¿Qué tan fácil fue reclutar verificadores?

Opciones: Muy difícil · Difícil · Ni fácil ni difícil · Fácil · Muy fácil. Elegí la que refleje lo que pasó.

### 1.3 Nivel de participación de los verificadores

```
Usaron las funciones principales: la lista con filtros por provincia, fecha y género, el buscador, seguir bandas, agendar recitales con avisos y los links a las entradas. Es el uso que espero de un usuario real: ver quién toca, comprar la entrada y enterarse de fechas nuevas.
```
(276 de 300 caracteres)

### 1.4 Resumen de los comentarios de los verificadores y cómo los recopilaste

```
Les pedí comentarios por WhatsApp, con captura y modelo de celular. El problema principal fue que los links a las entradas no siempre aparecían. Lo revisé y a 37 de 91 recitales les faltaba el link en los datos. Lo corregí el 24/12 y mejoré esa pantalla en la versión 1.1.
```
(272 de 300 caracteres)

---

## 2. Acerca de tu app

### 2.1 ¿Cuál es el público objetivo de tu app?

Coincide con lo declarado en **Contenido de la app → Público objetivo** (18+).

```
Adultos (18 años o más) de toda la Argentina que van a recitales y festivales y quieren saber con anticipación quién toca, dónde y cómo conseguir las entradas, sobre todo de las bandas que siguen.
```
(196 de 300 caracteres)

### 2.2 Describe cómo tu app ofrece un valor para los usuarios

```
Junta los recitales de todo el país, hoy dispersos entre ticketeras, redes y medios, con fecha, lugar y link oficial de venta cuando está disponible. Avisa si una banda que seguís suma una fecha y te recuerda los shows agendados. Es gratis, sin cuenta, y se actualiza 3 veces por semana.
```
(287 de 300 caracteres)

### 2.3 ¿Cuántas instalaciones esperas en el primer año?

Elegí **entre 0 y 10,000**. Es lo realista para una app nueva sin publicidad paga y no limita nada.

---

## 3. Nivel de preparación para publicar en producción

### 3.1 ¿Qué cambios hiciste en tu app según lo que aprendiste durante la prueba cerrada?

```
Completé los links a las entradas: de 37 recitales sin link pasé a 7, y casi todos abren la página del show. Corregí fechas, horarios y salas. En la 1.1 agregué "Buscar entradas" y "Ver la fuente" para cuando falta el link, y ahora la carga de datos controla los faltantes.
```
(273 de 300 caracteres)

### 3.2 ¿Cómo decidiste que tu app está lista para producción?

```
Corregí el problema detectado en la prueba y no tengo fallas conocidas pendientes. Probé avisos, navegación y carga de datos en el emulador, y verifiqué que todos los links a entradas abran. Los datos se validan en cada actualización y recibo un mail con el resultado o el error.
```
(279 de 300 caracteres)

---

## Después de enviarlo

- Google responde en unos días (por mail y en el Panel).
- Si lo aprueba: **Producción → Crear versión → Agregar desde biblioteca** (la 1.1) → Argentina → **Enviar cambios
  para revisión**.
- Si lo rechaza: suele pedir otros 14 días de prueba cerrada con más participación. Sumá testers activos, pediles
  comentarios concretos y publicá al menos una actualización durante la prueba.
- Con la app ya visible en Play Store, vinculá AdMob (paso 9 de la [guía](guia-google-play.md)).
