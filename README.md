# Recitales AR

App Android (Capacitor) con los recitales y festivales de toda la Argentina: fechas, lugares y links a la venta de
entradas. Los usuarios filtran por provincia, fecha y género, siguen bandas (aviso cuando anuncian fecha nueva) y
agendan recitales (recordatorios). Misma arquitectura que Cortes CABA.

- **Datos:** [`www/data/recitales.json`](www/data/recitales.json) y [`www/data/lugares.json`](www/data/lugares.json).
  Los actualiza una tarea programada en la nube los lunes, miércoles y viernes, con las instrucciones de
  [`tareas/actualizar-recitales.md`](tareas/actualizar-recitales.md). La app los descarga de este repositorio
  (rama `main`) cada vez que se abre.
- **Validación:** `node scripts/validar.js` (también corre en GitHub Actions en cada cambio de datos).
- **Mail con el resultado** de cada corrida: [`.github/workflows/aviso-mail.yml`](.github/workflows/aviso-mail.yml)
  (secretos `MAIL_USUARIO`, `MAIL_CLAVE`, `MAIL_DESTINO`).
- **Play Store:** todo en [`store/`](store/) — empezá por [`store/guia-google-play.md`](store/guia-google-play.md).

## Compilar

```
npm install
npm run apk            # APK de depuración en dist/recitales-ar-debug.apk
npm run release-check  # además compila release (R8) + AAB + lint: si hay errores, falla
```

Gradle compila en `H:\AndroidBuild\RecitalesAR` (fuera de OneDrive, ver `android/build.gradle`).
El AAB firmado para Play se genera en Android Studio (paso 3 de la guía).

## Ver la versión web en la PC

```
python -m http.server 8766 --directory www
```

y entrar a http://localhost:8766 (los avisos solo funcionan en Android).
