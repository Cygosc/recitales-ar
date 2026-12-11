# Recitales AR — notas de uso

## Cómo se actualiza

1. La tarea programada en la nube "Recitales AR" corre **lunes, miércoles y viernes a las 9:00** (hora de Argentina).
2. Busca recitales y festivales de todo el país para los próximos 180 días, actualiza `www/data/recitales.json` (y
   `lugares.json` si hay salas nuevas), valida con `node scripts/validar.js` y lo sube a GitHub (repo público
   Cygosc/recitales-ar).
3. Te llega un mail con el resultado ("terminó bien" o el error). Si un día la tarea no corrió, también avisa.
4. La app del celular descarga los datos cada vez que se abre o vuelve a primer plano. Sin internet usa la última copia.

Las instrucciones de la tarea están en `tareas/actualizar-recitales.md`: si querés que busque otra cosa (más ciudades,
otro género, otro rango de días), se cambia ahí.

## Qué ve el usuario

- **🎤 Próximos:** la lista por mes, con filtros de provincia, fecha (este finde, 7 o 30 días) y géneros, y un buscador
  que también encuentra artistas dentro de la grilla de los festivales.
- **Detalle de un recital:** fecha y hora (o "a confirmar"), lugar, estado de la venta, precio desde, links a la
  ticketera oficial, grilla (festivales), Cómo llegar, Calendario, Compartir y la fuente.
- **⭐ Mis bandas:** las bandas que sigue. Al abrir la app, si apareció una fecha nueva de una de ellas, le llega un aviso
  y se marca "Nuevo".
- **🔔 Agendados:** recordatorio el día anterior a las 20:00, 3 horas antes y cuando empieza la venta (si el recital
  tiene `ventaDesde`).

Todo eso se guarda solo en el teléfono. Los avisos de fechas nuevas se generan al abrir la app (no hay servidor de
notificaciones), así que conviene abrirla de vez en cuando.

## Cargar o corregir un recital a mano

Editá `www/data/recitales.json` (formato en `tareas/actualizar-recitales.md`), corré `node scripts/validar.js` y subilo
a `main`. No hace falta recompilar la app.

## Recompilar la app

```
npm run apk
```

Queda en `dist/recitales-ar-debug.apk`. Solo hace falta si cambia el código, no para recitales nuevos. Antes de una
versión para Play: `npm run release-check` y seguir `store/guia-google-play.md` (paso 10).
