/* Point to Talk — pictograms, drawn by hand as inline SVG on a 64 x 64 grid.
   Style classes (see style.css):
     a / af  red line / red fill        b / bf  blue line / blue fill
     g / gf  green line / green fill    wf      yellow fill, ink outline
     f       ink fill                   d       dimmed          k  thick line */
"use strict";

const r1 = n => Math.round(n * 10) / 10;

/* stick figure: x centre, top, height */
function fig(x, t, s, cls) {
  const r = s * 0.13, hy = t + r, by = hy + r + 1, hip = t + s * 0.62, sh = by + s * 0.08, aw = s * 0.2;
  return `<g class="${cls || ""}"><circle cx="${x}" cy="${r1(hy)}" r="${r1(r)}"/>` +
    `<path d="M${x} ${r1(by)}V${r1(hip)}M${r1(x - aw)} ${r1(sh + s * 0.16)}L${x} ${r1(sh)}L${r1(x + aw)} ${r1(sh + s * 0.16)}` +
    `M${r1(x - aw * 0.8)} ${r1(t + s)}L${x} ${r1(hip)}L${r1(x + aw * 0.8)} ${r1(t + s)}"/></g>`;
}

/* red question mark centred near x,y */
function qm(x, y) {
  return `<path class="a k" d="M${x - 5} ${y - 6}a5 5 0 1 1 7.5 4.3c-2 1.4-2.5 2.7-2.5 5"/><circle class="af" cx="${x}" cy="${y + 10}" r="2.6"/>`;
}

/* clock face with hands */
function clockFace(cx, cy, r, h, m, cls) {
  const ma = (m / 60) * 2 * Math.PI, ha = ((h % 12) / 12) * 2 * Math.PI + ma / 12;
  const hx = cx + Math.sin(ha) * r * 0.5, hy = cy - Math.cos(ha) * r * 0.5;
  const mx = cx + Math.sin(ma) * r * 0.78, my = cy - Math.cos(ma) * r * 0.78;
  let ticks = "";
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * 2 * Math.PI, o = r * 0.9, n = r * (i % 3 === 0 ? 0.74 : 0.82);
    ticks += `M${r1(cx + Math.sin(a) * n)} ${r1(cy - Math.cos(a) * n)}L${r1(cx + Math.sin(a) * o)} ${r1(cy - Math.cos(a) * o)}`;
  }
  return `<circle cx="${cx}" cy="${cy}" r="${r}"/><path class="thin" d="${ticks}"/>` +
    `<path class="k ${cls || ""}" d="M${cx} ${cy}L${r1(hx)} ${r1(hy)}"/><path class="${cls || ""}" d="M${cx} ${cy}L${r1(mx)} ${r1(my)}"/><circle class="f" cx="${cx}" cy="${cy}" r="2"/>`;
}

function calendar(inner) {
  return `<rect x="8" y="12" width="48" height="46" rx="5"/><path d="M8 25h48M20 7v9M44 7v9"/>${inner}`;
}

function face(extra) { return `<circle cx="32" cy="32" r="24"/>${extra}`; }

function thermo(x, level, cls) {
  const top = 46 - level;
  return `<path d="M${x - 4} 10a4 4 0 0 1 8 0v27a9 9 0 1 1-8 0z"/><path class="${cls} k" d="M${x} ${top}V44"/><circle class="${cls}f" cx="${x}" cy="46" r="5"/>`;
}

const ICONS = {
  /* urgent */
  help: fig(32, 14, 46).replace(/M[\d.]+ [\d.]+L32 ([\d.]+)L[\d.]+ [\d.]+/, "M18 12L32 $1L46 12") +
    `<path class="a k" d="M8 16v14M56 16v14"/><circle class="af" cx="8" cy="38" r="2.6"/><circle class="af" cx="56" cy="38" r="2.6"/>`,
  pain: `<circle cx="30" cy="36" r="22"/><path d="M18 28l7 4-7 4M42 28l-7 4 7 4M20 48l4-4 4 4 4-4 4 4 4-4"/><path class="a k" d="M56 2l-7 10h8l-6 10"/>`,
  doctor: `<circle cx="32" cy="15" r="9"/><path d="M12 60v-9a13 13 0 0 1 13-13h14a13 13 0 0 1 13 13v9"/><path d="M24 38c0 9 16 9 16 0M32 45v6"/><circle cx="32" cy="54" r="3"/><path class="a k" d="M54 6v14M47 13h14"/>`,
  hospital: `<path d="M10 60V16h44v44z"/><path class="a k" d="M32 22v16M24 30h16"/><path d="M26 60V46h12v14M4 60h56"/>`,
  ambulance: `<path d="M4 20h34v28H4zM38 28h11l11 11v9H38z"/><path class="a k" d="M21 26v16M13 34h16"/><path class="bf" d="M17 20v-6h8v6z"/><path d="M44 34h6"/><circle class="wheel" cx="16" cy="50" r="6"/><circle class="wheel" cx="48" cy="50" r="6"/>`,
  police: `<path class="f" d="M18 18l14-10 14 10v4H18z"/><path class="bf" d="M29 13h6v5h-6z"/><circle cx="32" cy="29" r="8"/><path d="M12 60v-6a13 13 0 0 1 13-13h14a13 13 0 0 1 13 13v6"/><path class="bf" d="M36 46h9v5c0 4-4.500 6-4.500 6s-4.500-2-4.500-6z"/>`,
  lost: fig(20, 10, 48) + qm(46, 16) + `<path d="M36 50h22M41 45l-5 5 5 5M53 45l5 5-5 5"/>`,
  danger: `<path class="wf" d="M32 6l27 50H5z"/><path class="k" d="M32 24v16"/><circle class="f" cx="32" cy="48" r="2.800"/>`,
  fire: `<path class="af" d="M32 3c4 12 17 17 17 33a17 17 0 0 1-34 0c0-8 4-11 6-17 2 6 6 6 6 2 0-6 1-12 5-18z"/><path class="wf nos" d="M32 56a8.500 8.500 0 0 1-8.500-8.500c0-6 6-8 8.500-14 2.500 6 8.500 8 8.500 14a8.500 8.500 0 0 1-8.500 8.500z"/>`,

  /* health */
  hurts: `<circle cx="32" cy="11" r="7"/><path d="M16 60V36a12 12 0 0 1 12-12h8a12 12 0 0 1 12 12v24"/><circle class="af" cx="32" cy="42" r="4"/><circle class="a" cx="32" cy="42" r="10"/>`,
  medicine: `<path d="M9 35l17-17a10.600 10.600 0 0 1 15 15L24 50a10.600 10.600 0 0 1-15-15z"/><path class="af" d="M17.500 26.500L26 18a10.600 10.600 0 0 1 15 15l-8.500 8.500z"/><path d="M17.500 26.500l15 15"/><circle cx="50" cy="50" r="9"/><path d="M44 50h12"/>`,
  allergy: `<circle cx="27" cy="37" r="21"/><path d="M19 31h4M31 31h4M20 48c4-4 10-4 14 0"/><circle class="af" cx="14" cy="40" r="2.200"/><circle class="af" cx="19" cy="44" r="2.200"/><circle class="af" cx="40" cy="40" r="2.200"/><circle class="af" cx="35" cy="44" r="2.200"/><circle class="af" cx="27" cy="22" r="2.200"/><circle class="af" cx="21" cy="24" r="2.200"/><circle class="af" cx="33" cy="24" r="2.200"/><circle class="a" cx="52" cy="13" r="9"/><path class="a" d="M46 7l12 12"/><circle class="f" cx="52" cy="13" r="3"/>`,
  fever: thermo(20, 28, "a") + `<circle cx="44" cy="34" r="15"/><path d="M38 31h3M47 31h3M38 42c4-3 8-3 12 0"/><path class="b" d="M58 12c2 3 3 4 3 6a3 3 0 0 1-6 0c0-2 1-3 3-6z"/>`,
  sick: face(`<path d="M20 26h8M36 26h8M20 44c3-4 6 4 12 0s9 4 12 0"/>`) + `<path class="bf" d="M56 2c3 4 5 7 5 9.500a5 5 0 0 1-10 0c0-2.500 2-5.500 5-9.500z"/>`,
  breathe: `<path d="M32 6v20"/><path d="M32 26c-3 0-5-8-11-8-7 0-13 14-13 28 0 6 4 8 8 6l11-5c3-2 5-4 5-8z"/><path d="M32 26c3 0 5-8 11-8 7 0 13 14 13 28 0 6-4 8-8 6l-11-5c-3-2-5-4-5-8z"/><path class="a k" d="M8 8l48 52"/>`,
  bleeding: `<path d="M2 10h60M2 30h60"/><path class="a k" d="M24 15l16 10"/><path class="af" d="M32 34c5 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15z"/><circle class="af" cx="16" cy="42" r="3"/><circle class="af" cx="48" cy="42" r="3"/>`,
  pregnant: `<circle cx="26" cy="11" r="7"/><path d="M22 22c-4 6-4 14-1 20v18h13V48c9 0 14-5 14-12s-6-11-13-10l-3-4z"/><path class="af" d="M38 41s-6-3.500-6-7.500a3.200 3.200 0 0 1 6-1.500 3.200 3.200 0 0 1 6 1.500c0 4-6 7.500-6 7.500z"/>`,
  diabetes: `<rect x="6" y="22" width="28" height="38" rx="5"/><rect x="11" y="28" width="18" height="12"/><path d="M20 22V8M14 48h12"/><path class="af" d="M49 12c6 8 9 12 9 17a9 9 0 0 1-18 0c0-5 3-9 9-17z"/><path d="M42 48h14M42 56h14M42 48v8M49 48v8M56 48v8"/>`,

  /* basics */
  water: `<path class="bf" d="M17.500 26h29l-3 32h-23z"/><path d="M14 8h36l-5 50H19z"/><path class="bf" d="M32 12c2.500 3.500 4 5.500 4 7.500a4 4 0 0 1-8 0c0-2 1.500-4 4-7.500z"/>`,
  food: `<circle cx="34" cy="34" r="17"/><circle cx="34" cy="34" r="9"/><path d="M5 8v12a4 4 0 0 0 8 0V8M9 8v50"/><path d="M59 58V8c-5 4-6 12-6 22h6"/>`,
  toilet: `<rect x="10" y="6" width="14" height="26" rx="3"/><path d="M24 30h32c0 12-8 18-18 18H28z"/><path d="M30 48v10h16V48M20 30h38"/>`,
  sleep: `<path d="M4 26v32M4 46h56v12M60 46v-6a6 6 0 0 0-6-6H26v12"/><circle cx="15" cy="38" r="6"/><path class="wf" d="M52 4a10 10 0 1 0 8 14 8 8 0 0 1-8-14z"/>`,
  cold: `<path class="b k" d="M22 8v44M3 19l38 22M3 41l38-22"/><path class="b" d="M16 10l6 6 6-6M16 50l6-6 6 6M3 27l8-3-2-8M41 33l-8 3 2 8M3 33l8 3-2 8M41 27l-8-3 2-8"/>` + thermo(54, 4, "b"),
  hot: `<circle class="wf" cx="22" cy="28" r="10"/><path d="M22 6v6M22 44v6M0 28h6M38 28h4M6.500 12.500l4 4M33.500 39.500l4 4M6.500 43.500l4-4M33.500 16.500l4-4"/>` + thermo(54, 30, "a"),
  shower: `<path d="M10 60V16a9 9 0 0 1 18 0v4M16 20h24l5 9H11z"/><path class="b k" d="M18 36v6M28 36v6M38 36v6M18 50v6M28 50v6M38 50v6"/>`,
  clothes: `<path d="M22 6L4 16l7 14 9-5v33h24V25l9 5 7-14L42 6c-2 6-18 6-20 0z"/>`,
  money: `<rect x="2" y="14" width="50" height="30" rx="3"/><circle cx="27" cy="29" r="8"/><path d="M9 21h4M41 37h4"/><circle class="wf" cx="50" cy="48" r="11"/><path d="M50 43v10"/>`,
  home: `<path d="M4 32L32 6l28 26M12 26v32h40V26"/><path d="M26 58V40h12v18"/>`,

  /* getting around */
  where: `<path d="M32 60S12 40 12 24a20 20 0 0 1 40 0c0 16-20 36-20 36z"/>` + qm(32, 21),
  bus: `<rect x="4" y="8" width="56" height="42" rx="7"/><path d="M4 30h56M22 8v22M42 8v22M10 40h6M48 40h6"/><circle class="wheel" cx="17" cy="52" r="6"/><circle class="wheel" cx="47" cy="52" r="6"/>`,
  train: `<rect x="10" y="4" width="44" height="44" rx="8"/><rect x="17" y="11" width="30" height="15" rx="2"/><circle class="wf" cx="20" cy="38" r="3.500"/><circle class="wf" cx="44" cy="38" r="3.500"/><path d="M19 48l-9 12M45 48l9 12M14 56h36"/>`,
  taxi: `<path d="M3 46v-9l8-4 9-13h24l9 13 8 4v9z"/><path d="M19 33l6-9h14l6 9z"/><rect class="wf" x="25" y="8" width="14" height="9" rx="2"/><circle class="wheel" cx="17" cy="48" r="6.500"/><circle class="wheel" cx="47" cy="48" r="6.500"/>`,
  ticket: `<path d="M4 16h56v10a6 6 0 0 0 0 12v10H4V38a6 6 0 0 0 0-12z"/><path stroke-dasharray="3 5" d="M42 18v28"/><path d="M14 26h18M14 34h18M14 42h10"/>`,
  address: `<rect x="3" y="12" width="58" height="40" rx="5"/><path d="M9 34l10-9 10 9v11H9z"/><path d="M37 24h18M37 33h18M37 42h12"/>`,
  phone: `<rect x="18" y="3" width="28" height="58" rx="6"/><path d="M27 10h10"/><circle class="f" cx="32" cy="53" r="2.500"/>`,
  charge: `<rect x="18" y="3" width="28" height="58" rx="6"/><path class="wf" d="M35 13L24 34h8l-3 17 12-21h-8z"/>`,
  internet: `<path class="k" d="M6 26a37 37 0 0 1 52 0M15 36a24 24 0 0 1 34 0M24 46a11.500 11.500 0 0 1 16 0"/><circle class="f" cx="32" cy="55" r="4"/>`,
  passport: `<rect x="12" y="4" width="40" height="56" rx="5"/><circle cx="32" cy="26" r="11"/><path class="thin" d="M21 26h22M32 15c-6 6-6 16 0 22M32 15c6 6 6 16 0 22"/><path d="M22 49h20"/>`,

  /* people and feelings */
  yes: `<circle class="g" cx="32" cy="32" r="27"/><path class="g k" d="M17 33l10 11 21-24"/>`,
  no: `<circle class="a" cx="32" cy="32" r="27"/><path class="a k" d="M20 20l24 24M44 20L20 44"/>`,
  please: `<path d="M31 6c-3 0-4.500 2-4.500 5v18l-8 10c-2 3-2 6 0 9l7 9h6.500z"/><path d="M33 6c3 0 4.500 2 4.500 5v18l8 10c2 3 2 6 0 9l-7 9H33z"/><path d="M20 62h24"/>`,
  thanks: `<path class="af" d="M32 40S13 28 13 16a9.500 9.500 0 0 1 19-3 9.500 9.500 0 0 1 19 3c0 12-19 24-19 24z"/><path d="M6 52c8 8 44 8 52 0M6 52l-3-6M58 52l3-6"/>`,
  hello: `<path d="M22 38V19a4 4 0 0 1 8 0v11M30 30V13a4 4 0 0 1 8 0v17M38 30V17a4 4 0 0 1 8 0v20l4-6a4 4 0 0 1 7 4l-7 15c-3 7-9 10-16 10-8 0-12-6-12-14V38"/><path d="M12 8a16 16 0 0 0-4 14M6 2a24 24 0 0 0-5 16"/>`,
  sorry: `<circle cx="46" cy="20" r="7"/><path d="M39 25L22 34v26M30 30l3 14M22 46h10"/><path class="b" d="M56 34c2 3 3 4 3 6a3 3 0 0 1-6 0c0-2 1-3 3-6z"/>`,
  family: fig(13, 6, 54) + fig(51, 6, 54) + fig(32, 32, 28),
  child: fig(20, 4, 56, "d") + fig(44, 26, 34),
  interpreter: `<path d="M3 6h32v22H19l-9 8v-8H3z"/><path d="M29 34h32v22h-7v8l-9-8H29z"/><path class="a" d="M10 17c3-5 6 5 9 0s6 5 9 0"/><path class="b" d="M37 41v8M43 41v8M49 41v8M35 45h20"/>`,
  afraid: face(`<circle cx="23" cy="27" r="5"/><circle cx="41" cy="27" r="5"/><circle class="f" cx="23" cy="27" r="1.500"/><circle class="f" cx="41" cy="27" r="1.500"/><ellipse cx="32" cy="45" rx="6" ry="7"/><path d="M16 17l8-3M48 17l-8-3"/>`),
  sad: face(`<path d="M20 26h6M38 26h6M21 47a13 13 0 0 1 22 0"/><path class="bf" d="M22 31c2.500 3.500 4 5.500 4 7.500a4 4 0 0 1-8 0c0-2 1.500-4 4-7.500z"/>`),
  fine: face(`<circle class="f" cx="23" cy="26" r="2.800"/><circle class="f" cx="41" cy="26" r="2.800"/><path class="g k" d="M19 38a14 14 0 0 0 26 0"/>`),
  nounderstand: `<circle cx="24" cy="40" r="20"/><path d="M15 36h5M28 36h5M17 50h14"/>` + qm(48, 12) + `<g transform="translate(12 22) scale(.7)">${qm(60, 20)}</g>`,
  slowly: `<path d="M4 56h44c8 0 10-7 10-15v-8"/><path d="M58 33l4-9M56 33l-3-9"/><circle cx="28" cy="38" r="17"/><path d="M28 38a4 4 0 1 1 4 4 8 8 0 1 1-8-8 12 12 0 0 1 12 12"/>`,
  wait: `<path d="M16 6h32M16 58h32M20 6c0 14 12 16 12 26S20 44 20 58M44 6c0 14-12 16-12 26s12 12 12 26"/><path class="wf nos" d="M24 54c1-6 5-8 8-12 3 4 7 6 8 12zM27 19h10c-1 3-3 5-5 7-2-2-4-4-5-7z"/>`,

  /* words */
  need: fig(16, 8, 50) + `<path class="a k" d="M60 32H34M43 23l-9 9 9 9"/>`,
  have: fig(16, 8, 50) + `<rect x="34" y="24" width="26" height="24" rx="3"/><path class="g k" d="M40 37l5 5 9-11"/>`,
  nothave: fig(16, 8, 50) + `<rect x="34" y="24" width="26" height="24" rx="3" stroke-dasharray="4 5"/><path class="a k" d="M40 29l14 14M54 29L40 43"/>`,
  when: clockFace(28, 36, 23, 4, 0) + qm(54, 10),
  howmuch: `<ellipse cx="24" cy="28" rx="18" ry="7"/><path d="M6 28v10c0 4 8 7 18 7s18-3 18-7V28M6 38v10c0 4 8 7 18 7s18-3 18-7V38"/>` + qm(52, 12),
  little: `<rect class="f" x="8" y="42" width="18" height="16" rx="2"/><rect class="d" x="36" y="8" width="18" height="50" rx="2"/>`,
  lot: `<rect class="d" x="8" y="42" width="18" height="16" rx="2"/><rect class="f" x="36" y="8" width="18" height="50" rx="2"/>`,
  now: clockFace(32, 30, 22, 12, 0, "a") + `<path class="a k" d="M32 64v-8M27 59l5-5 5 5"/>`,

  /* added */
  vomit: `<circle cx="32" cy="24" r="20"/><path d="M21 18l6 4-6 4M43 18l-6 4 6 4"/><ellipse cx="32" cy="35" rx="6" ry="5"/><path class="g k" d="M32 42v14M22 60h20"/>`,
  diarrhea: `<rect x="6" y="6" width="14" height="26" rx="3"/><path d="M20 30h32c0 12-8 18-18 18H24z"/><path d="M26 48v10h16V48M16 30h38"/><path class="a k" d="M56 2l-7 9h8l-6 9"/>`,
  cough: `<circle cx="22" cy="32" r="18"/><path d="M12 26h6M24 26h6"/><ellipse cx="30" cy="40" rx="5" ry="4"/><path class="a k" d="M46 40h14M44 30l13-7M44 50l13 7"/>`,
  dizzy: `<circle cx="32" cy="40" r="20"/><path d="M21 33l7 7M28 33l-7 7M36 33l7 7M43 33l-7 7M24 52c3-3 5 3 8 0s5 3 8 0"/><path class="a" d="M12 12c8-9 32-9 40 0M19 6l-7 6 9 3"/>`,
  injury: `<g transform="rotate(-32 32 32)"><rect x="4" y="21" width="56" height="22" rx="11"/><rect class="wf" x="23" y="21" width="18" height="22"/><circle class="f" cx="12" cy="28" r="1.500"/><circle class="f" cx="12" cy="36" r="1.500"/><circle class="f" cx="52" cy="28" r="1.500"/><circle class="f" cx="52" cy="36" r="1.500"/></g><path class="af" d="M52 42c3.500 5 5 7 5 10a5 5 0 0 1-10 0c0-3 1.500-5 5-10z"/>`,
  heart: `<path class="af" d="M32 56S7 40 7 23a12.500 12.500 0 0 1 25-4 12.500 12.500 0 0 1 25 4c0 17-25 33-25 33z"/><path class="k" d="M2 34h15l5-10 7 20 6-15 4 5h23"/>`,
  pharmacy: `<path class="gf" d="M22 6h18v16h16v18H40v16H22V40H6V22h16z"/><circle class="wf" cx="50" cy="50" r="10"/><path d="M43 50h14"/>`,
  baby: `<circle cx="32" cy="34" r="22"/><path d="M32 12c-5-7 5-11 7-4"/><circle class="f" cx="23" cy="30" r="2.600"/><circle class="f" cx="41" cy="30" r="2.600"/><circle class="af" cx="32" cy="43" r="5"/><circle class="a" cx="32" cy="43" r="8.500"/>`,
  milk: `<rect x="20" y="24" width="24" height="36" rx="6"/><path d="M23 24v-7h18v7M27 17c0-11 10-11 10 0"/><path class="thin" d="M20 36h8M20 44h8M20 52h8"/>`,
  diaper: `<path d="M5 16h54v10c0 17-12 28-27 28S5 43 5 26z"/><path d="M5 25h11M59 25H48M15 30c2 12 8 18 17 21M49 30c-2 12-8 18-17 21"/>`,
  blanket: `<path d="M8 20h48v34H8z"/><path d="M8 32h48M8 43h48"/><path d="M14 20v-6h36v6"/><path class="thin" d="M16 54v5M26 54v5M36 54v5M46 54v5"/>`,
  shelter: `<path d="M4 30L32 6l28 24M10 26v34h44V26"/><path d="M18 54V40M18 49h28v5M46 49v-3a3 3 0 0 0-3-3H30v6"/><circle cx="24" cy="45" r="3"/>`,
  airport: `<path class="f" d="M30 4c1.500-2 2.500-2 4 0l2 21 23 13v6l-23-6-1 13 7 5v4l-10-3-10 3v-4l7-5-1-13-23 6v-6l23-13z"/>`,
  hotel: `<path d="M10 60V10h34v50M4 60h56"/><path d="M18 20h6M30 20h6M18 30h6M30 30h6M18 40h6M30 40h6M23 60V50h8v10"/><path class="wf" d="M54 6a8 8 0 1 0 6 11 6 6 0 0 1-6-11z"/>`,
  embassy: `<path d="M32 16V3"/><path class="af" d="M32 3h14v8H32z"/><path d="M6 28L32 16l26 12zM13 28v22M26 28v22M38 28v22M51 28v22M6 50h52M2 59h60"/>`,
  mother: `<circle cx="22" cy="12" r="7"/><path d="M22 20L10 46h24zM22 25l-11 10M22 25l11 10M17 46v14M27 46v14"/>` + fig(48, 30, 30),
  father: fig(22, 5, 55) + fig(48, 30, 30),
  what: `<path d="M6 8h52v36H30l-12 12V44H6z"/><g transform="translate(-16 -8) scale(1.5)">${qm(32, 20)}</g>`,

  /* interface */
  _search: `<circle cx="27" cy="27" r="19"/><path class="k" d="M41 41l17 17"/>`,
  _pencil: `<path d="M8 56l4-16L44 8l12 12-32 32zM38 14l12 12M12 40l12 12"/>`,
  _numbers: `<text class="num" x="32" y="44" text-anchor="middle" font-size="30">123</text>`,
  _clock: clockFace(32, 32, 26, 10, 10),
  _star: `<path d="M32 5l8 18 20 2-15 13 5 20-18-11-18 11 5-20L4 25l20-2z"/>`,
  _starOn: `<path class="wf" d="M32 5l8 18 20 2-15 13 5 20-18-11-18 11 5-20L4 25l20-2z"/>`,
  _speak: `<path class="f" d="M6 24h12l14-12v40L18 40H6z"/><path d="M40 22a14 14 0 0 1 0 20M47 13a26 26 0 0 1 0 38"/>`,
  _mute: `<path class="f" d="M6 24h12l14-12v40L18 40H6z"/><path d="M42 24l16 16M58 24L42 40"/>`,
  _ear: `<path d="M18 38c-3-5-4-10-4-15a18 18 0 0 1 36 0c0 9-6 12-10 17-3 4-2 14-11 14-5 0-8-3-9-7"/><path d="M24 25a8 8 0 0 1 16 0c0 4-4 6-5 10"/>`,
  _plus: `<path class="k" d="M32 12v40M12 32h40"/>`,
  _expand: `<path class="k" d="M8 24V8h16M40 8h16v16M56 40v16H40M24 56H8V40"/>`,
  _close: `<path class="k" d="M12 12l40 40M52 12L12 52"/>`,
  _swap: `<path d="M8 22h46M44 12l10 10-10 10M56 42H10M20 32L10 42l10 10"/>`,
  _theme: `<circle cx="32" cy="32" r="14"/><path class="f" d="M32 18a14 14 0 0 1 0 28z"/><path d="M32 4v6M32 54v6M4 32h6M54 32h6M12 12l4 4M48 48l4 4M12 52l4-4M48 16l4-4"/>`,
  _info: `<circle cx="32" cy="32" r="26"/><path class="k" d="M32 30v16"/><circle class="f" cx="32" cy="19" r="3.200"/>`,
  _back: `<path d="M22 12h34a4 4 0 0 1 4 4v32a4 4 0 0 1-4 4H22L4 32z"/><path d="M30 24l16 16M46 24L30 40"/>`,
  _trash: `<path d="M8 16h48M24 16V8h16v8M14 16l3 42h30l3-42M26 26v22M38 26v22"/>`,
  _print: `<path d="M16 22V6h32v16M16 46H6V22h52v24H48"/><path d="M16 36h32v22H16z"/><path class="thin" d="M23 44h18M23 51h12"/>`,
  _minus: `<path class="k" d="M12 32h40"/>`
};

function svg(inner, cls) {
  return `<svg class="pic ${cls || ""}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${inner}</svg>`;
}
function icon(key, cls) { return svg(ICONS[key] || "", cls); }

/* number: numeral, plus counting dots up to ten */
function numberIcon(v) {
  const s = String(v);
  if (v >= 1 && v <= 10) {
    let dots = "";
    for (let i = 0; i < v; i++) {
      const row = Math.floor(i / 5), inRow = Math.min(5, v - row * 5), col = i % 5;
      dots += `<circle class="f" cx="${32 - (inRow - 1) * 5.5 + col * 11}" cy="${44 + row * 11}" r="4"/>`;
    }
    return `<text class="num" x="32" y="32" text-anchor="middle" font-size="34">${s}</text>${dots}`;
  }
  const size = s.length <= 2 ? 46 : s.length === 3 ? 34 : Math.max(12, Math.floor(108 / s.length));
  return `<text class="num" x="32" y="${32 + size * 0.36}" text-anchor="middle" font-size="${size}">${s}</text>`;
}

/* pain scale face, 0 (none) to 10 (worst) */
function painIcon(v) {
  const cls = v <= 3 ? "g" : v >= 7 ? "a" : "";
  const bend = (5 - v) * 2.2;
  let extra = "";
  if (v >= 6) extra += `<path d="M16 19l10 5M48 19l-10 5"/>`;
  if (v >= 9) extra += `<path class="bf" d="M19 33c2.500 3.500 4 5.500 4 7.500a4 4 0 0 1-8 0c0-2 1.500-4 4-7.500z"/>`;
  return `<circle class="${cls}" cx="32" cy="32" r="26"/><circle class="f" cx="23" cy="28" r="2.800"/><circle class="f" cx="41" cy="28" r="2.800"/>` +
    `<path class="${cls} k" d="M20 45Q32 ${r1(45 + bend)} 44 45"/>${extra}`;
}

function clockIcon(h, m) { return clockFace(32, 32, 27, h, m, "a"); }

function dayIcon(offset) {
  const arrow = offset < 0 ? `<path class="a k" d="M44 42H20M28 34l-8 8 8 8"/>`
    : offset > 0 ? `<path class="a k" d="M20 42h24M36 34l8 8-8 8"/>`
    : `<circle class="af" cx="32" cy="42" r="8"/>`;
  return calendar(arrow);
}

function weekdayIcon(d) {
  let cells = "";
  for (let i = 0; i < 7; i++) {
    cells += `<rect class="${i === d ? "af" : "d"}" x="${11.5 + i * 6}" y="${i === d ? 31 : 37}" width="4.500" height="${i === d ? 22 : 10}" rx="1.500"/>`;
  }
  return calendar(cells);
}

function dateIcon(day) {
  return calendar(`<text class="num" x="32" y="52" text-anchor="middle" font-size="24">${day}</text>`);
}

/* ---------- body map ---------- */
const BODY_FRONT = [
  ["head", `<ellipse cx="100" cy="42" rx="31" ry="37"/>`],
  ["ear", `<ellipse cx="66" cy="44" rx="8" ry="12"/>`],
  ["ear", `<ellipse cx="134" cy="44" rx="8" ry="12"/>`],
  ["eye", `<circle cx="87" cy="35" r="8.500"/>`],
  ["eye", `<circle cx="113" cy="35" r="8.500"/>`],
  ["tooth", `<ellipse cx="100" cy="62" rx="14" ry="7"/>`],
  ["throat", `<rect x="85" y="80" width="30" height="19" rx="6"/>`],
  ["chest", `<rect x="60" y="100" width="80" height="58" rx="16"/>`],
  ["stomach", `<rect x="63" y="160" width="74" height="58" rx="14"/>`],
  ["arm", `<rect x="30" y="102" width="26" height="108" rx="13"/>`],
  ["arm", `<rect x="144" y="102" width="26" height="108" rx="13"/>`],
  ["hand", `<ellipse cx="42" cy="228" rx="15" ry="17"/>`],
  ["hand", `<ellipse cx="158" cy="228" rx="15" ry="17"/>`],
  ["leg", `<rect x="63" y="221" width="35" height="76" rx="15"/>`],
  ["leg", `<rect x="102" y="221" width="35" height="76" rx="15"/>`],
  ["knee", `<ellipse cx="80.500" cy="308" rx="17" ry="14"/>`],
  ["knee", `<ellipse cx="119.500" cy="308" rx="17" ry="14"/>`],
  ["leg", `<rect x="66" y="323" width="29" height="64" rx="12"/>`],
  ["leg", `<rect x="105" y="323" width="29" height="64" rx="12"/>`],
  ["foot", `<ellipse cx="76" cy="400" rx="21" ry="11"/>`],
  ["foot", `<ellipse cx="124" cy="400" rx="21" ry="11"/>`]
];
const BODY_BACK = [
  ["head", `<ellipse cx="100" cy="42" rx="31" ry="37"/>`],
  ["neck", `<rect x="85" y="80" width="30" height="19" rx="6"/>`],
  ["back", `<rect x="60" y="100" width="80" height="118" rx="16"/>`],
  ["arm", `<rect x="30" y="102" width="26" height="108" rx="13"/>`],
  ["arm", `<rect x="144" y="102" width="26" height="108" rx="13"/>`],
  ["hand", `<ellipse cx="42" cy="228" rx="15" ry="17"/>`],
  ["hand", `<ellipse cx="158" cy="228" rx="15" ry="17"/>`],
  ["leg", `<rect x="63" y="221" width="35" height="76" rx="15"/>`],
  ["leg", `<rect x="102" y="221" width="35" height="76" rx="15"/>`],
  ["knee", `<ellipse cx="80.500" cy="308" rx="17" ry="14"/>`],
  ["knee", `<ellipse cx="119.500" cy="308" rx="17" ry="14"/>`],
  ["leg", `<rect x="66" y="323" width="29" height="64" rx="12"/>`],
  ["leg", `<rect x="105" y="323" width="29" height="64" rx="12"/>`],
  ["foot", `<ellipse cx="76" cy="400" rx="21" ry="11"/>`],
  ["foot", `<ellipse cx="124" cy="400" rx="21" ry="11"/>`]
];

/* side: "front" | "back"; sel: selected part key or null */
function bodySvg(side, sel, cls) {
  const shapes = side === "back" ? BODY_BACK : BODY_FRONT;
  let out = "";
  for (const [part, shape] of shapes) {
    out += shape.replace("/>", ` class="bp${part === sel ? " sel" : ""}" data-part="${part}"/>`);
  }
  if (side === "back") out += `<path class="spine" d="M100 104v108"/>`;
  return `<svg class="bodyfig ${cls || ""}" viewBox="0 0 200 416" aria-hidden="true" focusable="false">${out}</svg>`;
}

/* which figure shows a part best */
function bodySide(part) { return part === "back" || part === "neck" ? "back" : "front"; }
