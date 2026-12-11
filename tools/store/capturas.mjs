// Genera las capturas de la Play Store (1080 × 2160) en store/screenshots, con Edge sin ventana.
// Sirve la raíz del proyecto en http://localhost:8767 mientras saca las capturas.
// Uso: node tools/store/capturas.mjs
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const raiz = path.join(aqui, "..", "..");
const EDGE = ["C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe"].find((p) => fs.existsSync(p));
if (!EDGE) throw new Error("No encuentro Microsoft Edge");
const servidor = spawn("python", ["-m", "http.server", "8767", "--directory", raiz], { stdio: "ignore" });
const esperar = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
esperar(1500);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "recitales-capturas-"));
const nombres = ["1-proximos", "2-detalle-festival", "3-mis-bandas", "4-por-provincia", "5-grilla"];
const destino = path.join(raiz, "store", "screenshots");
fs.mkdirSync(destino, { recursive: true });
try {
  nombres.forEach((nombre, i) => {
    const salida = path.join(tmp, `${nombre}.png`);
    execFileSync(EDGE, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--virtual-time-budget=6000", "--force-device-scale-factor=2.62135",
      "--force-prefers-color-scheme=light", `--user-data-dir=${path.join(tmp, "perfil-" + i)}`, "--window-size=412,824", `--screenshot=${salida}`,
      `http://localhost:8767/tools/store/capturas.html?n=${i + 1}`], { stdio: "ignore" });
    for (let k = 0; k < 60 && !fs.existsSync(salida); k++) esperar(500);
    esperar(300);
    // Tamaño exacto y sin transparencia (Play no acepta PNG con canal alfa).
    execFileSync("python", ["-c", "import sys;from PIL import Image;Image.open(sys.argv[1]).convert('RGB').resize((1080,2160),Image.LANCZOS).save(sys.argv[2])",
      salida, path.join(destino, `${nombre}.png`)]);
    console.log("ok", `store/screenshots/${nombre}.png`);
  });
} finally {
  servidor.kill();
  fs.rmSync(tmp, { recursive: true, force: true });
}
