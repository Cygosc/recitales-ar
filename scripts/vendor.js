// Copia a www/vendor la tipografía Plus Jakarta Sans, para que la app no dependa de internet para verse bien.
const fs = require("fs");
const path = require("path");
const raiz = path.join(__dirname, "..");
const destino = path.join(raiz, "www", "vendor", "fonts");
fs.mkdirSync(destino, { recursive: true });
const fuente = path.join(raiz, "node_modules", "@fontsource", "plus-jakarta-sans", "files");
for (const peso of [400, 600, 700, 800]) {
  const f = `plus-jakarta-sans-latin-${peso}-normal.woff2`;
  fs.copyFileSync(path.join(fuente, f), path.join(destino, f));
}
console.log("vendor listo");
