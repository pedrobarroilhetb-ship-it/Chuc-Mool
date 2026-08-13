/* =====================================================================
   CHAC MOOL — MUNDIAL LITERARIO
   construir-archivo-unico.mjs
   ---------------------------------------------------------------------
   Junta index.html + todos los CSS + todos los JS en un solo archivo
   .html que se puede mandar por correo, llevar en un pendrive o abrir
   en cualquier computador sin la carpeta del proyecto.

   Uso (desde la carpeta del proyecto):
       node herramientas/construir-archivo-unico.mjs

   Genera:
       chac-mool-mundial.html            ← archivo único, doble clic y listo
       herramientas/pagina-publicada.html ← misma página sin <html>/<body>,
                                            para publicarla en la web

   Hay que volver a ejecutarlo cada vez que editen contenido.js u otro
   archivo, si quieren que el archivo único quede actualizado.
   ===================================================================== */

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const leer = ruta => readFileSync(resolve(raiz, ruta), "utf8");

let html = leer("index.html");

// 1. CSS: <link rel="stylesheet" href="css/x.css"> → <style>…</style>
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, ruta) =>
  `<style>\n/* ${ruta} */\n${leer(ruta)}\n</style>`);

// 2. JS: <script src="js/x.js"></script> → <script>…</script>
//    El escape de "</script>" evita que el navegador corte el bloque si
//    alguna vez aparece esa secuencia dentro del código.
html = html.replace(/<script src="([^"]+)"><\/script>/g, (_, ruta) =>
  `<script>\n/* ${ruta} */\n${leer(ruta).replace(/<\/script>/g, "<\\/script>")}\n</script>`);

writeFileSync(resolve(raiz, "chac-mool-mundial.html"), html);

// 3. Versión para publicar en la web: sin <!DOCTYPE>, <html>, <head> ni
//    <body>, porque el servicio que la aloja pone su propia envoltura.
const cuerpo = html
  .replace(/^[\s\S]*?<head>/, "")
  .replace(/<\/head>\s*<body[^>]*>/, "")
  .replace(/<\/body>\s*<\/html>\s*$/, "")
  .replace(/<meta[^>]*>\s*/g, "")
  .trim();

writeFileSync(resolve(raiz, "herramientas/pagina-publicada.html"), cuerpo);

const kb = n => Math.round(n / 1024) + " KB";
console.log("✔ chac-mool-mundial.html            ", kb(html.length));
console.log("✔ herramientas/pagina-publicada.html", kb(cuerpo.length));
