// Compila la app y copia el resultado a dist/.
//   node scripts/build-apk.js            → APK de depuración: dist/recitales-ar-debug.apk (para instalar y probar)
//   node scripts/build-apk.js --release  → compila también la variante release (con R8, sin firmar) para comprobar
//                                          que el AAB de Play va a compilar sin fallas. La firma se hace en Android Studio.
// Gradle compila en <disco del proyecto>:\AndroidBuild\RecitalesAR (ver android/build.gradle): OneDrive bloquea los
// archivos temporales de la compilación si quedan dentro de la carpeta sincronizada.
const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const raiz = path.join(__dirname, "..");
const buildDir = path.join(path.parse(raiz).root, "AndroidBuild", "RecitalesAR");
const release = process.argv.includes("--release");
const gradle = process.platform === "win32" ? `"${path.join(raiz, "android", "gradlew.bat")}"` : "./gradlew";
const tareas = release ? "assembleDebug bundleRelease lintRelease" : "assembleDebug";
execSync(`${gradle} ${tareas} -q`, { cwd: path.join(raiz, "android"), stdio: "inherit", shell: true });
fs.mkdirSync(path.join(raiz, "dist"), { recursive: true });
fs.copyFileSync(path.join(buildDir, "app/outputs/apk/debug/app-debug.apk"), path.join(raiz, "dist/recitales-ar-debug.apk"));
console.log("APK lista en dist/recitales-ar-debug.apk");
if (release) {
  const aab = path.join(buildDir, "app/outputs/bundle/release/app-release.aab");
  if (!fs.existsSync(aab)) throw new Error("No se generó el AAB de release");
  console.log("Release OK (R8 + lint) — AAB sin firmar en " + aab);
}
