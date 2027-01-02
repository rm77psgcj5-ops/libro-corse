/* personaggi.js — PROVA stile fumetto "Albo d'epoca" (palette B)
 *
 *   drawBikerF(ctx,x,y,s,t,variante)   Il Ciotto, il motociclista della banda
 *   drawGigioF(ctx,x,y,s,t)            Gigio, il primo boss
 *
 * (x,y) = punto a terra tra i piedi.  s = scala: a s=1 il personaggio e' alto circa 110 px
 * (testa+cappello/ciuffo compresi), largo circa 80.  t = secondi (respiro; t=0 = posa ferma).
 * variante = 0 all'indietro con basette, 1 ciuffo alto, 2 bandana.
 *
 * Solo canvas 2D: niente immagini, niente librerie, niente shadowBlur, niente filtri, niente
 * sfumature. I tracciati sono Path2D creati una volta sola e tenuti in cache: a ogni fotogramma
 * si fanno solo fill/stroke (niente clip). Sotto certe grandezze i dettagli fini vengono saltati:
 * in campo (s < 0.58) sono circa 60 chiamate a personaggio, in grande circa 120.
 *
 * Regole di stile comuni (lo stesso "kit" per buoni e cattivi):
 *   - contorno seppia #2a1a12 di spessore uniforme (linee interne = 55% del contorno);
 *   - colori piatti; ombra = una sola tinta piu' scura a campitura piena, sempre a destra
 *     (la luce viene da in alto a sinistra);
 *   - stessa costruzione: testa = 40% dell'altezza; orecchie, naso e pugno dal kit; scarpe con la stessa sagoma.
 *   - codice colore: la banda porta petrolio + senape, i boss antracite + pomodoro.
 */
(function (root) {
  'use strict';
  var INK = '#2a1a12', CARTA = '#fcf6e6', PAGLIA = '#ecd7a6', SENAPE = '#f3a01b', SENAPE2 = '#c9790c',
      POMO = '#cc3018', POMO2 = '#98210f', PETR = '#0f7378', PETR2 = '#0a5458', PETR3 = '#58aaa6',
      PELLE = '#f2b98a', PELLE2 = '#d9925f', BARBA = '#e0a273',
      CUOIO = '#352a27', CUOIO2 = '#1f1715', CUOIO3 = '#5e4f48',      // giubbotto: base, ombra, lucido
      CAST = '#4e2f1f', CAST2 = '#83522f', CAST0 = '#38201a', STIV = '#5b3b27',                            // capelli castano scuro + riflesso
      ANTR = '#6a5b55', ANTR2 = '#493c38', ANTR3 = '#857469',         // gessato: base, ombra, revers
      GUANTO = '#6b4529', GESSO = '#e2cfa4', BRIZZ = '#4b3d37', GRIGIO = '#cbb994', SCARPA = '#3b271c';
  var TAU = Math.PI * 2, cache = {};
  function P(d) { return cache[d] || (cache[d] = new Path2D(d)); }
  function F(c, d, f) { c.fillStyle = f; c.fill(P(d)); }
  function S(c, d, w) { c.lineWidth = w; c.stroke(P(d)); }
  function FS(c, d, f, w) { var p = P(d); c.fillStyle = f; c.fill(p); c.lineWidth = w; c.stroke(p); }
  function dot(c, x, y, r, f, w) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = f; c.fill(); if (w) { c.lineWidth = w; c.stroke(); } }
  function mirror(c, fn) { fn(1); c.save(); c.scale(-1, 1); fn(-1); c.restore(); }
  // spessore del contorno in unita' locali: costante in grande, ingrossato in piccolo per restare leggibile
  function contorno(s) { return 2.1 * Math.max(1, Math.min(2, .8 / s)); }

  /* ---------------- KIT COMUNE ---------------- */
  var EAR = 'M18.6 -82.2C23.4 -83.4 25.2 -79.8 24.7 -76.2C24.2 -72.6 21.6 -71 18.6 -72.2Z',
      EARIN = 'M20.6 -79.6C22.5 -79.7 22.7 -77.2 21.4 -75.2',
      NOSE = 'M-1.8 -4.6C-3.9 -1.6 -4.8 2.3 -1.5 3.2C1.4 4 3.8 2.6 3.3 .2',
      NOSESH = 'M-3.4 2.3C-1.4 5 2.6 4.8 3.5 1.4C2.3 3.3 -1.3 3.8 -3.4 2.3Z',
      FIST = 'M-4.6 -4.2C-4.8 -5.4 -3 -5.6 0 -5.6C3 -5.6 4.8 -5.4 4.6 -4.2L5.3 1.2C5.6 3.9 3.8 5.3 0 5.3C-3.8 5.3 -5.6 3.9 -5.3 1.2Z',
      FISTSH = 'M2.2 -5.5C4 -5.5 4.8 -5.2 4.6 -4.2L5.3 1.2C5.6 3.9 3.8 5.3 0 5.3C2.6 3.6 3 -1.5 2.2 -5.5Z',
      FINGERS = 'M-2.7 1.7L-2.7 4.7M0 2.1L0 5.1M2.7 1.7L2.7 4.7',
      THUMB = 'M3.7 -3.7C6.3 -4.2 7.9 -1.9 7.3 .8C6.9 2.6 5 2.7 4.6 1.2C4.3 -.3 4.1 -2 3.7 -3.7Z',
      GLOVE = 'M-4.6 -4.2C-4.8 -5.4 -3 -5.6 0 -5.6C3 -5.6 4.8 -5.4 4.6 -4.2L5.25 .9L-5.25 .9Z';
  // base + (ombra piatta) + un solo contorno
  function FSH(c, d, f, sh, f2, w) { var p = P(d); c.fillStyle = f; c.fill(p); if (sh) { c.fillStyle = f2; c.fill(P(sh)); } c.lineWidth = w; c.stroke(p); }
  function orecchie(c, W, D1) {
    mirror(c, function () { FS(c, EAR, PELLE, W); if (D1) S(c, EARIN, W * .5); });
  }
  function naso(c, x, y, k, W, D1) {
    c.save(); c.translate(x, y); c.scale(k, k); if (D1) F(c, NOSESH, PELLE2); S(c, NOSE, (D1 ? W * .62 : 1.7) / k); c.restore();
  }
  // pugno: polso in alto (-y), nocche in basso. o = lato del pollice (+1/-1, 0 = nascosto)
  function pugno(c, x, y, rot, W, D1, o, guanto, anello) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(1.12, 1.12); W /= 1.12;
    c.fillStyle = PELLE; c.fill(P(FIST)); if (D1) F(c, FISTSH, PELLE2);
    if (guanto) { F(c, GLOVE, GUANTO); if (D1) dot(c, 0, -2.2, 1.05, SENAPE, 0); }
    S(c, FIST, W);
    if (D1) S(c, FINGERS, W * .5);
    if (anello) { c.fillStyle = SENAPE; c.lineWidth = W * .42; c.beginPath(); c.rect(-.5, 1.3, 3.5, 3); c.fill(); if (D1) { c.stroke(); dot(c, 1.25, 2.8, .95, POMO, 0); } }
    if (o && D1) { c.scale(o, 1); FS(c, THUMB, PELLE, W * .8); }
    c.restore();
  }
  function ombraTerra(c, rx) { c.fillStyle = 'rgba(42,26,18,.2)'; c.beginPath(); c.ellipse(0, .6, rx, 4.2, 0, 0, TAU); c.fill(); }

  /* ---------------- IL CIOTTO ---------------- */
  var B = {
    boot: 'M4.4 -11.2L16.8 -11.2C17.2 -8.2 18.8 -6.3 21.8 -5.7C25.8 -4.9 27 -1.7 26.4 0L4.4 0Z',
    bootSh: 'M12 -11.2L16.8 -11.2C17.2 -8.2 18.8 -6.3 21.8 -5.7C25.8 -4.9 27 -1.7 26.4 0L15 0C15.5 -4 14.5 -8 12 -11.2Z',
    sole: 'M3.8 -2.3L26.7 -2.3L26.4 0L4.2 0Z',
    strap: 'M4.6 -8.9L17.2 -8.9L18.1 -6.5L4.6 -6.5Z',
    legR: 'M0 -35.5L18 -35.5C19.6 -27 19.1 -17.5 17.6 -10L5 -10C4.6 -15.2 3 -20.4 0 -24.8Z',
    legRsh: 'M12.2 -35.5L18 -35.5C19.6 -27 19.1 -17.5 17.6 -10L12.6 -10C13.8 -18 13.8 -27.5 12.2 -35.5Z',
    legRshM: 'M5 -10C4.6 -15.2 3 -20.4 0 -24.8L0 -35.5L3.6 -35.5C4 -27.5 7.2 -18 9.4 -10Z',   // ombra della gamba sinistra (si disegna specchiata)
    cuff: 'M3.7 -13.8L19 -13.8L18.5 -9.4L4.2 -9.4Z',
    knee: 'M7.4 -23C9.2 -21.7 11.2 -21.7 13.2 -22.7',
    seam: 'M15.8 -30.5C16.5 -25 16.3 -19.5 15.4 -15',
    tee: 'M-10 -61L10 -61L12 -31L-12 -31Z',
    teeSh: 'M-9.8 -58L9.8 -58L10.2 -52.6C4 -50.2 -4 -50.2 -10.2 -52.6Z',
    belt: 'M-13 -36L13 -36L13.2 -30.6L-13.2 -30.6Z',
    jack: 'M8.5 -61L19.5 -58.6C24.3 -57 25.8 -51.4 24.6 -46L19.8 -31.2L6.9 -30.5L5.3 -37.2L4.1 -52.5Z',
    jackSh: 'M15 -59.6L19.5 -58.6C24.3 -57 25.8 -51.4 24.6 -46L19.8 -31.2L13.5 -30.9C17.5 -39 18.6 -50 15 -59.6Z',
    hem: 'M5.5 -35.6L21.2 -35.8L19.8 -31.2L6.9 -30.5Z',
    ribs: 'M9 -35.4L9.4 -30.9M12.3 -35.5L12.6 -31M15.6 -35.5L15.7 -31.1M18.6 -35.6L18.3 -31.3',
    lapel: 'M4.6 -61L14.2 -57.4L17.4 -48.4L11 -50.2L4.2 -41Z',
    zip: 'M5.1 -41.5L6.2 -36.5',
    zipP: 'M10.6 -45.4L17.6 -42.8',
    arm: 'M15 -59.8C22 -61.4 29.6 -58.8 32.2 -53.2L39.8 -43.6C41.8 -40 40.8 -36.4 37.7 -34.9L26 -27.8L21.4 -36L29.6 -41.6L23 -50.2Z',
    armSh: 'M39.8 -43.6C41.8 -40 40.8 -36.4 37.7 -34.9L26 -27.8L24.3 -30.9L34.8 -37.6C37.6 -39.3 39.2 -41.2 39.8 -43.6Z',
    armHi: 'M-19 -58.7C-25 -59.4 -29.6 -56.8 -31.2 -53L-28.4 -51.6C-27 -54.6 -24 -56.6 -19.4 -56.5Z',
    fold: 'M30.6 -43.5L33.8 -41.2M25.8 -49.5L28.5 -51.3',
    head: 'M-19.5 -84C-19.5 -95 -11 -100 0 -100C11 -100 19.5 -95 19.5 -84L19.5 -71.5C19.5 -63 12.5 -56.8 4.5 -56.3L-4.5 -56.3C-12.5 -56.8 -19.5 -63 -19.5 -71.5Z',
    headSh: 'M13.4 -97.6C17.6 -94.4 19.5 -90 19.5 -84L19.5 -71.5C19.5 -63 12.5 -56.8 4.5 -56.3C10 -59.6 14 -64.2 14.2 -71L14.6 -84C14.7 -90 14.6 -94 13.4 -97.6Z',
    jaw: 'M-19.4 -72.6C-16 -70.8 -12.6 -70 -10.4 -67.2C-7 -69.8 7 -69.8 10.4 -67.2C12.6 -70 16 -70.8 19.4 -72.6C19.4 -63.4 12.5 -56.8 4.5 -56.3L-4.5 -56.3C-12.5 -56.8 -19.4 -63.4 -19.4 -72.6Z',
    mouth: 'M-7.6 -64.6C-3 -62.9 4 -63.3 9.6 -66.6C8.6 -61.4 2.6 -59 -2.5 -60C-5.2 -60.6 -7.1 -62.4 -7.6 -64.6Z',
    teeth: 'M-2.6 -63.6L-2.3 -60.3M2.2 -63.9L2.7 -60.5',
    dimple: 'M9.6 -66.6C11 -67.1 11.7 -68.2 11.7 -69.3',
    lens: 'M2.7 -84.2L17.8 -85.3C18.3 -78.6 15.7 -73.3 10.6 -73.3C6 -73.3 3.1 -77 2.7 -84.2Z',
    sheen: 'M5.2 -83.4L9.3 -83.7L6.8 -76.6L4.6 -78.8Z',
    sheen2: 'M11.2 -83.9L12.9 -84L10.3 -75.8L9.2 -75.4Z',
    bridge: 'M-2.9 -82.6C-1 -84 1 -84 2.9 -82.6',
    brow: 'M3.6 -87.6L15.6 -90L16.2 -87.5L4.1 -85.7Z',
    side: 'M19.6 -76.5L20 -88C19.8 -93 18.4 -96.6 16 -98.8L14.4 -92L17.2 -86L17.4 -79Z',
    /* variante 0: all'indietro con basette */
    h0: 'M-19.6 -76.5L-20 -86C-21.6 -99 -12.6 -106.6 0 -106.6C12.6 -106.6 21.6 -99 20 -86L19.6 -76.5L17.4 -79L17.2 -86C16.6 -91 12 -94.4 4 -94.4C-3 -94.4 -9 -93.4 -12.4 -90.8C-14.6 -91.6 -16.6 -89.4 -17.2 -86L-17.4 -79Z',
    h0hi: 'M-15.4 -97.6C-10.4 -103.6 -2.6 -105.4 5 -104.4C-1.6 -103 -7.6 -100.2 -11.4 -95.6Z',
    h0ln: 'M-12.4 -90.8C-12.2 -96.6 -8 -102 -.6 -105M-4 -93.6C-3.6 -98 .4 -102 7.4 -104.2M5.4 -94.2C6.2 -97.2 9 -99.8 13.8 -101.2',
    h0sh: 'M12.8 -103.8C18.8 -100.8 21.2 -95 20 -86L19.6 -76.5L18.3 -78L18.2 -86C18.6 -93 17 -99.4 12.8 -103.8Z',
    /* variante 1: ciuffo alto */
    h1: 'M-17.6 -90.4C-23.4 -99 -19.4 -110.4 -7.2 -113.8C4 -116.8 19.4 -114.2 23.8 -104.6C25.8 -100 23.6 -95 19.6 -93.4C20.6 -96.4 19.6 -98.6 17.4 -99.6C17 -94.6 12.6 -91.6 7 -91.6C-1 -91.4 -10 -89.6 -17.6 -90.4Z',
    h1hi: 'M-15.6 -102.6C-12 -108.8 -3.6 -112 6 -112C-1.2 -110 -8.6 -106.4 -12.2 -99.6Z',
    h1ln: 'M-12.6 -93.2C-14.8 -100.6 -9.8 -107.6 .4 -109.8M-4.6 -92.4C-5.8 -98.8 .2 -105.2 11.4 -107.4M5.4 -92C6.2 -96.8 10.2 -100.8 17.4 -101.4',
    h1sh: 'M14 -114.4C19 -112.6 22.4 -109 23.8 -104.6C25.8 -100 23.6 -95 19.6 -93.4C20.6 -96.4 19.6 -98.6 17.4 -99.6C19.6 -104 18.6 -110 14 -114.4Z',
    /* variante 2: bandana */
    h2: 'M-21.2 -86.4C-22.8 -98.4 -12.8 -104.8 0 -104.8C12.8 -104.8 22.8 -98.4 21.2 -86.4C14 -90.6 -14 -90.6 -21.2 -86.4Z',
    h2sh: 'M12.8 -102.3C19.2 -99.4 22.2 -94 21.2 -86.4C19.6 -87.4 17.6 -88.1 15.4 -88.6C17.4 -93 16.4 -98.6 12.8 -102.3Z',
    h2ln: 'M-20.4 -91C-12 -95.2 12 -95.2 20.4 -91',
    h2t1: 'M21.6 -90C26.4 -93.4 31 -92 34 -88C30.4 -88 27.6 -86.8 23.6 -86Z',
    h2t2: 'M22.4 -87.6C26.2 -86.2 29.2 -82.6 29.8 -77.6C26.6 -80.4 24.4 -82.6 21.2 -84.6Z'
  };
  var H2DOTS = [[-14, -97], [-6.5, -100.4], [2, -100.8], [9.6, -98.2], [-9.6, -94.6], [-1.6, -95.6], [6.4, -94.8], [15.6, -93.4]];

  function drawBikerF(c, x, y, s, t, v) {
    v = ((v | 0) % 3 + 3) % 3; t = t || 0;
    // D1 = da "carta" in su (dettagli medi), D2 = grande (dettagli fini)
    var W = contorno(s), w = W * .55, D1 = s >= .58, D2 = s >= 1.35,
        br = Math.sin(t * 2.1), by = -.7 * br, hy = -1.1 * br, i, p;
    c.save(); c.translate(x, y); c.scale(s, s);
    c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.setLineDash([]);
    ombraTerra(c, 31);
    /* stivali e jeans: fermi a terra */
    mirror(c, function () {
      FSH(c, B.boot, STIV, D1 && B.bootSh, SCARPA, W);
      if (D1) { F(c, B.sole, INK); FS(c, B.strap, PAGLIA, w); dot(c, 10.8, -7.7, 1.25, SENAPE, w * .8); }
    });
    FSH(c, B.legR, PETR, D1 && B.legRsh, PETR2, W);
    c.save(); c.scale(-1, 1); F(c, B.legR, PETR); if (D1) F(c, B.legRshM, PETR2); S(c, B.legR, W); c.restore();
    mirror(c, function () { if (D1) { FS(c, B.cuff, PETR3, w * 1.2); S(c, B.knee, w); } else F(c, B.cuff, PETR3); });
    if (D2) { c.strokeStyle = SENAPE; c.setLineDash([1.5, 1.5]); c.lineCap = 'butt'; mirror(c, function () { S(c, B.seam, .75); }); c.setLineDash([]); c.lineCap = 'round'; c.strokeStyle = INK; }
    /* busto: respira */
    c.save(); c.translate(0, by);
    if (D1) FSH(c, B.tee, CARTA, B.teeSh, PAGLIA, W); else F(c, B.tee, CARTA);
    F(c, B.belt, INK);
    c.fillStyle = SENAPE; c.lineWidth = w; c.beginPath(); c.rect(-4.3, -37, 8.6, 7.2); c.fill();
    if (D1) { c.stroke(); c.fillStyle = INK; c.fillRect(-1.9, -34.9, 3.8, 3); }
    mirror(c, function (o) {
      F(c, B.jack, CUOIO); if (o > 0) F(c, B.jackSh, CUOIO2);
      if (D1) F(c, B.hem, CUOIO2); if (D2) { c.strokeStyle = CUOIO3; S(c, B.ribs, .7); c.strokeStyle = INK; }
      S(c, B.jack, W);
    });
    if (D1) { c.strokeStyle = PAGLIA; S(c, B.zipP, 1.1); if (D2) S(c, B.zip, 1.1); c.strokeStyle = INK; dot(c, 10.6, -45.4, 1.1, PAGLIA, 0); }
    mirror(c, function () { if (D1) { FS(c, B.lapel, CUOIO3, w * 1.25); dot(c, 14.4, -51.8, 1.05, PAGLIA, 0); } else F(c, B.lapel, CUOIO3); });
    /* braccia sui fianchi */
    mirror(c, function (o) {
      FSH(c, B.arm, CUOIO, o > 0 && B.armSh, CUOIO2, W); if (D1) S(c, B.fold, w);
      pugno(c, 19.9, -29.4, 1.02, W, D1, 0, 1, 0);
    });
    F(c, B.armHi, CUOIO3);
    c.restore();
    /* testa */
    c.save(); c.translate(0, hy - 58); c.rotate(.035 + .012 * br); c.translate(0, 58);
    orecchie(c, W, D1);
    F(c, B.head, PELLE); F(c, B.jaw, BARBA); F(c, B.headSh, PELLE2); S(c, B.head, W);
    FS(c, B.mouth, CARTA, D1 ? w * 1.15 : 1.5); if (D2) S(c, B.teeth, w * .7); if (D1) S(c, B.dimple, w);
    naso(c, 0, -70.2, 1, W, D1);
    /* capelli */
    if (v === 0) {
      F(c, B.h0, CAST); if (D1) { F(c, B.h0sh, CAST0); F(c, B.h0hi, CAST2); } S(c, B.h0, W); if (D1) S(c, B.h0ln, w);
    } else {
      mirror(c, function () { if (D1) FS(c, B.side, CAST, W); else F(c, B.side, CAST); });
      if (v === 1) { F(c, B.h1, CAST); if (D1) F(c, B.h1sh, CAST0); F(c, B.h1hi, CAST2); S(c, B.h1, W); if (D1) S(c, B.h1ln, w); }
      else {
        if (D1) FS(c, B.h2t2, SENAPE2, w * 1.2); FS(c, B.h2t1, SENAPE, w * 1.2);
        FSH(c, B.h2, SENAPE, B.h2sh, SENAPE2, W);
        if (D1) { S(c, B.h2ln, w); c.fillStyle = CARTA; c.beginPath(); for (i = 0; i < H2DOTS.length; i++) { p = H2DOTS[i]; c.moveTo(p[0] + .95, p[1]); c.arc(p[0], p[1], .95, 0, TAU); } c.fill(); }
        dot(c, 21.6, -88, 2.5, SENAPE, D1 ? w * 1.2 : 0);
      }
    }
    /* occhiali da sole e sopracciglia */
    mirror(c, function () { F(c, B.lens, CUOIO2); F(c, B.sheen, PETR); if (D1) F(c, B.sheen2, PETR3); S(c, B.lens, W * .9); if (D1) F(c, B.brow, INK); });
    S(c, B.bridge, W);
    c.restore();
    c.restore();
  }

  /* ---------------- GIGIO ---------------- */
  var G = {
    shoe: 'M3.4 -8.4L13.6 -8.4C14.6 -6 17.2 -5 20.2 -4.6C23.8 -4 24.9 -1.5 24.3 0L3.4 0Z',
    sole: 'M2.9 -2L24.6 -2L24.3 0L3.3 0Z',
    spat: 'M3 -10L14.4 -10C15 -7 16.4 -5.6 18.6 -4.9L12.6 -3.5L3.2 -3.7Z',
    legR: 'M0 -31L17.2 -31C17.8 -22.5 16.8 -14.5 15.7 -8.6L3.9 -8.6C3.7 -13.4 2.5 -18.2 0 -21.8Z',
    legRsh: 'M11.6 -31L17.2 -31C17.8 -22.5 16.8 -14.5 15.7 -8.6L11.4 -8.6C12.4 -16 12.6 -24 11.6 -31Z',
    legRshM: 'M3.9 -8.6C3.7 -13.4 2.5 -18.2 0 -21.8L0 -31L3.4 -31C3.8 -23 6.4 -15 8 -8.6Z',
    legGs: 'M6.4 -30L6.8 -9.4M10.6 -30L10.8 -9.4M14.6 -30L14.2 -9.4',
    jack: 'M-9 -60L-21.5 -58C-25.2 -56.4 -26 -51.2 -25.6 -46.2C-26.8 -40 -26.2 -33 -23.6 -25.4L-3 -24.4L0 -30.6L3 -24.4L23.6 -25.4C26.2 -33 26.8 -40 25.6 -46.2C26 -51.2 25.2 -56.4 21.5 -58L9 -60Z',
    jackSh: 'M17.6 -58.6L21.5 -58C25.2 -56.4 26 -51.2 25.6 -46.2C26.8 -40 26.2 -33 23.6 -25.4L15.6 -25C19.6 -33 20.6 -47 17.6 -58.6Z',
    jackGs: 'M-21.5 -55L-21.5 -28M-17 -57.5L-17 -26.5M-12.5 -58.5L-12.5 -26.5M-8 -59L-8 -26.5M-3.5 -59L-3.5 -26M1 -59L1 -29.5M5.5 -59L5.5 -26.5M10 -59L10 -26.5M14.5 -58.5L14.5 -26.5M19 -57.5L19 -26.5',   // righe tenute dentro la giacca: niente clip
    shirt: 'M-8 -61L0 -41.6L8 -61Z',
    knot: 'M-3.2 -59L3.2 -59L2.1 -54.6L-2.1 -54.6Z',
    tie: 'M-2.1 -54.6L2.1 -54.6L3.8 -45.6L0 -41.2L-3.8 -45.6Z',
    tieSh: 'M.3 -54.6L2.1 -54.6L3.8 -45.6L0 -41.2C1.4 -45.4 1.4 -50.4 .3 -54.6Z',
    tieSt: 'M-2.6 -51.4L2.4 -52.9M-3.3 -47.6L3.2 -49.5',
    lapel: 'M7.6 -61.2L13.8 -56.2L11.6 -54.6L16.4 -52.6L1.2 -37.6L0 -41.6Z',
    close: 'M1.2 -37.6C2.4 -33.4 2 -28.8 0 -30.6',
    pocket: 'M10.4 -47.8L18.6 -48.7',
    hank: 'M10.9 -48L11.9 -52.6L14 -50L16 -53.4L18.1 -48.7Z',
    flap: 'M8.8 -33.2L19.8 -34L20 -31.5L9 -30.9Z',
    armR: 'M15.4 -59.4C22 -61 28.6 -58.2 30 -52.2C31.8 -45 32.8 -38.4 32 -31.4L22.8 -30.8C23.3 -37 22.9 -43 21.8 -48.6Z',
    armRsh: 'M27.4 -57.4C28.8 -56 29.6 -54.2 30 -52.2C31.8 -45 32.8 -38.4 32 -31.4L28.4 -31.2C29.4 -40 29.2 -49 27.4 -57.4Z',
    armRgs: 'M22.6 -58C25.4 -50 26.6 -41 26.2 -32.4',
    cuffR: 'M22.5 -32.6L32.2 -33.2L32.1 -29.6L22.7 -29.2Z',
    armL: 'M-15.4 -59.4C-22 -61 -28.6 -58.8 -30.2 -53.2L-34.2 -42C-35.8 -36.8 -32.6 -32.8 -28 -34.4L-11.4 -40.9L-14 -49.1L-25.6 -44.6L-23 -50.6Z',
    armLsh: 'M-34.4 -40.8C-35 -36.4 -32 -33 -28 -34.4L-11.4 -40.9L-12.5 -44.3L-27.6 -38.4C-30.6 -37.2 -33.2 -38 -34.4 -40.8Z',
    armLgs: 'M-22 -58.6C-27 -55 -29.6 -48 -30.6 -41.4M-29.4 -38.4L-13.4 -44.6',
    cuffL: 'M-12.5 -40.3L-15 -49.3L-12 -50.4L-9.5 -41.4Z',
    head: 'M-18.5 -84C-18.5 -94.5 -10.5 -99 0 -99C10.5 -99 18.5 -94.5 18.5 -84L19.9 -72.5C21.1 -63.4 13 -55.8 0 -55.8C-13 -55.8 -21.1 -63.4 -19.9 -72.5Z',
    headSh: 'M13 -96.6C16.6 -94 18.5 -90 18.5 -84L19.9 -72.5C21.1 -63.4 13 -55.8 0 -55.8C9 -57.6 14.6 -63.6 14.4 -71L14 -84C14 -89.6 14 -93.4 13 -96.6Z',
    faceSh: 'M-18.6 -90L18.6 -90L18.8 -81.4C10 -78.6 -10 -78.6 -18.8 -81.4Z',
    burn: 'M16.6 -89L20.1 -89L20.7 -75.6L17.4 -77.6Z',
    grey: 'M17.7 -85L19.9 -84.4L20.2 -80.4L18 -81.2Z',
    eye: 'M-4.1 0C-3 -3.3 3 -3.3 4.1 0C3 2.7 -3 2.7 -4.1 0Z',
    lid: 'M-4.4 -.1C-3.2 -3.9 3.2 -3.9 4.4 -.1C2.6 -1.5 -2.6 -1.5 -4.4 -.1Z',
    lidLn: 'M-4.5 0C-2.6 -1.6 2.6 -1.6 4.5 0',
    bag: 'M-3.4 3.2C-1.5 4.4 1.5 4.4 3.4 3.2',
    browL: 'M-13.6 -79.6C-10.6 -82.6 -6.6 -82.8 -3.2 -80.6L-3.6 -78.6C-6.8 -80.4 -10 -80.2 -12.8 -77.8Z',
    browR: 'M3 -79.2C6.6 -81.2 10.6 -80.8 13.9 -78.8L13 -76.7C10 -78.6 6.6 -78.8 3.6 -77.1Z',
    mouth: 'M-8 -63.4C-4.4 -61 2.6 -60.9 8.6 -64.6',
    hook: 'M8.6 -64.6C10 -65.3 10.6 -66.6 10.4 -67.9M-9.6 -65.3C-9.3 -64.3 -8.7 -63.7 -8 -63.4',
    lip: 'M-2.8 -59.3C-.8 -58.6 1.6 -58.7 3.6 -59.5',
    jowl: 'M-15.6 -67C-14.8 -63.4 -12.6 -61 -9.8 -59.8M15.8 -67.4C15.2 -64 13.4 -61.6 11 -60.4',
    crown: 'M-17.5 -89C-18.6 -95.6 -18.1 -101.8 -15.6 -106.2C-12.6 -110.8 -6.6 -111.3 -2.6 -108.7C-1 -107.7 1 -107.7 2.6 -108.7C6.6 -111.3 12.6 -110.8 15.6 -106.2C18.1 -101.8 18.6 -95.6 17.5 -89C8 -86.2 -8 -86.2 -17.5 -89Z',
    crownSh: 'M10 -110.2C12.4 -110 14.4 -108.4 15.6 -106.2C18.1 -101.8 18.6 -95.6 17.5 -89C15.2 -88.3 13 -87.8 10.8 -87.5C13.6 -94 13.4 -103.4 10 -110.2Z',
    dent: 'M-2.6 -108.7C-3.6 -104.2 -2 -100.6 0 -99.2C2 -100.6 3.6 -104.2 2.6 -108.7C1 -107.7 -1 -107.7 -2.6 -108.7Z',
    band: 'M-18.1 -94.4C-8 -91.5 8 -91.5 18.1 -94.4L17.5 -89C8 -86.2 -8 -86.2 -17.5 -89Z',
    bandSh: 'M12 -92.9C14.2 -93.3 16.2 -93.8 18.1 -94.4L17.5 -89C15.4 -88.4 13.2 -87.9 11 -87.5Z',
    brim: 'M-29.2 -89.6C-27.2 -84 -14 -81.4 0 -81.4C14 -81.4 27.2 -84 29.2 -89.6C27.6 -91.7 24 -91.1 17.5 -89C8 -86.2 -8 -86.2 -17.5 -89C-24 -91.1 -27.6 -91.7 -29.2 -89.6Z',
    brimSh: 'M12 -82.4C20 -83.6 27.6 -85.6 29.2 -89.6C27.6 -91.7 24 -91.1 17.5 -89C19.4 -86.4 16.6 -83.8 12 -82.4Z'
  };

  function occhio(c, x, y, W, D1, px) {
    c.save(); c.translate(x, y);
    if (D1) FS(c, G.eye, CARTA, W * .55); else F(c, G.eye, CARTA);
    dot(c, px, .35, 1.95, INK, 0);
    if (D1) { F(c, G.lid, PELLE2); S(c, G.bag, W * .4); }
    S(c, G.lidLn, D1 ? W * .8 : 1.5);
    c.restore();
  }

  function drawGigioF(c, x, y, s, t) {
    t = t || 0;
    var W = contorno(s), w = W * .55, D1 = s >= .58, D2 = s >= 1.35,
        br = Math.sin(t * 1.8), by = -.6 * br, hy = -.95 * br;
    c.save(); c.translate(x, y); c.scale(s, s);
    c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.setLineDash([]);
    ombraTerra(c, 28);
    /* scarpe con ghette e pantaloni */
    mirror(c, function () {
      FS(c, G.shoe, SCARPA, W);
      if (D1) { F(c, G.sole, INK); FS(c, G.spat, PAGLIA, w * 1.2); } else F(c, G.spat, PAGLIA);
      if (D2) { dot(c, 12.4, -7.6, .75, INK, 0); dot(c, 13.6, -5.6, .75, INK, 0); }
    });
    F(c, G.legR, ANTR); if (D1) F(c, G.legRsh, ANTR2);
    c.save(); c.scale(-1, 1); F(c, G.legR, ANTR); if (D1) F(c, G.legRshM, ANTR2); c.restore();
    c.strokeStyle = GESSO; mirror(c, function () { S(c, G.legGs, D1 ? .7 : 1.1); }); c.strokeStyle = INK;
    mirror(c, function () { S(c, G.legR, W); });
    /* giacca: respira */
    c.save(); c.translate(0, by);
    pugno(c, 27.4, -25, 0, W, D1, -1, 0, 0);
    F(c, G.jack, ANTR); F(c, G.jackSh, ANTR2);
    c.lineCap = 'butt'; c.strokeStyle = GESSO; S(c, G.jackGs, D1 ? .75 : 1.1); c.strokeStyle = INK; c.lineCap = 'round';
    S(c, G.jack, W);
    if (D1) FS(c, G.shirt, CARTA, w); else F(c, G.shirt, CARTA);
    F(c, G.tie, POMO); if (D1) F(c, G.tieSh, POMO2);
    if (D2) { c.strokeStyle = SENAPE; S(c, G.tieSt, 1); c.strokeStyle = INK; }
    S(c, G.tie, w * 1.1); if (D1) FS(c, G.knot, POMO, w * 1.1);
    if (D1) { c.save(); c.scale(-1, 1); FS(c, G.lapel, ANTR3, w * 1.25); c.restore(); FS(c, G.lapel, ANTR3, w * 1.25); }
    else F(c, G.lapel, ANTR3);   // in piccolo il bavero sinistro e' coperto dal braccio
    if (D1) {
      S(c, G.close, w); dot(c, 2.6, -34.6, 1.45, SENAPE, w * .8); S(c, G.pocket, w);
      if (D2) mirror(c, function () { S(c, G.flap, w * .8); });
    }
    if (D1) FS(c, G.hank, SENAPE, w); else F(c, G.hank, SENAPE);
    /* braccio destro (per chi guarda): lungo il fianco */
    F(c, G.armR, ANTR); if (D1) { F(c, G.armRsh, ANTR2); c.strokeStyle = GESSO; S(c, G.armRgs, .75); c.strokeStyle = INK; }
    S(c, G.armR, W); if (D1) FS(c, G.cuffR, CARTA, w * 1.1); else F(c, G.cuffR, CARTA);
    /* braccio sinistro: mano al bavero, con l'anello */
    F(c, G.armL, ANTR); if (D1) { F(c, G.armLsh, ANTR2); c.strokeStyle = GESSO; S(c, G.armLgs, .75); c.strokeStyle = INK; }
    S(c, G.armL, W);
    pugno(c, -8.6, -46.6, -1.947, W, D1, 1, 0, 1);
    if (D1) { FS(c, G.cuffL, CARTA, w * 1.1); dot(c, -12.3, -45.4, .9, SENAPE, 0); } else F(c, G.cuffL, CARTA);
    c.restore();
    /* testa */
    c.save(); c.translate(0, hy - 58); c.rotate(-.03 - .01 * br); c.translate(0, 58);
    orecchie(c, W, D1);
    F(c, G.head, PELLE); F(c, G.headSh, PELLE2); F(c, G.faceSh, PELLE2); S(c, G.head, W);
    mirror(c, function () { if (D1) { FS(c, G.burn, BRIZZ, w * 1.1); F(c, G.grey, GRIGIO); } else F(c, G.burn, BRIZZ); });
    occhio(c, -7.8, -75.2, W, D1, -1.1); occhio(c, 7.8, -75.2, W, D1, -1.1);
    F(c, G.browL, INK); F(c, G.browR, INK);
    naso(c, .2, -69.4, 1.15, W, D1);
    S(c, G.mouth, D1 ? W * .75 : 2.2); if (D1) { S(c, G.hook, w); S(c, G.lip, w * .8); } if (D2) S(c, G.jowl, w * .7);
    /* cappello, un po' di traverso */
    c.translate(0, -92); c.rotate(-.1); c.translate(0, 90);
    F(c, G.crown, ANTR); F(c, G.crownSh, ANTR2); if (D1) FS(c, G.dent, ANTR2, w);
    F(c, G.band, POMO); if (D1) { F(c, G.bandSh, POMO2); S(c, G.band, w * 1.1); } S(c, G.crown, W);
    FSH(c, G.brim, ANTR, G.brimSh, ANTR2, W);
    c.restore();
    c.restore();
  }

  /* KIT CONDIVISO: gli altri personaggi lo usano da qui, senza ricopiarlo */
  root.FUMKIT = { INK: INK, CARTA: CARTA, PAGLIA: PAGLIA, SENAPE: SENAPE, SENAPE2: SENAPE2, POMO: POMO, POMO2: POMO2, PETR: PETR, PETR2: PETR2, PETR3: PETR3,
    PELLE: PELLE, PELLE2: PELLE2, BARBA: BARBA, CUOIO: CUOIO, CUOIO2: CUOIO2, CUOIO3: CUOIO3, CAST: CAST, CAST2: CAST2, CAST0: CAST0, STIV: STIV,
    ANTR: ANTR, ANTR2: ANTR2, ANTR3: ANTR3, GUANTO: GUANTO, GESSO: GESSO, BRIZZ: BRIZZ, GRIGIO: GRIGIO, SCARPA: SCARPA, TAU: TAU,
    P: P, F: F, S: S, FS: FS, FSH: FSH, dot: dot, mirror: mirror, contorno: contorno, orecchie: orecchie, naso: naso, pugno: pugno, ombraTerra: ombraTerra, occhio: occhio,
    B: B, G: G };
  root.drawBikerF = drawBikerF; root.drawGigioF = drawGigioF;
  if (typeof module !== 'undefined' && module.exports) module.exports = { drawBikerF: drawBikerF, drawGigioF: drawGigioF };
})(typeof window !== 'undefined' ? window : globalThis);

;(function(r){r.FUM=r.FUM||{};r.FUM.res=function(c,x,y,s,t){r.drawBikerF(c,x,y,s,t,2)};r.FUM.b0=function(c,x,y,s,t){r.drawGigioF(c,x,y,s,t)}})(window);
/* banda_a.js — PROVA stile fumetto "Albo d'epoca": tre della banda, stessa mano del Ciotto e di Gigio.
 *
 *   FUM.pic(ctx,x,y,s,t)   Il Brasiliano, il pugile
 *   FUM.mec(ctx,x,y,s,t)   Jessica la Sbullonatrice, la meccanica
 *   FUM.tat(ctx,x,y,s,t)   Il Mago
 *
 * Va caricato DOPO personaggi.js: usa il kit FUMKIT (contorno, colori, orecchie, naso, pugno, stivali, gambe).
 * (x,y) = punto a terra tra i piedi; s = scala (s=1 circa 110 px di altezza; il cilindro del Mago e la chiave
 * di Jessica sporgono sopra); t = secondi (solo respiro; t=0 = posa ferma).
 * Solo canvas 2D, Path2D in cache, niente clip, sfumature, ombre sfocate o filtri.
 * Livelli di dettaglio come nei due approvati: D1 = s>=.58, D2 = s>=1.35.
 */
(function (root) {
  'use strict';
  var K = root.FUMKIT, P = K.P, F = K.F, S = K.S, FS = K.FS, FSH = K.FSH, dot = K.dot, mirror = K.mirror, B = K.B, G = K.G,
      INK = K.INK, CARTA = K.CARTA, PAGLIA = K.PAGLIA, SENAPE = K.SENAPE, SENAPE2 = K.SENAPE2, POMO = K.POMO, POMO2 = K.POMO2,
      PETR = K.PETR, PETR2 = K.PETR2, PETR3 = K.PETR3, PELLE = K.PELLE, PELLE2 = K.PELLE2,
      CUOIO = K.CUOIO, CUOIO2 = K.CUOIO2, CUOIO3 = K.CUOIO3, STIV = K.STIV, SCARPA = K.SCARPA;
  /* tinte in piu' (tutte piatte e calde, in coppia base/ombra) */
  var PS1 = '#b8784a', PS1o = '#935a33',          // pelle del Brasiliano
      PS2 = '#9c6645', PS2o = '#784a2d',          // pelle del Mago
      NERO = '#33241f', NERO2 = '#1f1715',        // capelli e barba scuri
      BIONDO = '#f4d680', BIONDO2 = '#dcae4c',      // capelli di Jessica
      ACC = '#d9d2c1', ACC2 = '#a79e8d',          // acciaio della chiave
      SENAPE3 = '#f9c661';                        // lucido dei guantoni

  /* ---- pezzi del kit rifatti col colore della pelle a scelta (stessi tracciati di personaggi.js) ---- */
  var EAR = 'M18.6 -82.2C23.4 -83.4 25.2 -79.8 24.7 -76.2C24.2 -72.6 21.6 -71 18.6 -72.2Z',
      EARIN = 'M20.6 -79.6C22.5 -79.7 22.7 -77.2 21.4 -75.2',
      NOSE = 'M-1.8 -4.6C-3.9 -1.6 -4.8 2.3 -1.5 3.2C1.4 4 3.8 2.6 3.3 .2',
      NOSESH = 'M-3.4 2.3C-1.4 5 2.6 4.8 3.5 1.4C2.3 3.3 -1.3 3.8 -3.4 2.3Z',
      FIST = 'M-4.6 -4.2C-4.8 -5.4 -3 -5.6 0 -5.6C3 -5.6 4.8 -5.4 4.6 -4.2L5.3 1.2C5.6 3.9 3.8 5.3 0 5.3C-3.8 5.3 -5.6 3.9 -5.3 1.2Z',
      FISTSH = 'M2.2 -5.5C4 -5.5 4.8 -5.2 4.6 -4.2L5.3 1.2C5.6 3.9 3.8 5.3 0 5.3C2.6 3.6 3 -1.5 2.2 -5.5Z',
      FINGERS = 'M-2.7 1.7L-2.7 4.7M0 2.1L0 5.1M2.7 1.7L2.7 4.7',
      THUMB = 'M3.7 -3.7C6.3 -4.2 7.9 -1.9 7.3 .8C6.9 2.6 5 2.7 4.6 1.2C4.3 -.3 4.1 -2 3.7 -3.7Z';
  function orecchieT(c, W, D1, pelle) { mirror(c, function () { FS(c, EAR, pelle, W); if (D1) S(c, EARIN, W * .5); }); }
  function nasoT(c, x, y, k, W, D1, ombra) {
    c.save(); c.translate(x, y); c.scale(k, k); if (D1) F(c, NOSESH, ombra); S(c, NOSE, (D1 ? W * .62 : 1.7) / k); c.restore();
  }
  function pugnoT(c, x, y, rot, W, D1, o, base, ombra) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(1.12, 1.12); W /= 1.12;
    c.fillStyle = base; c.fill(P(FIST)); if (D1) F(c, FISTSH, ombra);
    S(c, FIST, W); if (D1) S(c, FINGERS, W * .5);
    if (o && D1) { c.scale(o, 1); FS(c, THUMB, base, W * .8); }
    c.restore();
  }
  function occhioT(c, x, y, W, D1, px, ombra, aperto) {
    c.save(); c.translate(x, y);
    if (D1) FS(c, G.eye, CARTA, W * .55); else F(c, G.eye, CARTA);
    dot(c, px, aperto ? .1 : .35, 1.95, INK, 0);
    if (D1 && !aperto) F(c, G.lid, ombra);
    S(c, G.lidLn, D1 ? W * .8 : 1.5);
    c.restore();
  }
  function apri(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.setLineDash([]);
  }

  /* ================= IL BRASILIANO (pic) ================= */
  var PI = {
    boot: 'M4.2 -14.2L17 -14.2L16.8 -11.2C17.2 -8.2 18.8 -6.3 21.8 -5.7C25.8 -4.9 27 -1.7 26.4 0L4.4 0Z',
    bootSh: 'M12.2 -14.2L17 -14.2L16.8 -11.2C17.2 -8.2 18.8 -6.3 21.8 -5.7C25.8 -4.9 27 -1.7 26.4 0L15 0C15.5 -4 14.5 -8 12 -11.2Z',
    trim: 'M3.7 -15.6L17.5 -15.6L17.3 -12.4L3.9 -12.4Z',
    laces: 'M8.2 -10.2L13.8 -10.2M8.6 -8L14.8 -7.8M9.2 -5.8L16.6 -5.4',
    leg: 'M4 -25L17 -25L17.2 -13L4.6 -13Z',
    legSh: 'M12.6 -25L17 -25L17.2 -13L12.8 -13Z',
    legShM: 'M4 -25L7.2 -25L7.6 -13L4.6 -13Z',
    short: 'M0 -35L17.6 -35C19.8 -30.8 20.8 -26 20.6 -21.4L2.6 -21.4L0 -26.2Z',
    wband: 'M-16.6 -38.4L16.6 -38.4L17.5 -33.6L-17.5 -33.6Z',
    stripe: 'M14.4 -35L17.6 -35C19.8 -30.8 20.8 -26 20.6 -21.4L17 -21.4C17.2 -26 16.4 -30.8 14.4 -35Z',
    shortShM: 'M2.6 -21.4L0 -26.2L0 -35L3.2 -35C3.4 -29.8 4.2 -25.2 5.4 -21.4Z',
    tank: 'M-14.6 -61L14.6 -61C16.2 -53 15.8 -45 14.6 -37L-14.6 -37C-15.8 -45 -16.2 -53 -14.6 -61Z',
    tankSh: 'M9.6 -61L14.6 -61C16.2 -53 15.8 -45 14.6 -37L10 -37C11.6 -45 11.6 -53 9.6 -61Z',
    scoop: 'M-8 -61.4C-6.4 -52.2 6.4 -52.2 8 -61.4Z',
    belt: 'M-15.6 -44.4L15.6 -44.4L16.4 -36.4L-16.4 -36.4Z',
    plate: 'M-10 -40.4C-10 -45 -5.6 -47.4 0 -47.4C5.6 -47.4 10 -45 10 -40.4C10 -35.8 5.6 -33.4 0 -33.4C-5.6 -33.4 -10 -35.8 -10 -40.4Z',
    plateSh: 'M4 -46.8C7.6 -45.8 10 -43.6 10 -40.4C10 -37.2 7.6 -35 4 -34C6.6 -37.6 6.6 -43.2 4 -46.8Z',
    plateIn: 'M-6.2 -40.4C-6.2 -43.2 -3.4 -44.8 0 -44.8C3.4 -44.8 6.2 -43.2 6.2 -40.4C6.2 -37.6 3.4 -36 0 -36C-3.4 -36 -6.2 -37.6 -6.2 -40.4Z',
    plateHi: 'M-8 -41.6C-7.2 -44.4 -4 -45.9 -1 -46.1C-3.6 -45 -5.8 -43.4 -6.6 -41.2Z',
    plateLn: 'M-3 -41.6L3 -41.6M-3 -39.2L3 -39.2',
    arm: 'M13.6 -59.6C20 -62.4 27.6 -60.4 30.6 -55L38.4 -42.6C40.2 -39 39 -34.8 35.2 -33.6C31.8 -32.6 28.4 -34 26.6 -37L18.8 -48.4Z',
    armSh: 'M24 -42.4L26.6 -37C28.4 -34 31.8 -32.6 35.2 -33.6C30.6 -35 26.6 -38.4 24 -42.4Z',
    fore: 'M26.6 -38.4L28.6 -52L37.2 -52L39.8 -40.4C40.6 -35.8 37.8 -33 34 -33C30 -33 26.6 -34.8 26.6 -38.4Z',
    foreSh: 'M34 -52L37.2 -52L39.8 -40.4C40.6 -35.8 37.8 -33 34 -33C36.8 -36.6 36.4 -45 34 -52Z',
    /* guantone: polso in basso, pollice verso il corpo (-x) */
    glove: 'M-9.4 -1.5C-10 -8.5 -5.6 -12.4 .4 -12.4C6.6 -12.4 10.4 -8.4 10 -2C9.8 2 8.4 5 6.4 6.6L-6 6.6C-8 5 -9.2 2 -9.4 -1.5Z',
    gloveSh: 'M4.6 -11.4C8.4 -10 10.3 -6.4 10 -2C9.8 2 8.4 5 6.4 6.6L2.6 6.6C5.8 2.6 6.8 -5 4.6 -11.4Z',
    gloveHi: 'M-5.6 -8C-3.6 -10.4 -.6 -11 1.8 -10.6C-.8 -9.6 -2.8 -8.2 -4 -6Z',
    thumb: 'M-8.2 -6.4C-11.6 -7.6 -13.8 -4 -13.2 .4C-12.8 4 -10 5.8 -7.4 4.4C-5.6 1.4 -6 -3.4 -8.2 -6.4Z',
    gseam: 'M-5.4 2.6C-1.6 4 3 3.8 7.6 1.6',
    cuff: 'M-6.4 6.2L6.8 6.2L7.4 12.6L-7 12.6Z',
    cuffSh: 'M3 6.2L6.8 6.2L7.4 12.6L3.4 12.6Z',
    cuffLn: 'M-6.7 9.4L7.1 9.4',
    hair: 'M-19.8 -83.6L-20.4 -90C-21 -95.6 -19.6 -99.4 -17.4 -101.8L-16.4 -107.6L-11.6 -103.6L-8.6 -110.6L-4 -104.8L.4 -112L4.2 -105L9.2 -110.2L11.8 -103.8L16.8 -107L17.6 -101.4C19.8 -99 21 -95.6 20.4 -90L19.8 -83.6L17.4 -86.4L17 -90L12 -87.6L8 -91.2L3 -88L-2 -91.2L-7 -87.8L-12 -90.8L-17 -88.8L-17.4 -86.4Z',
    hairSh: 'M13 -105.4L16.8 -107L17.6 -101.4C19.8 -99 21 -95.6 20.4 -90L19.8 -83.6L17.4 -86.4L17 -90C17.6 -95 16.4 -101 13 -105.4Z',
    hairHi: 'M-13 -97.6L-9.6 -105M-5 -97.4L-1.4 -106M4 -97.6L7.4 -104.6',
    brow: 'M3 -79.6L14.2 -82.6L14.4 -80L3.2 -77Z',
    mouth: 'M-6.4 -62.6C-3 -64.2 3 -64.2 6.4 -62.6',
    lip: 'M-2.6 -60C-.8 -59.4 1 -59.4 2.8 -60',
    cheek: 'M10.6 -68.4C11.6 -66.4 11.6 -64.4 10.6 -62.6'
  };
  function guantone(c, x, y, rot, k, W, D1, o) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); W /= k;
    if (D1) { FSH(c, PI.cuff, CARTA, PI.cuffSh, PAGLIA, W * .9); S(c, PI.cuffLn, W * .5); } else FS(c, PI.cuff, CARTA, W * .6);
    F(c, PI.glove, SENAPE); if (o > 0) F(c, PI.gloveSh, SENAPE2); if (D1) F(c, PI.gloveHi, SENAPE3); S(c, PI.glove, W);
    FS(c, PI.thumb, SENAPE, W * .85);
    if (D1) S(c, PI.gseam, W * .55);
    c.restore();
  }
  function pic(c, x, y, s, t) {
    t = t || 0;
    var W = K.contorno(s), w = W * .55, D1 = s >= .58, D2 = s >= 1.35,
        br = Math.sin(t * 2.3), by = -.7 * br, hy = -1.1 * br;
    apri(c, x, y, s);
    K.ombraTerra(c, 31);
    /* gambe nude, scarponcini da ring */
    mirror(c, function (o) { F(c, PI.leg, PS1); if (D1) F(c, o > 0 ? PI.legSh : PI.legShM, PS1o); S(c, PI.leg, W); });
    mirror(c, function () {
      FSH(c, PI.boot, CUOIO, D1 && PI.bootSh, CUOIO2, W);
      if (D1) { F(c, B.sole, INK); FS(c, PI.trim, SENAPE, w * 1.1); c.strokeStyle = CARTA; S(c, PI.laces, 1); c.strokeStyle = INK; }
      else F(c, PI.trim, SENAPE);
    });
    /* pantaloncini */
    mirror(c, function (o) {
      F(c, PI.short, CARTA); if (o < 0 && D1) F(c, PI.shortShM, PAGLIA);
      F(c, PI.stripe, o > 0 ? PETR2 : PETR); S(c, PI.short, W);
    });
    if (D1) FS(c, PI.wband, PETR, W * .8); else F(c, PI.wband, PETR);
    /* busto: respira */
    c.save(); c.translate(0, by);
    FSH(c, PI.tank, PETR, PI.tankSh, PETR2, W);
    if (D1) FS(c, PI.scoop, PS1o, w * 1.1); else F(c, PI.scoop, PS1o);
    mirror(c, function (o) { FSH(c, PI.arm, PS1, o > 0 && PI.armSh, PS1o, W); });
    /* cintura da campione */
    FS(c, PI.belt, CUOIO, W);
    if (D1) mirror(c, function () { c.fillStyle = SENAPE; c.lineWidth = w; c.beginPath(); c.rect(11.4, -42.9, 3.2, 5); c.fill(); c.stroke(); });
    FSH(c, PI.plate, SENAPE, D1 && PI.plateSh, SENAPE2, D1 ? W * .8 : W * .6);
    if (D1) { F(c, PI.plateHi, SENAPE3); S(c, PI.plateIn, w * .9); } if (D2) S(c, PI.plateLn, w * .7);
    c.restore();
    /* testa */
    c.save(); c.translate(0, hy - 58); c.rotate(-.02 + .01 * br); c.translate(0, 58);
    orecchieT(c, W, D1, PS1);
    F(c, B.head, PS1); F(c, B.headSh, PS1o); S(c, B.head, W);
    occhioT(c, -7.8, -75.2, W, D1, .3, PS1o, 0); occhioT(c, 7.8, -75.2, W, D1, -.3, PS1o, 0);
    mirror(c, function () { F(c, PI.brow, INK); });
    nasoT(c, 0, -70.2, 1, W, D1, PS1o);
    S(c, PI.mouth, D1 ? W * .75 : 2.2); if (D1) { S(c, PI.lip, w * .8); }
    F(c, PI.hair, NERO); if (D1) F(c, PI.hairSh, NERO2); S(c, PI.hair, W);
    if (D1) { c.strokeStyle = CUOIO3; S(c, PI.hairHi, 1.3); c.strokeStyle = INK; }
    c.restore();
    /* guardia alta: avambracci e guantoni davanti a tutto */
    c.save(); c.translate(0, by);
    mirror(c, function (o) {
      FSH(c, PI.fore, PS1, o > 0 && PI.foreSh, PS1o, W);
      guantone(c, 31.7, -64.5, -.1, 1.12, W, D1, o);
    });
    c.restore();
    c.restore();
  }

  /* ================= JESSICA LA SBULLONATRICE (mec) ================= */
  var ME = {
    toe: 'M19.6 -6.1C18.7 -4.6 18.6 -3.2 19 -2.3',
    tee: 'M-14 -61L14 -61L13.2 -31L-13.2 -31Z',
    bib: 'M-9.4 -52.6L9.4 -52.6L10 -43L13.8 -41.6L13.4 -30.4L-13.4 -30.4L-13.8 -41.6L-10 -43Z',
    bibSh: 'M5.6 -52.6L9.4 -52.6L10 -43L13.8 -41.6L13.4 -30.4L8.6 -30.4C9.8 -38 8.8 -46 5.6 -52.6Z',
    strap: 'M5.6 -52.6L9.4 -52.6L13 -61L9.2 -61Z',
    pit: 'M12.4 -60.6L21.6 -49.4L19.4 -42L12.4 -42Z',
    pocket: 'M-4.6 -49.4L4.6 -49.4L4.6 -45.2C4.6 -43.6 -4.6 -43.6 -4.6 -45.2Z',
    waist: 'M-13.7 -38.4L13.7 -38.4',
    /* braccio col pugno sul fianco (si disegna specchiato: e' quello a sinistra per chi guarda) */
    arm: 'M13.2 -60.2C20.6 -61.4 26.6 -58.6 29 -53.6L35.6 -44C37.4 -40.8 36.4 -37.6 33.6 -36.2L24.6 -29.4L20.6 -35.6L27 -41.4L21.4 -49.6Z',
    sleeve: 'M13.2 -60.2C20.6 -61.4 26.6 -58.6 29 -53.6L31 -50.6L23.6 -46.4L21.4 -49.6Z',
    /* braccio che regge la chiave */
    armK: 'M13.2 -60.2C20.6 -61.4 26.6 -58.8 28.6 -53.8L32.8 -43.4C34.4 -38.6 31.4 -35 27.2 -36.4L18.4 -39.8L20.8 -47L25.4 -45.4L21.4 -49.6Z',
    armKsh: 'M30.6 -48.8L32.8 -43.4C34.4 -38.6 31.4 -35 27.2 -36.4L18.4 -39.8L19.2 -42.2L27.4 -39.2C30.4 -38.4 31.8 -42.6 30.6 -48.8Z',
    sleeveK: 'M13.2 -60.2C20.6 -61.4 26.6 -58.8 28.6 -53.8L30 -50.4L23.4 -47.2L21.4 -49.6Z',
    /* chiave: origine nel pugno, testa in alto */
    key: 'M-3.2 -44C-8 -45 -11 -50 -10.4 -55.5C-10 -59.5 -7.6 -62.6 -4.6 -64L-4.6 -56.5C-4.6 -53 4.6 -53 4.6 -56.5L4.6 -64C7.6 -62.6 10 -59.5 10.4 -55.5C11 -50 8 -45 3.2 -44L3.2 9C3.2 11.5 -3.2 11.5 -3.2 9Z',
    keySh: 'M5.4 -55.2L4.6 -64C7.6 -62.6 10 -59.5 10.4 -55.5C11 -50 8 -45 3.2 -44L3.2 9C3.2 10.4 1.8 10.9 .6 10.9L.6 -45.6C3.6 -46.6 6 -50 5.4 -55.2Z',
    keyLn: 'M-.9 -38L-.9 -4',
    head: 'M-19.5 -84C-19.5 -95 -11 -100 0 -100C11 -100 19.5 -95 19.5 -84L19.5 -72.5C19.5 -63.5 11.5 -56.3 0 -56.3C-11.5 -56.3 -19.5 -63.5 -19.5 -72.5Z',
    headSh: 'M13.4 -97.6C17.6 -94.4 19.5 -90 19.5 -84L19.5 -72.5C19.5 -63.5 11.5 -56.3 0 -56.3C8.6 -58.6 14 -64.2 14.2 -71L14.6 -84C14.7 -90 14.6 -94 13.4 -97.6Z',
    tail: 'M-12 -101C-20 -108 -33 -106 -38.6 -97C-42.6 -90.4 -41 -82 -35.4 -77.4C-36.4 -82.4 -34.6 -86.6 -30.4 -88.6C-25.4 -91 -19.6 -93 -16 -96.6Z',
    tailSh: 'M-35.4 -77.4C-36.4 -82.4 -34.6 -86.6 -30.4 -88.6C-25.4 -91 -19.6 -93 -16 -96.6C-20 -95.6 -27 -94.6 -32 -92.4C-37 -90 -38.6 -83.4 -35.4 -77.4Z',
    tailLn: 'M-17 -101.4C-24 -103.6 -31.6 -101 -35.4 -95.4',
    hair: 'M-20.2 -78.4L-20.6 -88C-21.6 -99.6 -12.6 -105.6 0 -105.6C12.6 -105.6 21.6 -99.6 20.6 -88L20.2 -78.4L17.6 -81.6L17.4 -86.4C13 -87.6 8.4 -90.4 5.6 -94.4C1 -89.4 -9 -86.4 -17.4 -86.8L-17.6 -81.6Z',
    hairSh: 'M13.4 -103.4C19 -100.4 21.4 -95 20.6 -88L20.2 -78.4L17.6 -81.6L17.4 -86.4C18.4 -92 17.4 -98.6 13.4 -103.4Z',
    hairLn: 'M-14.6 -88.4C-10 -89 -5.6 -90.2 -2 -92.2M9.6 -90.8C12 -89.4 14.4 -88.6 16.4 -88.2',
    gstrap: 'M-21 -92.6C-13 -98.4 13 -98.4 21 -92.6L20.7 -88.6C13 -94.4 -13 -94.4 -20.7 -88.6Z',
    gglint: 'M-2.7 -1C-2.1 -2.5 -.7 -3.1 .7 -2.9',
    bowL: 'M0 0C-3.4 -5.4 -9.4 -6.4 -10.8 -3.4C-11.8 -.6 -10.4 3.6 -8 4.4C-5 5 -2 2.6 0 0Z',
    bowLsh: 'M0 0C-2 2.6 -5 5 -8 4.4C-9.2 4 -10 2.9 -10.6 1.5C-7.4 2.6 -3.6 2 0 0Z',
    eye: 'M-4.1 .3C-3.4 -4.2 3.4 -4.2 4.1 .3C3.2 3.4 -3.2 3.4 -4.1 .3Z',
    lash: 'M-4.3 .2C-3.4 -4.5 3.2 -4.6 4.4 -.2L6.1 -1.9',
    brow: 'M3.8 -82.6C6.6 -84.2 10 -84 12.6 -81.8',
    mouth: 'M-8 -65.8C-3 -64.2 3 -64.2 8 -65.8C7.4 -61.2 3.4 -59.2 0 -59.2C-3.4 -59.2 -7.4 -61.2 -8 -65.8Z',
    teeth: 'M-7.5 -65.5C-3 -64 3 -64 7.5 -65.5L6.9 -63.1C3 -62.1 -3 -62.1 -6.9 -63.1Z',
    tongue: 'M-3.6 -60.2C-1.6 -61.6 1.6 -61.6 3.6 -60.2C2 -59.3 -2 -59.3 -3.6 -60.2Z',
    dimple: 'M8 -65.8C9.2 -66.2 9.8 -67 9.9 -68',
    gcuff: 'M-5 -8.6L5 -8.6L4.7 -4.4L-4.7 -4.4Z'
  };
  function occhioJ(c, x, y, W, D1, o) {
    c.save(); c.translate(x, y);
    if (D1) FS(c, ME.eye, CARTA, W * .5); else F(c, ME.eye, CARTA);
    dot(c, 0, .2, 2.3, INK, 0); if (D1) dot(c, -.9, -.8, .8, CARTA, 0);
    c.scale(o, 1); S(c, ME.lash, D1 ? W * .85 : 1.6);
    c.restore();
  }
  function fiocco(c, x, y, rot, k, W, D1) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); W /= k;
    FSH(c, ME.bowL, SENAPE, D1 && ME.bowLsh, SENAPE2, W * .85);
    c.save(); c.scale(-1, -1); FSH(c, ME.bowL, SENAPE, D1 && ME.bowLsh, SENAPE2, W * .85); c.restore();
    dot(c, 0, 0, 2.7, SENAPE, D1 ? W * .8 : 0);
    c.restore();
  }
  // guanto da lavoro senape: il pugno del kit, con il polsino
  function guantoL(c, x, y, rot, W, D1, o) {
    if (D1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(1.12, 1.12); FS(c, ME.gcuff, SENAPE2, W * .8 / 1.12); c.restore(); }
    pugnoT(c, x, y, rot, W, D1, o, SENAPE, SENAPE2);
  }
  function mec(c, x, y, s, t) {
    t = t || 0;
    var W = K.contorno(s), w = W * .55, D1 = s >= .58, D2 = s >= 1.35,
        br = Math.sin(t * 2.2), by = -.7 * br, hy = -1.1 * br;
    apri(c, x, y, s);
    K.ombraTerra(c, 29);
    /* scarponi e gambe della salopette: fermi a terra */
    mirror(c, function () {
      FSH(c, B.boot, STIV, D1 && B.bootSh, SCARPA, W);
      if (D1) { F(c, B.sole, INK); S(c, ME.toe, w); }
    });
    FSH(c, B.legR, PETR, D1 && B.legRsh, PETR2, W);
    c.save(); c.scale(-1, 1); F(c, B.legR, PETR); if (D1) F(c, B.legRshM, PETR2); S(c, B.legR, W); c.restore();
    mirror(c, function () { if (D1) { FS(c, B.cuff, PETR3, w * 1.2); S(c, B.knee, w); } else F(c, B.cuff, PETR3); });
    if (D2) { c.strokeStyle = SENAPE; c.setLineDash([1.5, 1.5]); c.lineCap = 'butt'; mirror(c, function () { S(c, B.seam, .75); }); c.setLineDash([]); c.lineCap = 'round'; c.strokeStyle = INK; }
    /* busto: respira */
    c.save(); c.translate(0, by);
    FS(c, ME.tee, CARTA, W); F(c, ME.pit, CARTA);
    mirror(c, function (o) { if (D1) FS(c, ME.strap, o > 0 ? PETR2 : PETR, w * 1.2); else F(c, ME.strap, PETR); });
    FSH(c, ME.bib, PETR, ME.bibSh, PETR2, W);
    if (D1) { S(c, ME.pocket, w); S(c, ME.waist, w); }
    mirror(c, function () { dot(c, 7.5, -50.2, 1.6, SENAPE, D1 ? w * .8 : 0); });
    /* braccio col pugno sul fianco (a sinistra per chi guarda) */
    c.save(); c.scale(-1, 1);
    FS(c, ME.arm, PELLE, W); if (D1) FS(c, ME.sleeve, CARTA, w * 1.2); else F(c, ME.sleeve, CARTA);
    guantoL(c, 20.6, -30.6, 1.02, W, D1, 0);
    c.restore();
    /* braccio destro, chiave sulla spalla, pugno che la regge */
    FSH(c, ME.armK, PELLE, D1 && ME.armKsh, PELLE2, W); if (D1) FS(c, ME.sleeveK, CARTA, w * 1.2); else F(c, ME.sleeveK, CARTA);
    c.save(); c.translate(16.6, -43.8); c.rotate(.35);
    FSH(c, ME.key, ACC, ME.keySh, ACC2, W); if (D2) S(c, ME.keyLn, w * .8);
    c.restore();
    guantoL(c, 16.6, -43.8, 1.9, W, D1, -1);
    c.restore();
    /* testa */
    c.save(); c.translate(0, hy - 58); c.rotate(.03 + .012 * br); c.translate(0, 58);
    FSH(c, ME.tail, BIONDO, ME.tailSh, BIONDO2, W); if (D1) S(c, ME.tailLn, w);
    K.orecchie(c, W, D1);
    F(c, ME.head, PELLE); F(c, ME.headSh, PELLE2); S(c, ME.head, W);
    occhioJ(c, -7.8, -75.2, W, D1, -1); occhioJ(c, 7.8, -75.2, W, D1, 1);
    mirror(c, function () { S(c, ME.brow, D1 ? W * .7 : 1.4); });
    K.naso(c, 0, -70.6, .85, W, D1);
    if (D1) { F(c, ME.mouth, POMO2); F(c, ME.tongue, POMO); F(c, ME.teeth, CARTA); S(c, ME.mouth, w * 1.15); S(c, ME.dimple, w); }
    else FS(c, ME.mouth, CARTA, 1.5);
    /* capelli, occhialoni, fiocco */
    FSH(c, ME.hair, BIONDO, D1 && ME.hairSh, BIONDO2, W); if (D1) S(c, ME.hairLn, w);
    FS(c, ME.gstrap, CUOIO, D1 ? w * 1.1 : W * .5);
    if (D1) { c.fillStyle = STIV; c.lineWidth = w; c.beginPath(); c.rect(-2.6, -99.4, 5.2, 3.6); c.fill(); c.stroke(); }
    mirror(c, function () {
      dot(c, 8.5, -96.6, 6.5, STIV, W); dot(c, 8.5, -96.6, 4.3, PETR3, D1 ? w : 0);
      if (D1) { c.save(); c.translate(8.5, -96.6); c.strokeStyle = CARTA; S(c, ME.gglint, 1.25); c.restore(); c.strokeStyle = INK; }
    });
    fiocco(c, -19, -105.2, -.5, 1.2, W, D1);
    c.restore();
    c.restore();
  }

  /* ================= IL MAGO (tat) ================= */
  var TA = {
    shine: 'M14.8 -6.5C16.6 -5.5 18.6 -4.9 20.6 -4.5',
    crease: 'M9.6 -29L9.8 -10',
    cape: 'M-12 -60L-22 -58.5L-40.5 -45.5C-42 -38 -40 -21 -34.6 -5.6C-30 -2.6 -24 -2.6 -20 -5C-14 -2 -6 -1.4 0 -3C6 -1.4 14 -2 20 -5C24 -2.6 27 -3.4 28.6 -6.4C31.6 -23 31 -44 24.5 -57L12 -60Z',
    capeSh: 'M17 -58.6L24.5 -57C31 -44 31.6 -23 28.6 -6.4C27 -3.4 24 -2.6 20 -5C23 -22 22.6 -44 17 -58.6Z',
    capeFold: 'M-37 -42L-31.4 -5L-26.4 -4.2Z',
    capeLn: 'M-30.6 -40L-20 -6M-22 -30L-13 -4.6',
    edgeL: 'M-22 -58.5L-40.5 -45.5C-42 -38 -40 -21 -34.6 -5.6L-31.8 -4.6C-36.4 -21 -38.2 -36 -37.2 -43.4L-21 -55Z',
    edgeR: 'M24.5 -57C31 -44 31.6 -23 28.6 -6.4L25.8 -4.2C28.6 -23 28 -43 22.4 -55Z',
    collar: 'M9 -59L18.4 -66L23 -57L13 -55.4Z',
    vest: 'M-13.4 -60.6L13.4 -60.6L15 -34.4L6.5 -28.8L0 -33.4L-6.5 -28.8L-15 -34.4Z',
    vestSh: 'M9 -60.6L13.4 -60.6L15 -34.4L8.4 -30C10.6 -39 11 -51 9 -60.6Z',
    shirt: 'M-8 -61L0 -42.4L8 -61Z',
    bow: 'M0 -53.4L-8.8 -57.2L-8.8 -49.2L0 -52.6L8.8 -49.2L8.8 -57.2Z',
    bowSh: 'M0 -53.4L8.8 -57.2L8.8 -49.2L0 -52.6Z',
    armL: 'M-14.4 -59.8C-20 -61.8 -26.4 -60.4 -29.6 -56.4L-38 -46.2L-31.6 -40.4L-23.6 -48.4L-15.6 -49.6Z',
    armLsh: 'M-36.6 -45L-31.6 -40.4L-23.6 -48.4L-15.6 -49.6L-15.4 -52.4L-25 -51Z',
    armR: 'M14.6 -59.6C20.6 -61.2 27 -59 29.6 -54L37 -42.4C38.8 -39 37.6 -35.4 34.2 -34.6C31.4 -34 28.6 -35.2 27.2 -37.8L21.4 -49.4Z',
    armRsh: 'M33 -48.6L37 -42.4C38.8 -39 37.6 -35.4 34.2 -34.6C33 -34.3 31.8 -34.4 30.8 -34.8C34 -37.4 35 -43 33 -48.6Z',
    foreR: 'M27.6 -40.6L28 -46.6L37 -46.6L38.2 -41C39 -37 36.4 -34.4 33 -34.4C29.8 -34.4 27.8 -37 27.6 -40.6Z',
    foreRsh: 'M34 -46.6L37 -46.6L38.2 -41C39 -37 36.4 -34.4 33 -34.4C35.6 -37.4 35.8 -42.4 34 -46.6Z',
    stems: 'M32.4 -55L30 -66M33 -55L37.4 -68M33.6 -55L40 -61M33 -45L32.6 -39.6',
    leaf: 'M36 -53.6C38.6 -56.2 42.2 -55.8 43.6 -53.6C41.6 -51.2 38.2 -51.4 36 -53.6Z',
    leafLn: 'M37.6 -53.6L42.4 -53.6',
    rose: 'M-1.9 -.5C-1.7 -2.6 1.9 -2.6 2.1 -.2C2.3 2.1 -1 2.5 -1.3 .6',
    roseSh: 'M1.6 -4.5C4.2 -3.5 5.4 -.6 4.6 2C3.8 4 1.8 5 0 4.8C2.8 2.8 3.4 -1.4 1.6 -4.5Z',
    faceSh: 'M-18.6 -90L18.6 -90L18.8 -82.4C10 -79.8 -10 -79.8 -18.8 -82.4Z',
    burn: 'M17.2 -89L20.3 -89L20.1 -73.4L17.5 -76.6Z',
    stache: 'M0 -67.4C-3.4 -69.4 -8.6 -69 -11.6 -66.6C-13.6 -65 -15.4 -65.4 -16.6 -68.2C-17.8 -64 -15.6 -60.8 -11.8 -61.4C-7.6 -62 -3.6 -63.6 0 -63.8C3.6 -63.6 7.6 -62 11.8 -61.4C15.6 -60.8 17.8 -64 16.6 -68.2C15.4 -65.4 13.6 -65 11.6 -66.6C8.6 -69 3.4 -69.4 0 -67.4Z',
    smile: 'M-4.4 -63.5C-1.6 -62.5 1.6 -62.5 4.4 -63.5C3 -60.8 -3 -60.8 -4.4 -63.5Z',
    goat: 'M-5.6 -60C-2.6 -60.9 2.6 -60.9 5.6 -60C5.2 -58 3 -56.5 0 -56.3C-3 -56.5 -5.2 -58 -5.6 -60Z',
    browL: 'M-13.4 -80.2C-10.6 -82.8 -6.4 -82.8 -3.4 -80.6L-3.8 -78.6C-6.6 -80.4 -10 -80.4 -12.6 -78.2Z',
    crown: 'M-15 -90.4C-15.6 -100 -16.4 -110 -17.4 -117.6C-8 -120.2 8 -120.2 17.4 -117.6C16.4 -110 15.6 -100 15 -90.4C8 -88 -8 -88 -15 -90.4Z',
    crownSh: 'M10.4 -119C12.8 -118.6 15.2 -118.2 17.4 -117.6C16.4 -110 15.6 -100 15 -90.4C13.2 -89.8 11.2 -89.3 9.2 -89C11.6 -98 12.2 -109 10.4 -119Z',
    crownHi: 'M-14.2 -116L-12 -116.5L-10.6 -99.6L-12.8 -99.2Z',
    top: 'M-17.4 -117.6C-8 -120.2 8 -120.2 17.4 -117.6C8 -115.6 -8 -115.6 -17.4 -117.6Z',
    band: 'M-15.5 -97.8C-8 -95.4 8 -95.4 15.5 -97.8L15 -90.4C8 -88 -8 -88 -15 -90.4Z',
    bandSh: 'M9.8 -96.2C11.8 -96.6 13.8 -97.2 15.5 -97.8L15 -90.4C13.2 -89.8 11.2 -89.3 9.2 -89Z',
    card: 'M3.4 -93.4L5.2 -106.4L12.6 -105.4L10.8 -92.4Z',
    pip: 'M8 -103.4L9.9 -100.4L7.6 -97.8L5.7 -100.8Z',
    brim: 'M-27.4 -90.4C-26 -85.4 -13 -83 0 -83C13 -83 26 -85.4 27.4 -90.4C26.4 -92.6 22 -92 15 -90.4C8 -88 -8 -88 -15 -90.4C-22 -92 -26.4 -92.6 -27.4 -90.4Z',
    brimSh: 'M12 -83.8C20 -84.8 26.2 -86.8 27.4 -90.4C26.4 -92.6 22 -92 15 -90.4C17.4 -88 16 -85.2 12 -83.8Z'
  };
  var ROSE = [[30, -68.6], [37.8, -71.2], [41, -62.8]];
  function tat(c, x, y, s, t) {
    t = t || 0;
    var W = K.contorno(s), w = W * .55, D1 = s >= .58, D2 = s >= 1.35,
        br = Math.sin(t * 1.9), by = -.65 * br, hy = -1 * br, i, p;
    apri(c, x, y, s);
    K.ombraTerra(c, 30);
    /* mantello dietro a tutto: fodera petrolio, bordo scuro */
    c.save(); c.translate(0, by);
    F(c, TA.cape, PETR); F(c, TA.capeSh, PETR2); if (D1) { F(c, TA.capeFold, PETR2); S(c, TA.capeLn, w); }
    F(c, TA.edgeL, CUOIO); F(c, TA.edgeR, CUOIO2); S(c, TA.cape, W);
    c.restore();
    /* scarpe lucide e pantaloni scuri */
    mirror(c, function () {
      FS(c, G.shoe, CUOIO2, W);
      if (D1) { c.strokeStyle = CUOIO3; S(c, TA.shine, 1.2); c.strokeStyle = INK; }
    });
    F(c, G.legR, CUOIO); if (D1) F(c, G.legRsh, CUOIO2);
    c.save(); c.scale(-1, 1); F(c, G.legR, CUOIO); if (D1) F(c, G.legRshM, CUOIO2); c.restore();
    if (D2) { c.strokeStyle = CUOIO3; mirror(c, function () { S(c, TA.crease, .8); }); c.strokeStyle = INK; }
    mirror(c, function () { S(c, G.legR, W); });
    /* busto: respira */
    c.save(); c.translate(0, by);
    if (D1) mirror(c, function (o) { FS(c, TA.collar, o > 0 ? CUOIO2 : CUOIO, W); });
    FSH(c, TA.vest, CUOIO, TA.vestSh, CUOIO2, W);
    if (D1) FS(c, TA.shirt, CARTA, w); else F(c, TA.shirt, CARTA);
    if (D1) { dot(c, 0, -38.8, 1.25, SENAPE, 0); dot(c, 0, -35, 1.25, SENAPE, 0); }
    FSH(c, TA.bow, SENAPE, D1 && TA.bowSh, SENAPE2, D1 ? w * 1.2 : W * .6);
    c.fillStyle = SENAPE; c.lineWidth = w; c.beginPath(); c.rect(-2, -55.6, 4, 5); c.fill(); if (D1) c.stroke();
    /* braccio che tiene aperto il mantello */
    FSH(c, TA.armL, CARTA, D1 && TA.armLsh, PAGLIA, W);
    pugnoT(c, -36, -41.4, .8, W, D1, 0, CARTA, PAGLIA);
    /* braccio con le rose */
    FSH(c, TA.armR, CARTA, TA.armRsh, PAGLIA, W);
    c.strokeStyle = PETR2; S(c, TA.stems, D1 ? 1.5 : 2); c.strokeStyle = INK;
    if (D1) FS(c, TA.leaf, PETR, w * 1.1); if (D2) S(c, TA.leafLn, w * .7);
    for (i = 0; i < 3; i++) {
      p = ROSE[i]; dot(c, p[0], p[1], 5, POMO, D1 ? W * .8 : W * .6);
      if (D1) { c.save(); c.translate(p[0], p[1]); F(c, TA.roseSh, POMO2); S(c, TA.rose, w * .9); c.restore(); }
    }
    FSH(c, TA.foreR, CARTA, TA.foreRsh, PAGLIA, W);
    pugnoT(c, 32.8, -50.6, Math.PI, W, D1, 1, CARTA, PAGLIA);
    c.restore();
    /* testa */
    c.save(); c.translate(0, hy - 58); c.rotate(.025 + .01 * br); c.translate(0, 58);
    orecchieT(c, W, D1, PS2);
    F(c, B.head, PS2); F(c, B.headSh, PS2o); F(c, TA.faceSh, PS2o); S(c, B.head, W);
    mirror(c, function () { if (D1) FS(c, TA.burn, NERO, w * 1.1); else F(c, TA.burn, NERO); });
    occhioT(c, -7.8, -75.2, W, D1, .5, PS2o, 1); occhioT(c, 7.8, -75.2, W, D1, .5, PS2o, 1);
    c.save(); c.translate(0, -1); F(c, TA.browL, INK); c.translate(0, -1.4); c.scale(-1, 1); F(c, TA.browL, INK); c.restore();
    if (D1) FS(c, TA.smile, CARTA, w * .9);
    if (D1) FS(c, TA.goat, NERO, w * 1.1);
    FS(c, TA.stache, NERO, D1 ? w * 1.2 : W * .5);
    nasoT(c, 0, -70.6, 1, W, D1, PS2o);
    /* cilindro, un po' di traverso */
    c.translate(0, -92); c.rotate(.07); c.translate(0, 89.4);
    F(c, TA.crown, CUOIO); F(c, TA.crownSh, CUOIO2); if (D1) F(c, TA.crownHi, CUOIO3);
    if (D1) { FS(c, TA.card, CARTA, w * 1.1); F(c, TA.pip, POMO); } else F(c, TA.card, CARTA);
    F(c, TA.band, PETR); if (D1) { F(c, TA.bandSh, PETR2); S(c, TA.band, w * 1.1); }
    S(c, TA.crown, W); if (D1) FS(c, TA.top, CUOIO3, w * 1.1);
    FSH(c, TA.brim, CUOIO, TA.brimSh, CUOIO2, W);
    c.restore();
    c.restore();
  }

  root.FUM = root.FUM || {};
  root.FUM.pic = pic; root.FUM.mec = mec; root.FUM.tat = tat;
})(typeof window !== 'undefined' ? window : globalThis);

/* banda_b.js — PROVA stile fumetto "Albo d'epoca": tre della banda, con la mano del Ciotto e di Gigio.
 *
 *   FUM.cas(ctx,x,y,s,t)   Dita d'Oro, la scassinatrice
 *   FUM.aut(ctx,x,y,s,t)   Il Freccia, l'autista della fuga
 *   FUM.art(ctx,x,y,s,t)   Miccia, l'artificiere
 *
 * Serve personaggi.js caricato prima (usa FUMKIT). Stesse regole: (x,y) = punto a terra tra i piedi,
 * s=1 circa 110 px di altezza, t = secondi (solo respiro). Solo Path2D in cache, fill e stroke:
 * niente immagini, sfumature, shadowBlur, filtri, clip.
 * Codice colore della banda: petrolio + senape.
 * Dettaglio come nei due approvati: D1 = s>=.58, D2 = s>=1.35. In campo (s=.4) sono 51 (cas), 61 (aut)
 * e 59 (art) chiamate di fill/stroke; in grande 101, 124 e 134.
 */
(function (root) {
  'use strict';
  var K = root.FUMKIT, P = K.P, F = K.F, S = K.S, FS = K.FS, FSH = K.FSH, dot = K.dot, mirror = K.mirror, B = K.B, G = K.G,
      INK = K.INK, CARTA = K.CARTA, PAGLIA = K.PAGLIA, SENAPE = K.SENAPE, SENAPE2 = K.SENAPE2, PETR = K.PETR, PETR2 = K.PETR2, PETR3 = K.PETR3,
      PELLE = K.PELLE, PELLE2 = K.PELLE2, CUOIO = K.CUOIO, CUOIO2 = K.CUOIO2, CUOIO3 = K.CUOIO3, CAST = K.CAST, CAST2 = K.CAST2, CAST0 = K.CAST0,
      STIV = K.STIV, SCARPA = K.SCARPA, GUANTO = K.GUANTO, GESSO = K.GESSO, TAU = K.TAU;
  /* tinte in piu', piatte e calde, tenute dentro la palette */
  var RAME = '#d9622b', RAME2 = '#a8441c', RAME3 = '#ef8f52',           // caschetto rosso-arancio: base, ombra, riflesso
      BAFFO = '#d6ccb6', BAFFO2 = '#a9997f',                            // grigio dei baffi: base, ombra
      BRUNA = '#a96b40', BRUNA2 = '#854e2c',                            // pelle scura: base, ombra
      GUANTO2 = '#4c2f1c', STIV2 = '#432a1b', SENAPE3 = '#f9c664';      // ombre e un riflesso

  /* ---- pezzi del kit ricopiati perche' nel kit hanno il colore fisso (pugno e orecchie in altre tinte) ---- */
  var EAR = 'M18.6 -82.2C23.4 -83.4 25.2 -79.8 24.7 -76.2C24.2 -72.6 21.6 -71 18.6 -72.2Z',
      EARIN = 'M20.6 -79.6C22.5 -79.7 22.7 -77.2 21.4 -75.2',
      NOSE = 'M-1.8 -4.6C-3.9 -1.6 -4.8 2.3 -1.5 3.2C1.4 4 3.8 2.6 3.3 .2',
      NOSESH = 'M-3.4 2.3C-1.4 5 2.6 4.8 3.5 1.4C2.3 3.3 -1.3 3.8 -3.4 2.3Z',
      FIST = 'M-4.6 -4.2C-4.8 -5.4 -3 -5.6 0 -5.6C3 -5.6 4.8 -5.4 4.6 -4.2L5.3 1.2C5.6 3.9 3.8 5.3 0 5.3C-3.8 5.3 -5.6 3.9 -5.3 1.2Z',
      FISTSH = 'M2.2 -5.5C4 -5.5 4.8 -5.2 4.6 -4.2L5.3 1.2C5.6 3.9 3.8 5.3 0 5.3C2.6 3.6 3 -1.5 2.2 -5.5Z',
      FINGERS = 'M-2.7 1.7L-2.7 4.7M0 2.1L0 5.1M2.7 1.7L2.7 4.7',
      THUMB = 'M3.7 -3.7C6.3 -4.2 7.9 -1.9 7.3 .8C6.9 2.6 5 2.7 4.6 1.2C4.3 -.3 4.1 -2 3.7 -3.7Z',
      WRIST = 'M-4.7 -5.4L4.7 -5.4L4.9 -2.6L-4.9 -2.6Z';
  // pugno a tinta libera (guanto intero o pelle d'altro tono). polso in alto, nocche in basso; o = lato del pollice
  function pugnoC(c, x, y, rot, W, D1, o, f, f2, polso, k) {
    k = k || 1.12;
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); W /= k;
    c.fillStyle = f; c.fill(P(FIST)); if (D1) F(c, FISTSH, f2);
    if (polso && D1) F(c, WRIST, polso);
    S(c, FIST, W);
    if (D1) S(c, FINGERS, W * .5);
    if (o && D1) { c.scale(o, 1); FS(c, THUMB, f, W * .8); }
    c.restore();
  }
  function orecchieC(c, W, D1, f) { mirror(c, function () { FS(c, EAR, f, W); if (D1) S(c, EARIN, W * .5); }); }
  function nasoC(c, x, y, k, W, D1, f2) {
    c.save(); c.translate(x, y); c.scale(k, k); if (D1) F(c, NOSESH, f2); S(c, NOSE, (D1 ? W * .62 : 1.7) / k); c.restore();
  }
  function testa(c, hy, rot0) { c.save(); c.translate(0, hy - 58); c.rotate(rot0); c.translate(0, 58); }
  function avvio(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.setLineDash([]);
  }

  /* ================= DITA D'ORO (cas) ================= */
  var C = {
    leg: 'M0 -35.5L15.8 -35.5C17 -27 16.6 -16 15.7 -8.6L3.9 -8.6C3.7 -13.4 2.5 -18.2 0 -21.8Z',
    legSh: 'M10.6 -35.5L15.8 -35.5C17 -27 16.6 -16 15.7 -8.6L11.4 -8.6C12.4 -16 12.4 -27 10.6 -35.5Z',
    legShM: 'M3.9 -8.6C3.7 -13.4 2.5 -18.2 0 -21.8L0 -35.5L3.2 -35.5C3.6 -25 6.4 -15 8 -8.6Z',
    shoeSh: 'M9.6 -8.4L13.6 -8.4C14.6 -6 17.2 -5 20.2 -4.6C23.8 -4 24.9 -1.5 24.3 0L13 0C13.4 -3 12.4 -6 9.6 -8.4Z',
    body: 'M-9 -61L-14.6 -59.4C-16.6 -52 -16 -42 -16.4 -31L16.4 -31C16 -42 16.6 -52 14.6 -59.4L9 -61Z',
    bodySh: 'M9 -61L14.6 -59.4C16.6 -52 16 -42 16.4 -31L11 -31C12.6 -41 12.4 -52 9 -61Z',
    hemLn: 'M-16 -39.4L16 -39.4',
    collar: 'M-10.8 -62.4L10.8 -62.4L11.6 -53.6C5 -50.6 -5 -50.6 -11.6 -53.6Z',
    collarLn: 'M-7.4 -55.6L-7 -52.4M-3.6 -54.6L-3.4 -51.4M0 -54.4L0 -51.2M3.6 -54.6L3.4 -51.4M7.4 -55.6L7 -52.4',
    strap: 'M-15.6 -57.4L-10.6 -59.6L16.6 -37.4L16.2 -31.4L12.6 -31.4Z',
    strapLn: 'M-3 -47.2L.6 -50.2M3.4 -42L7 -45',
    belt: 'M-16.2 -37L16.2 -37L16.6 -31L-16.6 -31Z',
    pouch: 'M7.6 -36.6L18.4 -36.6L19 -25.6C15.6 -23.8 10.8 -23.8 7.2 -25.6Z',
    pouchFl: 'M7.6 -36.6L18.4 -36.6L18.6 -31.6C15 -29.8 11 -29.8 7.4 -31.6Z',
    picks: 'M10.4 -36.8L9.8 -42.4L8 -43M13.4 -36.8L13.6 -43.8L15.4 -44.4M16.2 -36.8L17.4 -41.4L19.2 -40.8',
    armL: 'M-12.4 -59.6C-17.6 -61.2 -23 -58.8 -24.2 -53.2C-25.8 -46.2 -26.6 -39.4 -26 -32.6L-17.8 -32C-18.2 -38 -17.8 -43.6 -16.8 -49Z',
    cuffL: 'M-26.7 -38L-17.4 -37.4L-17.7 -30.6L-26.2 -31.2Z',
    armR: 'M12.4 -59.6C17.6 -61.2 22.8 -59.2 24.8 -54.4L29.4 -43.4L33.8 -50.4L40.6 -46.2L33.2 -33.8C31 -30.4 26.4 -30.6 24.4 -34L14.6 -49Z',
    armRsh: 'M40.6 -46.2L33.2 -33.8C31 -30.4 26.4 -30.6 24.4 -34L22.8 -36.6C25.4 -34.2 29.2 -34.6 31 -37.6L37.6 -48.1Z',
    cuffR: 'M32.4 -52.2L42 -46.3L38.4 -40.5L28.8 -46.4Z',
    foldR: 'M27 -40.6L29.6 -38.4',
    key: 'M-2 -15.7L-2 -40L8.6 -40L8.6 -35L4.9 -35L4.9 -32.4L8.6 -32.4L8.6 -27.4L2 -27.4L2 -15.7A8 8 0 1 1 -2 -15.7ZM4 -8A4 4 0 1 0 -4 -8A4 4 0 1 0 4 -8Z',
    keySh: 'M.5 -40L8.6 -40L8.6 -35L4.9 -35L4.9 -32.4L8.6 -32.4L8.6 -27.4L2 -27.4L2 -15.7L.5 -15.9Z',
    keyLn: 'M-2 -19.4L2 -19.4M-2 -21.8L2 -21.8',
    head: B.head, headSh: B.headSh,
    hairB: 'M-19 -96C-25.4 -90 -26 -74 -25 -65C-24.4 -60 -20.6 -58.4 -17.4 -61L-14 -80L14 -80L17.4 -61C20.6 -58.4 24.4 -60 25 -65C26 -74 25.4 -90 19 -96Z',
    hair: 'M-18.4 -61C-21.2 -58.6 -24.6 -60.2 -25 -65C-26 -74 -25.6 -88 -21 -95L21 -95C25.6 -88 26 -74 25 -65C24.6 -60.2 21.2 -58.6 18.4 -61C17.4 -66 16.8 -71.6 16.6 -77.6C16.4 -81.6 15.9 -85 14.6 -87.6C8 -86.6 -1.6 -88.6 -6.4 -92.6C-8.4 -89 -12 -86.2 -16.6 -84.8C-16.6 -75.6 -17.2 -66.6 -18.4 -61Z',
    hairSh: 'M18.4 -61C21.2 -58.6 24.6 -60.2 25 -65C26 -74 25.6 -88 21 -95L17 -95C21 -88 21.8 -72 21 -64.6C20.6 -62.4 19.6 -61 18.4 -61Z',
    hairHi: 'M-22.6 -84C-23.4 -77 -23.2 -70 -22.4 -65.6C-21.4 -70.4 -21 -78 -20.4 -86Z',
    hairLn: 'M-6.4 -92.6C-5 -93.6 -3.4 -94.2 -1.6 -94.4M4.6 -87.8C7 -89 9 -90.8 10.2 -93',
    eye: 'M-4.6 .2C-3.2 -4.1 3.2 -4.1 4.6 .2C3.2 3.2 -3.2 3.2 -4.6 .2Z',
    lid: 'M-4.8 .2C-3.3 -4.5 3.3 -4.5 4.8 .2C2.8 -2.5 -2.8 -2.5 -4.8 .2Z',
    lidLn: 'M-5 .3C-2.9 -2.7 2.9 -2.7 5 .3',
    lash: 'M5 .3L6.5 -1.3',
    browL: 'M-12.2 -83.4C-9.8 -84.8 -6.6 -84.8 -4.2 -83.6',
    browR: 'M3.8 -84.4C6.4 -86.4 9.8 -86.4 12.4 -84.6',
    rimSh: 'M-4.6 -2.2C-4 -3.6 -3 -4.4 -1.6 -4.8L-2 -3.6C-2.8 -3.2 -3.4 -2.6 -3.8 -1.8Z',
    bridge: 'M-1.7 -76.6C-.6 -77.6 .6 -77.6 1.7 -76.6',
    mouth: 'M-6.6 -62.8C-2.6 -61 3.4 -61.5 8.4 -65.4',
    hook: 'M8.4 -65.4C9.7 -66 10.3 -67.2 10.2 -68.4',
    lip: 'M-2.4 -59.2C-.6 -58.5 1.6 -58.6 3.4 -59.5',
    beret: 'M-21 -93.6C-26 -98.6 -22 -106.6 -8 -108.8C6 -110.8 21 -108 24.6 -102C26.6 -98.4 24 -94.6 20 -93.6C8 -97 -9 -97 -21 -93.6Z',
    beretSh: 'M11 -109.2C17.6 -108 22.8 -105.2 24.6 -102C26.6 -98.4 24 -94.6 20 -93.6C17.6 -94.3 15 -94.9 12.4 -95.3C17.8 -98.6 17.8 -105 11 -109.2Z',
    beretHi: 'M-20.4 -99.8C-17.6 -103.6 -11.6 -106.2 -4.6 -107C-9.8 -105.2 -14.6 -102.6 -17.2 -98.8Z',
    band: 'M-21 -93.6C-9 -97 8 -97 20 -93.6L19.6 -90.8C8 -94 -9 -94 -20.4 -90.6Z',
    stem: 'M.4 -109.2L1 -113L4.2 -112.8L3.8 -109.3Z'
  };
  function occhioC(c, x, y, W, D1, px, o, lidF) {
    c.save(); c.translate(x, y);
    if (D1) FS(c, C.eye, CARTA, W * .5); else F(c, C.eye, CARTA);
    dot(c, px, .2, 2.05, INK, 0);
    if (D1) F(c, C.lid, lidF);
    S(c, C.lidLn, D1 ? W * .8 : 1.5);
    if (o && D1) { c.scale(o, 1); S(c, C.lash, W * .6); }
    c.restore();
  }
  function cas(c, x, y, s, t) {
    t = t || 0;
    var W = K.contorno(s), w = W * .55, D1 = s >= .58, D2 = s >= 1.35,
        br = Math.sin(t * 2), by = -.65 * br, hy = -1.05 * br;
    avvio(c, x, y, s);
    K.ombraTerra(c, 27);
    /* scarpe morbide petrolio e pantaloni scuri */
    mirror(c, function () { FSH(c, G.shoe, PETR, D1 && C.shoeSh, PETR2, W); if (D1) F(c, G.sole, INK); });
    FSH(c, C.leg, CUOIO, D1 && C.legSh, CUOIO2, W);
    c.save(); c.scale(-1, 1); F(c, C.leg, CUOIO); if (D1) F(c, C.legShM, CUOIO2); S(c, C.leg, W); c.restore();
    /* busto: respira */
    c.save(); c.translate(0, by);
    pugnoC(c, -21.9, -27.4, 0, W, D1, 1, SENAPE, SENAPE2, 0, D1 ? 1.12 : 1.34);
    FSH(c, C.body, CUOIO, C.bodySh, CUOIO2, W);
    if (D1) FS(c, C.strap, PETR, w * 1.2); else F(c, C.strap, PETR);
    if (D2) { c.strokeStyle = PAGLIA; S(c, C.strapLn, 1.2); c.strokeStyle = INK; }
    if (D1) FS(c, C.belt, PETR, w * 1.2); else F(c, C.belt, PETR);
    c.fillStyle = SENAPE; c.lineWidth = w; c.beginPath(); c.rect(-4, -37.8, 8, 7.4); c.fill();
    if (D1) { c.stroke(); c.fillStyle = INK; c.fillRect(-1.7, -35.8, 3.4, 3.2); }
    if (D1) { S(c, C.picks, 1.2 + w * 1.4); c.strokeStyle = GESSO; S(c, C.picks, 1.2); c.strokeStyle = INK; FS(c, C.pouch, PETR, w * 1.2); FS(c, C.pouchFl, PETR2, w); dot(c, 13, -32.2, 1.1, SENAPE, 0); }
    else F(c, C.pouch, PETR);
    FS(c, C.collar, CUOIO3, D1 ? w * 1.25 : w); if (D2) { c.strokeStyle = CUOIO; S(c, C.collarLn, .8); c.strokeStyle = INK; }
    /* braccio sinistro lungo il fianco */
    FS(c, C.armL, CUOIO, W); FS(c, C.cuffL, SENAPE, D1 ? w * 1.2 : w);
    /* braccio destro alzato con la chiave */
    FSH(c, C.armR, CUOIO, C.armRsh, CUOIO2, W); if (D1) S(c, C.foldR, w); FS(c, C.cuffR, SENAPE, D1 ? w * 1.2 : w);
    c.save(); c.translate(38.4, -51.6); c.rotate(.3); c.translate(0, 3.5);
    FSH(c, C.key, SENAPE, D1 && C.keySh, SENAPE2, D1 ? W * .85 : W * .7); if (D2) S(c, C.keyLn, w * .8);
    c.restore();
    pugnoC(c, 38.4, -51.6, 3.68, W, D1, 1, SENAPE, SENAPE2, 0, D1 ? 1.12 : 1.3);
    c.restore();
    /* testa */
    testa(c, hy, -.03 - .011 * br);
    F(c, C.head, PELLE); F(c, C.headSh, PELLE2); S(c, C.head, W);
    occhioC(c, -7.8, -75.4, W, D1, 1.1, -1, PELLE2); occhioC(c, 7.8, -75.4, W, D1, 1.1, 1, PELLE2);
    K.naso(c, .2, -69.6, .86, W, D1);
    S(c, C.mouth, D1 ? W * .72 : 2.1); if (D1) { S(c, C.hook, w); S(c, C.lip, w * .8); }
    /* caschetto */
    FSH(c, C.hair, RAME, C.hairSh, RAME2, W); if (D1) { F(c, C.hairHi, RAME3); S(c, C.hairLn, w); }
    if (D1) { S(c, C.browL, W * .6); S(c, C.browR, W * .6); }
    /* occhiali tondi */
    c.lineWidth = D1 ? W * .62 : 1.7;
    c.beginPath(); c.moveTo(-1.5, -75.4); c.arc(-7.8, -75.4, 6.3, 0, TAU); c.moveTo(14.1, -75.4); c.arc(7.8, -75.4, 6.3, 0, TAU); c.stroke();
    if (D1) S(c, C.bridge, W * .62);
    if (D2) { c.save(); c.translate(-7.8, -75.4); F(c, C.rimSh, CARTA); c.translate(15.6, 0); F(c, C.rimSh, CARTA); c.restore(); }
    /* basco, un po' di traverso */
    c.translate(0, -94); c.rotate(.07); c.translate(0, 94);
    if (D1) FS(c, C.stem, CUOIO, w * 1.2);
    FSH(c, C.beret, CUOIO, C.beretSh, CUOIO2, W);
    if (D1) { F(c, C.beretHi, CUOIO3); FS(c, C.band, CUOIO2, w); }
    c.restore();
    c.restore();
  }

  /* ================= IL FRECCIA (aut) ================= */
  var A = {
    jack: 'M-9 -61L-20 -58.6C-23.6 -57 -24.8 -52 -24.4 -46.4C-25.4 -41 -24.8 -36 -22.6 -30.4L22.6 -30.4C24.8 -36 25.4 -41 24.4 -46.4C24.8 -52 23.6 -57 20 -58.6L9 -61Z',
    jackSh: 'M16.4 -59.4L20 -58.6C23.6 -57 24.8 -52 24.4 -46.4C25.4 -41 24.8 -36 22.6 -30.4L15.4 -30.4C19 -38 19.6 -49 16.4 -59.4Z',
    band: 'M-24.6 -50.4L24.6 -50.4L24.5 -44.6L-24.5 -44.6Z',
    bandSh: 'M18.4 -50.4L24.6 -50.4L24.5 -44.6L19.2 -44.6Z',
    hem: 'M-23.6 -35.4L23.6 -35.4L22.6 -30.4L-22.6 -30.4Z',
    ribs: 'M-18 -35L-17.6 -30.8M-12 -35L-11.8 -30.8M-6 -35L-6 -30.8M0 -35L0 -30.8M6 -35L6 -30.8M12 -35L11.8 -30.8M18 -35L17.6 -30.8',
    zip: 'M0 -52.5L0 -35.6',
    collar: 'M7 -61.4L15.6 -58.6L13.4 -51.6L1 -50.8L.4 -54.6Z',
    scarf: 'M-12.4 -62.6L12.4 -62.6L13 -55C5.4 -51.6 -5.4 -51.6 -13 -55Z',
    scarfSh: 'M6.4 -62.6L12.4 -62.6L13 -55C10.6 -54 8.2 -53.2 5.6 -52.8C7.6 -55.6 7.8 -59.4 6.4 -62.6Z',
    tail: 'M-9.6 -59.4C-17 -61.6 -23 -56.6 -30.4 -58.6C-36 -60.2 -41.6 -59.4 -47.6 -63.4L-45.6 -57.6L-50 -53C-43.4 -50.2 -38.4 -51.8 -33 -50C-26 -47.6 -19 -52.4 -10.6 -50.4Z',
    tailSh: 'M-50 -53C-43.4 -50.2 -38.4 -51.8 -33 -50C-26 -47.6 -19 -52.4 -10.6 -50.4L-10.4 -53C-18.6 -54.8 -25.6 -50.2 -32.4 -52.6C-37.8 -54.4 -42.4 -53.2 -47.8 -55.2Z',
    tailLn: 'M-39.8 -60L-41 -51.6M-36.6 -59.8L-37.6 -51.2',
    tailFold: 'M-21.4 -58.2C-20.6 -56 -20.8 -53.6 -21.8 -51.2',
    armL: G.armR, cuffL: G.cuffR,
    armR: 'M14.6 -59.6C20 -61.6 26.4 -59.6 29.6 -55.2L40.6 -44.2L33.8 -36.6L20.8 -47.6Z',
    armRsh: 'M40.6 -44.2L33.8 -36.6L20.8 -47.6L21.6 -50.2L33.2 -40.6L38.6 -46.2Z',
    cuffR: 'M35.2 -49.4L42.6 -42.4L36.2 -35.2L28.8 -42.2Z',
    cuffRln: 'M33 -47L39.6 -40.6M30.8 -44.6L37.4 -38.2',
    bandR: 'M24.4 -50.5L31.4 -53.4L35.4 -49.4L27.6 -44.4Z',
    bandL: 'M-20.7 -50.4L-30.5 -50.4L-31.7 -44.6L-22.2 -44.6Z',
    spokes: 'M-11 0L11 0M0 0L0 11',
    head: B.head, headSh: B.headSh,
    stache: 'M0 -68.8C-4 -70.8 -10 -69.8 -13.6 -67C-16.6 -64.8 -19.8 -65.4 -21.8 -69C-22.6 -62.8 -18.4 -59.6 -12.6 -60.2C-7.6 -60.8 -3.4 -62.4 0 -64.8C3.4 -62.4 7.6 -60.8 12.6 -60.2C18.4 -59.6 22.6 -62.8 21.8 -69C19.8 -65.4 16.6 -64.8 13.6 -67C10 -69.8 4 -70.8 0 -68.8Z',
    stacheSh: 'M0 -64.8C3.4 -62.4 7.6 -60.8 12.6 -60.2C18.4 -59.6 22.6 -62.8 21.8 -69C20.8 -64.6 17.4 -62.8 12.6 -63.2C8 -63.6 3.6 -65.2 0 -67Z',
    stacheLn: 'M-5.4 -68.4C-6.6 -66.4 -8.4 -64.6 -10.6 -63.4M-11 -66.6C-12.6 -64.8 -14.6 -63.4 -17 -62.8M5.4 -68.4C6.6 -66.4 8.4 -64.6 10.6 -63.4M11 -66.6C12.6 -64.8 14.6 -63.4 17 -62.8',
    smile: 'M-6.4 -63.4C-2.4 -61.4 2.4 -61.4 6.4 -63.4C5.4 -58.6 -5.4 -58.6 -6.4 -63.4Z',
    browL: 'M-14.4 -82.2C-11.4 -85.8 -6.4 -85.6 -2.8 -82.6L-3.5 -80C-6.6 -82.6 -10.6 -82.8 -13.5 -79.8Z',
    browR: 'M2.8 -82.6C6.4 -85.6 11.4 -85.8 14.4 -82.2L13.5 -79.8C10.6 -82.8 6.6 -82.6 3.5 -80Z',
    bag: 'M-3.2 3.6C-1.4 4.7 1.4 4.7 3.2 3.6',
    strap: 'M-19.8 -93C-8 -96.4 8 -96.4 19.8 -93L20 -87.6C8 -91 -8 -91 -20 -87.6Z',
    gog: 'M1.6 -97C4.6 -99.4 13.6 -99.2 16.4 -96.2C18.8 -93.4 18.4 -87.6 15.6 -85.6C12 -83.4 5 -83.8 2.4 -86.4C.4 -88.6 -.2 -94.6 1.6 -97Z',
    glass: 'M4.2 -95.4C6.6 -97 12.6 -96.8 14.6 -94.6C16 -92.6 15.8 -89 14 -87.6C11.6 -86.2 6.4 -86.4 4.6 -88.2C3.2 -89.8 3 -93.6 4.2 -95.4Z',
    glassSh: 'M5.8 -94.6L9 -95.2L6.6 -88.2L5 -89.6Z',
    gogBr: 'M-2.4 -93.4L2.4 -93.4L2.4 -89.6L-2.4 -89.6Z',
    tuft: 'M17.6 -79.6L17.2 -88.2C20 -90 22.8 -88.4 22.4 -85.8C24 -84.2 23.2 -81.6 21.2 -81.2C20.8 -79.6 19.2 -79 17.6 -79.6Z'
  };
  function volante(c, x, y, W, D1) {
    c.save(); c.translate(x, y); c.rotate(.18);
    if (D1) { S(c, A.spokes, 2.8 + W * 1.05); c.strokeStyle = GESSO; S(c, A.spokes, 2.8); c.strokeStyle = INK; }
    else { c.strokeStyle = GESSO; S(c, A.spokes, 3); c.strokeStyle = INK; }
    c.beginPath(); c.arc(0, 0, 12.4, 0, TAU); c.lineWidth = 4.4 + W * 1.05; c.stroke();
    c.strokeStyle = STIV; c.lineWidth = 4.4; c.stroke(); c.strokeStyle = INK;
    dot(c, 0, 0, 3.5, SENAPE, D1 ? W * .55 : 0);
    c.restore();
  }
  function aut(c, x, y, s, t) {
    t = t || 0;
    var W = K.contorno(s), w = W * .55, D1 = s >= .58, D2 = s >= 1.35,
        br = Math.sin(t * 1.7), by = -.6 * br, hy = -1 * br;
    avvio(c, x, y, s);
    K.ombraTerra(c, 31);
    /* stivali e calzoni */
    mirror(c, function () {
      FSH(c, B.boot, SCARPA, D1 && B.bootSh, CUOIO2, W);
      if (D1) { F(c, B.sole, INK); FS(c, B.strap, STIV, w); }
    });
    FSH(c, B.legR, STIV, D1 && B.legRsh, STIV2, W);
    c.save(); c.scale(-1, 1); F(c, B.legR, STIV); if (D1) F(c, B.legRshM, STIV2); S(c, B.legR, W); c.restore();
    if (D1) mirror(c, function () { S(c, B.knee, w); });
    /* busto: respira */
    c.save(); c.translate(0, by);
    pugnoC(c, -27.4, -25, 0, W, D1, 1, GUANTO, GUANTO2, 0);
    F(c, A.jack, PETR); F(c, A.jackSh, PETR2);
    F(c, A.band, SENAPE); if (D1) F(c, A.bandSh, SENAPE2);
    F(c, A.hem, PETR2); if (D2) { c.strokeStyle = PETR; S(c, A.ribs, .8); c.strokeStyle = INK; }
    S(c, A.jack, W);
    if (D1) { S(c, A.zip, w); dot(c, 0, -51.6, 1.3, PAGLIA, w * .7); }
    if (D1) mirror(c, function () { FS(c, A.collar, PETR3, w * 1.25); });
    /* braccio sinistro lungo il fianco */
    c.save(); c.scale(-1, 1); F(c, A.armL, PETR); c.restore();
    F(c, A.bandL, SENAPE);
    c.save(); c.scale(-1, 1); S(c, A.armL, W); if (D1) FS(c, A.cuffL, PETR2, w * 1.1); c.restore();
    /* sciarpa al vento */
    FSH(c, A.tail, CARTA, D1 && A.tailSh, PAGLIA, W);
    if (D1) { c.strokeStyle = PETR; S(c, A.tailLn, 1.5); c.strokeStyle = INK; S(c, A.tailFold, w); }
    FSH(c, A.scarf, CARTA, D1 && A.scarfSh, PAGLIA, D1 ? w * 1.3 : W * .6);
    /* braccio destro teso, col volante */
    volante(c, 50.4, -34.4, W, D1);
    F(c, A.armR, PETR); if (D1) F(c, A.armRsh, PETR2); F(c, A.bandR, SENAPE); S(c, A.armR, W);
    pugnoC(c, 39.6, -38.4, -.8, W, D1, -1, GUANTO, GUANTO2, 0);
    if (D1) { FS(c, A.cuffR, PETR2, w * 1.1); if (D2) { c.strokeStyle = PETR; S(c, A.cuffRln, .8); c.strokeStyle = INK; } }
    c.restore();
    /* testa */
    testa(c, hy, .03 + .011 * br);
    K.orecchie(c, W, D1);
    F(c, A.head, PELLE); F(c, A.headSh, PELLE2); S(c, A.head, W);
    mirror(c, function () { if (D1) FS(c, A.tuft, BAFFO, w * 1.2); else F(c, A.tuft, BAFFO); });
    occhioC(c, -7.8, -75, W, D1, .8, 0, PELLE2); occhioC(c, 7.8, -75, W, D1, .8, 0, PELLE2);
    if (D1) { c.save(); c.translate(-7.8, -75); S(c, A.bag, w * .7); c.translate(15.6, 0); S(c, A.bag, w * .7); c.restore(); }
    if (D1) FS(c, A.smile, CARTA, w * 1.1); else F(c, A.smile, CARTA);
    FSH(c, A.stache, BAFFO, D1 && A.stacheSh, BAFFO2, D1 ? W * .85 : W * .6); if (D2) S(c, A.stacheLn, w * .7);
    K.naso(c, 0, -71.4, 1.12, W, D1);
    if (D1) { FS(c, A.browL, BAFFO, w * 1.1); FS(c, A.browR, BAFFO, w * 1.1); } else { F(c, A.browL, INK); F(c, A.browR, INK); }
    /* occhialoni sulla fronte */
    FS(c, A.strap, STIV, D1 ? w * 1.2 : w);
    if (D1) FS(c, A.gogBr, GUANTO, w);
    mirror(c, function () {
      FS(c, A.gog, GUANTO, D1 ? W * .8 : W * .5); F(c, A.glass, PETR3);
      if (D1) { F(c, A.glassSh, CARTA); S(c, A.glass, w * .9); }
    });
    c.restore();
    c.restore();
  }

  /* ================= MICCIA (art) ================= */
  var M = {
    tee: 'M-9 -61L-19 -58.6C-22.6 -57 -23.6 -52 -23 -46L-20 -31L20 -31L23 -46C23.6 -52 22.6 -57 19 -58.6L9 -61Z',
    vest: B.jack, vestSh: B.jackSh, hem: B.hem,
    neck: 'M4.1 -52.5L8.5 -61L12.4 -60.2L7.4 -50.6Z',
    pkT: 'M9.6 -50.4L18.6 -51.4L19 -44.4L10 -43.6Z',
    pkTf: 'M9.2 -50.4L19 -51.5L19.2 -48.4L9.4 -47.4Z',
    pkB: 'M8.6 -41.4L19.6 -42.2L19.2 -35.8L9 -35.4Z',
    pkBf: 'M8.2 -41.4L20 -42.3L20 -39.2L8.4 -38.4Z',
    fuse: 'M12.8 -51.2L12.6 -54.2C12.6 -56.4 15.4 -56.6 15.4 -54.4L15.4 -51.5',
    cargo: 'M11.5 -22.4L17.7 -22.4L17.3 -14L11.3 -14Z',
    cargoF: 'M11.4 -19.6L17.6 -19.6',
    armL: B.arm,
    slvL: 'M15 -59.8C22 -61.4 29.6 -58.8 32.2 -53.2L36 -48.4L26.2 -46L23 -50.2Z',
    armR: 'M15 -59.8C21 -61.8 27.4 -59.8 29.8 -54.8L33.6 -45.8L36.6 -53.6L45.4 -50.2L40 -35.6C38.2 -31.4 32.6 -30.8 29.8 -34.4L19.6 -48.2Z',
    armRsh: 'M45.4 -50.2L40 -35.6C38.2 -31.4 32.6 -30.8 29.8 -34.4L27.6 -37.4C30.4 -35 34.8 -35.4 36.4 -39L41.6 -51.6Z',
    slvR: 'M15 -59.8C21 -61.8 27.4 -59.8 29.8 -54.8L31.8 -50L22.6 -44.2L19.6 -48.2Z',
    foldR: 'M31.4 -41.2L34.4 -39.4',
    band: 'M36 -51.6L45.8 -47.8L44.6 -44.6L34.8 -48.4Z',
    bombHi: 'M-8.6 -3C-7.6 -7.4 -3.6 -9.6 .4 -9.2C-3.4 -8 -5.6 -5 -6.4 -1.4Z',
    cap: 'M-3.6 -15.4L3.6 -15.4L3.9 -10.4L-3.9 -10.4Z',
    fuseB: 'M0 -15.4C-.4 -19.4 2.6 -21 4.6 -23.6',
    spark: 'M0 -6.6L1.6 -2.4L5.4 -4.6L3.2 -.6L7 1L2.8 2L4 6L.4 3.6L-2.4 6.8L-2.6 2.6L-6.8 2.2L-3.4 -.4L-5.6 -4.2L-1.6 -2.8Z',
    head: B.head, headSh: B.headSh,
    beard: 'M-19.8 -73.6C-16.4 -71.4 -13 -70.6 -10.6 -67.6C-7 -70.6 7 -70.6 10.6 -67.6C13 -70.6 16.4 -71.4 19.8 -73.6C21 -63.4 14 -54.6 0 -54.6C-14 -54.6 -21 -63.4 -19.8 -73.6Z',
    beardSh: 'M14.6 -70.4C16.4 -71.2 18.2 -72.4 19.8 -73.6C21 -63.4 14 -54.6 0 -54.6C9 -56.6 14.4 -62.6 14.6 -70.4Z',
    beardLn: 'M-15.6 -66C-14.8 -62.8 -13 -60.4 -10.6 -58.8M-5 -56.8L-4.4 -58.8M0 -56.2L0 -58.4M5 -56.8L4.4 -58.8',
    mouth: 'M-9.2 -66.4C-4 -64.2 4.4 -64.4 10.4 -67.6C10 -60.8 5 -57.6 -.6 -58.2C-5.6 -58.8 -8.8 -62 -9.2 -66.4Z',
    teeth: 'M-4.4 -64.8L-4 -59.6M.6 -64.6L.8 -58.4M5.6 -65.6L5.4 -59.4',
    gum: 'M-8.2 -62.6C-3.4 -60.6 4.6 -60.8 9.6 -63.4',
    browL: 'M-13.8 -82C-11 -85.2 -6.6 -85.4 -3.2 -83L-3.6 -80.8C-6.8 -82.6 -10.2 -82.4 -13 -79.8Z',
    browR: 'M3.2 -83C6.6 -85.4 11 -85.2 13.8 -82L13 -79.8C10.2 -82.4 6.8 -82.6 3.6 -80.8Z',
    cheek: 'M10.6 -70.6C12.4 -70.8 13.8 -71.6 14.6 -72.8',
    crest: 'M-8 -96.6L-10.4 -106.4L-5.4 -103.6L-5 -113.6L-.8 -108L2.2 -117.6L4.8 -108.2L9.8 -113L8.6 -103.8L13 -106L8.4 -96.4C3 -99.4 -3 -99.6 -8 -96.6Z',
    crestSh: 'M4.8 -108.2L9.8 -113L8.6 -103.8L13 -106L8.4 -96.4C6.6 -97.4 4.8 -98.2 3 -98.6C5.6 -101.6 6 -105.2 4.8 -108.2Z',
    crestLn: 'M-4.6 -100.4L-5 -106.6M.4 -100.8L1.6 -110.6M5 -100L6.6 -105.4',
    lidLn: 'M-5 .3C-2.9 -3 2.9 -3 5 .3'
  };
  function bomba(c, x, y, rot, W, D1) {
    c.save(); c.translate(x, y); c.rotate(rot);
    if (D1) { c.strokeStyle = INK; S(c, M.fuseB, 2 + W * .9); c.strokeStyle = GESSO; S(c, M.fuseB, 2); c.strokeStyle = INK; }
    else { c.strokeStyle = GESSO; S(c, M.fuseB, 2.6); c.strokeStyle = INK; }
    FS(c, M.cap, CUOIO3, D1 ? W * .8 : W * .5);
    dot(c, 0, 0, 11.4, CUOIO2, W);
    if (D1) { F(c, M.bombHi, CUOIO3); dot(c, -4.6, -4.4, 1.3, CARTA, 0); }
    c.translate(5.6, -25.4); c.rotate(-rot);
    FS(c, M.spark, SENAPE, D1 ? W * .55 : W * .4); dot(c, 0, 0, 1.7, CARTA, 0);
    c.restore();
  }
  function art(c, x, y, s, t) {
    t = t || 0;
    var W = K.contorno(s), w = W * .55, D1 = s >= .58, D2 = s >= 1.35,
        br = Math.sin(t * 2.3), by = -.7 * br, hy = -1.1 * br;
    avvio(c, x, y, s);
    K.ombraTerra(c, 31);
    /* scarponi e calzoni da lavoro */
    mirror(c, function () {
      FSH(c, B.boot, STIV, D1 && B.bootSh, SCARPA, W);
      if (D1) { F(c, B.sole, INK); FS(c, B.strap, SENAPE, w); }
    });
    FSH(c, B.legR, CUOIO, D1 && B.legRsh, CUOIO2, W);
    c.save(); c.scale(-1, 1); F(c, B.legR, CUOIO); if (D1) F(c, B.legRshM, CUOIO2); S(c, B.legR, W); c.restore();
    if (D1) mirror(c, function () { c.strokeStyle = CUOIO3; S(c, B.knee, w); c.strokeStyle = INK; });
    if (D2) mirror(c, function () { FS(c, M.cargo, CUOIO, w * .8); S(c, M.cargoF, w * .8); });
    /* busto: respira */
    c.save(); c.translate(0, by);
    F(c, M.tee, PETR); S(c, M.tee, W);
    F(c, B.belt, INK);
    c.fillStyle = PAGLIA; c.lineWidth = w; c.beginPath(); c.rect(-4.3, -37, 8.6, 7.2); c.fill();
    if (D1) { c.stroke(); c.fillStyle = INK; c.fillRect(-1.9, -34.9, 3.8, 3); }
    mirror(c, function (o) {
      F(c, M.vest, SENAPE); if (o > 0) F(c, M.vestSh, SENAPE2);
      if (D1) F(c, M.hem, SENAPE2);
      S(c, M.vest, W);
      if (D1) {
        FS(c, M.neck, SENAPE3, w);
        FS(c, M.pkT, SENAPE, w); FS(c, M.pkTf, SENAPE2, w); dot(c, 14.2, -48.6, .9, INK, 0);
        FS(c, M.pkB, SENAPE, w); FS(c, M.pkBf, SENAPE2, w); dot(c, 14.2, -39.6, .9, INK, 0);
      } else F(c, M.pkTf, SENAPE2);
    });
    if (D2) { S(c, M.fuse, w * 1.1 + 1.2); c.strokeStyle = GESSO; S(c, M.fuse, 1.2); c.strokeStyle = INK; }
    /* braccio sinistro sul fianco */
    c.save(); c.scale(-1, 1);
    FS(c, M.armL, BRUNA, W); if (D1) FS(c, M.slvL, PETR, W); else F(c, M.slvL, PETR); if (D1) S(c, B.fold, w);
    pugnoC(c, 19.9, -29.4, 1.02, W, D1, 0, BRUNA, BRUNA2, 0);
    c.restore();
    /* braccio destro alzato con la bomba */
    FSH(c, M.armR, BRUNA, D1 && M.armRsh, BRUNA2, W); if (D1) FS(c, M.slvR, PETR, W); else F(c, M.slvR, PETR); if (D1) S(c, M.foldR, w);
    bomba(c, 43.4, -63.4, .42, W, D1);
    pugnoC(c, 42.6, -55.4, 3.48, W, D1, -1, BRUNA, BRUNA2, 0);
    if (D1) FS(c, M.band, CUOIO, w * 1.1);
    c.restore();
    /* testa */
    testa(c, hy, .035 + .012 * br);
    orecchieC(c, W, D1, BRUNA);
    F(c, M.head, BRUNA); F(c, M.headSh, BRUNA2);
    F(c, M.beard, CAST0); if (D1) F(c, M.beardSh, CUOIO2);
    S(c, M.head, W); if (D1) S(c, M.beard, w); if (D2) { c.strokeStyle = CAST2; S(c, M.beardLn, w * .8); c.strokeStyle = INK; }
    FS(c, M.mouth, CARTA, D1 ? w * 1.15 : 1.5); if (D2) S(c, M.teeth, w * .7);
    nasoC(c, 0, -71.6, 1.12, W, D1, BRUNA2);
    occhioC(c, -7.8, -75.6, W, D1, .5, 0, BRUNA2); occhioC(c, 7.8, -75.6, W, D1, .5, 0, BRUNA2);
    F(c, M.browL, INK); F(c, M.browR, INK);
    /* cresta */
    FSH(c, M.crest, CAST0, D1 && M.crestSh, CUOIO2, W); if (D1) { c.strokeStyle = CAST2; S(c, M.crestLn, w); c.strokeStyle = INK; }
    c.restore();
    c.restore();
  }

  root.FUM = root.FUM || {};
  root.FUM.cas = cas; root.FUM.aut = aut; root.FUM.art = art;
})(typeof window !== 'undefined' ? window : globalThis);

/* boss_a.js — PROVA stile fumetto "Albo d'epoca": tre boss della Famiglia
 *
 *   FUM.b1(ctx,x,y,s,t)   Giacomino, il barman del lido (gilet, grembiule verde bottiglia, shaker)
 *   FUM.b2(ctx,x,y,s,t)   Jacopino il Bombarolo (giaccone militare, bandoliera oliva, detonatore a stantuffo)
 *   FUM.b3(ctx,x,y,s,t)   Gianluca detto il Bello (giacca da sera chiara, specchietto, sorriso con scintilla)
 *
 * Stesse regole di personaggi.js (va caricato prima: serve FUMKIT): (x,y) = punto a terra tra i piedi,
 * s = 1 -> circa 110 px di altezza, t = secondi (solo respiro). Solo canvas 2D, tracciati Path2D in cache,
 * colori piatti, una tinta d'ombra a destra, contorno seppia. Codice colore dei boss: antracite + pomodoro,
 * piu' UN accento personale smorzato: verde bottiglia (b1, grembiule), oliva (b2, bandoliera), rosa antico (b3, fiore).
 */
(function (root) {
  'use strict';
  var K = root.FUMKIT; root.FUM = root.FUM || {};
  var INK = K.INK, CARTA = K.CARTA, PAGLIA = K.PAGLIA, SENAPE = K.SENAPE, SENAPE2 = K.SENAPE2, POMO = K.POMO, POMO2 = K.POMO2,
      PELLE = K.PELLE, PELLE2 = K.PELLE2, CUOIO = K.CUOIO, CUOIO2 = K.CUOIO2, CUOIO3 = K.CUOIO3,
      CAST = K.CAST, CAST2 = K.CAST2, CAST0 = K.CAST0, ANTR = K.ANTR, ANTR2 = K.ANTR2, ANTR3 = K.ANTR3,
      GRIGIO = K.GRIGIO, SCARPA = K.SCARPA, TAU = K.TAU,
      F = K.F, S = K.S, FS = K.FS, FSH = K.FSH, dot = K.dot, mirror = K.mirror, B = K.B, G = K.G;
  /* tinte in piu', piatte e smorzate per stare nella palette B */
  var VERDE = '#44704f', VERDE2 = '#2d5038',          // verde bottiglia (accento di Giacomino)
      OLIVA = '#8a8148', OLIVA2 = '#625b2c',          // oliva (accento di Jacopino)
      ROSA = '#d4918c', ROSA2 = '#ad6862',            // rosa antico (accento di Gianluca)
      ACCIAIO = '#ddd3bd', ACCIAIO2 = '#aa9e89',      // metallo dello shaker
      PELLEHI = '#f9d4b0',                            // lucido piatto della pelata
      ANTR0 = '#382d2a';                              // ombra dei pantaloni scuri
  /* specchia un tracciato (solo M/L/C/Z assoluti): cambia segno alle x. Fatto una volta, poi in cache. */
  var fxc = {};
  function fx(d) {
    if (fxc[d]) return fxc[d];
    var i = 0, r = d.replace(/[A-Za-z]|-?\d*\.?\d+/g, function (m) {
      if (/[A-Za-z]/.test(m)) { i = 0; return m; }
      var o = (i++ % 2 === 0) ? String(-parseFloat(m)) : m; return o + ' ';
    });
    return (fxc[d] = r);
  }
  var STAR = 'M0 -4.8C.5 -1.5 1.5 -.5 4.8 0C1.5 .5 .5 1.5 0 4.8C-.5 1.5 -1.5 .5 -4.8 0C-1.5 -.5 -.5 -1.5 0 -4.8Z';

  /* ================= b1 · GIACOMINO, il barman ================= */
  var A = {
    apron: 'M-20.8 -35L20.8 -35L22.4 -15.2L-22.4 -15.2Z',
    apronSh: 'M13.8 -35L20.8 -35L22.4 -15.2L15 -15.2C15.6 -22 15.2 -29 13.8 -35Z',
    apronPk: 'M-12 -26.6L-3.4 -26.6L-3.8 -20.2L-11.6 -20.2Z',
    vest: 'M-9 -60L-20 -58.2C-23.4 -53 -24 -45 -23 -37L-21.6 -29.6L-5.4 -25.6L0 -30.4L5.4 -25.6L21.6 -29.6L23 -37C24 -45 23.4 -53 20 -58.2L9 -60Z',
    vestSh: 'M15.4 -59L20 -58.2C23.4 -53 24 -45 23 -37L21.6 -29.6L14 -27.7C17.6 -36 18.4 -48 15.4 -59Z',
    shirt: 'M-9.4 -61L0 -38.6L9.4 -61Z',
    front: 'M0 -38.6L0 -30.4',
    chain: 'M.8 -34.4C4.6 -30.6 10.4 -31.6 13.4 -36.6',
    vpock: 'M9.4 -37.2L17.4 -38.2',
    bow: 'M0 -48.8L-10 -53.2C-11.2 -50 -11.2 -46.6 -10 -43.4L0 -47.4L10 -43.4C11.2 -46.6 11.2 -50 10 -53.2Z',
    bowSh: 'M5.6 -51.2L10 -53.2C11.2 -50 11.2 -46.6 10 -43.4L5.6 -45.2C6.6 -47 6.6 -49.4 5.6 -51.2Z',
    knot: 'M-2.5 -51L2.5 -51L2.8 -45.2L-2.8 -45.2Z',
    /* braccio lungo il fianco (lato destro per chi guarda): manica arrotolata + avambraccio nudo */
    slv: 'M15.4 -59.4C22 -61 28.6 -58.2 30 -52.2C31 -48.4 31.7 -44.6 32 -41L22.9 -40.4C22.8 -43.4 22.4 -46 21.8 -48.6Z',
    slvSh: 'M27.4 -57.4C28.8 -56 29.6 -54.2 30 -52.2C31 -48.4 31.7 -44.6 32 -41L28.6 -40.8C28.8 -46.5 28.4 -52 27.4 -57.4Z',
    fore: 'M23.1 -41L31.9 -41.6C32.5 -37 32.4 -32.8 31.6 -28.6L23.6 -28.2C24 -32.6 23.8 -37 23.1 -41Z',
    foreSh: 'M28.6 -41.4L31.9 -41.6C32.5 -37 32.4 -32.8 31.6 -28.6L28.4 -28.4C29 -32.8 29.1 -37 28.6 -41.4Z',
    roll: 'M21.9 -43.6L32.9 -44.3L33.1 -39.5L22.3 -38.9Z',
    /* braccio alzato con lo shaker (scritto a destra, poi specchiato a sinistra) */
    upSlv: 'M14 -59.6C18.2 -61.4 23 -60.6 26 -58.4L33 -54L42.2 -54.6L41.8 -46.5C41.6 -41.4 37.4 -38.8 33.6 -40.8L17 -49.6Z',
    upSlvSh: 'M41.8 -46.5C41.6 -41.4 37.4 -38.8 33.6 -40.8L17 -49.6L18 -52.4L34.2 -44.4C37.2 -43 40.2 -43.8 41.8 -46.5Z',
    upFore: 'M33.5 -55.5L42.3 -56L43.3 -69.8L34.7 -69.4Z',
    upRoll: 'M32.2 -58.2L43.2 -58.8L43.4 -53.6L32.6 -53Z',
    crook: 'M26 -58.4L30 -51.6',
    /* shaker: origine in fondo al centro, verso l'alto */
    shBody: 'M-5 0L5 0L6.8 -21L-6.8 -21Z',
    shBodySh: 'M1.6 0L5 0L6.8 -21L2.5 -21Z',
    shTop: 'M-7.2 -21L7.2 -21C7 -25 5.4 -27.2 3.9 -28L-3.9 -28C-5.4 -27.2 -7 -25 -7.2 -21Z',
    shTopSh: 'M2.7 -21L7.2 -21C7 -25 5.4 -27.2 3.9 -28L1.7 -28C2.5 -26 2.9 -23.6 2.7 -21Z',
    shCap: 'M-3.7 -28L3.7 -28L3.3 -32.6C1 -33.4 -1 -33.4 -3.3 -32.6Z',
    shAll: 'M-5 0L5 0L6.8 -21L7.2 -21C7 -25 5.4 -27.2 3.9 -28L3.7 -28L3.3 -32.6C1 -33.4 -1 -33.4 -3.3 -32.6L-3.7 -28L-3.9 -28C-5.4 -27.2 -7 -25 -7.2 -21L-6.8 -21Z',
    shRing: 'M-6.8 -21L6.8 -21',
    shHi: 'M-3.3 -11.4L-4.1 -18.6',
    shake: 'M-12.6 -30C-15.2 -26.4 -15.4 -22 -13.6 -18.4M-17.2 -31.4C-20.2 -26.4 -20.4 -21 -18.4 -16.6',
    /* testa: capelli e barbone in un solo tracciato, col buco per la faccia */
    fur: 'M-3.4 -109.5C-2 -112.6 3.6 -113 5.6 -109.7C15.6 -108.2 22.8 -100.6 20.6 -88.5L20.2 -73.6C23.8 -69.6 24.4 -63 21.2 -57.4C17.2 -51.4 8.6 -49 0 -49C-8.6 -49 -17.2 -51.4 -21.2 -57.4C-24.4 -63 -23.8 -69.6 -20.2 -73.6L-20.6 -88.5C-23.2 -101 -14.6 -109 -3.4 -109.5Z' +
         'M-16.8 -87.4L-16.8 -82C-16.8 -76.5 -15 -72.6 -11.6 -70.6C-8 -68.8 -4 -69 0 -69C4 -69 8 -68.8 11.6 -70.6C15 -72.6 16.8 -76.5 16.8 -82L16.8 -87.4C13.4 -88.2 10.4 -90.2 8.4 -93.6C4 -89.6 -5 -87.2 -16.8 -87.4Z',
    furSh: 'M12.6 -106.6C19.4 -103.4 22.2 -97 20.6 -88.5L20.2 -73.6C23.8 -69.6 24.4 -63 21.2 -57.4C19.6 -55 17.2 -53.2 14.4 -51.8C17.8 -57 18.8 -63 18 -70L18.1 -88.5C18.4 -95.5 16.8 -102 12.6 -106.6Z',
    furHi: 'M-15.8 -98.4C-11.8 -105 -3.8 -107.8 4.6 -106.8C-2 -105.2 -8 -102 -11.8 -96.4Z',
    furLn: 'M-9.6 -88.6C-9.8 -95 -5.6 -101 1.4 -104.4M-.6 -109.2C.6 -110.6 2.4 -110.8 3.6 -110M8.4 -93.6C9.2 -97.4 12 -100.4 16.4 -101.8M-14 -60.4C-13 -57 -10.8 -54.8 -8.2 -53.6M14.4 -61C13.6 -58 11.8 -55.6 9.4 -54.2M-3 -52.8C-1 -52 1 -52 3 -52.8',
    stache: 'M0 -67C-3 -69.6 -8.6 -69.4 -11.8 -66.6C-13.8 -65 -15.6 -64 -17.8 -64.6C-16 -60.6 -10.8 -59.4 -6.6 -61C-3.6 -62.2 -1.4 -63.2 0 -64.2C1.4 -63.2 3.6 -62.2 6.6 -61C10.8 -59.4 16 -60.6 17.8 -64.6C15.6 -64 13.8 -65 11.8 -66.6C8.6 -69.4 3 -69.6 0 -67Z',
    stacheLn: 'M0 -67L0 -64.2',
    lip: 'M-3.6 -59.2C-1.2 -57.9 1.2 -57.9 3.6 -59.2',
    brow: 'M3.2 -82C6.6 -84.4 10.6 -84.6 13.9 -82.4L13.2 -79.8C10.2 -81.8 6.8 -81.6 3.7 -79.6Z'
  };

  root.FUM.b1 = function (c, x, y, s, t) {
    t = t || 0;
    var W = K.contorno(s), w = W * .55, D1 = s >= .58, D2 = s >= 1.35,
        br = Math.sin(t * 1.9), by = -.6 * br, hy = -.95 * br;
    c.save(); c.translate(x, y); c.scale(s, s);
    c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.setLineDash([]);
    K.ombraTerra(c, 28);
    /* scarpe, pantaloni e grembiule corto: fermi */
    mirror(c, function () { FS(c, G.shoe, SCARPA, W); if (D1) F(c, G.sole, INK); });
    F(c, G.legR, ANTR); if (D1) F(c, G.legRsh, ANTR2);
    c.save(); c.scale(-1, 1); F(c, G.legR, ANTR); if (D1) F(c, G.legRshM, ANTR2); c.restore();
    mirror(c, function () { S(c, G.legR, W); });
    FSH(c, A.apron, VERDE, A.apronSh, VERDE2, W); if (D1) S(c, A.apronPk, w);
    /* busto: respira */
    c.save(); c.translate(0, by);
    FSH(c, A.vest, ANTR, A.vestSh, ANTR2, W);
    if (D1) FS(c, A.shirt, CARTA, w); else F(c, A.shirt, CARTA);
    if (D1) { S(c, A.front, w); dot(c, 0, -36.2, 1.15, SENAPE, 0); dot(c, 0, -32.6, 1.15, SENAPE, 0); S(c, A.vpock, w); }
    if (D2) { c.strokeStyle = SENAPE; S(c, A.chain, 1); c.strokeStyle = INK; }
    F(c, A.bow, POMO); if (D1) F(c, A.bowSh, POMO2); S(c, A.bow, D1 ? w * 1.15 : 1.6); if (D1) FS(c, A.knot, POMO, w * 1.1);
    /* braccio destro (per chi guarda): lungo il fianco, maniche arrotolate */
    FSH(c, A.fore, PELLE, D1 && A.foreSh, PELLE2, W);
    K.pugno(c, 27.7, -24.4, 0, W, D1, -1, 0, 0);
    FSH(c, A.slv, CARTA, D1 && A.slvSh, PAGLIA, W);
    if (D1) FS(c, A.roll, CARTA, w * 1.2);
    /* braccio sinistro: alzato, agita lo shaker */
    FS(c, fx(A.upFore), PELLE, W);
    F(c, fx(A.upSlv), CARTA); if (D1) F(c, fx(A.upSlvSh), PAGLIA); S(c, fx(A.upSlv), W); if (D1) S(c, fx(A.crook), w);
    if (D1) FS(c, fx(A.upRoll), CARTA, w * 1.2);
    c.save(); c.translate(-39.4, -68.6); c.rotate(-.2); c.scale(1.08, 1.08);
    if (D1) {
      FSH(c, A.shBody, ACCIAIO, A.shBodySh, ACCIAIO2, W / 1.08);
      FSH(c, A.shTop, ACCIAIO, A.shTopSh, ACCIAIO2, W / 1.08);
      FS(c, A.shCap, ACCIAIO2, W / 1.08);
      c.strokeStyle = CARTA; S(c, A.shHi, 1.3); c.strokeStyle = INK; S(c, A.shake, w);
    } else { FS(c, A.shAll, ACCIAIO, W / 1.08); F(c, A.shCap, ACCIAIO2); S(c, A.shRing, 1.3); }   // in piccolo: una sagoma sola, un contorno solo
    c.restore();
    K.pugno(c, -39.2, -73.4, Math.PI - .2, W, D1, -1, 0, 0);
    c.restore();
    /* testa */
    c.save(); c.translate(0, hy - 58); c.rotate(.03 + .01 * br); c.translate(0, 58);
    K.orecchie(c, W, D1);
    F(c, B.head, PELLE); F(c, B.headSh, PELLE2);
    K.occhio(c, -7.8, -75.8, W, D1, 1.2); K.occhio(c, 7.8, -75.8, W, D1, 1.2);
    F(c, A.fur, CAST); if (D1) { F(c, A.furSh, CAST0); F(c, A.furHi, CAST2); } S(c, A.fur, W); if (D1) S(c, A.furLn, w);
    mirror(c, function () { F(c, A.brow, CAST0); });
    if (D1) FS(c, A.stache, CAST2, w * 1.15); else F(c, A.stache, CAST2);
    if (D1) { S(c, A.stacheLn, w * .8); S(c, A.lip, w); }
    K.naso(c, 0, -70.6, 1.1, W, D1);
    c.restore();
    c.restore();
  };

  /* ================= b2 · JACOPINO il Bombarolo ================= */
  var J = {
    coat: 'M-9 -60L-22 -58.4C-25.6 -56.6 -26.2 -51 -25.6 -46L-24.2 -36L-26.2 -21.4L26.2 -21.4L24.2 -36L25.6 -46C26.2 -51 25.6 -56.6 22 -58.4L9 -60Z',
    coatSh: 'M17.6 -59L22 -58.4C25.6 -56.6 26.2 -51 25.6 -46L24.2 -36L26.2 -21.4L16.4 -21.4C19.8 -32 20.6 -47 17.6 -59Z',
    close: 'M2 -33.6L2.8 -21.4',
    hem: 'M-19.6 -27.6L-10.4 -27.9',
    belt: 'M-24.5 -38.6L24.5 -38.6L24.8 -33.4L-24.8 -33.4Z',
    band: 'M-20.8 -55.5L-17.2 -61.5L24.8 -36L21.2 -30Z',
    bandSh: 'M13.6 -42.8L24.8 -36L21.2 -30L10 -36.8Z',
    collar: 'M7.4 -61.8L16.4 -58.6L14.6 -50.4L6.6 -54.6Z',
    ker: 'M-9 -61.6L11.4 -61.6L13 -56L7 -46.4L-3.4 -55.4Z',
    kerSh: 'M7.4 -61.6L11.4 -61.6L13 -56L7 -46.4C8.8 -51 9 -57 7.4 -61.6Z',
    kerLn: 'M1.4 -52.6C3.6 -52.8 5.6 -53.8 7 -55.6',
    epa: 'M11.6 -61.8L24.2 -59.4L23.4 -55.6L11.2 -57.8Z',
    /* braccio sinistro: scende in fuori fino alla maniglia del detonatore (scritto a destra, poi specchiato) */
    armD: 'M15.4 -59.4C21 -61.2 27.6 -59.8 30.4 -55.6L42.4 -40.6L33.4 -33.6L21.4 -48.4Z',
    armDsh: 'M33.4 -33.6L21.4 -48.4L23.6 -50.4L36 -35.6Z',
    cuffD: 'M38.8 -45.2L42.9 -40.1L33.3 -32.9L29.3 -38Z',
    /* detonatore a stantuffo, a terra accanto al piede sinistro */
    box: 'M-49 -17L-30 -17L-30 0L-49 0Z',
    boxSh: 'M-35 -17L-30 -17L-30 0L-35 0Z',
    plate: 'M-50.4 -19.8L-28.6 -19.8L-28.6 -15.8L-50.4 -15.8Z',
    rod: 'M-40.7 -31L-38.3 -31L-38.3 -19.8L-40.7 -19.8Z',
    grip: 'M-49.6 -33.6L-29.4 -33.6L-29.4 -29.4L-49.6 -29.4Z',
    flash: 'M-40.6 -13.6L-44 -7.4L-40.6 -7.8L-42 -2.6L-37 -9.4L-40 -9L-38.4 -13.6Z',
    wire: 'M-49 -5.4C-55 -6.4 -57.4 -1.6 -53.6 -.9C-50.6 -.4 -51 -4 -54.4 -3.2',
    /* testa pelata */
    strap: 'M-19.5 -79L-19.5 -71.5C-19.5 -63 -12.5 -56.8 -4.5 -56.3L4.5 -56.3C12.5 -56.8 19.5 -63 19.5 -71.5L19.5 -79L16.4 -79L16.2 -71.6C16 -65.2 10.6 -60 4.2 -59.7L-4.2 -59.7C-10.6 -60 -16 -65.2 -16.2 -71.6L-16.4 -79Z',
    strapSh: 'M16.4 -79L19.5 -79L19.5 -71.5C19.5 -63 12.5 -56.8 4.5 -56.3L4.2 -59.7C10.6 -60 16 -65.2 16.2 -71.6Z',
    hi: 'M-14 -90.6C-12 -95.4 -7.2 -98 -2.4 -98.2C-6.8 -96.6 -10.2 -93.6 -11.8 -89.8Z',
    brow: 'M2.6 -80.2C6.4 -84.4 11.2 -86 15.6 -84.8L15.4 -80.8C11.6 -81.4 7.6 -80 3.4 -76.4Z',
    mouth: 'M-7.4 -63.2C-3 -65 3 -65 7.4 -63.2',
    hook: 'M-7.4 -63.2C-8.4 -62.8 -9 -62 -9.2 -61M7.4 -63.2C8.4 -62.8 9 -62 9.2 -61',
    frown: 'M-2.2 -81.6C-1.4 -80.4 -1.4 -79 -2 -78M2.2 -81.6C1.4 -80.4 1.4 -79 2 -78',
    wrinkle: 'M-7 -90C-2.4 -91.2 2.4 -91.2 7 -90'
  };
  var JST = [[-7.6, -51.6], [1.4, -46.1], [10.4, -40.7]];

  root.FUM.b2 = function (c, x, y, s, t) {
    t = t || 0;
    var W = K.contorno(s), w = W * .55, D1 = s >= .58, D2 = s >= 1.35,
        br = Math.sin(t * 1.7), by = -.6 * br, hy = -.95 * br, i;
    c.save(); c.translate(x, y); c.scale(s, s);
    c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.setLineDash([]);
    c.save(); c.translate(-6, 0); K.ombraTerra(c, 36); c.restore();
    /* detonatore: a terra, fermo */
    if (D1) S(c, J.wire, w * 1.2);
    FS(c, J.rod, GRIGIO, D1 ? w * 1.2 : 1.4);
    FSH(c, J.box, POMO, D1 && J.boxSh, POMO2, W);
    FS(c, J.plate, ANTR2, D1 ? W * .8 : 1.6);
    if (D1) FS(c, J.flash, SENAPE, w * .9); else F(c, J.flash, SENAPE);
    FS(c, J.grip, CUOIO, D1 ? W * .8 : 1.6);
    /* anfibi e pantaloni scuri infilati negli anfibi: fermi */
    mirror(c, function () { FSH(c, B.boot, CUOIO, D1 && B.bootSh, CUOIO2, W); if (D1) { F(c, B.sole, INK); FS(c, B.strap, CUOIO3, w); } });
    FSH(c, B.legR, ANTR2, D1 && B.legRsh, ANTR0, W);
    c.save(); c.scale(-1, 1); F(c, B.legR, ANTR2); if (D1) F(c, B.legRshM, ANTR0); S(c, B.legR, W); c.restore();
    /* giaccone: respira */
    c.save(); c.translate(0, by);
    FSH(c, J.coat, ANTR, J.coatSh, ANTR2, W);
    if (D1) S(c, J.close, w); if (D2) mirror(c, function () { S(c, J.hem, w * .8); });
    /* bandoliera oliva a tracolla */
    F(c, J.band, OLIVA); if (D1) F(c, J.bandSh, OLIVA2); S(c, J.band, D1 ? w * 1.25 : 1.6);
    for (i = 0; i < 3; i++) dot(c, JST[i][0], JST[i][1], D1 ? 1.75 : 2, SENAPE, D1 ? w * .8 : 0);
    /* fazzoletto pomodoro al collo, annodato di lato: sta sopra bavero e bandoliera */
    mirror(c, function () { if (D1) FS(c, J.collar, ANTR3, w * 1.25); else F(c, J.collar, ANTR3); });
    F(c, J.ker, POMO); if (D1) F(c, J.kerSh, POMO2); S(c, J.ker, D1 ? w * 1.15 : 1.6); if (D1) S(c, J.kerLn, w * .8);
    F(c, J.belt, CUOIO2);
    c.fillStyle = SENAPE; c.lineWidth = w; c.beginPath(); c.rect(-3.8, -39.5, 7.6, 7); c.fill();
    if (D1) { c.stroke(); c.fillStyle = CUOIO2; c.fillRect(-1.6, -37.6, 3.2, 3.2); dot(c, -7.4, -43.6, 1.3, SENAPE, 0); dot(c, -6.6, -27.6, 1.3, SENAPE, 0); dot(c, 9.4, -27.6, 1.3, SENAPE, 0); }
    /* braccio destro (per chi guarda): pugno sul fianco */
    FSH(c, B.arm, ANTR, B.armSh, ANTR2, W); if (D1) S(c, B.fold, w);
    K.pugno(c, 19.9, -29.4, 1.02, W, D1, 0, 0, 0);
    /* braccio sinistro: mano sulla maniglia dello stantuffo */
    F(c, fx(J.armD), ANTR); if (D1) F(c, fx(J.armDsh), ANTR2); S(c, fx(J.armD), W);
    K.pugno(c, -38.6, -31.4, .5, W, D1, 0, 0, 0);
    if (D1) { FS(c, fx(J.cuffD), ANTR3, w * 1.2); dot(c, -37.4, -40.4, .95, SENAPE, 0); } else F(c, fx(J.cuffD), ANTR3);
    mirror(c, function () { if (D1) { FS(c, J.epa, ANTR3, w * 1.2); dot(c, 20.6, -58, 1, SENAPE, 0); } else F(c, J.epa, ANTR3); });
    c.restore();
    /* testa */
    c.save(); c.translate(0, hy - 58); c.rotate(-.02 - .01 * br); c.translate(0, 58);
    K.orecchie(c, W, D1);
    F(c, B.head, PELLE); F(c, B.headSh, PELLE2); F(c, J.strap, CUOIO); if (D1) { F(c, J.strapSh, CUOIO2); F(c, J.hi, PELLEHI); }
    S(c, B.head, W);
    K.occhio(c, -7.8, -75.2, W, D1, 0); K.occhio(c, 7.8, -75.2, W, D1, 0);
    mirror(c, function () { F(c, J.brow, CUOIO2); });
    K.naso(c, 0, -69.6, 1.15, W, D1);
    S(c, J.mouth, D1 ? W * .75 : 2.2); if (D1) { S(c, J.hook, w); S(c, J.frown, w * .8); } if (D2) S(c, J.wrinkle, w * .7);
    c.restore();
    c.restore();
  };

  /* ================= b3 · GIANLUCA detto il Bello ================= */
  var L = {
    vest: 'M-11 -61L11 -61L11.6 -30.6L5.8 -25.4L0 -30.2L-5.8 -25.4L-11.6 -30.6Z',
    shirt: 'M-7.4 -61L0 -43.6L7.4 -61Z',
    vfront: 'M0 -43.6L0 -30.2',
    jack: 'M7 -61.4L21.5 -58C25 -56.4 25.8 -51.2 25.4 -46.2C26.4 -40 25.8 -33 23.4 -24.6L12.6 -24C10.2 -24.4 8.8 -26.6 8.8 -29.4L8.6 -47Z',
    jackSh: 'M17.6 -58.9L21.5 -58C25 -56.4 25.8 -51.2 25.4 -46.2C26.4 -40 25.8 -33 23.4 -24.6L16 -24.2C19.8 -33 20.6 -47 17.6 -58.9Z',
    lapel: 'M6.6 -61.6C12.8 -58.6 16.4 -52.6 15.4 -47L8.7 -37.4L8.5 -48C8.4 -53 7.8 -57.6 6.6 -61.6Z',
    pock: 'M12.6 -33.4L20.6 -34',
    bow: 'M0 -51.6L-10 -56C-11.2 -52.8 -11.2 -49.4 -10 -46.2L0 -50.2L10 -46.2C11.2 -49.4 11.2 -52.8 10 -56Z',
    bowSh: 'M5.6 -54L10 -56C11.2 -52.8 11.2 -49.4 10 -46.2L5.6 -48C6.6 -49.8 6.6 -52.2 5.6 -54Z',
    knot: 'M-2.5 -53.8L2.5 -53.8L2.8 -48L-2.8 -48Z',
    /* braccio destro (per chi guarda): piegato in su, regge lo specchietto */
    armM: 'M15.4 -59.4C20.5 -61 26.4 -60 29.4 -56.6L32.9 -62.1L41.1 -57.9L31.6 -39.4C30 -36.2 26 -35.4 23.6 -37.6C22.2 -39 21.7 -41 21.8 -43L21.8 -48.6Z',
    armMsh: 'M41.1 -57.9L31.6 -39.4C30 -36.2 26 -35.4 23.6 -37.6C26 -37.8 27.6 -39.2 28.8 -41.4L38 -59.5Z',
    crook: 'M29.4 -56.6L24.8 -46.8',
    cuffM: 'M30.9 -58.4L32.9 -62.3L41.3 -58L39.3 -54.1Z',
    handle: 'M38.4 -74.6L42 -75L41.4 -61.4L38.6 -61.2Z',
    mFrame: 'M-8.8 0a8.8 10.8 0 1 0 17.6 0a8.8 10.8 0 1 0 -17.6 0Z',
    mGlass: 'M-6.3 0a6.3 8.3 0 1 0 12.6 0a6.3 8.3 0 1 0 -12.6 0Z',
    mFace: 'M-4.3 1.4a4.3 4.8 0 1 0 8.6 0a4.3 4.8 0 1 0 -8.6 0Z',
    mHair: 'M-4.5 -.6C-5.4 -4.6 -3 -6.8 .2 -6.8C3.6 -7 5.6 -4.6 4.5 -.8C2.6 -2.6 -1.6 -2.8 -4.5 -.6Z',
    mGrin: 'M-2.5 2.6C-1 3.5 1 3.5 2.5 2.6C2.1 4.8 -2.1 4.8 -2.5 2.6Z',
    cuffH: 'M29.4 -29.9L26 -27.8L21.4 -36L24.8 -38.1Z',
    /* testa */
    hair: 'M-19.8 -78L-20.4 -88C-22.4 -100 -14 -107 -3 -107.6C4 -112.8 17 -112.2 22.4 -105.2C25 -101.6 24.4 -96.8 21.6 -94.4L20.4 -88L19.8 -78L17.4 -80.6L17.2 -88.6C11 -89 3.4 -91.6 -3.6 -96C-6.4 -91.8 -11.6 -89.2 -17.2 -88.6L-17.4 -80.6Z',
    hairSh: 'M14.6 -110.4C18 -109.4 20.8 -107.6 22.4 -105.2C25 -101.6 24.4 -96.8 21.6 -94.4L20.4 -88L19.8 -78L18.2 -79.8L18.1 -88.5C19.8 -96 18.8 -104.4 14.6 -110.4Z',
    hairHi: 'M-1.4 -103.6C4.6 -108.6 13.4 -109.2 18.8 -105.2C13.4 -106.4 6.8 -105 1.8 -101.2Z',
    hairLn: 'M-3.6 -96C.6 -100 7 -102.2 15.6 -101.4M4.4 -92.4C8.6 -95.6 13.6 -97.2 19.4 -96.6M-3.6 -96C-5 -100 -4.6 -104 -3 -107.6',
    grin: 'M-10.6 -67C-5 -64 5 -64 10.6 -67C10.2 -61.8 5.6 -59.4 0 -59.4C-5.6 -59.4 -10.2 -61.8 -10.6 -67Z',
    teeth: 'M-6 -64.9L-5.6 -60.9M-2 -64.6L-1.9 -59.8M2 -64.6L1.9 -59.8M6 -64.9L5.6 -60.9',
    dimple: 'M-10.6 -67C-11.8 -67.6 -12.4 -68.6 -12.4 -69.6M10.6 -67C11.8 -67.6 12.4 -68.6 12.4 -69.6',
    goat: 'M-4.6 -58.4C-2 -57.6 2 -57.6 4.6 -58.4C5 -55.6 2.8 -53 0 -52.2C-2.8 -53 -5 -55.6 -4.6 -58.4Z',
    browL: 'M-13.6 -81C-10.6 -84.2 -6.6 -84.4 -3.2 -82.2L-3.6 -80.4C-6.8 -82.2 -10 -82 -12.8 -79.4Z',
    browR: 'M3 -83C6.6 -85.4 10.6 -85.2 13.9 -82.6L13 -80.7C10 -82.8 6.6 -83 3.6 -81.1Z'
  };
  /* fiore all'occhiello: cinque petali tondi in un solo tracciato */
  var FIORE = (function () { var d = '', i, a, px, py, r = 1.75; for (i = 0; i < 5; i++) { a = -Math.PI / 2 + i * TAU / 5; px = 2.15 * Math.cos(a); py = 2.15 * Math.sin(a);
    d += 'M' + (px - r).toFixed(2) + ' ' + py.toFixed(2) + 'a' + r + ' ' + r + ' 0 1 0 ' + (2 * r) + ' 0a' + r + ' ' + r + ' 0 1 0 ' + (-2 * r) + ' 0Z'; } return d; })();

  root.FUM.b3 = function (c, x, y, s, t) {
    t = t || 0;
    var W = K.contorno(s), w = W * .55, D1 = s >= .58, D2 = s >= 1.35,
        br = Math.sin(t * 2), by = -.6 * br, hy = -.95 * br;
    c.save(); c.translate(x, y); c.scale(s, s);
    c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.setLineDash([]);
    K.ombraTerra(c, 28);
    /* scarpe lucide e pantaloni antracite: fermi */
    mirror(c, function () { FS(c, G.shoe, CUOIO2, W); if (D1) { F(c, G.sole, INK); c.strokeStyle = CUOIO3; S(c, 'M15.4 -5.6C17.4 -4.6 19.4 -4.2 21.4 -3.8', 1); c.strokeStyle = INK; } });
    F(c, G.legR, ANTR); if (D1) F(c, G.legRsh, ANTR2);
    c.save(); c.scale(-1, 1); F(c, G.legR, ANTR); if (D1) F(c, G.legRshM, ANTR2); c.restore();
    mirror(c, function () { S(c, G.legR, W); });
    /* busto: respira */
    c.save(); c.translate(0, by);
    FS(c, L.vest, ANTR, W);
    if (D1) FS(c, L.shirt, CARTA, w); else F(c, L.shirt, CARTA);
    if (D1) { S(c, L.vfront, w); dot(c, 0, -40, 1.1, SENAPE, 0); dot(c, 0, -36.4, 1.1, SENAPE, 0); dot(c, 0, -32.8, 1.1, SENAPE, 0); }
    F(c, L.bow, POMO); if (D1) F(c, L.bowSh, POMO2); S(c, L.bow, D1 ? w * 1.15 : 1.6); if (D1) FS(c, L.knot, POMO, w * 1.1);
    FS(c, fx(L.jack), CARTA, W); FSH(c, L.jack, CARTA, L.jackSh, PAGLIA, W);
    mirror(c, function () { if (D1) FS(c, L.lapel, PAGLIA, w * 1.25); else F(c, L.lapel, PAGLIA); });
    if (D2) mirror(c, function () { S(c, L.pock, w * .8); });
    /* fiore all'occhiello, rosa antico */
    c.save(); c.translate(12.6, -51.4);
    if (D1) { FS(c, FIORE, ROSA, w * .8); dot(c, 0, 0, 1.25, SENAPE, w * .6); } else dot(c, 0, 0, 3, ROSA, 0);
    c.restore();
    /* braccio sinistro: pugno sul fianco */
    FS(c, fx(B.arm), CARTA, W); if (D1) S(c, fx(B.fold), w);
    K.pugno(c, -19.9, -29.4, -1.02, W, D1, 0, 0, 0);
    if (D1) { FS(c, fx(L.cuffH), PAGLIA, w * 1.2); dot(c, -24.4, -32.2, .95, SENAPE, 0); }
    /* braccio destro: specchietto */
    FSH(c, L.armM, CARTA, L.armMsh, PAGLIA, W); if (D1) S(c, L.crook, w);
    FS(c, L.handle, SENAPE2, D1 ? w * 1.2 : 1.4);
    c.save(); c.translate(41.2, -85); c.rotate(-.16);
    FS(c, L.mFrame, SENAPE, W); F(c, L.mGlass, PAGLIA);
    F(c, L.mFace, PELLE); F(c, L.mHair, CUOIO);
    if (D1) { F(c, L.mGrin, CARTA); dot(c, -1.7, .2, .6, INK, 0); dot(c, 1.7, .2, .6, INK, 0); S(c, L.mGlass, w); }
    c.restore();
    K.pugno(c, 39.5, -65.2, 3.626, W, D1, 1, 0, 0);
    if (D1) { FS(c, L.cuffM, PAGLIA, w * 1.2); dot(c, 36.2, -58.3, .95, SENAPE, 0); }
    c.restore();
    /* testa */
    c.save(); c.translate(0, hy - 58); c.rotate(.04 + .01 * br); c.translate(0, 58);
    K.orecchie(c, W, D1);
    if (D1) mirror(c, function () { dot(c, 22.6, -71.4, 1.7, SENAPE, w * .8); });   // orecchini: solo da carta in su
    F(c, B.head, PELLE); F(c, B.headSh, PELLE2); S(c, B.head, W);
    if (D1) FS(c, L.goat, CUOIO, w * 1.15); else F(c, L.goat, CUOIO);
    FS(c, L.grin, CARTA, D1 ? w * 1.2 : 1.5); if (D2) S(c, L.teeth, w * .7); if (D1) S(c, L.dimple, w);
    K.occhio(c, -7.8, -75.6, W, D1, 1.1); K.occhio(c, 7.8, -75.6, W, D1, 1.1);
    F(c, L.browL, INK); F(c, L.browR, INK);
    K.naso(c, 0, -70.4, 1, W, D1);
    F(c, L.hair, CUOIO); if (D1) { F(c, L.hairSh, CUOIO2); F(c, L.hairHi, CUOIO3); } S(c, L.hair, W); if (D1) S(c, L.hairLn, w);
    /* la scintilla sui denti */
    c.save(); c.translate(10.8, -66.2); if (!D1) c.scale(1.2, 1.2);
    if (D1) FS(c, STAR, CARTA, w * .8); else F(c, STAR, CARTA);
    c.restore();
    c.restore();
    c.restore();
  };
})(typeof window !== 'undefined' ? window : globalThis);

/* boss_b.js — PROVA stile fumetto "Albo d'epoca": tre boss della Famiglia (Grafico 6, squadra G1)
 *
 *   FUM.b4(ctx,x,y,s,t)   Giulio: cappotto lungo, sciarpa prugna, mazzo di chiavi
 *   FUM.b5(ctx,x,y,s,t)   Leo: ricci castani enormi (con chiave inglese), cassetta degli attrezzi
 *   FUM.b6(ctx,x,y,s,t)   Lollo il Breakdancer: tuta con strisce pomodoro, catena, braccia conserte
 *
 * Stesse regole di personaggi.js (da caricare PRIMA: questo file usa FUMKIT):
 * (x,y) = punto a terra tra i piedi, s = scala (s=1 circa 110 px), t = secondi (solo respiro).
 * Solo Path2D in cache + fill/stroke; niente clip, sfumature, ombre sfocate, immagini.
 */
(function (root) {
  'use strict';
  if (!root.FUMKIT) throw new Error('boss_b.js: caricare prima personaggi.js (serve FUMKIT)');
  var K = root.FUMKIT, P = K.P, F = K.F, S = K.S, FS = K.FS, FSH = K.FSH, dot = K.dot, mirror = K.mirror, G = K.G, B = K.B,
      INK = K.INK, CARTA = K.CARTA, PAGLIA = K.PAGLIA, SENAPE = K.SENAPE, SENAPE2 = K.SENAPE2, POMO = K.POMO, POMO2 = K.POMO2,
      PELLE = K.PELLE, PELLE2 = K.PELLE2, ANTR = K.ANTR, ANTR2 = K.ANTR2, ANTR3 = K.ANTR3, SCARPA = K.SCARPA, GRIGIO = K.GRIGIO, TAU = K.TAU;
  /* colori nuovi (piatti, caldi, dentro la palette B) */
  var RICN = '#46322b', RICN2 = '#2c1e1a', RICN3 = '#735647',          // ricci scuri di Giulio: base, ombra, riflesso
      PRUG = '#8a4a68', PRUG2 = '#62304a',                             // accento di Giulio: prugna smorzato (sciarpa)
      CALZ = '#574a45', CALZ2 = '#3f3431',                             // pantaloni scuri sotto il cappotto
      ANTL = '#908076', ANTL2 = '#6f6058', ANTL3 = '#ab9c8e',          // antracite chiaro di Leo: base, ombra, revers
      RICC = '#8a5631', RICC2 = '#613a22', RICC3 = '#b57f4c',          // ricci castani di Leo
      PELB = '#e4a877', PELB2 = '#c4824f',                             // pelle di Leo (un tono piu' caldo): base, ombra
      ARAN = '#d07a2c', ARAN2 = '#a55b1c',                             // accento di Leo: arancio bruciato (cassetta)
      METAL = '#cbb994', METAL2 = '#9f8d6b',
      NERO = '#2f2725', NERO2 = '#1a1311', NERO3 = '#63534b',          // caschetto di Lollo
      TATU = '#4d4247';                                                // tatuaggi a linea

  /* pezzi del kit rifatti con la pelle a parametro (servono a Leo; stessi tracciati del kit) */
  var NOSE = 'M-1.8 -4.6C-3.9 -1.6 -4.8 2.3 -1.5 3.2C1.4 4 3.8 2.6 3.3 .2',
      NOSESH = 'M-3.4 2.3C-1.4 5 2.6 4.8 3.5 1.4C2.3 3.3 -1.3 3.8 -3.4 2.3Z',
      FIST = 'M-4.6 -4.2C-4.8 -5.4 -3 -5.6 0 -5.6C3 -5.6 4.8 -5.4 4.6 -4.2L5.3 1.2C5.6 3.9 3.8 5.3 0 5.3C-3.8 5.3 -5.6 3.9 -5.3 1.2Z',
      FISTSH = 'M2.2 -5.5C4 -5.5 4.8 -5.2 4.6 -4.2L5.3 1.2C5.6 3.9 3.8 5.3 0 5.3C2.6 3.6 3 -1.5 2.2 -5.5Z',
      FINGERS = 'M-2.7 1.7L-2.7 4.7M0 2.1L0 5.1M2.7 1.7L2.7 4.7',
      THUMB = 'M3.7 -3.7C6.3 -4.2 7.9 -1.9 7.3 .8C6.9 2.6 5 2.7 4.6 1.2C4.3 -.3 4.1 -2 3.7 -3.7Z';
  function nasoT(c, x, y, k, W, D1, sh) {
    c.save(); c.translate(x, y); c.scale(k, k); if (D1) F(c, NOSESH, sh); S(c, NOSE, (D1 ? W * .62 : 1.7) / k); c.restore();
  }
  function pugnoT(c, x, y, rot, W, D1, o, sk, sh) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(1.12, 1.12); W /= 1.12;
    F(c, FIST, sk); if (D1) F(c, FISTSH, sh); S(c, FIST, W);
    if (D1) S(c, FINGERS, W * .5);
    if (o && D1) { c.scale(o, 1); FS(c, THUMB, sk, W * .8); }
    c.restore();
  }
  function occhioT(c, x, y, W, D1, px, sh) {
    c.save(); c.translate(x, y);
    if (D1) FS(c, G.eye, CARTA, W * .55); else F(c, G.eye, CARTA);
    dot(c, px, .35, 1.95, INK, 0);
    if (D1) { F(c, G.lid, sh); S(c, G.bag, W * .4); }
    S(c, G.lidLn, D1 ? W * .8 : 1.5);
    c.restore();
  }

  // occhio aperto (Leo): stessa sagoma del kit, senza palpebra pesante
  var EYETOP = 'M-4.4 -.1C-3.2 -3.9 3.2 -3.9 4.4 -.1';
  function occhioA(c, x, y, W, D1, px) {
    c.save(); c.translate(x, y); c.scale(1, 1.3);
    if (D1) FS(c, G.eye, CARTA, W * .5); else F(c, G.eye, CARTA);
    dot(c, px, -.1, 1.85, INK, 0);
    S(c, EYETOP, D1 ? W * .7 : 1.4);
    c.restore();
  }

  /* ricci: contorno a festoni. pts = punti in senso orario [x,y,(k)]; k = quanto e' piatto l'arco (1 = mezzo cerchio, 0 = retta) */
  function r2(v) { return Math.round(v * 100) / 100; }
  function festoni(pts, k0, chiuso) {
    var d = 'M' + pts[0][0] + ' ' + pts[0][1], n = pts.length, i, a, b, k, r;
    for (i = 1; i < n + (chiuso ? 1 : 0); i++) {
      a = pts[i - 1]; b = pts[i % n]; k = b[2] === undefined ? k0 : b[2];
      if (!k) { d += 'L' + b[0] + ' ' + b[1]; continue; }
      r = r2(Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])) / 2 * k);
      d += 'A' + r + ' ' + r + ' 0 0 1 ' + b[0] + ' ' + b[1];
    }
    return d + (chiuso ? 'Z' : '');
  }
  // segni interni dei ricci: archetti [x,y,r,angolo di partenza]
  function archetti(list, giro) {
    var d = '', i, q, a1;
    for (i = 0; i < list.length; i++) {
      q = list[i]; a1 = q[3] + (giro || 3.6);
      d += 'M' + r2(q[0] + q[2] * Math.cos(q[3])) + ' ' + r2(q[1] + q[2] * Math.sin(q[3])) + 'A' + q[2] + ' ' + q[2] + ' 0 1 1 ' + r2(q[0] + q[2] * Math.cos(a1)) + ' ' + r2(q[1] + q[2] * Math.sin(a1));
    }
    return d;
  }

  /* ---------------- GIULIO (b4) ---------------- */
  var GIH = [[-19.5, -80], [-23.8, -87], [-25.2, -95.6], [-21, -103.4], [-12.6, -108.4], [-2, -110.2], [8.6, -109], [17.4, -104.6], [23.2, -98], [25.2, -90], [23.4, -84.5], [19.5, -80],
             [16.6, -82.5, 0], [15.4, -87.5, 1.5], [8, -89.6, 1.5], [0, -88.2, 1.5], [-8, -89.6, 1.5], [-15.4, -87.5, 1.5], [-16.6, -82.5, 1.5]],
      GIB = [[19.5, -72], [20.6, -65.6], [16.4, -59.8], [9.4, -55.4], [0, -53.6], [-9.4, -55.4], [-16.4, -59.8], [-20.6, -65.6], [-19.5, -72]];
  var GI = {
    shirt: 'M-9 -61L0 -35L9 -61Z',
    tie: 'M-2.6 -53L2.6 -53L4.4 -41.5L0 -36.2L-4.4 -41.5Z',
    tieSh: 'M.4 -53L2.6 -53L4.4 -41.5L0 -36.2C1.6 -41 1.6 -48 .4 -53Z',
    coat: 'M-9 -60L-21.5 -58C-25.4 -56.4 -26.2 -51 -25.8 -46C-27.4 -36 -28.6 -25 -28.8 -16L28.8 -16C28.6 -25 27.4 -36 25.8 -46C26.2 -51 25.4 -56.4 21.5 -58L9 -60Z',
    coatSh: 'M17.6 -58.6L21.5 -58C25.4 -56.4 26.2 -51 25.8 -46C27.4 -36 28.6 -25 28.8 -16L19 -16C22 -30 21.4 -46 17.6 -58.6Z',
    front: 'M.8 -34.4C2 -28 2.8 -22 3 -16',
    lapel: 'M8.6 -61.2L17 -56L14.2 -53.8L20 -50.6L1.6 -32L0 -35.6Z',
    sLoop: 'M-14.6 -60.6C-9 -64 9 -64 14.6 -60.6C16 -56.6 15 -52.4 12.4 -49.8C6.6 -47.6 -6.6 -47.6 -12.4 -49.8C-15 -52.4 -16 -56.6 -14.6 -60.6Z',
    sLoopLn: 'M-7.4 -49C-6 -50.6 -5.4 -52 -5.6 -53.4M4.4 -48.6C5.6 -50 6 -51.6 5.6 -53',
    sEnd: 'M7.4 -50.6L15.2 -52.6C16.6 -46.6 16.8 -40.4 16.2 -34L8.6 -33.4C9.2 -39.4 8.8 -45.2 7.4 -50.6Z',
    sEndSh: 'M12.6 -51.9L15.2 -52.6C16.6 -46.6 16.8 -40.4 16.2 -34L13.2 -33.8C14 -39.8 13.8 -46 12.6 -51.9Z',
    fringe: 'M9.6 -33.4L9.4 -30.4M11.6 -33.6L11.7 -30.6M13.6 -33.8L14 -30.8M15.4 -33.9L16 -31.1',
    armR: 'M15.4 -59.4C22 -61 28.6 -58.2 30.2 -52.2C32.2 -45.4 31.6 -38.4 27.8 -31.6L19 -34.6C22 -39 22.8 -44 21.8 -48.6Z',
    armRsh: 'M27.4 -57.4C28.8 -56 29.7 -54.2 30.2 -52.2C32.2 -45.4 31.6 -38.4 27.8 -31.6L24.6 -32.7C28.4 -40 29.2 -49 27.4 -57.4Z',
    pock: 'M17.2 -36.8L29.6 -32.6L28.6 -29.2L16.4 -33.4Z',
    armL: 'M-15.4 -59.6C-21 -63 -28 -63.8 -36.4 -63.6L-37 -53.4C-32.4 -53.2 -29 -51.2 -26.4 -46.6L-21.6 -50.6Z',
    armLsh: 'M-37 -53.4C-32.4 -53.2 -29 -51.2 -26.4 -46.6L-24.6 -48.2C-27 -52.6 -31 -55.6 -36.8 -56.2Z',
    cuffL: 'M-35.2 -64.2L-39.2 -64L-39.8 -52.8L-35.8 -53Z',
    key: 'M3.7 0A3.7 3.7 0 1 0 -3.7 0A3.7 3.7 0 1 0 3.7 0ZM1.5 0A1.5 1.5 0 1 1 -1.5 0A1.5 1.5 0 1 1 1.5 0ZM-1.3 3.4L-1.3 17.6L4.4 17.6L4.4 15.3L1.3 15.3L1.3 13.8L3.8 13.8L3.8 11.5L1.3 11.5L1.3 3.4Z',
    keyS: 'M4.3 0A4.3 4.3 0 1 0 -4.3 0A4.3 4.3 0 1 0 4.3 0ZM-1.8 3.8L-1.8 19.4L5.4 19.4L5.4 15L1.8 15L1.8 3.8Z',
    keySh: 'M.2 3.6L1.3 3.4L1.3 11.5L3.8 11.5L3.8 13.8L1.3 13.8L1.3 15.3L4.4 15.3L4.4 17.6L.2 17.6Z',
    hair: festoni(GIH, 1.12, true),
    hairSh: festoni(GIH.slice(6, 12), 1.12, false) + 'C20.2 -90 17.4 -101 8.6 -109Z',
    hairHi: archetti([[-17.2, -98.4, 3.1, 2.5], [-8.6, -104, 3.1, 3.2]], 2.5),
    hairLn: archetti([[-19.4, -90.6, 2.7, 1.4], [-11.4, -96.6, 3, 2.2], [-1.6, -103, 2.9, 2.6], [1, -94.8, 3, 2.4], [10.2, -100.6, 3, 3.1], [12.6, -93.2, 2.6, 3.4], [19.2, -93, 2.8, 4]], 3.5),
    beard: 'M19.5 -81L19.5 -72' + festoni(GIB, 1.25, false).replace(/^M[^A]+/, '') + 'L-19.5 -81L-16.6 -81C-16.4 -75.5 -14.8 -71 -11 -68.6C-7.6 -70.4 -3.4 -69.8 0 -67.6C3.4 -69.8 7.6 -70.4 11 -68.6C14.8 -71 16.4 -75.5 16.6 -81Z',
    beardOut: festoni(GIB, 1.25, false),
    beardIn: 'M-16.6 -81C-16.4 -75.5 -14.8 -71 -11 -68.6C-7.6 -70.4 -3.4 -69.8 0 -67.6C3.4 -69.8 7.6 -70.4 11 -68.6C14.8 -71 16.4 -75.5 16.6 -81',
    beardSh: 'M19.5 -72' + festoni(GIB.slice(0, 5), 1.25, false).replace(/^M[^A]+/, '') + 'C7 -56.4 13.6 -62.2 15.4 -70.4Z',
    beardLn: archetti([[-13.6, -63.6, 2.4, 1.2], [-6.4, -56.8, 2.3, .8], [4.4, -55.8, 2.3, .2], [12.6, -61.4, 2.4, 5.6]], 3.2),
    mouth: 'M-6.6 -63.8C-2.4 -62.6 3 -63 8.2 -65.4C7.6 -61.2 2.8 -59 -2 -59.6C-4.8 -60 -6.4 -61.6 -6.6 -63.8Z',
    teeth: 'M-2.4 -62.9L-2.1 -59.7M2.4 -63.3L2.9 -59.9',
    stache: 'M-9.8 -65.4C-6 -63.4 -2.6 -63.6 0 -65.6C2.6 -63.6 7 -64.4 10.6 -67',
    browL: 'M-14.4 -82.6C-10.8 -83.8 -6.4 -82.6 -2.6 -79.8L-3.6 -77.2C-7 -79.8 -10.6 -80.6 -13.8 -79.8Z',
    browR: 'M2.6 -80.6C6.4 -83.8 10.8 -85 14.4 -83.6L13.8 -80.8C10.6 -81.6 7 -80.8 3.6 -78.2Z'
  };
  var GIKEYS = [[-.62, .42, -1], [.62, -.42, 1], [.03, -.03, 1]];   // [angolo sull'anello, rotazione, verso dei denti]

  function b4(c, x, y, s, t) {
    t = t || 0;
    var W = K.contorno(s), w = W * .55, D1 = s >= .58, D2 = s >= 1.35,
        br = Math.sin(t * 1.7), by = -.6 * br, hy = -.95 * br, i, q, rw, ka, kw = D1 ? w : 1.3;
    c.save(); c.translate(x, y); c.scale(s, s);
    c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.setLineDash([]);
    K.ombraTerra(c, 30);
    /* scarpe e pantaloni (spuntano sotto il cappotto) */
    mirror(c, function () { FS(c, G.shoe, SCARPA, W); if (D1) F(c, G.sole, INK); });
    F(c, G.legR, CALZ); if (D1) F(c, G.legRsh, CALZ2);
    c.save(); c.scale(-1, 1); F(c, G.legR, CALZ); if (D1) F(c, G.legRshM, CALZ2); c.restore();
    mirror(c, function () { S(c, G.legR, W); });
    /* cappotto: respira */
    c.save(); c.translate(0, by);
    F(c, GI.coat, ANTR); F(c, GI.coatSh, ANTR2); S(c, GI.coat, W);
    if (D1) FS(c, GI.shirt, CARTA, w); else F(c, GI.shirt, CARTA);
    F(c, GI.tie, POMO); if (D1) F(c, GI.tieSh, POMO2); S(c, GI.tie, D1 ? w * 1.1 : 1.6);
    mirror(c, function () { if (D1) FS(c, GI.lapel, ANTR3, w * 1.25); else F(c, GI.lapel, ANTR3); });
    if (D1) {
      S(c, GI.front, w);
      dot(c, -5.6, -29.6, 1.5, ANTR2, w * .8); dot(c, -5.8, -22.2, 1.5, ANTR2, w * .8);
      dot(c, 8.8, -25.4, 1.5, ANTR2, w * .8); if (D2) dot(c, 9.1, -19.4, 1.3, ANTR2, w * .8);
    }
    /* sciarpa prugna: un giro al collo e un capo che pende */
    if (D1) { FSH(c, GI.sEnd, PRUG, GI.sEndSh, PRUG2, w * 1.25); S(c, GI.fringe, w * .9); } else F(c, GI.sEnd, PRUG);
    if (D1) { FS(c, GI.sLoop, PRUG, w * 1.25); S(c, GI.sLoopLn, w * .9); } else F(c, GI.sLoop, PRUG);
    /* braccio destro (per chi guarda): mano in tasca */
    FSH(c, GI.armR, ANTR, D1 && GI.armRsh, ANTR2, W);
    if (D1) FS(c, GI.pock, ANTR3, w * 1.1); else F(c, GI.pock, ANTR3);
    /* braccio sinistro: teso di lato, con il mazzo di chiavi */
    FSH(c, GI.armL, ANTR, D1 && GI.armLsh, ANTR2, W);
    if (D1) FS(c, GI.cuffL, CARTA, w * 1.1); else F(c, GI.cuffL, CARTA);
    rw = D1 ? 2.6 : 3.4; ka = D1 ? 1 : 1.25;
    c.beginPath(); c.arc(-45.6, -47.4, 7.6, 0, TAU);
    c.lineWidth = rw + 2 * kw; c.stroke(); c.strokeStyle = SENAPE; c.lineWidth = rw; c.stroke(); c.strokeStyle = INK;
    for (i = 0; i < 3; i++) {
      q = GIKEYS[i];
      c.save(); c.translate(-45.6 + 7.6 * Math.sin(q[0] * ka), -47.4 + 7.6 * Math.cos(q[0] * ka)); c.rotate(q[1] * ka); c.scale(q[2], 1);
      if (D1) { F(c, GI.key, SENAPE); F(c, GI.keySh, SENAPE2); S(c, GI.key, kw); } else FS(c, GI.keyS, SENAPE, kw);
      c.restore();
    }
    K.pugno(c, -45, -58.4, Math.PI / 2, W, D1, -1, 0, 0);
    c.restore();
    /* testa */
    c.save(); c.translate(0, hy - 58); c.rotate(.03 + .01 * br); c.translate(0, 58);
    K.orecchie(c, W, D1);
    F(c, B.head, PELLE); F(c, B.headSh, PELLE2); S(c, B.head, W);
    F(c, GI.beard, RICN); if (D1) F(c, GI.beardSh, RICN2);
    S(c, GI.beardOut, W); if (D1) { S(c, GI.beardIn, w); S(c, GI.beardLn, w * .8); }
    FS(c, GI.mouth, CARTA, D1 ? w * 1.1 : 1.4); if (D2) S(c, GI.teeth, w * .7);
    if (D1) { c.strokeStyle = RICN3; S(c, GI.stache, w * 1.1); c.strokeStyle = INK; }
    K.occhio(c, -7.8, -75.2, W, D1, -1.2); K.occhio(c, 7.8, -75.2, W, D1, -1.2);
    F(c, GI.browL, INK); F(c, GI.browR, INK);
    K.naso(c, 0, -70.6, 1.08, W, D1);
    F(c, GI.hair, RICN); if (D1) F(c, GI.hairSh, RICN2); S(c, GI.hair, W);
    if (D1) { S(c, GI.hairLn, w * .9); c.strokeStyle = RICN3; S(c, GI.hairHi, w * 1.3); c.strokeStyle = INK; }
    c.restore();
    c.restore();
  }

  /* ---------------- LEO (b5) ---------------- */
  var LEH = [[-20, -70.5], [-28, -76], [-33, -85.5], [-33.6, -96.5], [-28.6, -106], [-19.6, -112.5], [-8, -116], [4, -116.2], [15.6, -113.5], [25.6, -107.5], [32, -98.5], [33.8, -87.5], [30, -77.5], [21.5, -71],
             [18.2, -75.5, 1.6], [17.4, -83, 1.5], [11, -88, 1.4], [3.6, -86.2, 1.5], [-4, -88, 1.5], [-11.4, -86.4, 1.5], [-17.4, -83, 1.5], [-18.2, -75.5, 1.5]];
  var LE = {
    armR: 'M15.4 -59.4C22 -61 28.4 -58.6 30.4 -52.8C33.4 -46 36.6 -40 38.8 -34.2L30.2 -30.8C28.2 -36.8 25.4 -42.8 21.8 -48.6Z',
    armRsh: 'M27.6 -57.2C29 -56 29.9 -54.4 30.4 -52.8C33.4 -46 36.6 -40 38.8 -34.2L35.4 -32.8C33.6 -41 31 -49.6 27.6 -57.2Z',
    cuffR: 'M28.2 -34.8L37.6 -38.6L39.4 -34.8L30 -31Z',
    cuffL: 'M22.6 -37L27.4 -28.2L30.6 -30L25.8 -38.6Z',
    box: 'M22 -20.5L49 -20.5L49 -6C49 -4.9 48.1 -4 47 -4L24 -4C22.9 -4 22 -4.9 22 -6Z',
    boxSh: 'M42 -20.5L49 -20.5L49 -6C49 -4.9 48.1 -4 47 -4L40 -4C42.6 -9 43.4 -15 42 -20.5Z',
    boxLid: 'M22 -15L49 -15',
    boxLn: 'M26 -11.4L26 -7.4M45 -11.4L45 -7.4',
    handle: 'M26.2 -20.5L26.2 -24.2C26.2 -26.2 27.6 -27.6 29.6 -27.6L41.4 -27.6C43.4 -27.6 44.8 -26.2 44.8 -24.2L44.8 -20.5L42 -20.5L42 -23.6C42 -24.4 41.6 -24.8 40.8 -24.8L30.2 -24.8C29.4 -24.8 29 -24.4 29 -23.6L29 -20.5Z',
    wrench: 'M-2.4 3L-2.4 -10.4C-6 -11.8 -7.6 -15.8 -6.6 -19.6L-2.8 -22.2L-2.8 -16.4L2.8 -16.4L2.8 -22.2L6.6 -19.6C7.6 -15.8 6 -11.8 2.4 -10.4L2.4 3Z',
    wrenchSh: 'M.6 3L.6 -10.4L2.4 -10.4C6 -11.8 7.6 -15.8 6.6 -19.6L2.8 -22.2L2.8 -16.4C4.4 -15 4.4 -12.4 2.4 -10.4L2.4 3Z',
    pencil: 'M-1.7 3L-1.7 -10.6L1.7 -10.6L1.7 3Z',
    pencilTip: 'M-1.7 -10.6L0 -15.2L1.7 -10.6Z',
    hair: festoni(LEH, 1.12, true),
    hairSh: festoni(LEH.slice(8, 14), 1.12, false) + 'C27 -80 27.6 -100 15.6 -113.5Z',
    hairHi: archetti([[-24.6, -98.6, 3.4, 2.4], [-14.6, -107, 3.4, 3], [-3, -110.6, 3.2, 3.4]], 2.5),
    hairLn: archetti([[-26.4, -86.6, 3.1, 1.6], [-23.4, -76.6, 2.7, .8], [-17.6, -95.4, 3.2, 2.2], [-8.4, -99.6, 3.2, 2.6], [1.6, -102.6, 3.3, 2.8], [5.4, -93.4, 3, 2.4], [12.6, -105.6, 3.1, 3.2], [15.4, -95.4, 3.2, 3.4], [22.6, -99.6, 3, 3.8], [24.4, -88.6, 3.2, 4.2], [24.6, -78.4, 2.7, 4.8]], 3.5),
    goat: 'M-9 -66.2C-6.2 -68.6 -2.6 -68.4 0 -66.8C2.6 -68.4 6.2 -68.6 9 -66.2C10.2 -63 9.8 -59 7 -56C4.8 -53.8 2 -53 0 -53C-2 -53 -4.8 -53.8 -7 -56C-9.8 -59 -10.2 -63 -9 -66.2Z',
    goatSh: 'M6 -67.9C7.2 -67.6 8.2 -67 9 -66.2C10.2 -63 9.8 -59 7 -56C4.8 -53.8 2 -53 0 -53C5 -55.4 7.6 -61 6 -67.9Z',
    mouth: 'M-5.8 -63.8C-2 -62.6 2.6 -62.6 6.4 -64C5.8 -60.2 2.6 -58.4 0 -58.4C-2.6 -58.4 -5.4 -60.2 -5.8 -63.8Z',
    teeth: 'M-2.1 -62.9L-1.9 -59.4M2.1 -62.9L2.3 -59.4',
    browL: 'M-13.6 -82C-10.8 -85.8 -6 -85.8 -3 -83L-3.7 -80.9C-6.6 -83.4 -10 -83.2 -12.5 -80.3Z',
    browR: 'M13.6 -82C10.8 -85.8 6 -85.8 3 -83L3.7 -80.9C6.6 -83.4 10 -83.2 12.5 -80.3Z',
    cheek: 'M-12.4 -66.6C-13.4 -67.4 -13.8 -68.6 -13.6 -69.8M12.4 -66.6C13.4 -67.4 13.8 -68.6 13.6 -69.8'
  };

  function b5(c, x, y, s, t) {
    t = t || 0;
    var W = K.contorno(s), w = W * .55, D1 = s >= .58, D2 = s >= 1.35,
        br = Math.sin(t * 2), by = -.65 * br, hy = -1 * br;
    c.save(); c.translate(x, y); c.scale(s, s);
    c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.setLineDash([]);
    K.ombraTerra(c, 31);
    /* scarpe e pantaloni */
    mirror(c, function () { FS(c, G.shoe, SCARPA, W); if (D1) F(c, G.sole, INK); });
    F(c, G.legR, ANTL); if (D1) F(c, G.legRsh, ANTL2);
    c.save(); c.scale(-1, 1); F(c, G.legR, ANTL); if (D1) F(c, G.legRshM, ANTL2); c.restore();
    mirror(c, function () { S(c, G.legR, W); });
    /* giacca: respira */
    c.save(); c.translate(0, by);
    F(c, G.jack, ANTL); F(c, G.jackSh, ANTL2); S(c, G.jack, W);
    if (D1) FS(c, G.shirt, CARTA, w); else F(c, G.shirt, CARTA);
    F(c, G.tie, POMO); if (D1) F(c, G.tieSh, POMO2); S(c, G.tie, D1 ? w * 1.1 : 1.6); if (D1) FS(c, G.knot, POMO, w * 1.1);
    mirror(c, function () { if (D1) FS(c, G.lapel, ANTL3, w * 1.25); else F(c, G.lapel, ANTL3); });
    if (D1) { S(c, G.close, w); dot(c, 2.6, -34.6, 1.45, ANTL2, w * .8); S(c, G.pocket, w); if (D2) mirror(c, function () { S(c, G.flap, w * .8); }); }
    /* cassetta degli attrezzi (arancio bruciato) e braccio che la regge */
    FS(c, LE.handle, ANTR2, D1 ? w * 1.2 : 1.6);
    FSH(c, LE.box, ARAN, LE.boxSh, ARAN2, W);
    if (D1) { S(c, LE.boxLid, w); c.fillStyle = METAL; c.lineWidth = w * .9; c.beginPath(); c.rect(33.4, -17.4, 4.2, 4.8); c.fill(); c.stroke(); if (D2) S(c, LE.boxLn, w * .8); }
    FSH(c, LE.armR, ANTL, D1 && LE.armRsh, ANTL2, W);
    if (D1) FS(c, LE.cuffR, CARTA, w * 1.1); else F(c, LE.cuffR, CARTA);
    pugnoT(c, 36.2, -26.6, -.36, W, D1, -1, PELB, PELB2);
    /* braccio sinistro: pugno sul fianco */
    c.save(); c.scale(-1, 1);
    F(c, B.arm, ANTL); S(c, B.arm, W); if (D1) S(c, B.fold, w);
    if (D1) FS(c, LE.cuffL, CARTA, w * 1.1); else F(c, LE.cuffL, CARTA);
    pugnoT(c, 19.9, -29.4, 1.02, W, D1, 0, PELB, PELB2);
    c.restore();
    c.restore();
    /* testa */
    c.save(); c.translate(0, hy - 58); c.rotate(-.025 - .012 * br); c.translate(0, 58);
    c.save(); c.translate(27.5, -98.5); c.rotate(.86); FSH(c, LE.wrench, METAL, D1 && LE.wrenchSh, METAL2, D1 ? W * .85 : W * .7); c.restore();
    if (D1) { c.save(); c.translate(-24.6, -103.6); c.rotate(-.62); FS(c, LE.pencil, SENAPE, w * 1.1); FS(c, LE.pencilTip, CARTA, w * 1.1); dot(c, 0, -14.2, .8, INK, 0); c.restore(); }
    F(c, G.head, PELB); F(c, G.headSh, PELB2); S(c, G.head, W);
    FSH(c, LE.goat, RICC, D1 && LE.goatSh, RICC2, D1 ? w * 1.25 : 1.6);
    FS(c, LE.mouth, CARTA, D1 ? w * 1.1 : 1.4); if (D2) S(c, LE.teeth, w * .7);
    occhioA(c, -7.8, -75, W, D1, -.8); occhioA(c, 7.8, -75, W, D1, -.8);
    F(c, LE.browL, RICC2); F(c, LE.browR, RICC2);
    if (D2) S(c, LE.cheek, w * .7);
    nasoT(c, .2, -69.8, 1.1, W, D1, PELB2);
    F(c, LE.hair, RICC); if (D1) F(c, LE.hairSh, RICC2); S(c, LE.hair, W);
    if (D1) { S(c, LE.hairLn, w * .9); c.strokeStyle = RICC3; S(c, LE.hairHi, w * 1.3); c.strokeStyle = INK; }
    c.restore();
    c.restore();
  }

  /* ---------------- LOLLO IL BREAKDANCER (b6) ---------------- */
  var LO = {
    shoe: 'M3.6 -10.6L15.8 -10.6C16.4 -8 18.6 -6.6 21.6 -6C25.8 -5.2 27.4 -2.6 26.8 0L3.6 0Z',
    shoeSh: 'M12 -10.6L15.8 -10.6C16.4 -8 18.6 -6.6 21.6 -6C25.8 -5.2 27.4 -2.6 26.8 0L15 0C15.6 -4 14.6 -7.6 12 -10.6Z',
    shoeSole: 'M3.6 -3.1L27 -3.1',
    shoeCap: 'M20.6 -6.2C19.6 -5.2 19.5 -4.1 19.9 -3.1',
    shoeStr: 'M7.6 -9.4L10.8 -4.6',
    legStr: 'M15.5 -34.6C16.9 -27 16.5 -18 15.2 -13.8',
    torso: 'M-9 -60L-21.5 -58C-25.2 -56.4 -26 -51.2 -25.6 -46.2C-26.2 -40.6 -25.4 -34.6 -23.8 -29L23.8 -29C25.4 -34.6 26.2 -40.6 25.6 -46.2C26 -51.2 25.2 -56.4 21.5 -58L9 -60Z',
    torsoSh: 'M17.6 -58.6L21.5 -58C25.2 -56.4 26 -51.2 25.6 -46.2C26.2 -40.6 25.4 -34.6 23.8 -29L16 -29C19.6 -37 20.4 -48 17.6 -58.6Z',
    hem: 'M-24.9 -33.6L24.9 -33.6L23.8 -29L-23.8 -29Z',
    tee: 'M-8.6 -61L0 -45.5L8.6 -61Z',
    collar: 'M9.6 -61.4L2.4 -47.6L9.4 -48.8L13.6 -58.6Z',
    collarStr: 'M11.6 -57.8L8.2 -50.4',
    chain: 'M-8 -58.4C-7.4 -47.4 7.4 -47.4 8 -58.4',
    sleeve: 'M15.4 -59.4C22 -61.4 29.4 -58.6 31.2 -52.6C33 -47 33.6 -41.6 32.6 -37.2C31.6 -34.2 28.6 -33 25 -33.4L18 -34.2L18 -46.2L21.8 -47Z',
    sleeveSh: 'M27.8 -57.6C29.4 -56.4 30.6 -54.6 31.2 -52.6C33 -47 33.6 -41.6 32.6 -37.2C31.6 -34.2 28.6 -33 25 -33.4L24.6 -36C27.8 -36 29.6 -37.6 29.8 -40.6C30.2 -46.4 29.6 -52.4 27.8 -57.6Z',
    sleeveStr: 'M22 -58.6C26 -57.6 28 -55 28.8 -51.4C29.9 -46.6 30.2 -42.2 29.6 -38.4',
    sleeveStr2: 'M19.4 -57.2C23 -56.4 25 -54 25.8 -50.6C26.7 -46.6 27 -42.6 26.6 -39',
    cuff: 'M15.6 -47.2C17.4 -47.8 19.2 -47.6 20.4 -47L20.4 -33.8C19 -33.2 17 -33.4 15.6 -34Z',
    sleeveFold: 'M23.4 -45.4C24.6 -42.4 24.6 -39.4 23.4 -36.4M26.6 -41.6C27 -39.8 26.8 -38.2 26.2 -36.8',
    cuffLn: 'M17.2 -44.6L17.2 -36.6M18.9 -44.4L18.9 -36.4',
    foreB: 'M-18 -45.6L-18 -34.2C-8 -32.4 2 -32.4 12.4 -34L12.4 -41.6Z',
    foreF: 'M18 -46.4L18 -34.4C10 -33.8 -3 -36.6 -13.8 -40.6L-14.6 -50.4C-5 -49.8 8 -48.2 18 -46.4Z',
    foreSh: 'M18 -37.6L18 -34.4C10 -33.8 -3 -36.6 -13.8 -40.6L-14 -42.8C-4 -39.6 8 -37.4 18 -37.6Z',
    tat1: 'M13.4 -45.8L13 -36.8M11 -46.1L10.6 -37.2M7.4 -43.6L4.6 -40L2.4 -44.4L-.4 -40.8L-2.6 -45.2L-5.4 -41.8M-9.4 -47.4L-7.6 -45.2L-9.4 -43L-11.2 -45.2Z',
    tat2: 'M-15.4 -37.4C-13.4 -35 -11.4 -37.8 -9.4 -35.6C-7.8 -33.8 -5.6 -36.4 -3.6 -34.4',
    head: B.head, headSh: B.headSh,
    bob: 'M-16 -69.4L-22.6 -68.2C-24.4 -74 -25 -80 -24.4 -86C-23.6 -98 -13.4 -105.4 0 -105.4C13.4 -105.4 23.6 -98 24.4 -86C25 -80 24.4 -74 22.6 -68.2L16 -69.4C16.6 -74.6 16.4 -80 15.6 -85.2L9.8 -85.4L7.9 -83L6 -85.6L-15.6 -85.2C-16.4 -80 -16.6 -74.6 -16 -69.4Z',
    bobSh: 'M13.6 -102.6C20 -99.4 24 -93.6 24.4 -86C25 -80 24.4 -74 22.6 -68.2L19.4 -68.8C21 -76 21.2 -84 19.6 -90.6C18.6 -95.2 16.6 -99.4 13.6 -102.6Z',
    bobHi: 'M-20.4 -91.4C-17.6 -98.4 -10 -102.4 -1.6 -102.8C-8 -100.4 -13.6 -96.4 -16.4 -89.8Z',
    bobLn: 'M-9.6 -92.6C-9.8 -90 -9.6 -87.6 -9.2 -85.6M-1.6 -93.4C-1.8 -90.6 -1.6 -88 -1.4 -85.6M12.6 -93C13 -90.4 13 -88 12.8 -85.6M-19.6 -80C-20 -76.4 -19.8 -72.8 -19.2 -69.6',
    browL: 'M-13.6 -80.8L-3 -79.4L-3.4 -77L-13.2 -78.2Z',
    browR: 'M2.8 -80.2C6.4 -83.2 10.4 -83.6 13.8 -81.8L13 -79.4C10 -80.8 6.8 -80.4 3.8 -78Z',
    mouth: 'M-7 -63.4C-3 -62 3 -62.6 8.4 -66.2',
    hook: 'M8.4 -66.2C9.8 -66.8 10.6 -68 10.6 -69.2',
    lip: 'M-2.4 -59.4C-.6 -58.8 1.6 -58.9 3.4 -59.6'
  };

  function b6(c, x, y, s, t) {
    t = t || 0;
    var Z = 1.06,                                   // un filo piu' grande degli altri, in scala uniforme
        W = K.contorno(s) / Z, w = W * .55, D1 = s >= .58, D2 = s >= 1.35,
        br = Math.sin(t * 1.6), by = -.7 * br, hy = -1 * br;
    c.save(); c.translate(x, y); c.scale(s * Z, s * Z);
    c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.setLineDash([]);
    K.ombraTerra(c, 31);
    /* scarpe da ginnastica chiare e pantaloni della tuta */
    mirror(c, function () {
      FSH(c, LO.shoe, CARTA, D1 && LO.shoeSh, PAGLIA, W);
      if (D1) { c.strokeStyle = POMO; c.lineCap = 'butt'; S(c, LO.shoeStr, 2); c.strokeStyle = INK; c.lineCap = 'round'; S(c, LO.shoeSole, w); S(c, LO.shoeCap, w * .8); }
    });
    F(c, B.legR, ANTR); if (D1) F(c, B.legRsh, ANTR2);
    c.save(); c.scale(-1, 1); F(c, B.legR, ANTR); if (D1) F(c, B.legRshM, ANTR2); c.restore();
    c.strokeStyle = POMO; c.lineCap = 'butt'; mirror(c, function () { S(c, LO.legStr, D1 ? 2.2 : 3); }); c.strokeStyle = INK; c.lineCap = 'round';
    mirror(c, function () { S(c, B.legR, W); if (D1) FS(c, B.cuff, ANTR2, w * 1.2); else F(c, B.cuff, ANTR2); });
    /* giacca della tuta: respira */
    c.save(); c.translate(0, by);
    F(c, LO.torso, ANTR); F(c, LO.torsoSh, ANTR2); S(c, LO.torso, W);
    if (D1) FS(c, LO.hem, ANTR2, w * 1.1); else F(c, LO.hem, ANTR2);
    F(c, LO.tee, CARTA); if (D1) S(c, LO.tee, w);
    mirror(c, function () {
      if (D1) { FS(c, LO.collar, ANTR3, w * 1.25); c.strokeStyle = POMO; S(c, LO.collarStr, 1.5); c.strokeStyle = INK; } else F(c, LO.collar, ANTR3);
    });
    /* catena senape */
    S(c, LO.chain, (D1 ? 2.3 + 2 * w : 5.4)); c.strokeStyle = SENAPE; S(c, LO.chain, D1 ? 2.3 : 3);
    if (D2) { c.strokeStyle = SENAPE2; c.setLineDash([.9, 1.5]); c.lineCap = 'butt'; S(c, LO.chain, 2.3); c.setLineDash([]); c.lineCap = 'round'; }
    c.strokeStyle = INK;
    /* maniche tirate su, con le strisce */
    mirror(c, function (o) {
      FSH(c, LO.sleeve, ANTR, o > 0 && LO.sleeveSh, ANTR2, W);
      c.strokeStyle = POMO; c.lineCap = 'butt'; S(c, LO.sleeveStr, D1 ? 1.9 : 2.8); if (D1) S(c, LO.sleeveStr2, 1.9); c.strokeStyle = INK; c.lineCap = 'round';
      if (D1 && o > 0) S(c, LO.sleeveFold, w * .8);
    });
    /* braccia conserte: avambraccio dietro, poi quello davanti con la mano sul braccio */
    FS(c, LO.foreB, PELLE, W);
    if (D1) { c.strokeStyle = TATU; S(c, LO.tat2, w * .95); c.strokeStyle = INK; }
    c.save(); c.scale(-1, 1); if (D1) FS(c, LO.cuff, POMO, w * 1.2); else F(c, LO.cuff, POMO); c.restore();
    F(c, LO.foreF, PELLE); if (D1) F(c, LO.foreSh, PELLE2); S(c, LO.foreF, W);
    if (D1) { c.strokeStyle = TATU; S(c, LO.tat1, w * .95); c.strokeStyle = INK; }
    if (D1) { FS(c, LO.cuff, POMO, w * 1.2); S(c, LO.cuffLn, w * .7); } else F(c, LO.cuff, POMO);
    K.pugno(c, -19.6, -45.6, Math.PI / 2 + .12, W, D1, -1, 0, 0);
    c.restore();
    /* testa */
    c.save(); c.translate(0, hy - 58); c.rotate(.03 + .01 * br); c.translate(0, 58);
    F(c, LO.head, PELLE); F(c, LO.headSh, PELLE2); S(c, LO.head, W);
    K.occhio(c, -7.8, -75.2, W, D1, -1.1); K.occhio(c, 7.8, -75.2, W, D1, -1.1);
    F(c, LO.browL, INK); F(c, LO.browR, INK);
    K.naso(c, .2, -69.8, 1.05, W, D1);
    S(c, LO.mouth, D1 ? W * .75 : 2.2); if (D1) { S(c, LO.hook, w); S(c, LO.lip, w * .8); }
    /* orecchino (spunta sotto il caschetto) */
    c.beginPath(); c.arc(21.2, -65.4, 2.9, 0, TAU); c.lineWidth = 1.6 + (D1 ? 2 * w : 2.4); c.stroke(); c.strokeStyle = SENAPE; c.lineWidth = D1 ? 1.6 : 2.4; c.stroke(); c.strokeStyle = INK;
    /* caschetto nero */
    F(c, LO.bob, NERO); if (D1) { F(c, LO.bobSh, NERO2); F(c, LO.bobHi, NERO3); } S(c, LO.bob, W);
    if (D1) { c.strokeStyle = NERO3; S(c, LO.bobLn, w * .8); c.strokeStyle = INK; }
    c.restore();
    c.restore();
  }

  root.FUM = root.FUM || {};
  root.FUM.b4 = b4; root.FUM.b5 = b5; root.FUM.b6 = b6;
  if (typeof module !== 'undefined' && module.exports) module.exports = { b4: b4, b5: b5, b6: b6 };
})(typeof window !== 'undefined' ? window : globalThis);

