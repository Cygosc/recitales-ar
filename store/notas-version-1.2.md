# Versión 1.2 (versionCode 3) — notas para Play Console

Actualización de la **segunda ronda de la prueba cerrada**. Conviene publicarla antes del 7/1/2027.

- **💬 Enviar comentario** (pie de la app) y **⚠️ Avisar un error** (en cada recital): abren el correo con el mensaje
  armado, con la versión de la app, la de Android y el modelo de celular.
- **📱 Aplicaciones** y **🎮 Juegos**: mejora común de Xibo Soluciones (ver `MEJORAS-COMUNES.md`).

## Antes de generar el AAB

- [x] Dirección cargada en `CONTACTO_MAIL` (`www/app.js`). Si queda vacía, los botones de comentarios no aparecen.
- [ ] Publicar la política de privacidad actualizada (`store/web/privacidad.html`), que ya explica estos botones.
- [x] `npm run release-check` con la dirección ya puesta (26/12/2026).

## Cómo generar el AAB

1. Pausá OneDrive.
2. Android Studio → **Build → Generate Signed App Bundle or APK** → Android App Bundle → la **misma clave** de la 1.0
   → `release`.
3. El archivo queda en `android/app/release/app-release.aab`.
4. Play Console → **Prueba cerrada → Crear versión** → subilo → **Enviar cambios para revisión**.

## Nombre de la versión

```
1.2
```

## Notas de la versión

```
<es-419>
• Nuevo: "Enviar comentario", para contarnos qué te gustó o qué falta.
• Nuevo: "Avisar un error" en cada recital, si ves mal una fecha, un lugar o un link.
• Accesos a nuestras otras aplicaciones y juegos.
</es-419>
```
