/* Point to Talk — app logic. No network, no accounts; only local storage for preferences. */
"use strict";
(function () {
  const $ = id => document.getElementById(id);
  const LI = {};
  LANGS.forEach((l, i) => { LI[l.code] = i; });
  const STORE = "point-to-talk.v1";
  const INTL_TAG = { zh: "zh-CN", pt: "pt-BR" };
  const NATIVE_DIGITS = { ar: "arab", hi: "deva", bn: "beng", ur: "arabext" };

  /* ---------- state ---------- */
  const state = { me: "en", them: "es", theme: "auto", fav: [], cat: "urgent", size: 0, rate: 0.9, auto: true, country: "", noInstall: false, listen: false };
  let msg = [];                 // the message being built
  let cur = null;               // item open in the detail sheet
  let shown = [];               // items in the full-screen view
  let numStr = "";
  let bodySel = null;
  const now = new Date();
  let clock = { h: now.getHours(), m: Math.floor(now.getMinutes() / 5) * 5 };

  function load() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(STORE) || "null"); } catch (e) { saved = null; }
    if (saved && typeof saved === "object") {
      if (saved.me in LI) state.me = saved.me;
      if (saved.them in LI) state.them = saved.them;
      if (["auto", "light", "dark"].includes(saved.theme)) state.theme = saved.theme;
      if (Array.isArray(saved.fav)) state.fav = saved.fav.filter(k => k in T);
      if (CATS.some(c => c.id === saved.cat)) state.cat = saved.cat;
      if ([0, 1, 2].includes(saved.size)) state.size = saved.size;
      if ([0.7, 0.9, 1.1].includes(saved.rate)) state.rate = saved.rate;
      if (typeof saved.auto === "boolean") state.auto = saved.auto;
      if (saved.noInstall === true) state.noInstall = true;
      if (saved.listen === true) state.listen = true;
      state.country = typeof saved.country === "string" && (saved.country === "" || saved.country in EMERGENCY) ? saved.country : guessCountry();
    } else {
      const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
      if (nav in LI) state.me = nav;
      state.them = state.me === "en" ? "es" : "en";
      state.country = guessCountry();
    }
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* storage unavailable: carry on */ }
  }

  /* ---------- words ---------- */
  const ui = key => UI[key][LI[state.me]];
  const dirOf = lang => LANGS[LI[lang]].dir;
  const tagOf = lang => INTL_TAG[lang] || lang;
  function setText(el, text, lang) { el.textContent = text; el.lang = lang; el.dir = dirOf(lang); return el; }
  function capFirst(s, lang) { return s ? s.charAt(0).toLocaleUpperCase(tagOf(lang)) + s.slice(1) : s; }

  function nativeDigits(v, lang) {
    const nu = NATIVE_DIGITS[lang];
    if (!nu) return null;
    try { return new Intl.NumberFormat(lang + "-u-nu-" + nu, { useGrouping: false }).format(v); } catch (e) { return null; }
  }
  function fmtTime(h, m, lang) {
    try {
      return new Intl.DateTimeFormat(tagOf(lang), { hour: "numeric", minute: "2-digit" }).format(new Date(2000, 0, 1, h, m));
    } catch (e) { return h + ":" + String(m).padStart(2, "0"); }
  }
  function fmtDay(offset, lang) {
    try { return capFirst(new Intl.RelativeTimeFormat(tagOf(lang), { numeric: "auto" }).format(offset, "day"), lang); }
    catch (e) { return (offset > 0 ? "+" : "") + offset; }
  }
  function fmtWeekday(d, lang) {
    try {
      return capFirst(new Intl.DateTimeFormat(tagOf(lang), { weekday: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2024, 0, 1 + d))), lang);
    } catch (e) { return String(d + 1); }
  }
  function fmtDate(iso, lang) {
    try {
      return capFirst(new Intl.DateTimeFormat(tagOf(lang), { weekday: "long", day: "numeric", month: "long", year: "numeric", calendar: "gregory", timeZone: "UTC" })
        .format(new Date(iso + "T12:00:00Z")), lang);
    } catch (e) { return iso; }
  }
  function fieldName(field, lang) {
    try { return new Intl.DisplayNames(tagOf(lang), { type: "dateTimeField" }).of(field) || ""; } catch (e) { return ""; }
  }

  /* An item is anything that can be shown, spoken or added to the message:
     {t:"p",k} phrase tile · {t:"body",k} body part · {t:"n",v} number
     {t:"time",h,m} · {t:"day",o} · {t:"wd",d} weekday · {t:"date",iso} */
  function itemText(it, lang, short) {
    const i = LI[lang];
    switch (it.t) {
      case "p": return T[it.k][i];
      case "body": return short ? BODY[it.k][i] : T.hurts[i] + " — " + BODY[it.k][i];
      case "n": { const nat = nativeDigits(it.v, lang); return nat && nat !== String(it.v) ? it.v + " · " + nat : String(it.v); }
      case "time": return fmtTime(it.h, it.m, lang);
      case "day": return fmtDay(it.o, lang);
      case "wd": return fmtWeekday(it.d, lang);
      case "date": return fmtDate(it.iso, lang);
      case "pain": return short ? String(it.v) : T.pain[i] + " — " + it.v + " / 10";
      case "txt": return it.s;
    }
    return "";
  }
  function itemSpeak(it, lang) {
    if (it.t === "n") return String(it.v);
    if (it.t === "pain") return T.pain[LI[lang]] + ", " + it.v;
    if (it.t === "body") return T.hurts[LI[lang]] + ", " + BODY[it.k][LI[lang]];
    return itemText(it, lang);
  }
  function itemPic(it) {
    switch (it.t) {
      case "p": return icon(it.k);
      case "body": return bodySvg(bodySide(it.k), it.k);
      case "n": return svg(numberIcon(it.v));
      case "time": return svg(clockIcon(it.h, it.m));
      case "day": return svg(dayIcon(it.o));
      case "wd": return svg(weekdayIcon(it.d));
      case "pain": return svg(painIcon(it.v));
      case "txt": return icon("_pencil");
      case "date": return svg(dateIcon(Number(it.iso.slice(8, 10))));
    }
    return "";
  }
  function catOf(it) {
    if (it.t === "p") { const c = CATS.find(c => c.tiles.includes(it.k)); return c ? c.id : "words"; }
    if (it.t === "body") return "body";
    if (it.t === "pain") return "body";
    if (it.t === "txt") return "words";
    if (it.t === "n") return "numbers";
    return "time";
  }

  /* ---------- speech (device voices only, so nothing is sent anywhere) ---------- */
  let voices = [];
  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
  function loadVoices() { try { voices = synth ? synth.getVoices() || [] : []; } catch (e) { voices = []; } }
  function voiceFor(lang) {
    const tag = LANGS[LI[lang]].tag.toLowerCase();
    const fit = voices.filter(v => v.localService !== false && String(v.lang).toLowerCase().replace("_", "-").split("-")[0] === lang);
    if (!fit.length) return null;
    return fit.find(v => String(v.lang).toLowerCase().replace("_", "-") === tag) || fit.find(v => v.default) || fit[0];
  }
  function speak(text, lang) {
    if (!synth || !text) return false;
    if (!voices.length) loadVoices();
    const v = voiceFor(lang);
    if (!v) return false;
    try {
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.voice = v; u.lang = v.lang; u.rate = state.rate;
      synth.speak(u);
      return true;
    } catch (e) { return false; }
  }
  // several things one after another, each in its own language; true if the first one was spoken
  function speakSeq(parts) {
    if (!synth) return false;
    if (!voices.length) loadVoices();
    let first = null;
    try { synth.cancel(); } catch (e) { return false; }
    parts.forEach(p => {
      const v = p[0] ? voiceFor(p[1]) : null;
      if (first === null) first = !!v;
      if (!v) return;
      try {
        const u = new SpeechSynthesisUtterance(p[0]);
        u.voice = v; u.lang = v.lang; u.rate = state.rate;
        synth.speak(u);
      } catch (e) { /* skip this part */ }
    });
    return !!first;
  }
  let toastT = 0;
  function toast(text) {
    const t = $("toast");
    setText(t, text, state.me);
    t.hidden = false;
    clearTimeout(toastT);
    toastT = setTimeout(() => { t.hidden = true; }, 4500);
  }
  // read something to the person holding the phone, in their own language
  function tell(text) {
    if (!speak(text, state.me)) toast(ui("noVoice"));
  }
  const spellNum = s => String(s).replace(/\D/g, "").split("").join(" ");
  function hush() { try { if (synth) synth.cancel(); } catch (e) { /* nothing to stop */ } }
  if (synth) {
    loadVoices();
    try { synth.addEventListener("voiceschanged", loadVoices); } catch (e) { synth.onvoiceschanged = loadVoices; }
  }

  /* ---------- small builders ---------- */
  function el(tag, cls, html) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html) n.innerHTML = html;
    return n;
  }
  function actionBtn(icKey, uiKey, cls, onClick) {
    const b = el("button", "abtn " + (cls || ""));
    b.type = "button";
    b.appendChild(el("span", "abtn-ic", icon(icKey)));
    b.appendChild(el("span")).textContent = ui(uiKey);
    b.addEventListener("click", onClick);
    return b;
  }
  function tileEl(it, short) {
    const wrap = el("div", "tile c-" + catOf(it));
    const main = el("button", "tile-main");
    main.type = "button";
    main.appendChild(el("span", "tile-pic", itemPic(it)));
    setText(main.appendChild(el("span", "tile-me")), itemText(it, state.me, short), state.me);
    if (state.them !== state.me) setText(main.appendChild(el("span", "tile-them")), itemText(it, state.them, short), state.them);
    main.addEventListener("click", () => openDetail(it));
    const add = el("button", "tile-add", icon("_plus"));
    add.type = "button";
    add.setAttribute("aria-label", ui("add") + ": " + itemText(it, state.me, short));
    add.title = ui("add");
    add.addEventListener("click", () => addToMsg(it));
    wrap.appendChild(main);
    wrap.appendChild(add);
    return wrap;
  }
  function gridOf(items, short) {
    const g = el("div", "grid");
    items.forEach(it => g.appendChild(tileEl(it, short)));
    return g;
  }

  /* ---------- panels ---------- */
  function renderCats() {
    const nav = $("cats");
    nav.textContent = "";
    CATS.forEach(c => {
      const b = el("button", "cat c-" + c.id);
      b.type = "button";
      b.dataset.cat = c.id;
      if (c.id === state.cat) b.setAttribute("aria-current", "true");
      b.appendChild(el("span", "cat-ic", icon(c.icon)));
      b.appendChild(el("span", "cat-l")).textContent = ui(c.id);
      b.addEventListener("click", () => { state.cat = c.id; save(); renderCats(); renderMain(); if (state.listen) speak(ui(c.id), state.me); });
      nav.appendChild(b);
    });
    const on = nav.querySelector('[aria-current="true"]');
    if (on && on.scrollIntoView) on.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  function renderMain() {
    const main = $("main");
    main.textContent = "";
    const cat = CATS.find(c => c.id === state.cat) || CATS[0];
    if (cat.id === "body") return renderBody(main);
    if (cat.id === "numbers") return renderNumbers(main);
    if (cat.id === "time") return renderTime(main);
    if (cat.id === "search") return renderSearch(main);
    if (cat.id === "write") return renderWrite(main);
    if (cat.id === "fav") {
      if (!state.fav.length) { main.appendChild(el("p", "empty")).textContent = ui("noFav"); return; }
      main.appendChild(gridOf(state.fav.map(k => ({ t: "p", k }))));
      return;
    }
    if (cat.id === "urgent") renderSos(main);
    main.appendChild(gridOf(cat.tiles.map(k => ({ t: "p", k }))));
  }

  function renderBody(main) {
    main.appendChild(el("h2", "panel-h")).textContent = ui("tapHurts");
    const wrap = el("div", "bodywrap");
    const figs = el("div", "figs", bodySvg("front", bodySel) + bodySvg("back", bodySel));
    figs.addEventListener("click", e => {
      const hit = e.target.closest && e.target.closest("[data-part]");
      if (!hit) return;
      bodySel = hit.dataset.part;
      figs.innerHTML = bodySvg("front", bodySel) + bodySvg("back", bodySel);
      openDetail({ t: "body", k: bodySel });
    });
    wrap.appendChild(figs);
    const parts = el("div", "parts");
    Object.keys(BODY).forEach(k => {
      const tile = tileEl({ t: "body", k }, true);
      tile.querySelector(".tile-main").addEventListener("click", () => {
        bodySel = k;
        figs.innerHTML = bodySvg("front", bodySel) + bodySvg("back", bodySel);
      });
      parts.appendChild(tile);
    });
    wrap.appendChild(parts);
    main.appendChild(wrap);

    // pain scale, 0 to 10
    const painWord = T.pain[LI[state.me]];
    const pain = el("div", "painbox");
    setText(pain.appendChild(el("h2", "panel-h")), painWord + " · 0–10", state.me);
    const prow = pain.appendChild(el("div", "painrow"));
    for (let v = 0; v <= 10; v++) {
      const b = el("button", "painbtn", svg(painIcon(v)) + "<span>" + v + "</span>");
      b.type = "button";
      b.setAttribute("aria-label", painWord + " " + v + " / 10");
      b.addEventListener("click", () => openDetail({ t: "pain", v }));
      prow.appendChild(b);
    }
    main.appendChild(pain);
  }

  function renderNumbers(main) {
    const pad = el("div", "numpad");
    const out = el("div", "num-out");
    out.setAttribute("aria-live", "polite");
    const big = out.appendChild(el("div", "num-big"));
    const alt = out.appendChild(el("div", "num-alt"));
    pad.appendChild(out);
    const item = () => ({ t: "n", v: Number(numStr) });
    const btns = [];
    function refresh() {
      big.textContent = numStr === "" ? "–" : numStr;
      const nat = numStr === "" ? null : (nativeDigits(Number(numStr), state.them) || nativeDigits(Number(numStr), state.me));
      alt.textContent = nat && nat !== numStr ? nat : "";
      btns.forEach(b => { b.disabled = numStr === ""; });
    }
    const keys = el("div", "keys");
    const press = d => { if (numStr.length < 9) numStr = numStr === "0" ? d : numStr + d; refresh(); };
    ["1", "2", "3", "4", "5", "6", "7", "8", "9"].forEach(d => {
      const k = el("button", "key"); k.type = "button"; k.textContent = d;
      k.addEventListener("click", () => press(d));
      keys.appendChild(k);
    });
    const back = el("button", "key", icon("_back")); back.type = "button";
    back.setAttribute("aria-label", "⌫");
    back.addEventListener("click", () => { numStr = numStr.slice(0, -1); refresh(); });
    const zero = el("button", "key"); zero.type = "button"; zero.textContent = "0";
    zero.addEventListener("click", () => press("0"));
    const wipe = el("button", "key", icon("_trash")); wipe.type = "button";
    wipe.setAttribute("aria-label", ui("clear")); wipe.title = ui("clear");
    wipe.addEventListener("click", () => { numStr = ""; refresh(); });
    keys.appendChild(back); keys.appendChild(zero); keys.appendChild(wipe);
    pad.appendChild(keys);
    const row = el("div", "row-btns");
    btns.push(row.appendChild(actionBtn("_speak", "speak", "primary", () => { if (!speak(itemSpeak(item(), state.them), state.them)) showItems([item()]); })));
    btns.push(row.appendChild(actionBtn("_expand", "show", "", () => showItems([item()]))));
    btns.push(row.appendChild(actionBtn("_plus", "add", "", () => addToMsg(item()))));
    pad.appendChild(row);
    main.appendChild(pad);
    refresh();
  }

  function renderTime(main) {
    const wrap = el("div", "timewrap");
    const box = el("div", "clockbox");
    const pic = box.appendChild(el("div", "clock-pic"));
    const txt = box.appendChild(el("div", "clock-txt"));
    const alt = box.appendChild(el("div", "clock-alt"));
    txt.setAttribute("aria-live", "polite");
    const item = () => ({ t: "time", h: clock.h, m: clock.m });
    function refresh() {
      pic.innerHTML = svg(clockIcon(clock.h, clock.m));
      setText(txt, fmtTime(clock.h, clock.m, state.them), state.them);
      setText(alt, state.me === state.them ? "" : fmtTime(clock.h, clock.m, state.me), state.me);
    }
    const steps = el("div", "steps");
    function stepper(field, change) {
      const s = el("div", "step");
      const name = fieldName(field, state.me);
      const minus = el("button", "", icon("_minus")); minus.type = "button"; minus.setAttribute("aria-label", "− " + name);
      const plus = el("button", "", icon("_plus")); plus.type = "button"; plus.setAttribute("aria-label", "+ " + name);
      minus.addEventListener("click", () => { change(-1); refresh(); });
      plus.addEventListener("click", () => { change(1); refresh(); });
      s.appendChild(minus);
      setText(s.appendChild(el("span")), name, state.me);
      s.appendChild(plus);
      return s;
    }
    steps.appendChild(stepper("hour", d => { clock.h = (clock.h + d + 24) % 24; }));
    steps.appendChild(stepper("minute", d => { clock.m = (clock.m + d * 5 + 60) % 60; }));
    box.appendChild(steps);
    const row = el("div", "row-btns");
    row.appendChild(actionBtn("_speak", "speak", "primary", () => { if (!speak(itemSpeak(item(), state.them), state.them)) showItems([item()]); }));
    row.appendChild(actionBtn("_expand", "show", "", () => showItems([item()])));
    row.appendChild(actionBtn("_plus", "add", "", () => addToMsg(item())));
    box.appendChild(row);
    wrap.appendChild(box);

    const right = el("div");
    const days = [{ t: "day", o: -1 }, { t: "day", o: 0 }, { t: "day", o: 1 }];
    for (let d = 0; d < 7; d++) days.push({ t: "wd", d });
    right.appendChild(gridOf(days));
    const dbox = el("div", "datebox");
    const input = el("input");
    input.type = "date";
    const t0 = new Date();
    input.value = t0.getFullYear() + "-" + String(t0.getMonth() + 1).padStart(2, "0") + "-" + String(t0.getDate()).padStart(2, "0");
    input.setAttribute("aria-label", fieldName("day", state.me) || "date");
    dbox.appendChild(input);
    dbox.appendChild(actionBtn("_expand", "show", "", () => {
      if (/^\d{4}-\d{2}-\d{2}$/.test(input.value)) openDetail({ t: "date", iso: input.value });
    }));
    right.appendChild(dbox);
    wrap.appendChild(right);
    main.appendChild(wrap);
    refresh();
  }

  /* ---------- search, write, settings ---------- */
  let searchQ = "";
  function renderSearch(main) {
    const input = el("input", "field");
    input.type = "search";
    input.value = searchQ;
    input.placeholder = ui("search");
    input.setAttribute("aria-label", ui("search"));
    input.autocomplete = "off";
    main.appendChild(input);
    const holder = main.appendChild(el("div"));
    const all = [], seen = {};
    CATS.forEach(c => c.tiles.forEach(k => { if (!seen[k]) { seen[k] = 1; all.push({ t: "p", k }); } }));
    Object.keys(BODY).forEach(k => all.push({ t: "body", k }));
    function draw() {
      const q = searchQ.trim().toLocaleLowerCase();
      const hits = !q ? all : all.filter(it =>
        (itemText(it, state.me, true) + " " + itemText(it, state.them, true)).toLocaleLowerCase().includes(q));
      holder.textContent = "";
      holder.appendChild(gridOf(hits, true));
    }
    input.addEventListener("input", () => { searchQ = input.value; draw(); });
    draw();
  }

  let writeStr = "";
  function renderWrite(main) {
    const box = el("div", "numpad");
    const ta = el("textarea", "field area");
    ta.maxLength = 120;
    ta.rows = 3;
    ta.value = writeStr;
    ta.placeholder = ui("write");
    ta.setAttribute("aria-label", ui("write"));
    ta.dir = "auto";
    box.appendChild(ta);
    const item = () => ({ t: "txt", s: writeStr.trim() });
    const row = el("div", "row-btns"), btns = [];
    btns.push(row.appendChild(actionBtn("_expand", "show", "primary", () => showItems([item()]))));
    btns.push(row.appendChild(actionBtn("_speak", "speak", "", () => { if (!speak(item().s, state.them)) showItems([item()]); })));
    btns.push(row.appendChild(actionBtn("_plus", "add", "", () => addToMsg(item()))));
    const refresh = () => btns.forEach(b => { b.disabled = !writeStr.trim(); });
    ta.addEventListener("input", () => { writeStr = ta.value; refresh(); });
    box.appendChild(row);
    main.appendChild(box);
    refresh();
  }

  function settingRow(label, options, current, onPick) {
    const row = el("div", "set-row");
    row.appendChild(el("span", "set-l")).textContent = label;
    const group = row.appendChild(el("div", "seg"));
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", label);
    options.forEach(o => {
      const b = el("button", o.cls || "", o.html || "");
      b.type = "button";
      if (!o.html) b.textContent = o.text;
      if (o.label) b.setAttribute("aria-label", o.label);
      b.setAttribute("aria-pressed", o.value === current ? "true" : "false");
      b.addEventListener("click", () => { onPick(o.value); save(); renderSettings(); });
      group.appendChild(b);
    });
    return row;
  }
  function renderSettings() {
    const box = $("settings");
    box.textContent = "";
    box.appendChild(el("h3", "set-h")).textContent = ui("settings");
    box.appendChild(settingRow(ui("textSize"),
      [{ value: 0, text: "A", cls: "sz0" }, { value: 1, text: "A", cls: "sz1" }, { value: 2, text: "A", cls: "sz2" }],
      state.size, v => { state.size = v; applyTheme(); }));
    box.appendChild(settingRow(ui("speed"),
      [{ value: 0.7, text: "0.7×" }, { value: 0.9, text: "0.9×" }, { value: 1.1, text: "1.1×" }],
      state.rate, v => { state.rate = v; }));
    box.appendChild(settingRow(ui("autoSpeak"),
      [{ value: true, html: icon("_speak"), label: ui("autoSpeak") + " ✓" }, { value: false, html: icon("_mute"), label: ui("autoSpeak") + " ✕" }],
      state.auto, v => { state.auto = v; }));
  }

  /* ---------- local emergency numbers ---------- */
  function guessCountry() {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (TZ_CC[tz]) return TZ_CC[tz];
    } catch (e) { /* no guess */ }
    return "";   // unknown place: show no number rather than a wrong one
  }
  function renderSos(main) {
    const box = el("section", "sos");
    const top = box.appendChild(el("div", "sos-top"));
    top.appendChild(el("h2", "panel-h")).textContent = ui("emergNumbers");
    let names = null;
    try { names = new Intl.DisplayNames([LANGS[LI[state.me]].tag], { type: "region" }); } catch (e) { names = null; }
    const nameOf = cc => { try { return (names && names.of(cc)) || cc; } catch (e) { return cc; } };
    const sel = top.appendChild(el("select"));
    sel.setAttribute("aria-label", ui("country"));
    const none = sel.appendChild(el("option"));
    none.value = "";
    none.textContent = "— " + ui("country") + " —";
    Object.keys(EMERGENCY).map(cc => [nameOf(cc), cc]).sort((a, b) => a[0].localeCompare(b[0])).forEach(p => {
      const o = sel.appendChild(el("option"));
      o.value = p[1];
      o.textContent = p[0];
    });
    sel.value = state.country;
    sel.addEventListener("change", () => { state.country = sel.value; save(); renderMain(); });
    const hear = top.appendChild(el("button", "ibtn sos-listen", icon("_speak")));
    hear.type = "button";
    hear.setAttribute("aria-label", ui("listen"));
    hear.title = ui("listen");
    hear.addEventListener("click", () => {
      const parts = [ui("emergNumbers"), state.country ? nameOf(state.country) : ui("country")];
      box.querySelectorAll(".sos-n, .sos-m").forEach(a => parts.push(a.querySelector("span").textContent + ": " + spellNum(a.querySelector("strong").textContent)));
      const note = box.querySelector(".sos-note");
      if (note) parts.push(note.textContent);
      tell(parts.join(". "));
    });
    const nums = EMERGENCY[state.country];
    if (nums) {
      const row = box.appendChild(el("div", "sos-nums"));
      const keys = nums.length === 1 ? ["help"] : ["police", "ambulance", "fire"];
      keys.forEach((k, n) => {
        const a = el("a", "sos-n", icon(k));
        a.href = "tel:" + nums[n];
        setText(a.appendChild(el("span")), T[k][LI[state.me]], state.me);
        const num = a.appendChild(el("strong"));
        num.dir = "ltr";
        num.textContent = nums[n];
        row.appendChild(a);
      });
      const more = MORE_NUMBERS[state.country];
      if (more) {
        const list = box.appendChild(el("div", "sos-more"));
        more.forEach(m => {
          const a = el("a", "sos-m", icon(m[1]));
          a.href = "tel:" + m[2];
          a.appendChild(el("span")).textContent = ui(m[0]);
          const num = a.appendChild(el("strong"));
          num.dir = "ltr";
          num.textContent = m[3];
          list.appendChild(a);
        });
      }
      box.appendChild(el("p", "sos-note")).textContent = ui("numNote");
    }
    main.appendChild(box);
  }

  /* ---------- message strip ---------- */
  function addToMsg(it) {
    if (msg.length >= 12) return;
    msg.push(it);
    renderStrip();
    const chips = $("chips");
    chips.scrollLeft = dirOf(state.me) === "rtl" ? -chips.scrollWidth : chips.scrollWidth;
  }
  function renderStrip() {
    const chips = $("chips");
    chips.textContent = "";
    chips.dir = dirOf(state.me);
    if (!msg.length) {
      chips.appendChild(el("span", "chips-hint")).textContent = ui("hint");
    }
    msg.forEach((it, idx) => {
      const short = it.t === "body";
      const c = el("button", "chip");
      c.type = "button";
      c.appendChild(el("span", "chip-pic", itemPic(it)));
      setText(c.appendChild(el("span")), itemText(it, state.me, short), state.me);
      c.appendChild(el("span", "chip-x", icon("_close")));
      c.setAttribute("aria-label", ui("clear") + ": " + itemText(it, state.me, short));
      c.addEventListener("click", () => { msg.splice(idx, 1); renderStrip(); });
      chips.appendChild(c);
    });
    setText($("strip-them"), msg.map(it => itemText(it, state.them)).join(" · "), state.them);
    ["strip-speak", "strip-show", "strip-clear"].forEach(id => { $(id).disabled = !msg.length; });
  }

  /* ---------- one picture, large ---------- */
  function openDetail(it) {
    cur = it;
    $("d-pic").innerHTML = itemPic(it);
    setText($("d-them"), itemText(it, state.them), state.them);
    setText($("d-me"), state.me === state.them || it.t === "txt" ? "" : itemText(it, state.me), state.me);
    const favBtn = $("d-fav");
    favBtn.hidden = it.t !== "p";
    if (it.t === "p") paintFav();
    const d = $("detail");
    if (!d.open) d.showModal();
    let ok = true;
    if (state.listen && state.me !== state.them && it.t !== "txt") {
      // say it to the holder first, then in the other person's language
      const heard = speakSeq([[itemSpeak(it, state.me), state.me], [itemSpeak(it, state.them), state.them]]);
      ok = heard && !!voiceFor(state.them);
    } else if (state.auto || state.listen) ok = speak(itemSpeak(it, state.them), state.them);
    const note = $("d-note");
    note.hidden = ok;
    if (!ok) setText(note, ui("noVoice"), state.me);
    $("d-speak").focus();
  }
  function paintFav() {
    const on = cur && cur.t === "p" && state.fav.includes(cur.k);
    $("d-fav").setAttribute("aria-pressed", on ? "true" : "false");
    $("d-fav-ic").innerHTML = icon(on ? "_starOn" : "_star");
  }

  /* ---------- show this to someone ---------- */
  function showItems(items) {
    if (!items.length) return;
    shown = items.slice();
    const box = $("show-items");
    box.textContent = "";
    box.dataset.n = items.length > 3 ? "many" : String(items.length);
    const longest = Math.max.apply(null, items.map(it => itemText(it, state.them).length));
    box.dataset.long = longest > 16 ? "1" : "0";
    items.forEach(it => {
      const one = el("div", "show-item");
      one.appendChild(el("div", "show-pic", itemPic(it)));
      const txt = one.appendChild(el("div", "show-txt"));
      setText(txt.appendChild(el("p", "show-them")), itemText(it, state.them), state.them);
      if (state.me !== state.them && it.t !== "txt") setText(txt.appendChild(el("p", "show-me")), itemText(it, state.me), state.me);
      box.appendChild(one);
    });
    $("show-full").hidden = !document.fullscreenEnabled;
    const d = $("show");
    if (!d.open) d.showModal();
    $("show-close").focus();
  }
  function leaveFullscreen() {
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) { /* already out */ }
  }

  /* ---------- printable cards ---------- */
  function printItems(catId) {
    const cat = CATS.find(c => c.id === catId);
    if (catId === "body") return Object.keys(BODY).map(k => ({ t: "body", k }));
    if (catId === "numbers") { const a = []; for (let v = 0; v <= 10; v++) a.push({ t: "n", v }); return a; }
    if (catId === "time") { const a = [{ t: "day", o: -1 }, { t: "day", o: 0 }, { t: "day", o: 1 }]; for (let d = 0; d < 7; d++) a.push({ t: "wd", d }); return a; }
    if (catId === "fav") return state.fav.map(k => ({ t: "p", k }));
    return cat ? cat.tiles.map(k => ({ t: "p", k })) : [];
  }
  function printPage(catId) {
    const items = printItems(catId);
    const page = el("section", "ppage");
    const head = page.appendChild(el("div", "ph"));
    setText(head.appendChild(el("span", "ph-them")), UI[catId][LI[state.them]], state.them);
    if (state.me !== state.them) setText(head.appendChild(el("span", "ph-me")), UI[catId][LI[state.me]], state.me);
    if (catId === "body") page.appendChild(el("div", "pfigs", bodySvg("front", null) + bodySvg("back", null)));
    const short = catId === "body";
    const grid = page.appendChild(el("div", "pgrid " + (catId === "body" ? "pg5" : items.length > 12 ? "pg4" : "pg3")));
    items.forEach(it => {
      const card = grid.appendChild(el("div", "pcard"));
      card.appendChild(el("span", "ppic", itemPic(it)));
      setText(card.appendChild(el("p", "pthem")), itemText(it, state.them, short), state.them);
      if (state.me !== state.them) setText(card.appendChild(el("p", "pme")), itemText(it, state.me, short), state.me);
    });
    const names = LANGS[LI[state.me]].name + (state.me !== state.them ? " / " + LANGS[LI[state.them]].name : "");
    page.appendChild(el("p", "pfoot")).textContent = "Point to Talk · " + names;
    return page;
  }
  function buildPrint(catIds) {
    const box = $("print");
    box.textContent = "";
    box.dir = dirOf(state.me);
    catIds.filter(id => printItems(id).length).forEach(id => box.appendChild(printPage(id)));
  }
  const ALL_PRINT = CATS.map(c => c.id).filter(id => id !== "fav");
  function doPrint(catIds) {
    buildPrint(catIds);
    $("printdlg").close();
    window.print();
  }

  /* ---------- wiring ---------- */
  function applyTheme() {
    if (state.theme === "auto") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.setAttribute("data-size", String(state.size));
  }
  function applyLang() {
    document.documentElement.lang = state.me;
    document.documentElement.dir = dirOf(state.me);
    document.querySelectorAll("[data-ui]").forEach(n => { n.textContent = ui(n.dataset.ui); });
    document.querySelectorAll("[data-ui-label]").forEach(n => {
      n.setAttribute("aria-label", ui(n.dataset.uiLabel));
      n.title = ui(n.dataset.uiLabel);
    });
    $("cats").setAttribute("aria-label", ui("words"));
    $("strip").setAttribute("aria-label", ui("add"));
    $("show").setAttribute("aria-label", ui("show"));
    $("sel-me").value = state.me;
    $("sel-them").value = state.them;
    renderSettings();
    renderCats();
    renderMain();
    renderStrip();
  }

  /* ---------- install on the phone, from the web address ---------- */
  let installEvt = null;
  const installed = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  function showInstall() {
    const web = /^https?:$/.test(location.protocol);
    $("install-bar").hidden = !web || installed() || state.noInstall || !(installEvt || isIos);
    $("about-install").hidden = !web || installed();
    $("about-apk").hidden = isIos;   // the Android download means nothing on an iPhone
  }
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; showInstall(); });
  window.addEventListener("appinstalled", () => { installEvt = null; state.noInstall = true; save(); showInstall(); });

  function paintListen() { $("btn-listen").setAttribute("aria-pressed", state.listen ? "true" : "false"); }

  function init() {
    load();
    applyTheme();
    document.querySelectorAll("[data-ic]").forEach(n => { n.innerHTML = icon(n.dataset.ic); });
    $("btn-theme").innerHTML = icon("_theme");
    $("btn-about").innerHTML = icon("_info");
    $("btn-print").innerHTML = icon("_print");
    $("print-close").innerHTML = icon("_close");
    $("btn-swap").innerHTML = icon("_swap");
    $("d-close").innerHTML = icon("_close");
    $("about-close").innerHTML = icon("_close");
    $("install-x").innerHTML = icon("_close");
    $("btn-listen").innerHTML = icon("_ear");

    ["sel-me", "sel-them"].forEach(id => {
      const sel = $(id);
      LANGS.forEach(l => {
        const o = document.createElement("option");
        o.value = l.code; o.textContent = l.name; o.lang = l.code;
        sel.appendChild(o);
      });
    });
    $("sel-me").addEventListener("change", e => { state.me = e.target.value; save(); applyLang(); });
    $("sel-them").addEventListener("change", e => { state.them = e.target.value; save(); applyLang(); });
    $("btn-swap").addEventListener("click", () => {
      const a = state.me; state.me = state.them; state.them = a; save(); applyLang();
    });
    $("btn-theme").addEventListener("click", () => {
      const dark = state.theme === "dark" || (state.theme === "auto" && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
      state.theme = dark ? "light" : "dark";
      save(); applyTheme();
    });
    if (typeof DONATE_URL === "string" && /^https:\/\//.test(DONATE_URL)) {
      $("about-donate").href = DONATE_URL;
      $("about-support").hidden = false;
    }
    $("btn-about").addEventListener("click", () => $("about").showModal());
    $("about-close").addEventListener("click", () => { hush(); $("about").close(); });
    $("btn-listen").addEventListener("click", () => {
      state.listen = !state.listen; save(); paintListen();
      tell(ui(state.listen ? "listenOn" : "listenOff"));
    });
    $("about-listen").addEventListener("click", () => {
      const parts = [];
      $("about").querySelectorAll("p[data-ui], [data-ui]:not(button span)").forEach(n => {
        if (n.closest("[hidden]") || n.closest("button") || n.closest("a")) return;
        if (!parts.includes(n.textContent)) parts.push(n.textContent);
      });
      tell(parts.join(" "));
    });
    $("install-btn").addEventListener("click", () => {
      if (installEvt) { installEvt.prompt(); installEvt = null; showInstall(); return; }
      $("about").showModal();                      // iPhone has no install prompt: show the steps
      $("about-install").scrollIntoView({ block: "center" });
    });
    $("install-x").addEventListener("click", () => { state.noInstall = true; save(); showInstall(); });
    $("btn-print").addEventListener("click", () => $("printdlg").showModal());
    $("print-close").addEventListener("click", () => $("printdlg").close());
    $("print-this").addEventListener("click", () => doPrint(printItems(state.cat).length ? [state.cat] : ALL_PRINT));
    $("print-all").addEventListener("click", () => doPrint(ALL_PRINT));

    $("d-close").addEventListener("click", () => $("detail").close());
    $("d-speak").addEventListener("click", () => {
      if (!cur) return;
      const ok = speak(itemSpeak(cur, state.them), state.them);
      $("d-note").hidden = ok;
      if (!ok) setText($("d-note"), ui("noVoice"), state.me);
    });
    $("d-show").addEventListener("click", () => { if (cur) showItems([cur]); });
    $("d-add").addEventListener("click", () => { if (cur) { addToMsg(cur); $("detail").close(); } });
    $("d-fav").addEventListener("click", () => {
      if (!cur || cur.t !== "p") return;
      const i = state.fav.indexOf(cur.k);
      if (i >= 0) state.fav.splice(i, 1); else state.fav.push(cur.k);
      save(); paintFav();
      if (state.cat === "fav") renderMain();
    });
    $("detail").addEventListener("close", hush);

    $("show-speak").addEventListener("click", () => {
      speak(shown.map(it => itemSpeak(it, state.them)).join(", "), state.them);
    });
    $("show-full").addEventListener("click", () => {
      try {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen().catch(() => {});
      } catch (e) { /* full screen not allowed here: the view already fills the window */ }
    });
    $("show-close").addEventListener("click", () => $("show").close());
    $("show").addEventListener("close", () => { hush(); leaveFullscreen(); });

    // tap outside a sheet closes it
    ["detail", "about", "printdlg"].forEach(id => {
      $(id).addEventListener("click", e => { if (e.target === $(id)) $(id).close(); });
    });

    $("strip-speak").addEventListener("click", () => {
      if (!speak(msg.map(it => itemSpeak(it, state.them)).join(", "), state.them)) showItems(msg);
    });
    $("strip-show").addEventListener("click", () => showItems(msg));
    $("strip-clear").addEventListener("click", () => { msg = []; renderStrip(); hush(); });

    applyLang();
    showInstall();
    paintListen();

    // index.html#print lays out every category for printing straight away
    if (location.hash === "#print") buildPrint(ALL_PRINT);

    // when served from a web address, keep a copy so the app opens with no signal
    if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register("sw.js")
        .then(() => navigator.serviceWorker.ready)
        .then(() => { document.documentElement.dataset.offline = "ready"; })
        .catch(() => {});
    }
  }

  init();
})();
