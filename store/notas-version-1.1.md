# Versión 1.1 (versionCode 2) — notas para Play Console

Actualización durante la **prueba cerrada**, a partir de un reporte: "los links a las entradas no siempre aparecen".

- **Causa:** la app andaba bien; 37 de 91 recitales no tenían link cargado en los datos.
- **Datos (ya publicados, llegan sin actualizar la app):** se completaron los links, y casi todos llevan a la página del
  show en vez de la portada de la ticketera. También se corrigieron horas, salas y una fecha.
- **Tarea en la nube:** busca los links faltantes en cada corrida, no marca "a la venta" sin verificarlo y el mail avisa
  cuántos recitales quedaron sin link.
- **App:** si un recital no tiene link, muestra **🔎 Buscar entradas** y **📰 Ver la fuente**.

## Cómo generar el AAB

1. Pausá OneDrive.
2. Android Studio → **Build → Generate Signed App Bundle or APK** → Android App Bundle → la **misma clave** de la 1.0
   (`H:\OneDrive\Diego\Claves\Recitales-AR\recitales-ar-upload.jks`, alias `upload`) → `release`.
3. El archivo queda en `android/app/release/app-release.aab`.
4. Play Console → **Prueba cerrada → Crear versión** → subilo → **Enviar cambios para revisión**.

## Nombre de la versión

```
1.1
```

## Notas de la versión

```
<es-419>
• Más recitales con link directo a la página del show para comprar las entradas.
• Si todavía no tenemos el link, ahora podés buscar las entradas o ver la fuente con un toque.
• Corregimos fechas, horarios y lugares. ¡Gracias por avisarnos!
</es-419>
```
