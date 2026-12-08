/* Builds dist/point-to-talk.html: the whole app in one file, easy to send to a phone.
   Run:  node build.js */
"use strict";
const fs = require("fs");
const path = require("path");
const read = f => fs.readFileSync(path.join(__dirname, f), "utf8");

let html = read("index.html");
html = html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/,
  `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:">`);
html = html.replace(/<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n/g, "");
html = html.replace('<link rel="stylesheet" href="style.css">', () => "<style>\n" + read("style.css") + "</style>");
for (const f of ["phrases.js", "icons.js", "app.js"]) {
  html = html.replace(`<script src="${f}"></script>`, () => "<script>\n" + read(f) + "</script>");
}
if (/<script src=|<link rel="stylesheet"/.test(html)) throw new Error("something was not inlined");
fs.mkdirSync(path.join(__dirname, "dist"), { recursive: true });
fs.writeFileSync(path.join(__dirname, "dist", "point-to-talk.html"), html);
console.log("dist/point-to-talk.html", Math.round(html.length / 1024) + " KB");
