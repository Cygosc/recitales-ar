// Valida www/data/recitales.json y www/data/lugares.json. Lo usan "npm run sync" y la tarea programada.
// Sale con código 1 y explica cada problema si algo está mal.
// Uso: node scripts/validar.js
const fs = require("fs");
const path = require("path");
const datos = path.join(__dirname, "..", "www", "data");
const errores = [];
const leerJSON = (f) => {
  try { return JSON.parse(fs.readFileSync(path.join(datos, f), "utf8")); }
  catch (e) { errores.push(`${f}: no es JSON válido (${e.message})`); return null; }
};

const PROVINCIAS = ["CABA", "Buenos Aires", "Catamarca", "Chaco", "Chubut", "Córdoba", "Corrientes", "Entre Ríos", "Formosa",
  "Jujuy", "La Pampa", "La Rioja", "Mendoza", "Misiones", "Neuquén", "Río Negro", "Salta", "San Juan", "San Luis",
  "Santa Cruz", "Santa Fe", "Santiago del Estero", "Tierra del Fuego", "Tucumán"];
const ESTADOS = ["venta", "proximamente", "agotado", "gratis", "cancelado", "reprogramado"];
const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?-03:00$/;
const URL_OK = (u) => typeof u === "string" && /^https:\/\/[^\s]+$/.test(u);

const lu = leerJSON("lugares.json");
const ids = new Set();
if (lu) {
  if (!Array.isArray(lu.lugares)) errores.push("lugares.json: falta la lista \"lugares\"");
  for (const [i, l] of (lu.lugares || []).entries()) {
    const q = `lugares.json #${i} (${l.id || "sin id"})`;
    if (!l.id || !/^[a-z0-9-]+$/.test(l.id)) errores.push(`${q}: id vacío o con caracteres no permitidos (solo a-z, 0-9 y -)`);
    if (ids.has(l.id)) errores.push(`${q}: id repetido`);
    ids.add(l.id);
    for (const c of ["nombre", "ciudad", "provincia"]) if (!l[c]) errores.push(`${q}: falta "${c}"`);
    if (l.provincia && !PROVINCIAS.includes(l.provincia)) errores.push(`${q}: provincia "${l.provincia}" no válida (usar: ${PROVINCIAS.join(", ")})`);
  }
}

const re = leerJSON("recitales.json");
if (re) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(re.actualizado || "")) errores.push("recitales.json: \"actualizado\" debe ser AAAA-MM-DD");
  if (!Array.isArray(re.recitales)) errores.push("recitales.json: falta la lista \"recitales\"");
  const vistos = new Set();
  for (const [i, r] of (re.recitales || []).entries()) {
    const q = `recitales.json #${i} (${r.id || "sin id"})`;
    if (!r.id || !/^[a-z0-9-]+$/.test(r.id)) errores.push(`${q}: id vacío o con caracteres no permitidos`);
    if (vistos.has(r.id)) errores.push(`${q}: id repetido`);
    vistos.add(r.id);
    if (!r.artista) errores.push(`${q}: falta "artista"`);
    if (!ISO.test(r.inicio || "") || isNaN(Date.parse(r.inicio))) errores.push(`${q}: "inicio" debe ser AAAA-MM-DDTHH:MM:00-03:00`);
    if (r.lugar && !ids.has(r.lugar)) errores.push(`${q}: el lugar "${r.lugar}" no existe en lugares.json`);
    if (!r.lugar) {
      const u = r.ubicacion || {};
      if (!u.nombre || !u.ciudad || !u.provincia) errores.push(`${q}: sin "lugar", "ubicacion" necesita nombre, ciudad y provincia`);
      else if (!PROVINCIAS.includes(u.provincia)) errores.push(`${q}: provincia "${u.provincia}" no válida`);
    }
    if (r.estado && !ESTADOS.includes(r.estado)) errores.push(`${q}: estado "${r.estado}" no válido (${ESTADOS.join(", ")})`);
    if (!URL_OK(r.fuente)) errores.push(`${q}: "fuente" debe ser una URL https`);
    if (r.generos && !Array.isArray(r.generos)) errores.push(`${q}: "generos" debe ser una lista`);
    if (r.lineup && (!Array.isArray(r.lineup) || r.lineup.some((n) => typeof n !== "string" || !n))) errores.push(`${q}: "lineup" debe ser una lista de nombres`);
    for (const [j, e] of (r.entradas || []).entries()) {
      if (!e.vendedor) errores.push(`${q}: entrada #${j} sin "vendedor"`);
      if (!URL_OK(e.url)) errores.push(`${q}: entrada #${j} con URL no válida (debe ser https)`);
    }
    if (r.ventaDesde && (!ISO.test(r.ventaDesde) || isNaN(Date.parse(r.ventaDesde)))) errores.push(`${q}: "ventaDesde" debe ser AAAA-MM-DDTHH:MM:00-03:00`);
    if (r.precioDesde != null && !(Number.isFinite(r.precioDesde) && r.precioDesde >= 0)) errores.push(`${q}: "precioDesde" debe ser un número en pesos`);
  }
}

if (errores.length) {
  console.error(`Datos con ${errores.length} problema(s):\n- ` + errores.join("\n- "));
  process.exit(1);
}
// Avisos: no frenan la publicación, pero la tarea programada tiene que intentar resolverlos.
const nombre = (r) => `${r.artista} (${r.inicio.slice(0, 10)})`;
const vigentes = re.recitales.filter((r) => !["gratis", "cancelado"].includes(r.estado));
const sinLink = vigentes.filter((r) => !(r.entradas || []).length);
const ventaSinLink = sinLink.filter((r) => (r.estado || "venta") === "venta");
const portada = vigentes.filter((r) => (r.entradas || []).some((e) => /^https:\/\/[^/]+\/?$/.test(e.url)));
const avisar = (titulo, lista) => { if (lista.length) console.log(`AVISO: ${lista.length} ${titulo}:\n- ` + lista.map(nombre).join("\n- ")); };
avisar("sin link de entradas", sinLink);
avisar('"a la venta" pero sin link', ventaSinLink);
avisar("con link a una portada y no a la página del show", portada);
console.log(`Datos OK: ${re.recitales.length} recitales, ${lu.lugares.length} lugares (actualizado ${re.actualizado}).`);
