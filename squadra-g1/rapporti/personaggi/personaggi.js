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

  root.drawBikerF = drawBikerF; root.drawGigioF = drawGigioF;
  if (typeof module !== 'undefined' && module.exports) module.exports = { drawBikerF: drawBikerF, drawGigioF: drawGigioF };
})(typeof window !== 'undefined' ? window : globalThis);
