// ===================== Configuración =====================
// Datos publicados en GitHub (los actualiza la tarea programada lunes, miércoles y viernes).
// Sin internet se usa la última copia guardada y, si no hay, la copia incluida en la app.
const DATOS_URL = "https://raw.githubusercontent.com/Cygosc/recitales-ar/main/www/data/";
const DIAS_A_MOSTRAR = 180;

// Publicidad: un solo banner chico fijo abajo (AdMob). Nada de anuncios a pantalla completa.
// Mientras "prueba" sea true se usan los IDs de prueba de Google (muestran "Test Ad").
// Para publicar: poner el ID real del bloque de anuncios, "prueba: false" y el ID de la app en
// android/app/src/main/res/values/strings.xml (admob_app_id). Ver store/guia-google-play.md, paso 1.
const ANUNCIOS = {
  prueba: false,
  bannerId: "ca-app-pub-7512587545135575/1404391941", // bloque "Banner inferior" de Recitales AR
};
// Aportes voluntarios. Vacío = no se muestra el botón.
const CAFECITO_URL = "https://cafecito.app/xibo3d";
// Adónde llegan "Enviar comentario" y "Avisar un error" (queda pública). Vacío = no se muestran esos botones.
const CONTACTO_MAIL = "xibo3d@gmail.com";
const PLAY_URL = "https://play.google.com/store/apps/details?id=ar.cygosc.recitalesar";
const PRIVACIDAD_URL = "https://cygosc.github.io/recitales-ar/privacidad.html";

const ESTADOS = {
  venta: "Entradas a la venta",
  proximamente: "Entradas próximamente",
  agotado: "Agotado",
  gratis: "Gratis",
  cancelado: "Cancelado",
  reprogramado: "Reprogramado",
};
const NOMBRE_GENERO = {
  rock: "Rock", pop: "Pop", urbano: "Urbano", trap: "Trap", metal: "Metal", cumbia: "Cumbia", cuarteto: "Cuarteto",
  folklore: "Folklore", tango: "Tango", electronica: "Electrónica", jazz: "Jazz", reggae: "Reggae", punk: "Punk",
  indie: "Indie", tributo: "Tributos", festival: "Festivales", clasica: "Clásica", "hip-hop": "Hip hop", blues: "Blues",
};

// ===================== Utilidades =====================
const $ = (s) => document.querySelector(s);
const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const leer = (k, def) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch { return def; } };
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const sinAcentos = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
const claveArtista = (s) => sinAcentos(s).replace(/[^a-z0-9]+/g, " ").trim();
const mayuscula = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const NATIVA = !!window.Capacitor?.isNativePlatform?.();
const plugin = (n) => (NATIVA ? window.Capacitor.Plugins[n] : null);

const TZ = "America/Argentina/Buenos_Aires";
const fmtDia = new Intl.DateTimeFormat("es-AR", { weekday: "long", day: "numeric", month: "long", timeZone: TZ });
const fmtHora = new Intl.DateTimeFormat("es-AR", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: TZ });
const fmtMes = new Intl.DateTimeFormat("es-AR", { month: "long", year: "numeric", timeZone: TZ });
const fmtNum = new Intl.DateTimeFormat("es-AR", { day: "numeric", timeZone: TZ });
const fmtSem = new Intl.DateTimeFormat("es-AR", { weekday: "short", timeZone: TZ });
const fmtCorta = new Intl.DateTimeFormat("es-AR", { day: "numeric", month: "numeric", timeZone: TZ });
const fmtPesos = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
const HORA = 3600e3;
const DIA = 24 * HORA;

// Argentina usa UTC-3 todo el año (sin horario de verano).
const OFFSET = -3 * HORA;
function inicioDiaBA(t) {
  const local = t + OFFSET;
  return local - (((local % DIA) + DIA) % DIA) - OFFSET;
}
const diaSemanaBA = (t) => new Date(t + OFFSET).getUTCDay(); // 0 = domingo

// ===================== Datos =====================
let LUGARES = {};
let todos = [];
let actualizado = null;
let origenDatos = "internet";

// Orden: GitHub (lo más nuevo) → copia guardada en el teléfono → copia incluida en la app.
async function traerJSON(nombre) {
  try {
    const r = await fetch(DATOS_URL + nombre + "?t=" + Date.now(), { cache: "no-store" });
    if (!r.ok) throw new Error(r.status);
    const d = await r.json();
    guardar("datos-" + nombre, d);
    return { datos: d, origen: "internet" };
  } catch {
    const cache = leer("datos-" + nombre, null);
    if (cache) return { datos: cache, origen: "guardado" };
    const r = await fetch("data/" + nombre);
    return { datos: await r.json(), origen: "incluido" };
  }
}

function normalizar(r) {
  const l = LUGARES[r.lugar] || r.ubicacion || {};
  const inicio = new Date(r.inicio);
  return {
    ...r,
    inicio,
    t: inicio.getTime(),
    lugarNombre: l.nombre || "Lugar a confirmar",
    direccion: l.direccion || "",
    ciudad: l.ciudad || "",
    provincia: l.provincia || "",
    generos: (r.generos || []).map(sinAcentos),
    lineup: r.lineup || [],
    entradas: r.entradas || [],
    estado: r.estado || "venta",
    clave: claveArtista(r.artista),
  };
}

async function cargarDatos() {
  const [re, lu] = await Promise.all([traerJSON("recitales.json"), traerJSON("lugares.json")]);
  LUGARES = Object.fromEntries((lu.datos.lugares || []).map((l) => [l.id, l]));
  actualizado = re.datos.actualizado || null;
  origenDatos = re.origen;
  const desde = inicioDiaBA(Date.now());
  const hasta = desde + DIAS_A_MOSTRAR * DIA;
  todos = (re.datos.recitales || [])
    .map(normalizar)
    .filter((r) => !isNaN(r.t) && r.t >= desde && r.t <= hasta)
    .sort((a, b) => a.t - b.t || a.artista.localeCompare(b.artista));
}

// ===================== Estado del usuario (solo en el teléfono) =====================
let vista = "todos";
let texto = "";
let provincia = leer("provincia", "");
let periodo = leer("periodo", "todo");
let generosActivos = new Set(leer("generos", []));
let bandas = leer("bandas", []); // [{ clave, nombre }]
let agendados = new Set(leer("agendados", []));
let vistos = new Set(leer("vistos", [])); // recitales de mis bandas que ya se avisaron
let nuevos = new Set(); // recitales de mis bandas que aparecieron desde la última vez

const sigoA = (clave) => bandas.some((b) => b.clave === clave);
// Un recital es "de mis bandas" si la banda es el artista principal o figura en la grilla (festivales).
function esDeMisBandas(r) {
  if (sigoA(r.clave)) return true;
  return r.lineup.some((n) => sigoA(claveArtista(n)));
}
function bandasDelRecital(r) {
  return [r.artista, ...r.lineup].filter((n) => sigoA(claveArtista(n)));
}

function seguir(nombre) {
  const clave = claveArtista(nombre);
  if (sigoA(clave)) {
    bandas = bandas.filter((b) => b.clave !== clave);
    toast(`Dejaste de seguir a ${nombre}`);
  } else {
    bandas.push({ clave, nombre });
    // Lo que ya está cargado no se avisa como "nuevo": solo las fechas que aparezcan después.
    for (const r of todos) if (esDeMisBandas(r)) vistos.add(r.id);
    guardar("vistos", [...vistos]);
    toast(avisosActivos() ? `Siguiendo a ${nombre}: te aviso cuando anuncie fechas` : `Siguiendo a ${nombre}. Activá los avisos para enterarte de sus fechas nuevas`);
  }
  guardar("bandas", bandas);
  refrescar();
}

function agendar(r) {
  if (agendados.has(r.id)) {
    agendados.delete(r.id);
    toast("Quitado de tus agendados");
  } else {
    agendados.add(r.id);
    toast(avisosActivos() ? "Agendado: te aviso el día anterior y unas horas antes" : "Agendado. Activá los avisos para que te recuerde");
  }
  guardar("agendados", [...agendados]);
  programarAvisos();
  refrescar();
}

// ===================== Filtros =====================
function finDeSemana(ahora) {
  const hoy = inicioDiaBA(ahora);
  const d = diaSemanaBA(ahora);
  // Viernes a domingo de esta semana (si hoy ya es finde, desde ahora hasta el domingo).
  const hastaDomingo = d === 0 ? 0 : 7 - d;
  const desde = d === 5 || d === 6 || d === 0 ? hoy : hoy + (5 - d) * DIA;
  return [desde, hoy + (hastaDomingo + 1) * DIA];
}

function enPeriodo(r) {
  const ahora = Date.now();
  if (periodo === "semana") return r.t < inicioDiaBA(ahora) + 8 * DIA;
  if (periodo === "mes") return r.t < inicioDiaBA(ahora) + 31 * DIA;
  if (periodo === "finde") {
    const [d, h] = finDeSemana(ahora);
    return r.t >= d && r.t < h;
  }
  return true;
}

function coincideTexto(r) {
  if (!texto) return true;
  const q = sinAcentos(texto);
  return [r.artista, r.titulo, r.lugarNombre, r.ciudad, r.provincia, r.notas, ...r.lineup].some((s) => sinAcentos(s).includes(q));
}

function filtrados() {
  return todos.filter((r) => {
    if (vista === "bandas" && !esDeMisBandas(r)) return false;
    if (vista === "guardados" && !agendados.has(r.id)) return false;
    if (vista !== "todos") return coincideTexto(r);
    if (provincia && r.provincia !== provincia) return false;
    if (generosActivos.size && !r.generos.some((g) => generosActivos.has(g))) return false;
    return enPeriodo(r) && coincideTexto(r);
  });
}

function dibujarFiltros() {
  const provs = [...new Set(todos.map((r) => r.provincia).filter(Boolean))]
    .sort((a, b) => (a === "CABA" ? -1 : b === "CABA" ? 1 : a.localeCompare(b, "es")));
  if (provincia && !provs.includes(provincia)) provs.push(provincia);
  $("#provincia").innerHTML = `<option value="">Todo el país</option>` +
    provs.map((p) => `<option value="${esc(p)}"${p === provincia ? " selected" : ""}>${esc(p === "CABA" ? "Ciudad de Buenos Aires" : p)}</option>`).join("");
  $("#periodo").value = periodo;

  const cuenta = {};
  for (const r of todos) for (const g of r.generos) cuenta[g] = (cuenta[g] || 0) + 1;
  const gens = Object.keys(cuenta).sort((a, b) => cuenta[b] - cuenta[a]);
  for (const g of [...generosActivos]) if (!gens.includes(g)) generosActivos.delete(g);
  $("#generos").innerHTML = gens.map((g) =>
    `<button type="button" data-genero="${esc(g)}" class="${generosActivos.has(g) ? "activo" : ""}">${esc(NOMBRE_GENERO[g] || mayuscula(g))}</button>`).join("");
}

// ===================== Lista =====================
function tarjeta(r) {
  const marcas = [];
  if (nuevos.has(r.id)) marcas.push(`<span class="marca nuevo">Nuevo</span>`);
  if (r.estado !== "venta") marcas.push(`<span class="marca ${esc(r.estado)}">${esc(ESTADOS[r.estado] || r.estado)}</span>`);
  if (agendados.has(r.id)) marcas.push(`<span class="marca">🔔 Agendado</span>`);
  const mias = bandasDelRecital(r);
  if (mias.length && r.lineup.length && !sigoA(r.clave)) marcas.push(`<span class="marca">⭐ ${esc(mias.slice(0, 2).join(", "))}</span>`);
  if (r.precioDesde) marcas.push(`<span class="marca">Desde ${esc(fmtPesos.format(r.precioDesde))}</span>`);
  const hora = r.horaConfirmada ? `${fmtHora.format(r.inicio)} h · ` : "";
  return `<button type="button" class="tarjeta" data-id="${esc(r.id)}">
    <span class="fecha"><span class="dia">${fmtNum.format(r.inicio)}</span><span class="sem">${esc(fmtSem.format(r.inicio).replace(".", ""))}</span></span>
    <span class="info">
      <span class="artista" style="display:block">${esc(r.artista)}</span>
      <span class="sub" style="display:block">${esc(hora)}${esc(r.lugarNombre)}${r.ciudad ? " · " + esc(r.ciudad) : ""}</span>
      ${marcas.length ? `<span class="marcas">${marcas.join("")}</span>` : ""}
    </span>
    ${sigoA(r.clave) ? `<span class="estrella" aria-label="Sigo a esta banda">⭐</span>` : ""}
  </button>`;
}

const AYUDA = {
  bandas: () => bandas.length
    ? `Seguís a: <b>${bandas.map((b) => esc(b.nombre)).join(", ")}</b>. Cuando anuncien fechas nuevas te llega un aviso.`
    : `Todavía no seguís a ninguna banda. Abrí un recital y tocá <b>⭐ Seguir</b> para enterarte cuando anuncie fechas nuevas.`,
  guardados: () => agendados.size
    ? `Te aviso el día anterior a las 20 h, 3 horas antes y cuando salgan las entradas (si se sabe la fecha).`
    : `Abrí un recital y tocá <b>🔔 Agendar</b> para que te recuerde el día anterior y unas horas antes.`,
};

function refrescar() {
  const lista = filtrados();
  $("#provincia").closest(".fila-filtros").hidden = vista !== "todos";
  $("#generos").hidden = vista !== "todos";
  const ayuda = $("#ayuda-vista");
  ayuda.hidden = vista === "todos";
  if (vista !== "todos") ayuda.innerHTML = AYUDA[vista]();
  $("#cuantos").textContent = `(${lista.length})`;

  if (!lista.length) {
    const msj = vista === "todos"
      ? (todos.length ? "No hay recitales con esos filtros. Probá con otra provincia, otra fecha o sin géneros." : "No hay recitales cargados por ahora.")
      : vista === "bandas" ? (bandas.length ? "Tus bandas no tienen fechas anunciadas por ahora." : "Seguí bandas para verlas acá.")
      : "No agendaste ningún recital.";
    $("#lista").innerHTML = `<div class="vacio">${esc(msj)}</div>`;
    return;
  }
  let html = "";
  let mes = "";
  for (const r of lista) {
    const m = mayuscula(fmtMes.format(r.inicio));
    if (m !== mes) { html += `<div class="mes">${esc(m)}</div>`; mes = m; }
    html += tarjeta(r);
  }
  $("#lista").innerHTML = html;
}

function dibujarEstado() {
  const partes = [];
  if (actualizado) {
    const [a, m, d] = actualizado.split("-");
    partes.push(`Actualizado el ${Number(d)}/${Number(m)}/${a}`);
  }
  partes.push(`${todos.length} recitales en todo el país`);
  if (origenDatos === "guardado") partes.push("sin conexión: mostrando la última copia");
  if (origenDatos === "incluido") partes.push("sin conexión: mostrando la copia incluida en la app");
  $("#estado").textContent = partes.join(" · ");
}

// ===================== Detalle =====================
let abierto = null;
const mapsUrl = (r) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([r.lugarNombre, r.direccion, r.ciudad, r.provincia, "Argentina"].filter(Boolean).join(", "))}`;
const buscarUrl = (r) => `https://www.google.com/search?q=${encodeURIComponent(["entradas", r.artista, r.lugarNombre === "Lugar a confirmar" ? "" : r.lugarNombre, r.ciudad, r.inicio.getFullYear()].filter(Boolean).join(" "))}`;
function calendarioUrl(r) {
  const f = (t) => new Date(t).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: `${r.artista}${r.titulo ? " — " + r.titulo : ""}`,
    dates: `${f(r.t)}/${f(r.t + 3 * HORA)}`,
    location: [r.lugarNombre, r.direccion, r.ciudad].filter(Boolean).join(", "),
    details: `Visto en Recitales AR${r.horaConfirmada ? "" : " (hora a confirmar)"}. ${PLAY_URL}`,
  });
  return `https://calendar.google.com/calendar/render?${p}`;
}

function abrirDetalle(id) {
  const r = todos.find((x) => x.id === id);
  if (!r) return;
  abierto = r;
  const venta = r.ventaDesde && Date.parse(r.ventaDesde) > Date.now()
    ? `<li><span class="ico">🎫</span><span>Venta desde el ${esc(fmtDia.format(new Date(r.ventaDesde)))}, ${esc(fmtHora.format(new Date(r.ventaDesde)))} h</span></li>` : "";
  const entradas = r.entradas.length
    ? `<div class="entradas">${r.entradas.map((e, i) =>
        `<button type="button" class="btn-entrada" data-entrada="${i}"><span>🎟️ ${esc(e.vendedor)}</span><span>Ir ›</span></button>`).join("")}</div>`
    : r.estado === "gratis" ? `<p class="sin-entradas">Entrada libre y gratuita.</p>`
    : r.estado === "cancelado" ? `<p class="sin-entradas">El recital fue cancelado.</p>`
    : `<p class="sin-entradas">Todavía no tenemos el link oficial de venta. Podés buscarlo o mirar dónde se anunció. Evitá la reventa.</p>
      <div class="entradas-alt">
        <button type="button" data-accion="buscar">🔎 Buscar entradas</button>
        <button type="button" data-accion="fuente">📰 Ver la fuente</button>
      </div>`;
  const lineup = r.lineup.length
    ? `<p class="det-titulo">Grilla · tocá un artista para seguirlo</p><div class="grilla">${r.lineup.map((n) =>
        `<button type="button" data-seguir="${esc(n)}" class="${sigoA(claveArtista(n)) ? "activo" : ""}">${sigoA(claveArtista(n)) ? "⭐ " : ""}${esc(n)}</button>`).join("")}</div>` : "";
  const sigue = sigoA(r.clave);
  $("#det-contenido").innerHTML = `
    <div class="det-encabezado">
      <h3 id="det-artista">${esc(r.artista)}</h3>
      ${r.titulo ? `<p class="gira">${esc(r.titulo)}</p>` : ""}
    </div>
    <ul class="det-datos">
      <li><span class="ico">📅</span><span>${esc(mayuscula(fmtDia.format(r.inicio)))}<small>${r.horaConfirmada ? esc(fmtHora.format(r.inicio)) + " h" : "Hora a confirmar"}</small></span></li>
      <li><span class="ico">📍</span><span>${esc(r.lugarNombre)}<small>${esc([r.direccion, r.ciudad, r.provincia === r.ciudad ? "" : r.provincia].filter(Boolean).join(", "))}</small></span></li>
      <li><span class="ico">🎫</span><span>${esc(ESTADOS[r.estado] || r.estado)}${r.precioDesde ? `<small>Desde ${esc(fmtPesos.format(r.precioDesde))}</small>` : ""}</span></li>
      ${venta}
      ${r.confirmado === false ? `<li><span class="ico">⚠️</span><span>Fecha informada por una sola fuente: confirmala antes de viajar.</span></li>` : ""}
    </ul>
    ${r.notas ? `<p class="det-notas">${esc(r.notas)}</p>` : ""}
    <p class="det-titulo">Entradas</p>
    ${entradas}
    ${lineup}
    <div class="det-botones">
      <button type="button" data-accion="seguir" class="${sigue ? "activo" : ""}">${sigue ? "⭐ Siguiendo" : "☆ Seguir"}</button>
      <button type="button" data-accion="agendar" class="${agendados.has(r.id) ? "activo" : ""}">${agendados.has(r.id) ? "🔔 Agendado" : "🔔 Agendar"}</button>
      <button type="button" data-accion="mapa">🗺️ Cómo llegar</button>
      <button type="button" data-accion="calendario">📆 Calendario</button>
      <button type="button" data-accion="compartir" style="grid-column: 1 / -1">📤 Compartir este recital</button>
    </div>
    <p class="det-fuente">Fuente: <a href="${esc(r.fuente)}" target="_blank" rel="noopener">${esc(new URL(r.fuente).hostname.replace(/^www\./, ""))}</a>.
      Los datos pueden cambiar: confirmá en el sitio oficial antes de comprar.</p>
    ${CONTACTO_MAIL ? `<button type="button" class="avisar-error" data-accion="error">⚠️ Avisar un error en este recital</button>` : ""}`;
  $("#detalle").hidden = false;
}
const cerrarDetalle = () => { $("#detalle").hidden = true; abierto = null; };

$("#det-contenido").addEventListener("click", (e) => {
  const r = abierto;
  if (!r) return;
  const ent = e.target.closest("[data-entrada]");
  if (ent) return abrirAfuera(r.entradas[Number(ent.dataset.entrada)].url);
  const art = e.target.closest("[data-seguir]");
  if (art) { seguir(art.dataset.seguir); return abrirDetalle(r.id); }
  const b = e.target.closest("[data-accion]");
  if (!b) return;
  const accion = b.dataset.accion;
  if (accion === "seguir") { seguir(r.artista); abrirDetalle(r.id); }
  else if (accion === "agendar") { agendar(r); abrirDetalle(r.id); }
  else if (accion === "buscar") abrirAfuera(buscarUrl(r));
  else if (accion === "fuente") abrirAfuera(r.fuente);
  else if (accion === "mapa") abrirAfuera(mapsUrl(r));
  else if (accion === "calendario") abrirAfuera(calendarioUrl(r));
  else if (accion === "compartir") abrirCompartir(compartibleRecital(r));
  else if (accion === "error") avisarError(r);
});
$("#det-cerrar").addEventListener("click", cerrarDetalle);
$("#detalle").addEventListener("click", (e) => { if (e.target.id === "detalle") cerrarDetalle(); });

// ===================== Avisos (notificaciones locales) =====================
// Todo se programa en el teléfono: no hay servidor de notificaciones.
const LN = plugin("LocalNotifications");
const avisosActivos = () => leer("avisos", false);

function idAviso(texto) {
  let h = 0;
  for (const c of texto) h = (h * 31 + c.charCodeAt(0)) | 0;
  return Math.abs(h) % 2000000000 || 1;
}

async function actualizarBotonAvisos() {
  const b = $("#btn-avisos");
  if (!LN) {
    b.textContent = "🔔 Los avisos funcionan en la app de Android";
    b.disabled = true;
    return;
  }
  let permiso = "prompt";
  try { permiso = (await LN.checkPermissions()).display; } catch {}
  const on = avisosActivos() && permiso === "granted";
  b.classList.toggle("activo", on);
  b.textContent = on ? "🔔 Avisos activados (tocá para apagarlos)" : "🔕 Activar avisos de mis bandas y agendados";
}

$("#btn-avisos").addEventListener("click", async () => {
  if (!LN) return;
  if (avisosActivos()) {
    guardar("avisos", false);
    await cancelarAvisos();
    toast("Avisos apagados");
  } else {
    let r = { display: "denied" };
    try { r = await LN.requestPermissions(); } catch {}
    if (r.display !== "granted") {
      toast("Android no dio permiso. Activalo en Ajustes → Apps → Recitales AR → Notificaciones");
    } else {
      guardar("avisos", true);
      await programarAvisos();
      toast("Avisos activados ✔");
    }
  }
  actualizarBotonAvisos();
});

async function cancelarAvisos() {
  if (!LN) return;
  try {
    const { notifications } = await LN.getPending();
    const nuestros = notifications.filter((n) => n.extra?.app === "recitales");
    if (nuestros.length) await LN.cancel({ notifications: nuestros.map((n) => ({ id: n.id })) });
  } catch (e) { console.warn("cancelar avisos", e); }
}

// Reprograma los recordatorios de los agendados (se rehacen cada vez que se abre la app, con los datos nuevos).
async function programarAvisos() {
  if (!LN || !avisosActivos()) return;
  await cancelarAvisos();
  const ahora = Date.now();
  const lista = [];
  for (const r of todos.filter((x) => agendados.has(x.id) && x.estado !== "cancelado")) {
    const donde = `${r.lugarNombre}${r.ciudad ? ", " + r.ciudad : ""}`;
    const vispera = inicioDiaBA(r.t) - 4 * HORA; // 20:00 del día anterior
    if (vispera > ahora) lista.push({ id: idAviso(r.id + "-v"), title: `🎸 Mañana: ${r.artista}`, body: `${r.horaConfirmada ? fmtHora.format(r.inicio) + " h · " : ""}${donde}`, at: vispera, r });
    const antes = r.t - 3 * HORA;
    if (antes > ahora) lista.push({ id: idAviso(r.id + "-h"), title: `🎤 Hoy toca ${r.artista}`, body: `${r.horaConfirmada ? "A las " + fmtHora.format(r.inicio) + " h en " : "En "}${donde}`, at: antes, r });
    const venta = r.ventaDesde ? Date.parse(r.ventaDesde) : 0;
    if (venta > ahora) lista.push({ id: idAviso(r.id + "-e"), title: `🎟️ Salen las entradas de ${r.artista}`, body: `Ya podés comprar para el ${fmtDia.format(r.inicio)}`, at: venta, r });
  }
  if (!lista.length) return;
  try {
    await LN.schedule({
      notifications: lista.slice(0, 60).map((n) => ({
        id: n.id, title: n.title, body: n.body, schedule: { at: new Date(n.at), allowWhileIdle: true },
        smallIcon: "ic_stat_notify", extra: { app: "recitales", id: n.r.id },
      })),
    });
  } catch (e) { console.warn("programar avisos", e); }
}

// Fechas nuevas de mis bandas: se avisan al abrir la app (y se marcan como "Nuevo" en la lista).
async function avisarNuevos() {
  nuevos = new Set();
  if (!bandas.length) return;
  const recientes = todos.filter((r) => esDeMisBandas(r) && !vistos.has(r.id));
  if (!recientes.length) return;
  for (const r of recientes) { nuevos.add(r.id); vistos.add(r.id); }
  // Se guardan solo los ids que siguen vigentes, para que la lista no crezca para siempre.
  const vigentes = new Set(todos.map((r) => r.id));
  guardar("vistos", [...vistos].filter((id) => vigentes.has(id)));
  if (!LN || !avisosActivos()) return;
  const porBanda = {};
  for (const r of recientes) for (const b of bandasDelRecital(r)) (porBanda[b] ||= []).push(r);
  const notifs = Object.entries(porBanda).slice(0, 10).map(([banda, rs]) => ({
    id: idAviso("nuevo-" + rs.map((r) => r.id).join()),
    title: `⭐ ${banda}: ${rs.length > 1 ? rs.length + " fechas nuevas" : "fecha nueva"}`,
    body: rs.slice(0, 3).map((r) => `${fmtCorta.format(r.inicio)} ${r.lugarNombre}${r.ciudad ? " (" + r.ciudad + ")" : ""}`).join(" · "),
    schedule: { at: new Date(Date.now() + 3000) },
    smallIcon: "ic_stat_notify",
    extra: { app: "recitales", id: rs[0].id },
  }));
  try { await LN.schedule({ notifications: notifs }); } catch (e) { console.warn("avisar nuevos", e); }
}

// Al tocar un aviso se abre la app en ese recital.
let idTocado = null;
LN?.addListener("localNotificationActionPerformed", (a) => {
  idTocado = a?.notification?.extra?.id || null;
  if (todos.length) mostrarTocado();
});
function mostrarTocado() {
  if (!idTocado) return;
  const id = idTocado;
  idTocado = null;
  abrirDetalle(id);
}

// ===================== Publicidad y aportes =====================
const ADMOB = plugin("AdMob");
let estadoBanner = "nada"; // nada | cargando | visible | reintentar
const opcionesBanner = () => ({ adId: ANUNCIOS.bannerId, adSize: "ADAPTIVE_BANNER", position: "BOTTOM_CENTER", margin: 0, isTesting: ANUNCIOS.prueba });

async function iniciarAnuncios() {
  if (!ADMOB) return;
  if (estadoBanner === "reintentar") {
    estadoBanner = "visible";
    try { await ADMOB.showBanner(opcionesBanner()); } catch { estadoBanner = "reintentar"; }
    return;
  }
  if (estadoBanner !== "nada") return;
  estadoBanner = "cargando";
  try {
    await ADMOB.initialize({ initializeForTesting: ANUNCIOS.prueba });
    // Formulario de consentimiento de Google (solo aparece en las regiones que lo exigen).
    try {
      const info = await ADMOB.requestConsentInfo();
      if (info.isConsentFormAvailable && info.status === "REQUIRED") await ADMOB.showConsentForm();
    } catch (e) { console.warn("Consentimiento de AdMob", e); }
    // Se deja lugar abajo para que el banner no tape la lista ni los botones de las ventanas.
    await ADMOB.addListener("bannerAdSizeChanged", (t) => {
      const alto = Math.round(t?.height || 0) + "px";
      document.body.style.paddingBottom = alto;
      document.documentElement.style.setProperty("--banner", alto);
    });
    await ADMOB.addListener("bannerAdFailedToLoad", async () => {
      document.body.style.paddingBottom = "0px";
      document.documentElement.style.setProperty("--banner", "0px");
      try { await ADMOB.removeBanner(); } catch {}
      estadoBanner = "reintentar";
    });
    await ADMOB.showBanner(opcionesBanner());
    estadoBanner = "visible";
  } catch (e) {
    console.warn("AdMob", e);
    estadoBanner = "nada";
  }
}

// Abre un link en el navegador o en la app que corresponda (dentro de la app, un link común no sale de la app).
function abrirAfuera(url) {
  if (NATIVA) location.href = url;
  else window.open(url, "_blank", "noopener");
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[target=_blank]");
  if (!a || !NATIVA) return;
  e.preventDefault();
  abrirAfuera(a.href);
});
if (CAFECITO_URL) {
  const b = $("#cafecito");
  b.hidden = false;
  b.addEventListener("click", () => abrirAfuera(CAFECITO_URL));
}

// ===================== Comentarios de los usuarios =====================
// Abren la app de correo con el mensaje armado: la app no envía nada sola, lo manda la persona si quiere.
async function datosDelTelefono() {
  let version = "web";
  try { version = (await plugin("App")?.getInfo())?.version || version; } catch {}
  // Ej.: "Mozilla/5.0 (Linux; Android 14; SM-A546E Build/UP1A; wv) …"
  const [, android, resto = ""] = navigator.userAgent.match(/\(Linux; Android ([\d.]+)(?:; (.*?))?\) AppleWebKit/) || [];
  const modelo = resto.replace(/; wv$/, "").replace(/ Build\/.*$/, "");
  return [`Versión de la app: ${version}`, android && `Android: ${android}`, modelo && modelo !== "K" && `Celular: ${modelo}`].filter(Boolean).join("\n");
}
function mailUrl(asunto, cuerpo) {
  return `mailto:${CONTACTO_MAIL}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo.replace(/\n/g, "\r\n"))}`;
}
async function escribirMail(asunto, texto) {
  const url = mailUrl(asunto, `${texto}\n\n\n---\n${await datosDelTelefono()}`);
  // Si no hay app de correo, Android no abre nada ni avisa: se muestra la dirección.
  setTimeout(() => { if (!document.hidden && document.hasFocus()) toast(`¿No se abrió el correo? Escribinos a ${CONTACTO_MAIL}`); }, 2000);
  location.href = url;
}
const textoError = (r) => [
  `Recital: ${r.artista}`,
  `Fecha: ${fmtDia.format(r.inicio)} de ${new Date(r.t + OFFSET).getUTCFullYear()}`,
  `Lugar: ${[r.lugarNombre, r.ciudad].filter(Boolean).join(", ")}`,
  `Código: ${r.id}`,
  "",
  "¿Qué está mal? (fecha, hora, lugar, link de entradas…)",
].join("\n");
const avisarError = (r) => escribirMail(`Recitales AR: error en ${r.artista}`, textoError(r));
if (CONTACTO_MAIL) {
  const b = $("#comentar");
  b.hidden = false;
  b.addEventListener("click", () => escribirMail("Comentario sobre Recitales AR", "¿Qué te gustó, qué falló o qué agregarías?"));
}

// ===================== Compartir =====================
const INVITACION = "🎸 Mirá quién toca en todo el país y seguí a tus bandas con la app gratis Recitales AR:";
const RECOMENDACION = "Te recomiendo Recitales AR 🎸: junta los recitales de todo el país con fechas, lugares y links a las " +
  "entradas, y te avisa cuando tus bandas anuncian fechas nuevas. Es gratis.";
const SHARE = plugin("Share");

function compartibleRecital(r) {
  const l = [`🎤 ${r.artista}${r.titulo ? " — " + r.titulo : ""}`];
  l.push(`📅 ${mayuscula(fmtDia.format(r.inicio))}${r.horaConfirmada ? `, ${fmtHora.format(r.inicio)} h` : ""}`);
  l.push(`📍 ${r.lugarNombre}${r.ciudad ? ", " + r.ciudad : ""}`);
  if (r.estado !== "venta") l.push(`🎫 ${ESTADOS[r.estado] || r.estado}`);
  if (r.entradas[0]) l.push(`🎟️ Entradas: ${r.entradas[0].url}`);
  const corto = [l[0], l[1], l[2]].join("\n");
  return { titulo: "Compartir recital", cuerpo: l.join("\n"), corto };
}
const compartibleApp = () => ({ titulo: "Recomendar la app", cuerpo: "", corto: "Recitales AR 🎸: quién toca en todo el país, con fechas y entradas. Gratis." });
const textoCompleto = (c) => (c.cuerpo ? `${c.cuerpo}\n\n${INVITACION}\n${PLAY_URL}` : `${RECOMENDACION}\n${PLAY_URL}`);

async function copiar(t) {
  try {
    await navigator.clipboard.writeText(t);
    return true;
  } catch {
    const a = document.createElement("textarea");
    a.value = t;
    a.setAttribute("readonly", "");
    a.style.cssText = "position:fixed;opacity:0;top:0;left:0";
    document.body.appendChild(a);
    a.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch {}
    a.remove();
    return ok;
  }
}

let timerToast = null;
function toast(t) {
  const el = $("#toast");
  el.textContent = t;
  el.hidden = false;
  clearTimeout(timerToast);
  timerToast = setTimeout(() => { el.hidden = true; }, 3200);
}

const enc = encodeURIComponent;
const OPCIONES_COMPARTIR = {
  whatsapp: (c) => abrirAfuera(`https://wa.me/?text=${enc(textoCompleto(c))}`),
  telegram: (c) => abrirAfuera(`https://t.me/share/url?url=${enc(PLAY_URL)}&text=${enc(c.cuerpo ? `${c.cuerpo}\n\n${INVITACION}` : RECOMENDACION)}`),
  x: (c) => abrirAfuera(`https://x.com/intent/post?text=${enc(`${c.corto}\n\n📲 Recitales AR: ${PLAY_URL}`)}`),
  // Facebook no deja precargar texto: se copia para pegarlo en la publicación.
  facebook: async (c) => {
    if (await copiar(textoCompleto(c))) toast("Texto copiado: pegalo en tu publicación");
    setTimeout(() => abrirAfuera(`https://www.facebook.com/sharer/sharer.php?u=${enc(PLAY_URL)}`), 600);
  },
  copiar: async (c) => toast((await copiar(textoCompleto(c))) ? "Texto copiado ✔" : "No se pudo copiar"),
  link: async () => toast((await copiar(PLAY_URL)) ? "Link de la app copiado ✔" : "No se pudo copiar"),
  mas: async (c) => {
    const t = textoCompleto(c);
    try {
      if (SHARE) await SHARE.share({ title: "Recitales AR", text: t, dialogTitle: c.titulo });
      else if (navigator.share) await navigator.share({ title: "Recitales AR", text: t });
      else OPCIONES_COMPARTIR.copiar(c);
    } catch {} // el usuario cerró el menú sin elegir
  },
};

let compartiendo = null;
function abrirCompartir(c) {
  compartiendo = c;
  $("#compartir-titulo").textContent = c.titulo;
  $("#compartir-vista").textContent = textoCompleto(c);
  $("#compartir").hidden = false;
}
const cerrarCompartir = () => { $("#compartir").hidden = true; compartiendo = null; };
$("#compartir-cerrar").addEventListener("click", cerrarCompartir);
$("#compartir").addEventListener("click", (e) => { if (e.target.id === "compartir") cerrarCompartir(); });
document.querySelectorAll("#compartir [data-red]").forEach((b) => b.addEventListener("click", () => {
  const c = compartiendo;
  if (!c) return;
  cerrarCompartir();
  OPCIONES_COMPARTIR[b.dataset.red](c);
}));
$("#recomendar").addEventListener("click", () => abrirCompartir(compartibleApp()));

// ===================== Eventos de la interfaz =====================
$("#lista").addEventListener("click", (e) => {
  const t = e.target.closest(".tarjeta");
  if (t) abrirDetalle(t.dataset.id);
});
document.querySelectorAll(".vistas button").forEach((b) => b.addEventListener("click", () => {
  vista = b.dataset.vista;
  document.querySelectorAll(".vistas button").forEach((x) => x.classList.toggle("activo", x === b));
  refrescar();
  window.scrollTo({ top: 0 });
}));
let timerTexto = null;
$("#texto").addEventListener("input", (e) => {
  clearTimeout(timerTexto);
  timerTexto = setTimeout(() => { texto = e.target.value.trim(); refrescar(); }, 150);
});
$("#buscador").addEventListener("submit", (e) => { e.preventDefault(); $("#texto").blur(); });
$("#provincia").addEventListener("change", (e) => { provincia = e.target.value; guardar("provincia", provincia); refrescar(); });
$("#periodo").addEventListener("change", (e) => { periodo = e.target.value; guardar("periodo", periodo); refrescar(); });
$("#generos").addEventListener("click", (e) => {
  const b = e.target.closest("[data-genero]");
  if (!b) return;
  const g = b.dataset.genero;
  generosActivos.has(g) ? generosActivos.delete(g) : generosActivos.add(g);
  b.classList.toggle("activo", generosActivos.has(g));
  guardar("generos", [...generosActivos]);
  refrescar();
});

// Botón Atrás de Android: cierra la ventana abierta; si no hay ninguna, sale de la app.
plugin("App")?.addListener("backButton", () => {
  if (!$("#compartir").hidden) cerrarCompartir();
  else if (!$("#detalle").hidden) cerrarDetalle();
  else if (vista !== "todos") document.querySelector('.vistas [data-vista="todos"]').click();
  else plugin("App").exitApp();
});

// ===================== Inicio =====================
let cargando = false;
async function iniciar() {
  if (cargando) return;
  cargando = true;
  try {
    actualizarBotonAvisos();
    iniciarAnuncios();
    await cargarDatos();
    dibujarFiltros();
    dibujarEstado();
    await avisarNuevos();
    refrescar();
    programarAvisos();
    mostrarTocado();
  } catch (e) {
    console.error(e);
    $("#estado").textContent = "No se pudieron cargar los recitales. Revisá tu conexión.";
  } finally {
    cargando = false;
  }
}

iniciar();
// Al volver a la app se buscan datos nuevos (la tarea los publica 3 veces por semana).
document.addEventListener("visibilitychange", () => { if (!document.hidden) iniciar(); });
