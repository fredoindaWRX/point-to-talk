/* Builds point-to-talk.apk from the web app, with no Gradle: aapt2, javac, d8, zipalign, apksigner.
   Run:  node android/build-apk.js
   Needs: a JDK (javac on PATH or JAVA_HOME), Android build-tools and an android.jar
   (PTT_BT and PTT_ANDROID_JAR), and a signing key (PTT_KEYSTORE, password in PTT_KEYSTORE_PASS_FILE).
   Keep the keystore safe and private: updates must be signed with the same key. */
"use strict";
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SDK = process.env.PTT_SDK || "C:\\Nori\\tools\\android-sdk";
const BT = process.env.PTT_BT || path.join(SDK, "bt", "android-10");
const JAR = process.env.PTT_ANDROID_JAR || path.join(SDK, "plat", "android-9", "android.jar");
const KS = process.env.PTT_KEYSTORE || "C:\\Users\\Studio\\source\\point-to-talk-signing\\point-to-talk.keystore";
const KS_PASS = process.env.PTT_KEYSTORE_PASS_FILE || path.join(path.dirname(KS), "password.txt");
const VERSION_CODE = "1", VERSION_NAME = "1.0";
const OUT = path.join(ROOT, "point-to-talk.apk");
const W = path.join(require("os").tmpdir(), "ptt-apk-build");

const javaBin = process.env.JAVA_HOME ? path.join(process.env.JAVA_HOME, "bin") : "";
const tool = n => javaBin && fs.existsSync(path.join(javaBin, n + ".exe")) ? path.join(javaBin, n + ".exe") : n;
const run = (cmd, args, opt = {}) => execFileSync(cmd, args, { stdio: ["ignore", "pipe", "pipe"], encoding: "utf8", ...opt });
const bt = n => path.join(BT, n);

fs.rmSync(W, { recursive: true, force: true });
for (const d of ["res/mipmap-xxxhdpi", "assets", "gen", "classes", "dex"]) fs.mkdirSync(path.join(W, d), { recursive: true });

// 1. the page: the one-file build, with the Android speech bridge in front of the app's own scripts
run(process.execPath, [path.join(ROOT, "build.js")]);
let html = fs.readFileSync(path.join(ROOT, "dist", "point-to-talk.html"), "utf8");
const bridge = fs.readFileSync(path.join(__dirname, "tts-bridge.js"), "utf8");
const at = html.indexOf("<script>");
if (at < 0) throw new Error("no inline script in dist page");
html = html.slice(0, at) + "<script>\n" + bridge + "</script>\n" + html.slice(at);
fs.writeFileSync(path.join(W, "assets", "index.html"), html);
fs.copyFileSync(path.join(ROOT, "icon-192.png"), path.join(W, "res", "mipmap-xxxhdpi", "ic_launcher.png"));

// 2. resources and manifest
run(bt("aapt2.exe"), ["compile", "--dir", path.join(W, "res"), "-o", path.join(W, "res.zip")]);
run(bt("aapt2.exe"), ["link", "-I", JAR, "--manifest", path.join(__dirname, "AndroidManifest.xml"),
  "--min-sdk-version", "21", "--target-sdk-version", "28", "--version-code", VERSION_CODE, "--version-name", VERSION_NAME,
  "-A", path.join(W, "assets"), "--java", path.join(W, "gen"), "-o", path.join(W, "base.apk"), path.join(W, "res.zip")]);

// 3. code
const srcs = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : p.endsWith(".java") && srcs.push(p); } })(path.join(__dirname, "src"));
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : p.endsWith(".java") && srcs.push(p); } })(path.join(W, "gen"));
run(tool("javac"), ["--release", "8", "-nowarn", "-encoding", "UTF-8", "-classpath", JAR, "-d", path.join(W, "classes"), ...srcs]);
// dx, not d8: the d8 in build-tools 29 crashes when run on a new JDK
run(tool("java"), ["-cp", bt("lib/dx.jar"), "com.android.dx.command.Main", "--dex", "--min-sdk-version=21", "--output=" + path.join(W, "dex", "classes.dex"), path.join(W, "classes")]);

// 4. put the code in, align, sign
// aapt add stores the path as given; run it from the dex folder so the entry is just "classes.dex"
fs.copyFileSync(path.join(W, "base.apk"), path.join(W, "dex", "unsigned.apk"));
run(bt("aapt.exe"), ["add", "unsigned.apk", "classes.dex"], { cwd: path.join(W, "dex") });
run(bt("zipalign.exe"), ["-p", "-f", "4", path.join(W, "dex", "unsigned.apk"), path.join(W, "aligned.apk")]);
if (!fs.existsSync(KS)) throw new Error("no signing key at " + KS);
run(tool("java"), ["-jar", bt("lib/apksigner.jar"), "sign", "--ks", KS, "--ks-pass", "file:" + KS_PASS, "--out", OUT, path.join(W, "aligned.apk")]);
console.log(run(tool("java"), ["-jar", bt("lib/apksigner.jar"), "verify", "--print-certs", "-v", OUT]).split("\n").filter(l => /Verified using|Signer #1 certificate SHA-256/.test(l)).join("\n"));
console.log(path.relative(ROOT, OUT), Math.round(fs.statSync(OUT).size / 1024) + " KB");
