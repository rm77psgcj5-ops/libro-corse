/* armi.js — PROVA armi a fumetto "Albo d'epoca" (palette B). Si carica DOPO personaggi.js (usa FUMKIT).
 *
 *   FUMARMI.pet / .tes / .cir / .amb (c, x, y, s, ang, t, lvl, sparo)
 *     (x,y) = centro della casella; s = 1 -> una casella da 60 unita' (stesse misure di drawTower:
 *     il piede dell'arma sta a y = +18, la cima arriva a circa -40);
 *     ang = angolo di mira (radianti, 0 = destra);  t = secondi (micromovimenti; t = 0 = posa ferma);
 *     lvl = 1..3;  sparo = 0..1 avanzamento del tiro (0 = ferma):
 *        0 - .30  caricamento (l'arma si raccoglie)      .30  scoppio: lampo alla bocca
 *        .30 - 1  rinculo che si smorza con un rimbalzo, fumo che sale e si restringe
 *   FUMARMI.colpo.pet / .cir / .amb (c, x, y, s, ang, t)   il proiettile in volo, con le linee di movimento
 *   FUMARMI.fx.lampo / nuvola / linee / scintille / fulmine / onoma / archi      effetti a fumetto riusabili
 *   FUMARMI.pedana (c, x, y, s, rar, lvl, t)   la pedana: la forma dice la rarita', le stelle il livello
 *   FUMARMI.bollo (c, x, y, r, el)             il bollo dell'elemento: fire, boom, elec, ice, heal
 *   FUMARMI.rar = {pet:0, tes:1, cir:3, amb:4}   (0 comune, 1 raro, 2 epico, 3 mitico, 4 leggendario: come WRAR)
 *
 * Solo canvas 2D. Tracciati Path2D creati una volta sola; a ogni fotogramma solo fill/stroke e trasformazioni.
 * Niente immagini, sfumature, shadowBlur, filtri, clip. Le ombre sono una tinta piena a destra; sulle parti
 * che ruotano con la mira l'ombra resta dal lato che guarda in basso a destra (si sceglie fra due strisce).
 * Dettagli: D1 = da 60 px di casella in su, D2 = da 108 px in su. In campo (43 px) restano solo le forme grandi.
 */
(function (root) {
  'use strict';
  var K = root.FUMKIT;
  var INK = K.INK, CARTA = K.CARTA, PAGLIA = K.PAGLIA, SENAPE = K.SENAPE, SENAPE2 = K.SENAPE2, POMO = K.POMO, POMO2 = K.POMO2,
      PETR = K.PETR, PETR2 = K.PETR2, PETR3 = K.PETR3, CUOIO = K.CUOIO, CUOIO2 = K.CUOIO2, CUOIO3 = K.CUOIO3,
      ANTR = K.ANTR, ANTR2 = K.ANTR2, ANTR3 = K.ANTR3, GRIGIO = K.GRIGIO, GESSO = K.GESSO, LEGNO = K.CAST2, LEGNO2 = K.CAST,
      TAU = K.TAU, BRONZO2 = '#98570a', OMB = 'rgba(42,26,18,.2)', VELO = 'rgba(42,26,18,.24)', BANG = "px Bangers,'Arial Narrow',sans-serif";
  function N(d) { return new Path2D(d); }
  function f(c, p, col) { c.fillStyle = col; c.fill(p); }
  function st(c, p, w) { c.lineWidth = w; c.stroke(p); }
  function fs(c, p, col, w) { c.fillStyle = col; c.fill(p); c.lineWidth = w; c.stroke(p); }
  function dot(c, x, y, r, col, w) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = col; c.fill(); if (w) { c.lineWidth = w; c.stroke(); } }
  function r2(v) { return Math.round(v * 100) / 100; }
  /* spessore del contorno: lo stesso dei personaggi alla stessa grandezza a schermo (un personaggio e' alto 110 unita', una casella 60) */
  function spess(s) { return K.contorno(s * .545) * .545; }
  function apri(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.setLineDash([]); }

  /* ---------- fasi del tiro: qa = carica 0..1, qr = rinculo (1 -> 0 con rimbalzo), qf = lampo 1 -> 0, qu = tempo dopo lo scoppio 0..1 (-1 = prima) ---------- */
  var qa = 0, qr = 0, qf = 0, qu = -1;
  function fasi(sp) {
    qa = 0; qr = 0; qf = 0; qu = -1;
    if (!(sp > 0)) return;
    if (sp < .3) { qa = sp / .3; qa *= qa; return; }
    qu = Math.min(1, (sp - .3) / .7);
    qr = Math.exp(-4.2 * qu) * Math.cos(qu * 9.4); if (qu > .9) qr *= (1 - qu) / .1;
    qf = qu < .2 ? 1 - qu / .2 : 0;
  }

  /* ================= EFFETTI A FUMETTO ================= */
  function stella(n, rr, inner, rot) {   // stella a scoppio: n punte di lunghezza rr[i], rientranze a "inner"
    var d = '', i, a, q;
    for (i = 0; i < n * 2; i++) { a = (rot || 0) + i * Math.PI / n - Math.PI / 2; q = i % 2 ? inner : rr[(i >> 1) % rr.length]; d += (i ? 'L' : 'M') + r2(Math.cos(a) * q) + ' ' + r2(Math.sin(a) * q); }
    return N(d + 'Z');
  }
  function smerli(n, r0, r1, rot) {      // nuvoletta a smerli: n gobbe
    var d = '', i, a0, a1, am;
    for (i = 0; i < n; i++) {
      a0 = (rot || 0) + i * TAU / n; a1 = a0 + TAU / n; am = (a0 + a1) / 2;
      if (!i) d = 'M' + r2(Math.cos(a0) * r0) + ' ' + r2(Math.sin(a0) * r0);
      d += 'Q' + r2(Math.cos(am) * r1) + ' ' + r2(Math.sin(am) * r1) + ' ' + r2(Math.cos(a1) * r0) + ' ' + r2(Math.sin(a1) * r0);
    }
    return N(d + 'Z');
  }
  var LAMPO = {
        boom: stella(9, [1, .7, .9, .66, 1, .74, .86, .68, .94], .4, .1),
        fire: stella(7, [1, .72, .9, .7, 1, .76, .88], .46, .2),
        elec: stella(8, [1, .6, .92, .56, 1, .62, .9, .58], .26, 0),
        ice: stella(6, [1], .34, 0)
      },
      NUV = smerli(7, .74, 1.34, .3), NUV2 = smerli(6, .74, 1.36, 1.1),
      SCIN = stella(4, [1], .3, 0), STEL5 = stella(5, [1], .48, 0),
      PLUS = N('M-.36 -1L.36 -1L.36 -.36L1 -.36L1 .36L.36 .36L.36 1L-.36 1L-.36 .36L-1 .36L-1 -.36L-.36 -.36Z'),
      FIAMMA = N('M.05 -1C.5 -.5 .86 -.1 .72 .42C.62 .84 .32 1 0 1C-.34 1 -.64 .82 -.72 .42C-.84 -.02 -.46 -.2 -.36 -.62C-.14 -.44 -.06 -.72 .05 -1Z'),
      FIAMMA2 = N('M.04 -.1C.28 .16 .42 .34 .36 .58C.3 .8 .16 .9 0 .9C-.18 .9 -.32 .78 -.36 .58C-.4 .36 -.2 .26 -.16 .08C-.06 .16 -.02 .04 .04 -.1Z'),
      SAETTA = N('M.3 -1L-.58 .12L-.06 .12L-.34 1L.62 -.26L.1 -.26L.5 -1Z'),
      FIOCCO = N('M0 -.92L0 .92M-.8 -.46L.8 .46M-.8 .46L.8 -.46M-.26 -.74L0 -.5L.26 -.74M-.26 .74L0 .5L.26 .74M-.77 -.14L-.43 -.25L-.51 -.6M.77 .14L.43 .25L.51 .6M-.77 .14L-.43 .25L-.51 .6M.77 -.14L.43 -.25L.51 -.6');
  var ELCOL = { boom: [SENAPE, CARTA], fire: [POMO, SENAPE], elec: [CARTA, SENAPE], ice: [PETR3, CARTA] };

  var fx = {
    /* lampo a stella: el = boom | fire | elec | ice; r = raggio, rot = rotazione, W = spessore del contorno (unita' correnti) */
    lampo: function (c, x, y, r, rot, W, el) {
      var p = LAMPO[el] || LAMPO.boom, k = ELCOL[el] || ELCOL.boom;
      c.save(); c.translate(x, y); c.rotate(rot); c.scale(r, r);
      c.fillStyle = k[0]; c.fill(p); c.lineWidth = W / r; c.stroke(p);
      c.scale(.52, .52); c.fillStyle = k[1]; c.fill(p);
      c.restore();
    },
    /* nuvoletta di fumo a smerli; pieno = con la falce d'ombra a destra (solo in grande) */
    nuvola: function (c, x, y, r, rot, W, pieno, v) {
      var p = v ? NUV2 : NUV;
      c.save(); c.translate(x, y); c.rotate(rot); c.scale(r, r);
      if (pieno) { c.fillStyle = GESSO; c.fill(p); c.lineWidth = W / r; c.stroke(p); c.rotate(-rot); c.translate(-.16, -.16); c.rotate(rot); c.scale(.8, .8); c.fillStyle = CARTA; c.fill(p); }
      else { c.fillStyle = CARTA; c.fill(p); c.lineWidth = W / r; c.stroke(p); }
      c.restore();
    },
    /* linee di movimento: tre tratti dietro a chi corre; (x,y) = coda dell'oggetto, ang = direzione del moto */
    linee: function (c, x, y, ang, len, gap, W, chiaro) {
      var cx = Math.cos(ang), sy = Math.sin(ang), nx = -sy * gap, ny = cx * gap;
      c.beginPath();
      c.moveTo(x, y); c.lineTo(x - cx * len, y - sy * len);
      c.moveTo(x + nx - cx * len * .18, y + ny - sy * len * .18); c.lineTo(x + nx - cx * len * .7, y + ny - sy * len * .7);
      c.moveTo(x - nx - cx * len * .3, y - ny - sy * len * .3); c.lineTo(x - nx - cx * len * .86, y - ny - sy * len * .86);
      if (chiaro) { c.strokeStyle = CARTA; c.lineWidth = W * 2.3; c.stroke(); c.strokeStyle = INK; }
      c.lineWidth = W; c.stroke();
    },
    /* scintille: n stelline a quattro punte che si allontanano; k = 0..1 avanzamento */
    scintille: function (c, x, y, n, d0, d1, k, rot, r, W, col) {
      var i, a, d = d0 + (d1 - d0) * (1 - (1 - k) * (1 - k)), q = r * (1 - k * .7), cx, sy;
      c.fillStyle = col || SENAPE; c.lineWidth = W / q;
      for (i = 0; i < n; i++) {
        a = rot + i * TAU / n + (i % 2) * .35; cx = Math.cos(a); sy = Math.sin(a);
        c.save(); c.translate(x + cx * d * (i % 2 ? .78 : 1), y + sy * d * (i % 2 ? .78 : 1)); c.rotate(a); c.scale(q, q); c.fill(SCIN); if (W) c.stroke(SCIN); c.restore();
      }
    },
    /* fulmine a zigzag fra due punti: contorno d'inchiostro, corpo senape, anima carta. v = variante (cambia a ogni fotogramma o quasi) */
    fulmine: function (c, x0, y0, x1, y1, W, v, amp) {
      var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L,
          n = Math.max(4, Math.min(9, Math.round(L / 9))), i, k, o, a = amp || 5;
      c.beginPath(); c.moveTo(x0, y0);
      for (i = 1; i < n; i++) { k = (i + ((i + v) % 3 - 1) * .22) / n; o = ((i + v) % 2 ? 1 : -1) * a * (.65 + .35 * ((i * 7 + v * 3) % 4) / 3); c.lineTo(x0 + dx * k + nx * o, y0 + dy * k + ny * o); }
      c.lineTo(x1, y1);
      c.lineJoin = 'miter'; c.miterLimit = 6;
      var g = amp < 5 ? 2.2 : 3;
      c.strokeStyle = INK; c.lineWidth = g + W * 1.7; c.stroke();
      c.strokeStyle = SENAPE; c.lineWidth = g; c.stroke();
      c.strokeStyle = CARTA; c.lineWidth = g * .36; c.stroke();
      c.strokeStyle = INK; c.lineJoin = 'round';
    },
    /* onomatopea: Bangers, inclinata, ombra piena + contorno + colore pieno. px = corpo in unita' correnti */
    onoma: function (c, txt, x, y, px, rot, col, W) {
      c.save(); c.translate(x, y); c.rotate(rot == null ? -.12 : rot);
      c.font = px + BANG; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
      c.lineWidth = W * 2; c.strokeStyle = INK; c.fillStyle = INK;
      c.strokeText(txt, px * .07, px * .09); c.strokeText(txt, 0, 0);
      c.fillStyle = col || SENAPE; c.fillText(txt, 0, 0);
      c.restore();
    },
    /* archi di suono (sirena): n archi che si allargano */
    archi: function (c, x, y, ang, n, r0, dr, W) {
      var i; c.lineWidth = W; c.beginPath();
      for (i = 0; i < n; i++) { c.moveTo(x + Math.cos(ang - .6) * (r0 + dr * i), y + Math.sin(ang - .6) * (r0 + dr * i)); c.arc(x, y, r0 + dr * i, ang - .6, ang + .6); }
      c.stroke();
    }
  };

  /* ================= PEDANA: rarita' (forma e materiale) e livello (stelle) ================= */
  function disco(rx, ry, y, h) { return N('M-' + rx + ' ' + y + 'A' + rx + ' ' + ry + ' 0 0 1 ' + rx + ' ' + y + 'L' + rx + ' ' + r2(y + h) + 'A' + rx + ' ' + ry + ' 0 0 1 -' + rx + ' ' + r2(y + h) + 'Z'); }
  function ovale(rx, ry, y) { return N('M-' + rx + ' ' + y + 'A' + rx + ' ' + ry + ' 0 1 0 ' + rx + ' ' + y + 'A' + rx + ' ' + ry + ' 0 1 0 -' + rx + ' ' + y + 'Z'); }
  var PD = {
    asse: ovale(22, 5.8, 16.6),                                   // comune: un'asse di legno, senza spessore
    asseV: N('M-17.5 14.4C-8 13.2 8 13.2 17.5 14.4M-19.5 18.4C-8 20.4 8 20.4 19.5 18.4'),
    corpo: disco(23, 6.2, 16.4, 3.4), sopra: ovale(23, 6.2, 16.4),  // raro, epico: un disco con lo spessore
    anello: ovale(18.6, 4.7, 16.4),
    g1: disco(25.5, 6.8, 17.6, 2.6), g1s: ovale(25.5, 6.8, 17.6),   // mitico, leggendario: podio a due gradini
    g2: disco(21, 5.5, 15, 2.6), g2s: ovale(21, 5.5, 15), cuore: ovale(17.4, 4.3, 15),
    sole: (function () { var d = '', i, a, q; for (i = 0; i < 20; i++) { a = i * Math.PI / 10 + Math.PI / 20; q = i % 2 ? 1 : 1.3; d += (i ? 'L' : 'M') + r2(Math.cos(a) * 27 * q) + ' ' + r2(19 + Math.sin(a) * 7.4 * q); } return N(d + 'Z'); })()
  };
  var BRILLI = [[-24, -20], [25, -8], [-20, 4], [21, -30]];
  function pedanaIn(c, rar, lvl, W, D1, t) {
    var w = W * .55, i, n, k, u;
    c.fillStyle = OMB; c.beginPath(); c.ellipse(1.5, 20.8, rar >= 4 ? 34 : rar >= 3 ? 28.5 : 26, rar >= 4 ? 8.6 : rar >= 3 ? 7.2 : 6.6, 0, 0, TAU); c.fill();
    if (rar <= 0) { fs(c, PD.asse, GESSO, W); if (D1) st(c, PD.asseV, w); }
    else if (rar === 1) { fs(c, PD.corpo, BRONZO2, W); fs(c, PD.sopra, SENAPE2, w * 1.2); }                         // bronzo
    else if (rar === 2) { fs(c, PD.corpo, ANTR2, W); fs(c, PD.sopra, ANTR3, w * 1.2); c.strokeStyle = CARTA; st(c, PD.anello, w * 1.3); c.strokeStyle = INK; }   // acciaio con anello chiaro
    else {                                                                                                          // oro a due gradini
      if (rar >= 4) fs(c, PD.sole, SENAPE, W * .8);                                                                 // leggendario: un sole d'oro a terra
      fs(c, PD.g1, BRONZO2, W); fs(c, PD.g1s, SENAPE2, w * 1.2); fs(c, PD.g2, SENAPE2, W * .85); fs(c, PD.g2s, SENAPE, w * 1.2);
      if (rar >= 4) fs(c, PD.cuore, PETR, w * 1.2);                                                                  // e il cuore petrolio
    }
    if (rar >= 4) {   // luccichio: una stellina alla volta, ogni 0,7 s
      u = (t || 0) / .7; i = Math.floor(u) % BRILLI.length; u -= Math.floor(u); k = Math.sin(u * Math.PI) * (t ? 3.4 : 3);
      if (k > .6) { c.save(); c.translate(BRILLI[i][0], BRILLI[i][1]); c.scale(k, k); c.fillStyle = CARTA; c.fill(SCIN); c.lineWidth = w / k; c.stroke(SCIN); c.restore(); }
    }
    n = lvl | 0;
    for (i = 0; i < n; i++) { c.save(); c.translate((i - (n - 1) / 2) * 10.4, rar >= 3 ? 23.4 : 22.4); c.scale(4.7, 4.7); c.fillStyle = SENAPE; c.fill(STEL5); c.lineWidth = W * .8 / 4.7; c.stroke(STEL5); c.restore(); }
  }

  /* ================= 1. BORSONE PETARDI (comune, fuoco, segue la mira) ================= */
  function canne(off, L) {   // mazzo di tubi lungo x, da -3 a L
    var d = '', i, o;
    for (i = 0; i < off.length; i++) { o = off[i]; d += 'M-3 ' + r2(o - 2.25) + 'L' + (L - 1.8) + ' ' + r2(o - 2.25) + 'C' + (L - .4) + ' ' + r2(o - 2.25) + ' ' + L + ' ' + r2(o - 1.2) + ' ' + L + ' ' + o + 'C' + L + ' ' + r2(o + 1.2) + ' ' + (L - .4) + ' ' + r2(o + 2.25) + ' ' + (L - 1.8) + ' ' + r2(o + 2.25) + 'L-3 ' + r2(o + 2.25) + 'Z'; }
    return N(d);
  }
  function mazzo(n) {
    var off = [], i, p = n === 3 ? 4.6 : n === 4 ? 4.3 : 4, h = (n - 1) * p / 2 + 2.25;
    for (i = 0; i < n; i++) off.push(r2((i - (n - 1) / 2) * p));
    return { tubi: canne(off, 19), h: h,
      omA: N('M-3 ' + r2(h - 2) + 'L17.6 ' + r2(h - 2) + 'L17.2 ' + h + 'L-3 ' + h + 'Z'), omB: N('M-3 ' + r2(-h + 2) + 'L17.6 ' + r2(-h + 2) + 'L17.2 ' + (-h) + 'L-3 ' + (-h) + 'Z'),
      fasce: N('M2.6 ' + r2(-h - .7) + 'L5.8 ' + r2(-h - .7) + 'L5.8 ' + r2(h + .7) + 'L2.6 ' + r2(h + .7) + 'ZM10.6 ' + r2(-h - .7) + 'L13.8 ' + r2(-h - .7) + 'L13.8 ' + r2(h + .7) + 'L10.6 ' + r2(h + .7) + 'Z'),
      micce: N(off.map(function (o) { return 'M-3 ' + o + 'C-4.6 ' + r2(o - 1.6) + ' -5.4 ' + r2(o + 1.4) + ' -6.8 ' + r2(o - .4); }).join('')) };
  }
  var PB = {
    bocca: ovale(14.5, 3.5, -3.4),
    sacca: N('M-14.5 -3.4C-8 0 8 0 14.5 -3.4L18.4 -4.4C21.8 -4.2 23.2 -1 23.2 3L22.8 12.4C22.6 16.2 19.8 18 15.6 18L-15.6 18C-19.8 18 -22.6 16.2 -22.8 12.4L-23.2 3C-23.2 -1 -21.8 -4.2 -18.4 -4.4Z'),
    saccaSh: N('M15.4 -3.7L18.4 -4.4C21.8 -4.2 23.2 -1 23.2 3L22.8 12.4C22.6 16.2 19.8 18 15.6 18L11.6 18C16.2 12.6 17.4 3 15.4 -3.7Z'),
    cinghie: N('M-11.9 -2.4L-7.5 -1.3L-7.5 18L-11.9 18ZM11.9 -2.4L7.5 -1.3L7.5 18L11.9 18Z'),
    manico: N('M-9.7 4.4C-8.4 13.4 8.4 13.4 9.7 4.4'),
    tasca: N('M14.6 6.4L20.6 5.6L20.2 13.4L14.6 13.8Z'),
    lampo: N('M-13.4 -1.7C-7.6 1.5 7.6 1.5 13.4 -1.7'), punti: N('M-9.7 1L-9.7 16.8M9.7 1L9.7 16.8'),
    targa: N('M-2.2 2.6L2.2 2.6L3 9.4L-3 9.4Z'),
    tubo: N('M0 -2.1L10.2 -2.1C11.6 -2.1 12 -1.1 12 0C12 1.1 11.6 2.1 10.2 2.1L0 2.1Z'),
    tuboF: N('M6.2 -2.1L8.4 -2.1L8.4 2.1L6.2 2.1Z'),
    miccia: N('M12 0C13.6 -1.4 14.6 1.2 16.2 -.4'),
    m: [null, mazzo(3), mazzo(4), mazzo(5)]
  };
  function favilla(c, x, y, r, t, W, col) {   // scintilla: una stellina a quattro punte che cambia forma 10 volte al secondo
    var k = Math.floor(t * 10) % 2, q = r * (k ? 1.25 : .9);
    c.save(); c.translate(x, y); c.rotate(k ? .78 : 0); c.scale(q, q); c.fillStyle = col || SENAPE; c.fill(SCIN); c.lineWidth = W / q; c.stroke(SCIN);
    c.scale(.42, .42); c.fillStyle = CARTA; c.fill(SCIN); c.restore();
  }
  function pet(c, x, y, s, ang, t, lvl, sp) {
    lvl = lvl < 1 ? 1 : lvl > 3 ? 3 : lvl | 0; t = t || 0; fasi(sp);
    var W = spess(s), w = W * .55, D1 = s >= 1, D2 = s >= 1.8, M = PB.m[lvl],
        a = ang + (t ? Math.sin(t * 2.03) * .045 : 0), sa = Math.sin(a), ca = Math.cos(a), davanti = sa > .3,
        res = 1 + Math.sin(t * 2.6) * .014, sq = qr * .06 - qa * .05, rin = qr * 3.8 + qa * 1.6, i;
    apri(c, x, y, s);
    pedanaIn(c, FUMARMI.rar.pet, lvl, W, D1, t);
    c.translate(0, 18); c.scale(1 + sq * .6 - (res - 1), (1 - sq) * res); c.translate(0, -18);
    fs(c, PB.bocca, CUOIO2, W * .85);
    /* petardi di scorta che spuntano dalla lampo: uno, due dal livello 2; sul primo tremola la miccia */
    for (i = 0; i < (lvl > 1 ? 2 : 1); i++) {
      c.save(); c.translate(i ? 9.4 : -9.2, -2.6); c.rotate(i ? -1.24 : -1.84);
      fs(c, PB.tubo, POMO, W * .8); f(c, PB.tuboF, lvl > 2 ? SENAPE : GESSO); st(c, PB.miccia, D1 ? w : W * .6);
      if (!i && (qu < 0 || qu > .5)) favilla(c, 16.6, -.4 + Math.sin(t * 9) * .4, D1 ? 2.6 : 3.1, t + .05, W * .55);
      c.restore();
    }
    if (!davanti) mazzoPet(c, M, a, sa, ca, rin, W, w, D1, lvl, t);
    f(c, PB.sacca, PETR); f(c, PB.saccaSh, PETR2); st(c, PB.sacca, W);
    fs(c, PB.cinghie, SENAPE, w * 1.2);
    if (D1) st(c, PB.tasca, w);
    if (D2) { c.lineCap = 'butt'; c.setLineDash([1.1, 1.1]); c.strokeStyle = GESSO; st(c, PB.lampo, 1.3); c.strokeStyle = SENAPE2; c.setLineDash([1.5, 1.5]); st(c, PB.punti, .8); c.setLineDash([]); c.lineCap = 'round'; c.strokeStyle = INK; }
    c.lineWidth = 2.5 + w * 2.2; c.stroke(PB.manico); c.strokeStyle = lvl > 2 ? SENAPE : GESSO; c.lineWidth = 2.5; c.stroke(PB.manico); c.strokeStyle = INK;
    /* cartellino che dondola */
    c.save(); c.translate(-9.7, 4.4); c.rotate(t ? Math.sin(t * 3.7) * .2 + qr * .5 : .08);
    if (D1) { c.lineWidth = w; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 2.8); c.stroke(); }
    fs(c, PB.targa, CARTA, w * 1.2); if (D2) dot(c, 0, 4.2, .7, INK, 0);
    c.restore();
    if (davanti) mazzoPet(c, M, a, sa, ca, rin, W, w, D1, lvl, t);
    c.restore();
  }
  function mazzoPet(c, M, a, sa, ca, rin, W, w, D1, lvl, t) {
    var u, bx, by, PY = -7.2;
    c.save(); c.translate(0, PY); c.rotate(a); c.translate(-rin, 0);
    f(c, M.tubi, POMO); f(c, ca - sa > 0 ? M.omA : M.omB, POMO2); st(c, M.tubi, W);
    fs(c, M.fasce, lvl > 2 ? SENAPE : GESSO, w * 1.2);
    if (D1) st(c, M.micce, w);
    if (qa > 0) favilla(c, -7.4, 0, 2.2 + qa * 2.4, t, W * .55);   // carica: la miccia in coda si accende
    c.restore();
    if (qu >= 0) {   // effetti alla bocca, fuori dal rinculo
      bx = ca * 21; by = PY + sa * 21;
      if (qu < .75) { u = qu / .75; fx.nuvola(c, bx + ca * (3 + u * 6), by + sa * (3 + u * 6) - u * 5, (D1 ? 5.4 : 6) * (u < .3 ? u / .3 : 1 - (u - .3) / .7 * .85), a, W * .8, D1, 0); }
      if (qf > 0) { fx.lampo(c, bx + ca * 3, by + sa * 3, 5 + qf * 5.5, a + .3, W, 'fire'); }
      if (qu < .45 && D1) fx.scintille(c, bx, by, 5, 6, 15, qu / .45, a - 1, 2.2, w, SENAPE);
    }
  }

  /* ================= 2. BOBINA TESLA (rara, elettro, non ruota) ================= */
  var spire = '', ii;
  for (ii = 0; ii < 7; ii++) { var yy = -20.6 + ii * 3.2; spire += 'M-5.6 ' + r2(yy) + 'L5.6 ' + r2(yy + 1.1) + 'L5.6 ' + r2(yy + 2.8) + 'L-5.6 ' + r2(yy + 1.7) + 'Z'; }
  var PT = {
    cassa: N('M-15.5 5L15.5 5L14.4 18L-14.4 18Z'), cassaSh: N('M9.4 5L15.5 5L14.4 18L8.8 18Z'),
    asse: N('M-15 11.4L15 11.4'),
    tappo: N('M-17 2.2L17 2.2L17 5.6L-17 5.6Z'),
    colonna: N('M-5.6 2.2L-5.6 -22L5.6 -22L5.6 2.2Z'), colSh: N('M2.3 -22L5.6 -22L5.6 2.2L2.3 2.2Z'),
    spire: N(spire),
    flangia: N('M-8 -.4L8 -.4L8 2.4L-8 2.4Z'),
    toro: N('M-10.5 -32.4L10.5 -32.4C17.6 -32.4 17.6 -21 10.5 -21L-10.5 -21C-17.6 -21 -17.6 -32.4 -10.5 -32.4Z'),
    toroSh: N('M-15.5 -25.2C-6 -23.5 6 -23.6 11.4 -25.4C13 -27.2 12.6 -30.6 10 -32.4L10.5 -32.4C17.6 -32.4 17.6 -21 10.5 -21L-10.5 -21C-13.8 -21 -15.2 -23 -15.5 -25.2Z'),
    toroHi: N('M-11.6 -29.9C-8 -30.7 -3 -30.8 1.5 -30.7L1.5 -29.1C-3 -29.2 -8 -29.1 -11.6 -28.2Z'),
    toro2: N('M-6.6 -40.4L6.6 -40.4C11.6 -40.4 11.6 -32.6 6.6 -32.6L-6.6 -32.6C-11.6 -32.6 -11.6 -40.4 -6.6 -40.4Z'),
    toro2Sh: N('M-9.8 -35.4C-4 -34.2 4 -34.3 7.4 -35.6C8.6 -37 8.2 -39.2 6.4 -40.4L6.6 -40.4C11.6 -40.4 11.6 -32.6 6.6 -32.6L-6.6 -32.6C-8.6 -32.6 -9.6 -33.8 -9.8 -35.4Z'),
    stelo: N('M-1.3 -32.4L-1.3 -36L1.3 -36L1.3 -32.4Z'),
    bracci: N('M-12.4 3L-21 -7.6M12.4 3L21 -7.6'),
    leva: N('M4.6 15.4L9 15.4M6.8 15.4L9.4 12.2'),
    fini: N('M-10.3 9L-9.5 9.8M-7 7.8L-7 8.9M-3.7 9L-4.5 9.8M-1 7.6L3.4 7.7M-1.5 15.2L2.4 15M-13 15.6L-12.4 15.6M12.2 7.4L12.8 7.4')
  };
  function tes(c, x, y, s, ang, t, lvl, sp) {
    lvl = lvl < 1 ? 1 : lvl > 3 ? 3 : lvl | 0; t = t || 0; fasi(sp);
    var W = spess(s), w = W * .55, D1 = s >= 1, D2 = s >= 1.8,
        bob = t ? Math.sin(t * 3.1) * .55 : 0, top = lvl > 2 ? -45 : -37.4, ott = lvl > 2 ? SENAPE : GRIGIO,
        ago = qu >= 0 ? 1.15 - qu * 1.6 : qa > 0 ? -.5 + qa * 1.65 : Math.sin(t * 4.8) * .42 + Math.sin(t * 11.3) * .14 - .25,
        spia = qa > 0 || (qu >= 0 && qu < .5) ? 1 : (t ? (t % 1.1) < .55 : 1), k, v, ca, sa;
    apri(c, x, y, s);
    pedanaIn(c, FUMARMI.rar.tes, lvl, W, D1, t);
    c.translate(0, 18); c.scale(1 + qr * .05 - qa * .035, 1 - qr * .085 + qa * .07); c.translate(0, -18);
    /* bracci laterali dal livello 2 */
    if (lvl > 1) { st(c, PT.bracci, W * 1.05); dot(c, -21, -8.6, 2.7, SENAPE, w * 1.2); dot(c, 21, -8.6, 2.7, SENAPE, w * 1.2); }
    /* cassa */
    f(c, PT.cassa, LEGNO); f(c, PT.cassaSh, LEGNO2); st(c, PT.cassa, W);
    if (D1) st(c, PT.asse, w);
    fs(c, PT.tappo, GESSO, W * .85);
    dot(c, -7, 11.6, 4.5, CARTA, w * 1.3);
    c.lineWidth = D1 ? w * 1.2 : 1.6; c.beginPath(); c.moveTo(-7, 11.6); c.lineTo(-7 + Math.sin(ago) * 3.5, 11.6 - Math.cos(ago) * 3.5); c.stroke();
    if (D2) { dot(c, -7, 11.6, .8, INK, 0); st(c, PT.fini, w * .75); }
    dot(c, 6.8, 9.6, 2.2, spia ? POMO : POMO2, w * 1.2); if (spia && D1) dot(c, 6.2, 9, .7, CARTA, 0);
    if (D1) st(c, PT.leva, w * 1.2);
    /* colonna con le spire di rame */
    f(c, PT.colonna, CARTA); f(c, PT.spire, SENAPE2); f(c, PT.colSh, VELO); st(c, PT.colonna, W);
    fs(c, PT.flangia, ott, w * 1.3);
    /* toro e puntale: respirano */
    c.translate(0, bob - qa * 1.6 + qr * 1.8);
    if (lvl > 2) { f(c, PT.toro2, PETR); f(c, PT.toro2Sh, PETR2); st(c, PT.toro2, W); }
    else fs(c, PT.stelo, ott, w * 1.2);
    f(c, PT.toro, PETR); f(c, PT.toroSh, PETR2); if (D1) f(c, PT.toroHi, PETR3); st(c, PT.toro, W);
    dot(c, 0, top, 3.1, SENAPE, W * .8);
    /* scintilla in cima: ferma = piccola e tremolante; carica = cresce; scoppio = lampo + saetta verso il bersaglio */
    v = Math.floor(t * 9);
    if (qu >= 0 && qu < .55) {
      ca = Math.cos(ang); sa = Math.sin(ang); k = 1 - qu / .55;
      if (qu < .34) { c.save(); c.translate(ca * 5, top + sa * 5); c.rotate(ang - Math.PI / 2 + (v % 2 ? .12 : -.1)); c.scale(9.5, 9.5); c.translate(-.3, 1); c.fillStyle = SENAPE; c.fill(SAETTA); c.lineWidth = W * .85 / 9.5; c.stroke(SAETTA); c.restore(); }
      fx.lampo(c, 0, top, 5.5 + 7 * k, v * .4, W, 'elec');
      if (D1) fx.scintille(c, 0, top, 6, 8, 19, qu / .55, .4, 2.4, w, SENAPE);
      k = qu / .55; fx.onoma(c, 'ZZAP!', ca > 0 ? -17 : 17, top - 6 - k * 2, (D1 ? 9.5 : 11) * (k < .2 ? .65 + k / .2 * .45 : 1.1 - (k - .2) * .12), ca > 0 ? -.16 : .1, k < .5 ? SENAPE : CARTA, W * .85);
      k = 1 - qu / .55;
    } else {
      if (qa > 0) fx.lampo(c, 0, top, 4 + qa * 5, v * .7, W * .7, 'elec'); else favilla(c, 0, top, 4.7, t, W * .5);
      if (qa > 0 || (t && v % 3 === 0)) {   // archetto che scende sul toro, a sinistra o a destra
        k = v % 2 ? 1 : -1;
        c.lineJoin = 'miter'; c.beginPath(); c.moveTo(k * 2.6, top + 1); c.lineTo(k * 8, top + 2.6 + (lvl > 2 ? 1 : 0)); c.lineTo(k * 6.4, top + 5.4); c.lineTo(k * 12, top + (lvl > 2 ? 11.5 : 8));
        c.lineWidth = 1.5 + w * 1.6; c.stroke(); c.strokeStyle = SENAPE; c.lineWidth = 1.5; c.stroke(); c.strokeStyle = INK; c.lineJoin = 'round';
      }
    }
    c.restore();
  }

  /* ================= 3. CANNONE DEL CIRCO (mitico, esplosione, segue la mira) ================= */
  function hw(xx) { return 6.4 + (xx + 8) * 2 / 22; }
  var righe = '', rx0 = [-7.4, .6, 8.4];
  for (ii = 0; ii < 3; ii++) { var xa = rx0[ii], xb = xa + 4; righe += 'M' + xa + ' ' + r2(-hw(xa)) + 'L' + xb + ' ' + r2(-hw(xb)) + 'L' + xb + ' ' + r2(hw(xb)) + 'L' + xa + ' ' + r2(hw(xa)) + 'Z'; }
  var PC = {
    affusto: N('M-15.5 12.5L-8.6 -7L8.6 -7L15.5 12.5Z'), affSh: N('M3.4 -7L8.6 -7L15.5 12.5L9.4 12.5Z'),
    sponda: N('M-10 -9L10 -9L10 -5.8L-10 -5.8Z'),
    raggi: N('M-4.3 0L4.3 0M-2.15 -3.72L2.15 3.72M-2.15 3.72L2.15 -3.72'),
    canna: N('M-8 -6.4L14 -8.4L14 8.4L-8 6.4C-13.8 4.6 -13.8 -4.6 -8 -6.4Z'),
    righe: N(righe),
    omA: N('M-8 6.4L14 8.4L14 4.6L-9.6 3.2C-9.4 4.6 -9 5.8 -8 6.4Z'), omB: N('M-8 -6.4L14 -8.4L14 -4.6L-9.6 -3.2C-9.4 -4.6 -9 -5.8 -8 -6.4Z'),
    bocca: N('M12.4 -10L16 -10C17.3 -10 17.8 -9.2 17.8 -8L17.8 8C17.8 9.2 17.3 10 16 10L12.4 10C11.1 10 10.6 9.2 10.6 8L10.6 -8C10.6 -9.2 11.1 -10 12.4 -10Z'),
    boccaA: N('M10.6 5L17.8 5L17.8 8C17.8 9.2 17.3 10 16 10L12.4 10C11.1 10 10.6 9.2 10.6 8Z'), boccaB: N('M10.6 -5L17.8 -5L17.8 -8C17.8 -9.2 17.3 -10 16 -10L12.4 -10C11.1 -10 10.6 -9.2 10.6 -8Z'),
    fascia: N('M-3.6 -7.5L-.4 -7.8L-.4 7.8L-3.6 7.5Z'),
    miccia: N('M-9.6 -4.8C-12.4 -8.4 -9.4 -11.2 -12.6 -13.4'),
    chiodi: N('M14.2 -6.6L14.2 -6.5M14.2 0L14.2 .1M14.2 6.5L14.2 6.6M-5.6 -4.6L-5.6 -4.5M-5.6 4.5L-5.6 4.6')
  };
  function ruota(c, x, y, rot, W, w, D1, cerchio, mozzo) {
    dot(c, x, y, 7, CUOIO, W); dot(c, x, y, 4.6, cerchio, 0);
    if (D1) { c.save(); c.translate(x, y); c.rotate(rot); st(c, PC.raggi, w); c.restore(); }
    dot(c, x, y, 2, mozzo, D1 ? w : 0);
  }
  function cir(c, x, y, s, ang, t, lvl, sp) {
    lvl = lvl < 1 ? 1 : lvl > 3 ? 3 : lvl | 0; t = t || 0; fasi(sp);
    var W = spess(s), w = W * .55, D1 = s >= 1, D2 = s >= 1.8,
        a = ang + (t ? Math.sin(t * 2.25) * .03 : 0), ca = Math.cos(a), sa = Math.sin(a),
        dx = -ca * 2.6 * qr + ca * .8 * qa, rot = dx / 7, luci = Math.floor(t / .35) % 3, i, u, bx, by, mx, my;
    apri(c, x, y, s);
    pedanaIn(c, FUMARMI.rar.cir, lvl, W, D1, t);
    c.translate(dx, -Math.abs(qr) * 1.1);
    /* affusto */
    f(c, PC.affusto, PETR); f(c, PC.affSh, PETR2); st(c, PC.affusto, W);
    c.save(); c.translate(0, 5.4); c.scale(5, 5); c.fillStyle = SENAPE; c.fill(STEL5); c.lineWidth = w * 1.2 / 5; c.stroke(STEL5); c.restore();
    if (lvl > 2 && D1) { for (i = -1; i < 2; i += 2) { c.save(); c.translate(i * 6.6, -.6); c.scale(2.3, 2.3); c.fillStyle = SENAPE; c.fill(STEL5); c.restore(); } }
    ruota(c, -13.6, 11.4, rot, W, w, D1, SENAPE, lvl > 2 ? CARTA : POMO); ruota(c, 13.6, 11.4, rot, W, w, D1, SENAPE, lvl > 2 ? CARTA : POMO);
    fs(c, PC.sponda, SENAPE, w * 1.3);
    /* lampadine da circo sulla sponda: se ne accende una alla volta */
    for (i = 0; i < 3; i++) dot(c, -6.4 + i * 6.4, -7.4, D1 ? 1.25 : 1.5, (qf > 0 || i === luci) ? CARTA : POMO, D1 ? w * .8 : 0);
    /* canna a strisce */
    c.save(); c.translate(0, -9); c.rotate(a); c.translate(-qr * 6 - qa * 1.5, 0);
    c.translate(-9, 0); c.scale(1 - qa * .07 + qf * .1, 1 + qa * .13 - qf * .07); c.translate(9, 0);
    /* miccia: la favilla scende mentre carica */
    if (qu < 0 || qu > .8) {
      st(c, PC.miccia, W * .7);
      favilla(c, -12.6 + qa * 3, -13.4 + qa * 8.6, D1 ? 2.9 : 3.6, t, W * .55);
    }
    f(c, PC.canna, CARTA); f(c, PC.righe, POMO); f(c, ca - sa > 0 ? PC.omA : PC.omB, VELO); st(c, PC.canna, W);
    if (lvl > 1) fs(c, PC.fascia, SENAPE, w * 1.2);
    f(c, PC.bocca, SENAPE); f(c, ca - sa > 0 ? PC.boccaA : PC.boccaB, SENAPE2); st(c, PC.bocca, W * .9);
    dot(c, -12.4, 0, 3, lvl > 2 ? SENAPE : GRIGIO, W * .8);
    if (D2) st(c, PC.chiodi, 1.5);
    c.restore();
    dot(c, 0, -9, 3.3, SENAPE, W * .8); if (D1) dot(c, 0, -9, 1, INK, 0);
    /* scoppio alla bocca: fumo a smerli, lampo, scintille, BUM! */
    if (qu >= 0) {
      bx = ca * 19; by = -9 + sa * 19;
      if (qu < .92) {
        u = qu / .92; i = u < .22 ? u / .22 : 1 - (u - .22) / .78 * .8;
        fx.nuvola(c, bx + ca * (5 + u * 9) + 2, by + sa * (5 + u * 9) - u * 9, 10.5 * i, a + u, W * .85, D1, 0);
        if (u > .08) fx.nuvola(c, bx + ca * (2 + u * 4) - sa * 5, by + sa * (2 + u * 4) + ca * 5 - u * 5, 6.4 * i, a + 1, W * .8, D1, 1);
      }
      if (qf > 0) fx.lampo(c, bx + ca * 6, by + sa * 6, 8 + qf * 8, a + .2, W, 'boom');
      if (qu < .5) fx.scintille(c, bx + ca * 4, by + sa * 4, D1 ? 7 : 5, 9, 24, qu / .5, a + .45, D1 ? 2.7 : 3, D1 ? w : 0, SENAPE);
      if (qu < .62) {
        u = qu / .62; mx = bx + ca * 9 - sa * (sa > .2 ? -17 : 17) * (ca < 0 ? -1 : 1); my = by + sa * 9 - 15 - u * 3;
        if (my < -40) my = -40;
        fx.onoma(c, 'BUM!', mx, my, (D1 ? 11.5 : 13) * (u < .18 ? .6 + u / .18 * .5 : 1.1 - (u - .18) * .12), -.14, u < .5 ? POMO : SENAPE, W * .9);
      }
    }
    c.restore();
  }

  /* ================= 4. AMBULANZA (leggendaria, cura, non ruota) ================= */
  var scac = '';
  for (ii = 0; ii < 5; ii++) { var sx = -16.6 + ii * 7.4; scac += 'M' + sx + ' 2.6L' + (sx + 3.7) + ' 2.6L' + (sx + 3.7) + ' 6.2L' + sx + ' 6.2Z'; }
  var PA = {
    cassone: N('M-16 -19L4 -19C5.6 -19 6.5 -18 6.5 -16.5L6.5 11L-19 11L-19 -16C-19 -18 -18 -19 -16 -19Z'),
    cabina: N('M6.5 -10.5L11.5 -10.5C14 -10.5 15.4 -9 16.3 -6.8L18.8 0C19.6 2 19.8 3.4 19.8 5L19.8 11L6.5 11Z'),
    omb: N('M2.6 -19L4 -19C5.6 -19 6.5 -18 6.5 -16.5L6.5 11L2.6 11ZM15.4 .4L18.8 0C19.6 2 19.8 3.4 19.8 5L19.8 11L13.6 11C15 7.6 15.8 4 15.4 .4Z'),
    fascia: N('M-19 2.6L19.4 2.6L19.8 6.2L-19 6.2Z'), scacchi: N(scac),
    vetro: N('M9.4 -7.6L12.2 -7.6C13.2 -7.6 13.8 -7 14.2 -6L16.4 -.4L9.4 -.4Z'), vetroHi: N('M10.4 -6.6L12 -6.6L11 -1.4L10.4 -1.4Z'),
    barra: N('M-9.4 -21L5 -21L5 -19L-9.4 -19Z'),
    luceA: N('M-8.4 -21L-8.4 -23.2C-8.4 -26.6 -2.6 -26.6 -2.6 -23.2L-2.6 -21Z'), luceB: N('M-1.8 -21L-1.8 -23.2C-1.8 -26.6 4 -26.6 4 -23.2L4 -21Z'),
    raggiA: N('M-9.6 -26.4L-11.6 -28.6M-5.5 -28L-5.5 -31M-1.6 -26.6L.2 -28.8'), raggiB: N('M-3 -26.4L-5 -28.6M1.1 -28L1.1 -31M5 -26.6L6.8 -28.8'),
    tromba: N('M8.2 -14.8L10.4 -14.8L14.8 -17.6L14.8 -10.9L10.4 -12.8L8.2 -12.8Z'), piede: N('M9.3 -12.8L9.3 -10.5'),
    paraA: N('M16.4 8.4L20.6 8.4C21.4 8.4 21.8 8.9 21.8 9.6L21.8 10.8C21.8 11.5 21.4 12 20.6 12L16.4 12Z'), paraB: N('M-17.2 8.4L-20.4 8.4C-21.2 8.4 -21.6 8.9 -21.6 9.6L-21.6 10.8C-21.6 11.5 -21.2 12 -20.4 12L-17.2 12Z'),
    filetto: N('M-16.4 -16.2L3.8 -16.2'),
    porta: N('M-17 -1.4L-17 1M7.9 -8L7.9 2.4'),
    fini: N('M10.8 -.9L13.2 -4.4M-14.4 8.6L-5.6 8.6M3 -12.6L3 -10.4M-16.4 -12L-16.4 -4')
  };
  var CRX = -6.2, CRY = -8.2;
  function amb(c, x, y, s, ang, t, lvl, sp) {
    lvl = lvl < 1 ? 1 : lvl > 3 ? 3 : lvl | 0; t = t || 0; fasi(sp);
    var W = spess(s), w = W * .55, D1 = s >= 1, D2 = s >= 1.8, ott = lvl > 2 ? SENAPE : GRIGIO,
        by = (t ? Math.sin(t * 7) * .35 : 0) + qa * 1.7 - qr * 2.6,
        lamp = qa > 0 || (qu >= 0 && qu < .6) ? 2 : (Math.floor(t / .45) % 2), ant = (t ? Math.sin(t * 2.4) * 1.6 : 0) + qr * 4,
        su = (t % 1.9) / 1.9, k, u, i;
    apri(c, x, y, s);
    pedanaIn(c, FUMARMI.rar.amb, lvl, W, D1, t);
    /* sbuffo dello scarico: ogni 1,9 s una nuvoletta che cresce, sale e si chiude */
    if (t && su < .6) { u = su / .6; fx.nuvola(c, -23 - u * 4.5, 11.4 - u * 5, (D1 ? 3.2 : 3.6) * Math.sin(u * Math.PI), u * 2, W * .7, 0, 1); }
    /* ruote: ferme a terra */
    dot(c, -10, 12.2, 6, CUOIO, W); dot(c, -10, 12.2, 2.5, ott, D1 ? w : 0);
    dot(c, 11, 12.2, 6, CUOIO, W); dot(c, 11, 12.2, 2.5, ott, D1 ? w : 0);
    /* scocca: molleggia */
    c.translate(0, 11); c.scale(1 + qa * .02, 1 - qa * .035 + Math.max(0, qr) * .03); c.translate(0, -11 + by);
    /* antenna */
    c.lineWidth = W * .6; c.beginPath(); c.moveTo(-15, -19); c.quadraticCurveTo(-15.4, -26, -16.6 + ant, -32); c.stroke(); dot(c, -16.6 + ant, -32.4, 1.5, POMO, D1 ? w * .8 : 0);
    fs(c, PA.paraA, ott, w * 1.3); fs(c, PA.paraB, ott, w * 1.3);
    f(c, PA.cabina, CARTA); f(c, PA.cassone, CARTA); f(c, PA.omb, PAGLIA);
    f(c, PA.fascia, PETR); if (lvl > 1) f(c, PA.scacchi, SENAPE);
    st(c, PA.cabina, W); st(c, PA.cassone, W);
    fs(c, PA.vetro, PETR3, w * 1.3); if (D1) { f(c, PA.vetroHi, CARTA); st(c, PA.porta, w); dot(c, 18.3, .2, 1.3, SENAPE, w * .8); }
    if (D2) st(c, PA.fini, w * .75);
    if (lvl > 2) { c.strokeStyle = SENAPE; st(c, PA.filetto, 1.5); c.strokeStyle = INK; }
    /* lampeggianti: uno acceso alla volta, con tre raggi d'inchiostro; tutti e due mentre cura */
    fs(c, PA.barra, ANTR2, w);
    fs(c, PA.luceA, lamp !== 1 ? POMO : POMO2, W * .8); fs(c, PA.luceB, lamp !== 0 ? PETR3 : PETR2, W * .8);
    if (lamp !== 1) { st(c, PA.raggiA, w * 1.1); if (D1) dot(c, -6.6, -23.6, .9, CARTA, 0); }
    if (lamp !== 0) { st(c, PA.raggiB, w * 1.1); if (D1) dot(c, -.1, -23.6, .9, CARTA, 0); }
    /* tromba della sirena */
    st(c, PA.piede, W * .7); fs(c, PA.tromba, SENAPE, w * 1.3);
    /* croce: si gonfia e si accende mentre cura */
    k = 6.9 * (1 + qa * .1 + qf * .28);
    c.save(); c.translate(CRX, CRY); c.scale(k, k); c.fillStyle = qf > 0 ? PETR3 : PETR; c.fill(PLUS); c.lineWidth = W * .8 / k; c.stroke(PLUS); c.restore();
    if (qu >= 0) {
      /* sirena: archi di suono e NI-NO! */
      if (qu < .7) { u = qu / .7; fx.archi(c, 15.5, -14.2, -.5, 3, 3 + u * 5, 3.6, W * .7); }
      if (qu < .75) { u = qu / .75; fx.onoma(c, 'NI-NO!', 6, -38 - u * 2, (D1 ? 9.5 : 11) * (u < .2 ? .65 + u / .2 * .45 : 1.1 - (u - .2) * .12), -.12, u < .5 ? PETR3 : CARTA, W * .85); }
      /* crocette che partono dalla croce verso la torretta da curare */
      if (qu < .6) {
        u = qu / .6;
        for (i = 0; i < 3; i++) { k = (2.9 - i * .7) * (1 - u * .5); c.save(); c.translate(CRX + Math.cos(ang + (i - 1) * .5) * (8 + u * 14 + i * 2), CRY + Math.sin(ang + (i - 1) * .5) * (8 + u * 14 + i * 2)); c.scale(k, k); c.fillStyle = CARTA; c.fill(PLUS); c.lineWidth = w * 1.1 / k; c.stroke(PLUS); c.restore(); }
      }
    }
    c.restore();
  }

  /* ================= PROIETTILI IN VOLO ================= */
  var PR = { pet: N('M-7 -2.6L5 -2.6C6.6 -2.6 7 -1.4 7 0C7 1.4 6.6 2.6 5 2.6L-7 2.6Z'), petF: N('M-1.6 -2.6L1.2 -2.6L1.2 2.6L-1.6 2.6Z'), petM: N('M-7 0C-8.6 -1.6 -9.4 1.4 -11 -.2'),
             pallaSh: N('M4.1 -5.2C8.2 -1.6 7 5 .8 6.5C4.2 4 5.6 -.8 4.1 -5.2Z'), pallaHi: N('M-4.4 -1.6C-4.2 -3.6 -2.6 -4.8 -.8 -4.8C-2.2 -4 -3.2 -3 -3.4 -1.4Z') };
  var colpo = {
    pet: function (c, x, y, s, ang, t) {
      var W = spess(s), w = W * .55, D1 = s >= 1;
      apri(c, x, y, s);
      fx.linee(c, -Math.cos(ang) * 13, -Math.sin(ang) * 13, ang, 15, 3.4, w * 1.3, 1);
      c.rotate(ang);
      fs(c, PR.pet, POMO, W * .9); f(c, PR.petF, SENAPE); st(c, PR.petM, w);
      favilla(c, -11.4, -.2, 3.2, t || 0, W * .55, SENAPE);
      c.restore();
    },
    cir: function (c, x, y, s, ang, t) {
      var W = spess(s), w = W * .55, D1 = s >= 1;
      apri(c, x, y, s);
      fx.linee(c, -Math.cos(ang) * 9, -Math.sin(ang) * 9, ang, 20, 4.4, w * 1.4, 1);
      dot(c, 0, 0, 6.6, CUOIO, 0); f(c, PR.pallaSh, CUOIO2); if (D1) f(c, PR.pallaHi, CUOIO3);
      c.lineWidth = W; c.beginPath(); c.arc(0, 0, 6.6, 0, TAU); c.stroke();
      c.save(); c.rotate((t || 0) * 9); c.scale(3, 3); c.fillStyle = SENAPE; c.fill(STEL5); c.restore();
      c.restore();
    },
    amb: function (c, x, y, s, ang, t) {
      var W = spess(s), w = W * .55, k = 5.2 + Math.sin((t || 0) * 14) * .5;
      apri(c, x, y, s);
      fx.linee(c, -Math.cos(ang) * 8, -Math.sin(ang) * 8, ang, 13, 3.2, w * 1.3, 1);
      dot(c, 0, 0, 6.8, CARTA, W);
      c.scale(k * .8, k * .8); c.fillStyle = PETR; c.fill(PLUS);
      c.restore();
    }
  };

  /* ================= BOLLO DELL'ELEMENTO ================= */
  function bollo(c, x, y, r, el) {
    var W = Math.max(1.4, r * .13);
    c.save(); c.translate(x, y); c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK;
    dot(c, 0, 0, r, el === 'heal' ? PETR : el === 'ice' ? PETR3 : CARTA, W);
    c.scale(r * .68, r * .68); c.lineWidth = W / (r * .68) * .75;
    if (el === 'fire') { c.fillStyle = POMO; c.fill(FIAMMA); c.stroke(FIAMMA); c.fillStyle = SENAPE; c.fill(FIAMMA2); }
    else if (el === 'boom') { c.scale(1.12, 1.12); c.fillStyle = SENAPE; c.fill(LAMPO.boom); c.lineWidth /= 1.12; c.stroke(LAMPO.boom); c.scale(.45, .45); c.fillStyle = POMO; c.fill(LAMPO.boom); }
    else if (el === 'elec') { c.scale(1.08, 1.08); c.fillStyle = SENAPE; c.fill(SAETTA); c.stroke(SAETTA); }
    else if (el === 'ice') { c.strokeStyle = INK; c.lineWidth = .42; c.stroke(FIOCCO); c.strokeStyle = CARTA; c.lineWidth = .2; c.stroke(FIOCCO); }
    else { c.scale(.92, .92); c.fillStyle = CARTA; c.fill(PLUS); c.stroke(PLUS); }
    c.restore();
  }

  var FUMARMI = root.FUMARMI = root.FUMARMI || {};
  FUMARMI.rar = FUMARMI.rar || { pet: 0, tes: 1, cir: 3, amb: 4 };
  FUMARMI.el = { pet: 'fire', tes: 'elec', cir: 'boom', amb: 'heal' };
  FUMARMI.pet = pet; FUMARMI.tes = tes; FUMARMI.cir = cir; FUMARMI.amb = amb;
  FUMARMI.colpo = colpo; FUMARMI.fx = fx; FUMARMI.bollo = bollo; FUMARMI.spess = spess;
  FUMARMI.pedana = function (c, x, y, s, rar, lvl, t) { apri(c, x, y, s); pedanaIn(c, rar, lvl, spess(s), s >= 1, t || 0); c.restore(); };
})(typeof window !== 'undefined' ? window : globalThis);
