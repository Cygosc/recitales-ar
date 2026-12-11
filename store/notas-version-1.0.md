# Versión 1.0 (versionCode 1) — notas para Play Console

> ✅ Publicada en prueba cerrada el 2026-12-11 (versionCode 1).

Primera versión publicada en Google Play. Va primero a la **prueba cerrada** (paso 7 de la
[guía](guia-google-play.md)) y después, sin cambios o con la 1.1 de la prueba, a **Producción** (paso 8).

- **Recitales de todo el país:** lista de los próximos 180 días con fecha, hora (o "a confirmar"), lugar, ciudad,
  estado de la venta, precio desde y links a la ticketera oficial. La carga una tarea en la nube los lunes, miércoles y
  viernes (`tareas/actualizar-recitales.md`) y la app la descarga de GitHub cada vez que se abre; sin internet usa la
  última copia.
- **Festivales por día** con su grilla; cada artista de la grilla se puede seguir.
- **Filtros:** provincia, fecha (este finde, 7 días, 30 días), géneros y buscador (encuentra artistas dentro de las
  grillas).
- **Mis bandas (⭐):** al abrir la app avisa las fechas nuevas de las bandas que seguís y las marca como "Nuevo".
- **Agendados (🔔):** recordatorios el día anterior a las 20:00, 3 horas antes y cuando empieza la venta (si se conoce).
- **Detalle:** Cómo llegar (Google Maps), agregar a Google Calendar, compartir (WhatsApp, Telegram, X, Facebook, copiar,
  menú de Android) con el link a Play Store.
- **Diseño:** la misma paleta azul de Cortes CABA (app hermana), tipografía Plus Jakarta Sans, modo oscuro automático, ícono de púa
  con una corchea.
- **Monetización:** un banner de AdMob fijo abajo y el botón dorado "☕ ¿Te sirve la app? Invitame un cafecito" (mismo link y estilo que Cortes CABA).
- **Técnico:** Capacitor 7, Android 7 a 16 (minSdk 24, targetSdk 36), R8 activado, sin permiso de ubicación ni de
  alarmas exactas. Permisos: internet y notificaciones.

## Antes de generar el AAB

- [x] ID del banner de AdMob en `www/app.js` (`ca-app-pub-7512587545135575/1404391941`).
- [x] ID de la app de AdMob (`ca-app-pub-7512587545135575~1961573958`) en `strings.xml` y `prueba: false` en `www/app.js`.
- [x] Política de privacidad publicada en `https://cygosc.github.io/recitales-ar/privacidad.html`.
- [x] Repositorio `Cygosc/recitales-ar` público con los datos (si no, la app muestra solo la copia incluida).
- [x] `npm run release-check` sin errores.

## Cómo generar el AAB

1. Pausá OneDrive.
2. Android Studio → **Build → Generate Signed App Bundle or APK** → Android App Bundle → clave nueva en
   `H:\OneDrive\Diego\Claves\Recitales-AR\` (alias `upload`) → `release`.
3. El archivo queda en `android/app/release/app-release.aab`. Avisame y lo reviso antes de subirlo.
   ✅ Revisado el 2026-12-10: firma válida (Xibo Soluciones), versionCode 1 / 1.0, targetSdk 36, IDs reales de AdMob,
   modo prueba apagado, con archivo de desofuscación.

## Nombre de la versión

```
1.0
```

## Notas de la versión

```
<es-419>
¡Primera versión de Recitales AR! 🎸
• Recitales y festivales de todo el país, con fecha, lugar y links a las entradas.
• Filtrá por provincia, fecha y género, o buscá tu banda.
• Seguí a tus bandas y enterate cuando anuncian fecha nueva.
• Agendá un show y te avisamos el día antes y unas horas antes.
</es-419>
```
