# VERDETTO del supervisore — Il Colpo: America (copia congelata)

Verifica dei sei rapporti fatta sui JSON grezzi e con 4.280 partite rigiocate da me (più 3 giri di misura fotogrammi e 2 prove dei premi). `index.html` congelato e `/home/user/libro-corse` non toccati: le modifiche sono state provate su copie in `/tmp/claude-0/s/975676098893/scratchpad/sup/` (file `p_*.html`, generati da `patch.js`).

In breve:
- I conteggi dichiarati corrispondono ai file. Solo la fetta cap7 era molto sotto l'obiettivo (1.442 su 5.000): recuperata da me con 1.512 partite.
- Un solo difetto blocca le partite: l'Estintore. Riprodotto 7 volte su 7, corretto 7 volte su 7 con la modifica n. 1.
- Nessun errore JavaScript in partita, né nei dati degli agenti né nelle mie partite.
- La curva ha tre difetti: capitoli 2 e 3 senza tensione, 7-1…7-4 più facili del capitolo 6, 7-5 a scalino con carte a livello 1.
- Tre conclusioni degli agenti sono smentite o ridimensionate: "la Cassa Razzi sparisce", "le Gomme sono una trappola", "7-5 bravo al 43%".

---

## (a) Partite dichiarate e verificate

| Agente | Dichiarate | Verificate nei JSON | Differenza | Note |
|---|---|---|---|---|
| cap12 | 6.160 | 6.160 (5.000 + 840 + 320) | 0 | 5.000 combinazioni uniche, 0 errori, 0 timeout |
| cap34 | 5.508 | 5.508 (4.308 base, 4.233 uniche; 1.200 stress) | 0 | 212 record nulli esclusi correttamente. Sconfitte base: 10 sulle uniche, non 11 (l'undicesima è un doppione) |
| cap56 | 5.642 | 5.640 | −2 | Le 2 riproduzioni degli stalli non sono in JSON (solo `diag.out`). Lotto scartato confermato nullo |
| cap7 | 1.442 | 1.442 (1.220 + 222) | 0 | 29% dell'obiettivo; sopravvivenza solo 103 partite |
| armi | 8.568 | 8.568 record | 0 | Solo 180 sono partite vere; 8.388 sono ondate singole di laboratorio |
| caos | 2.940 | 2.940 (2.900 + 40) | 0 | `lotto.json` è una copia identica di `lotto_1.json`, non va contata due volte |
| **Totale** | **30.260** | **30.258** | −2 | Partite complete: 21.870. Prove di laboratorio: 8.388 |
| Supervisore | — | 4.280 | — | recupero 1.512, curva 1.088, mono-arma 378, modifiche 1.244, campioni 58 |

- **Dati non dichiarati**: nelle cartelle c'è un primo giro delle 05:29–06:06 non contato nei rapporti: cap34 3.038, cap56 2.800, armi 3.600, caos 3.355. Dove confrontabile dà gli stessi numeri (cap56 vecchio: 89% e 83% contro 88% e 81%).
- **Lotto di recupero (cap7)**: 1.512 partite in 331 s, 0 saltate, 0 errori JavaScript. File: `/tmp/claude-0/s/975676098893/scratchpad/sup/rec.json`.
  - 7-5: 480 partite (40 seed per cella, più 120 con mazzo 'bravo' senza Estintore).
  - 7-1…7-4: 900 partite (25 per cella).
  - Sopravvivenza: 132 partite su mappe 1, 4, 7.

---

## (b) Curva di difficoltà delle 35 missioni

Percentuali di vittoria con carte a livello 1, prima volta nella missione. Fonti: cap12 (250 per cella), cap34 (circa 105), cap56 (56), cap7 più il mio recupero (25–40 su 7-x). Controllo indipendente mio: 8 seed per cella su tutte le 35 (`sup/sweep.json`), coerente con tutti.

| Missione | bravo | medio | scarso | Vite finali medio (su 26) | Durata medio (s) | Giudizio |
|---|---|---|---|---|---|---|
| 1-1 | 100 | 100 | 100 | 26,0 | 72 | ok (tutorial) |
| 1-2 | 100 | 100 | 100 | 26,0 | 71 | ok (tutorial) |
| 1-3 | 100 | 100 | 100 | 26,0 | 60 | troppo facile: più facile della 1-2 |
| 1-4 | 100 | 100 | 100 | 26,0 | 108 | ok |
| 1-5 | 100 | 100 | 100 | 26,0 | 141 | ok |
| 2-1 | 100 | 100 | 100 | 26,0 | 72 | troppo facile: più facile di 1-4 e 1-5 |
| 2-2 | 100 | 100 | 100 | 26,0 | 78 | troppo facile |
| 2-3 | 100 | 100 | 100 | 26,0 | 116 | troppo facile |
| 2-4 | 100 | 100 | 100 | 26,0 | 153 | troppo facile |
| 2-5 | 100 | 100 | 100 | 26,0 | 215 | troppo facile |
| 3-1 | 100 | 100 | 100 | 26,0 | 171 | troppo facile |
| 3-2 | 100 | 100 | 100 | 26,0 | 181 | troppo facile |
| 3-3 | 100 | 100 | 100 | 26,0 | 249 | troppo facile |
| 3-4 | 100 | 100 | 100 | 26,0 | 257 | troppo facile |
| 3-5 | 99 | 100 | 88 | 25,6 | 340 | ok |
| 4-1 | 100 | 100 | 96 | 25,8 | 165 | ok |
| 4-2 | 100 | 100 | 92 | 25,8 | 185 | ok |
| 4-3 | 100 | 99 | 92 | 25,6 | 259 | ok |
| 4-4 | 100 | 96 | 83 | 24,9 | 270 | ok |
| 4-5 | 100 | 97 | 63 | 25,3 | 325 | ok (gradino per lo scarso) |
| 5-1 | 100 | 100 | 63 | 25,5 | 155 | ok |
| 5-2 | 100 | 96 | 63 | 24,3 | 188 | ok |
| 5-3 | 100 | 96 | 59 | 24,1 | 228 | ok |
| 5-4 | 100 | 98 | 45 | 24,3 | 232 | ok |
| 5-5 | 100 | 84 | 45 | 19,9 | 303 | ok |
| 6-1 | 100 | 100 | 46 | 24,3 | 161 | ok |
| 6-2 | 100 | 96 | 48 | 23,3 | 187 | ok |
| 6-3 | 96 | 89 | 46 | 20,4 | 250 | ok |
| 6-4 | 93 | 89 | 39 | 21,3 | 270 | ok, al limite alto |
| 6-5 | 95 | 76 | 29 | 16,6 | 356 | ok, al limite alto |
| 7-1 | 100 | 100 | 96 | 26,0 | 173 | troppo facile rispetto al cap. 6 |
| 7-2 | 100 | 100 | 96 | 26,0 | 204 | troppo facile rispetto al cap. 6 |
| 7-3 | 100 | 100 | 96 | 26,0 | 249 | troppo facile rispetto al cap. 6 |
| 7-4 | 100 | 100 | 88 | 26,0 | 275 | troppo facile rispetto al cap. 6 |
| 7-5 | 55 (93 senza Estintore nel mazzo) | 45–59 | 0–5 | 5,6 | 639 | troppo difficile a carte liv. 1 |

Punti fermi:
- **Capitoli 1 e 2**: 0 vite perse in 5.000 partite, e ancora 0 con nemici a +54% di vita (verificato nei grezzi). La seconda stella è automatica.
- **Capitolo 3**: vite piene nel 100% delle partite fino alla 3-4.
- **Capitoli 4, 5, 6**: la curva sale in modo regolare per il giocatore medio (da 100 a 76%).
- **7-1…7-4 rompono la monotonia**: medio 100% con 26 vite contro 76–89% della 6-3…6-5; lo scarso passa dal 29–46% del cap. 6 all'88–96%.
- **7-5 è uno scalino**: medio da 100% (7-4) a 45–59%; tutte le sconfitte sono all'ondata 6 del boss, con 9–15 torrette distrutte. Dura in media 10 minuti simulati.
  - Carte a livello 3: bravo 93–100, medio 100, scarso 28–38.
  - Carte a livello 5: bravo 100 con 26 vite, medio 100, scarso 78–95.
- **Sopravvivenza** (mio recupero, 4 partite per cella, tetto 40 ondate):
  - scarso muore tra le ondate 2 e 26; medio tra 9 e 35 (27 partite su 36); 1 arriva al tetto e 8 sono fermate dal mio limite di 2.600 s tra le ondate 26 e 39.
  - bravo a carte liv. 5 arriva al tetto con 26 vite e 13.000–44.000 $ non spesi su mappe 4 e 7: la difficoltà non lo raggiunge.
  - bravo a carte liv. 1 sulla mappa 4 muore tra le ondate 30 e 37.
  - Con mazzi pieni di rallentatori le ondate diventano lunghissime: 38 ondate in 6.134 s simulati (102 minuti). Non è un blocco: la partita finisce.

---

## (c) Classifica delle 30 armi

Colonne:
- **frac** = quota di vita dell'ondata tolta a pari budget nel laboratorio di 'armi' (ricalcolata da me sui grezzi, 90 prove per arma, identica al rapporto).
- **mono** = mie partite con quell'arma sola, bot medio, missione 5 di ognuno dei 7 capitoli, 2 seed (14 partite per arma, `sup/mono.json`).

| # | Arma | $ | Rarità | frac | mono vinte/14 | Giudizio |
|---|---|---|---|---|---|---|
| 1 | bzk Bazooka | 160 | 2 | 0,96 | 12 | forte |
| 2 | cir Cannone del Circo | 220 | 3 | 0,95 | 12 | troppo forte per il prezzo: batte mor e pia costando meno |
| 3 | din Dinamite | 140 | 1 | 0,90 | 12 | troppo forte per rarità 1 |
| 4 | raz Cassa Razzi | 120 | 0 | 0,86 | 12 | forte, ok come arma iniziale |
| 5 | mor Cassaforte | 260 | 2 | 0,86 | 12 | ok, ma cara: rende come raz |
| 6 | pia Pianoforte | 320 | 4 | 0,90 | 12 | ok, ma leggendaria solo di nome: rende come din |
| 7 | hot Hot Dog | 75 | 0 | 0,82 | 12 | forte; unica economica che vince la 7-5 da sola |
| 8 | bal Balestra | 125 | 1 | 0,58 | 11 | ok; meglio di slt e lsr, che sono più rare |
| 9 | fio Fionda | 38 | 0 | 0,87 | 8 | leggermente troppo economica |
| 10 | spa Sparachiodi | 55 | 0 | 0,73 | 8 | ok |
| 11 | pet Petardi | 50 | 0 | 0,71 | 8 | ok |
| 12 | tel Cabina | 210 | 3 | 0,53 | 9 | debole per il prezzo |
| 13 | lsr Laser | 320 | 4 | 0,50 | 9 | debole fuori dai boss |
| 14 | slt Slot Machine | 210 | 3 | 0,42 | 9 | debole sugli sciami, ok sui boss |
| 15 | jbx Jukebox | 160 | 2 | 0,74 | 7 | ok |
| 16 | neo Neon | 170 | 1 | 0,62 | 6 | debole |
| 17 | tes Tesla | 150 | 1 | 0,60 | 6 | debole |
| 18 | bbq Barbecue | 170 | 2 | 0,68 | 6 | ok-debole |
| 19 | ben Benzina | 300 | 3 | 0,65 | 6 | debole per 300 $ |
| 20 | gra Ghiaccio | 125 | 2 | 0,69 | 4 | ok (utilità) |
| 21 | gel Gelati | 100 | 1 | 0,68 | 4 | ok (utilità) |
| 22 | spu Spumante | 90 | 0 | 0,67 | 4 | ok (utilità) |
| 23 | fri Friggitrice | 220 | 2 | 0,54 | 4 | debole: gittata 75 |
| 24 | gir Roulette | 180 | 2 | 0,57 | 3 | troppo debole: ultima in ogni misura |
| 25 | gom Gomme | 55 | 0 | 0,26 | 6 | ok come utilità, inutile come danno |
| 26 | idr Idrante | 110 | 1 | 0,28 | 5 | debole: gom fa lo stesso a metà prezzo |
| 27 | est Estintore | 85 | 1 | 0,26 | 5 | rotta: blocca le partite (5 stalli su 14 nel mio mono) |
| 28 | off Officina | 140 | 1 | — | — | ok (supporto) |
| 29 | caf Caffè | 75 | 0 | — | — | ok; economica |
| 30 | amb Ambulanza | 250 | 4 | — | — | debole: salva quanto off a 1,8 volte il prezzo (solo riferito) |

- **Lo squilibrio è tra famiglie**: le sei esplosive ad area vincono 12 su 14 qualunque sia il prezzo (120–320 $). La famiglia `gir` è in fondo in tutte le fonti.
- **La rarità non segue la forza**: confermato. Correlazione rarità–frac −0,06; nel mio mono bal (rar. 1) 11/14 contro slt (rar. 3) e lsr (rar. 4) a 9/14.
- **Le armi a gittata lunga rendono più in missione che in laboratorio**: bal, tel, lsr, slt hanno frac 0,42–0,58 ma mono 9–11 su 14. Il laboratorio di 'armi' le sottostima.
- **Tutte le mono-arma perdono la 7-5** tranne hot, bal, lsr (2 su 2) e slt (1 su 2).
- **Peculiarità** (fri 0%, pia −1%, tel −3%): solo riferito, ablazione a un seed. Non verificato da me.

---

## (d) Errori e blocchi confermati

**Errori JavaScript in partita: nessuno.** 0 nei grezzi di tutti gli agenti, 0 nelle mie 4.280 partite. Ho anche disegnato (`render()`) una 7-5 con tutte e 30 le armi in campo: nessun errore.

**1. Estintore: l'ondata non finisce mai. CONFERMATO, 7 riproduzioni su 7.**
- Causa: riga 1867, `g.d-=9` a ogni colpo senza limite. I nemici lenti (Spaccaossa, Gorilla, Blindato) vengono respinti più in fretta di quanto avanzano.
- Frequenza nei grezzi: caos 18 timeout su 561 partite con Estintore nel mazzo, 0 stalli veri su 2.339 senza. Nel mio recupero: 17 su 120 partite 7-5 di 'bravo' (il suo mazzo contiene l'Estintore), 0 su 120 con lo stesso mazzo senza Estintore.
- Riproduzioni (tutte 1.500 s simulati senza fine; aggiungere davanti `node /tmp/claude-0/s/975676098893/scratchpad/prove/sim.js`):
  - `'{"L":2,"m":1,"prog":11,"deck":["hot","off","spa","raz","est","tes"],"policy":"medio","clv":1,"seed":105,"P":{"dmgMul":0.8}}'` — bastano 2 Estintori
  - `'{"L":3,"m":2,"prog":17,"deck":["din","off","est","caf","bbq","mor"],"clv":1,"policy":"medio","seed":5,"P":{"dmgMul":0.6}}'`
  - `'{"L":4,"m":2,"prog":22,"clv":1,"policy":"bravo","seed":8,"deck":["raz","hot","tes","est","idr","gom"]}'`
  - `'{"L":6,"m":4,"policy":"bravo","clv":1,"seed":25}'`
  - `'{"L":3,"m":3,"prog":35,"deck":["est","pet","raz","spu"],"build":["est","est","pet"],"policy":"bravo","seed":1}'`
  - `'{"L":5,"m":4,"prog":29,"clv":1,"policy":"medio","seed":1,"deck":["est","gir","neo","slt","cir","amb"]}'`
  - `'{"L":0,"endless":true,"policy":"bravo","clv":3,"seed":1,"maxWaves":40}'`
- Con la modifica n. 1 tutte e 7 finiscono (214–918 s nelle missioni) e su altre 980 partite 7-5 giocate sulle copie corrette i timeout sono 0.

**2. Vite negative a fine partita. CONFERMATO, 3 su 3.**
- `'{"L":0,"m":0,"prog":0,"deck":["pet","raz"],"seed":10,"policy":{"base":"scarso","cap":0,"hero":0,"finMin":99}}'` → vite −1. Idem L1 m3 seed 8 e L1 m4 seed 8.
- Causa: righe 1806–1807, i nemici che arrivano nello stesso fotogramma dopo lo zero continuano a sottrarre. Solo estetico. Con la modifica n. 3 il valore è 0.

**3. Premi: oggetti che la classe ha già gratis. CONFERMATO.**
- Con classe 'mec', 208 oggetti su 490 (42%) sono capi che quella classe porta già. Con 'res' 0.
- Il 14% complessivo di 'caos' conta anche la classe 'art' in uno stato in cui non è sbloccata: il dato solido è quello di 'mec'.
- Con la modifica n. 5: 0 su 469.

**4. `spawn('gnomo')` senza indice del boss. CONFERMATO ma latente.**
- Errore "Cannot read properties of undefined (reading 'col')" al disegno. Il gioco non chiama mai `spawn` in quel modo (unica chiamata: `spawn(q.t,q.boss,q.mn)`), quindi in partita non succede.

**Falsi allarmi:**
- I timeout in sopravvivenza senza Estintore sono partite lunghe, non blocchi: rigiocata con tetto a 7.000 s, la partita muore all'ondata 38.
- I 57 "timeout" di laboratorio di 'armi' sono il suo tetto di 150 s.

**Difetti del banco `sim.js`** (riferiti, plausibili dal codice):
- `dt` non numerico dà partite da 0 ondate senza errore.
- Con il browser chiuso `play` restituisce un risultato finto invece di lanciare un errore.
- `timeout` in sopravvivenza non distingue blocco da partita lunga.

---

## (e) Fluidità

Rimisurata da me con lo stesso `perf.js` di 'caos' a macchina scarica (carico 1,5). Chromium headless, disegno software, 385x643: sono valori pessimistici rispetto a un telefono con GPU.

| Scenario | CPU 4x: fotogramma medio / p95 (ms) | CPU 1x: fotogramma medio / p95 (ms) | render medio 1x (ms) |
|---|---|---|---|
| D 4-3, 8 torri, 45 nemici | 31 / 33 | 16,7 / 16,7 | 5,7 |
| A 7-5, 16 torri lv2, 58 nemici | 102 / 117 | 18 / 33 | 16 |
| B sopravvivenza, 30 torri, 81 nemici | 142 / 183 | 30 / 50 | 28 |
| C sopravvivenza, 40 torri lv3 | 149 / 217 | 36 / 50 | 34 |

- **Confermato**: il 90% e oltre del fotogramma è `render()`; la logica di gioco costa 0,05–1 ms.
- **Ridimensionato**: "p95 oltre 33 ms in ogni scenario" vale solo con CPU rallentata 4x. Senza rallentamento la scena normale tiene 60 fotogrammi al secondo; le scene pesanti scendono a 28–55.
- **Non confermato**: tetto particelle 250, niente fusione 'lighter' e tetto scritte insieme non danno guadagno misurabile in questi quattro scenari (97 / 167 / 134 / 30 ms contro 102 / 142 / 149 / 31: dentro il rumore). Le particelle qui restano sotto 330; il beneficio, se c'è, è solo quando si tocca il tetto di 700 (5% delle partite secondo 'caos').
- **Solo riferiti**: i costi per singolo disegno (torri 0,2–2,3 ms, nemici 0,25–0,65 ms, sfondo 3,2 ms a CPU 4x). L'ordine di grandezza è coerente con i totali che ho misurato.

---

## (f) Elenco unico delle modifiche consigliate, in ordine di importanza

### Confermate da me (provate su copia modificata)

**1. Estintore: tetto alla respinta per nemico.** Riga 1867.
- Da: `if(p.wk==='est'&&g.hp>0&&g.boss==null&&g.d>14)g.d-=9;`
- A: `if(p.wk==='est'&&g.hp>0&&g.boss==null&&g.d>14&&!(g.kb>0)){g.d-=9;g.kb=.9}`
- In più, riga 1797, dopo `if(e.fast>0)e.fast-=dt;` aggiungere `if(e.kb>0)e.kb-=dt;`
- Effetto misurato: 7 stalli su 7 risolti; 0 timeout in 980 partite 7-5. La respinta massima diventa 10 px/s per nemico, qualunque sia il numero di Estintori.
- Nota: l'arma resta debole (mono 5/14). Con la correzione il mazzo 'bravo' con Estintore vince la 7-5 al 55%, senza Estintore al 93%.

**2. 7-5: boss finale meno duro e meno rapido sulle torrette.** Righe 1465 e 1802.
- `FBHP=5.5` → `FBHP=4.6`
- `e.ab=lastBoss()?(e.rage?4.5:6):BCD;` → `e.ab=lastBoss()?(e.rage?5.5:7):BCD;`
- Effetto misurato (40 seed per cella, carte liv. 1, Estintore già corretto):

| Variante | bravo | medio | scarso | scarso carte liv. 3 |
|---|---|---|---|---|
| nessuna | 55% | 45% | 5% | 28% |
| solo FBHP 4,6 | 65% | 55% | 8% | 43% |
| solo FBHP 4,0 | 68% | 65% | 8% | 53% |
| FBHP 4,6 + ricarica 5,5/7 | 75% | 75% | 8% | 43% |

- La sola `FBHP 4.6` proposta da cap7 e caos vale +10 punti, non il salto al 96% che cap7 si aspettava.

**3. Vite mai negative.** Righe 1806 e 1807.
- `G.lives-=ET[e.t].life` → `G.lives=Math.max(0,G.lives-ET[e.t].life)` in tutte e due.
- Effetto misurato: 3 casi su 3 finiscono a 0 invece che a −1.

**4. 1-3 con 4 ondate.** Riga 531.
- `wavesOf=(L,m)=>L===0&&m===2?3:MWAVES[m]` → `L===0&&m===2?4:MWAVES[m]`
- Effetto misurato (12 seed): con 1 sola torretta 92% e 11,0 vite, uguale alla 1-2 (92%, 11,8); prima era 100% e 19,4. Durata per il medio da 58 a 77 s. Il medio resta al 100% con 26 vite.

**5. Premi: non dare oggetti già gratis per la classe.** Riga 2750.
- `if(!itOk(o,i))its.push([o,i])` → `if(!itOk(o,i,cls()))its.push([o,i])`
- Effetto misurato: con 'mec' da 208/490 a 0/469 oggetti inutili.

### Solo riferite, con direzione confermata dai miei dati (valori non provati)

**6. Roulette di Fuoco più forte.** `TT.gir.dmg 5.5 → 8`.
- Tre agenti concordano; mio mono 3/14, ultima. Valore proposto da cap34; cap7 propone 6,5, armi propone `cost 180 → 150`.

**7. Prezzi delle esplosive.** `WX.cir.cost 220 → 260`, `WX.din.cost 140 → 160`, `TT.mor.cost 260 → 230`.
- Nel mio mono tutte e sei vincono 12/14 a qualunque prezzo. Gli agenti propongono per cir 250 (cap56) o 290 (armi): ho preso un valore intermedio.

**8. Fionda meno economica.** `WX.fio.cost 38 → 48`.
- cap12 e cap34 propongono 48, armi 55–60. Nei grezzi di cap12: 16,7 di danno per dollaro contro 5,1 dei Petardi nel cap. 1.
- Provati da me 48 e 55 in mono: esito identico (8/14). La modifica non fa danni; l'effetto sulle prime missioni non è misurato.

**9. Rarità della famiglia Slot.** `WRAR.bal 1 → 2`, `WRAR.slt 3 → 2`; oppure `TT.slt.cost 210 → 180`.
- Non serve il potenziamento forte proposto da armi (`rate 1.9 → 1.4`): in missione slt vince 9/14, più di pet e fio.

**10. Utilità e supporto.** `TT.idr.cost 110 → 90`, `WX.amb.cost 250 → 180`, `WX.fri.range 75 → 90`.
- Non toccare le Gomme (vedi contraddizioni).

**11. Capitoli 2 e 3 troppo facili.** Nessun valore sicuro.
- Alzare la vita dei nemici non basta: +54% nel cap. 2 non fa perdere una vita (grezzi cap12).
- Proposta di cap34 per il cap. 3, non provata: riga 1711, aggiungere `*(G.level===2?1.25:1)` al moltiplicatore di vita. Effetto atteso piccolo (medio 98–100%).
- Leva più probabile: l'oro iniziale (`startGold`, riga 1401). Da provare prima di toccare.

**12. Capitolo 7, missioni 1–4 più facili del capitolo 6.** Nessun agente l'ha segnalato e nessuna modifica è stata provata. Da decidere dopo la n. 2.

**13. Sopravvivenza senza tetto per chi ha carte alte.** Proposta di cap7, non provata.
- Riga 1492: `hpMult=w=>(1+.3*(w-1)+.05*(w-1)*(w-1))*(G.endless&&w>25?Math.pow(1.07,w-25):1)`
- Sintomo confermato da me: bravo a carte liv. 5 al tetto di 40 ondate con 26 vite in 14 partite su 20; le altre 6 sono bloccate dall'Estintore.

**14. Disegno: sprite pre-disegnati per torri e nemici, sfondo pre-scalato.** Solo riferito; nessun valore da cambiare, è lavoro di codice.
- Il tetto alle particelle (`G.parts.length<700` → `<250`) non ha dato guadagno misurabile nelle mie prove: priorità bassa.

**15. Fragilità latente in `drawEnemy`.** Usare `BOSSES[e.boss]||BOSSES[0]`. Nessun effetto in partita oggi.

### Sconsigliate o da non fare ora

- **`TT.raz.cost 120 → 100`** (cap12): smentita, vedi sotto.
- **`WX.gom.cost 55 → 80` e `dmg 4 → 7`** (cap34): smentita, vedi sotto.
- **`WX.hot.cost 75 → 95`** (cap7): campione di 17 partite; nel cap. 5 e 6 hot è già penalizzata dall'elemento.
- **Bonus carte `.1 → .06`** (cap7): provata insieme alla n. 2. A liv. 5 bravo e medio restano al 100% (scarso 75%), a liv. 1 non cambia nulla. Non risolve il problema che dichiara.
- **`bossTier` 0,72 → 0,65** (cap34) e **0,85 per i cap. 1–2** (cap12): toccano tutti i capitoli e i cap. 1–3 sono già troppo facili.
- **Oro iniziale più alto nei cap. 5–6** e **crescita al livello 2** (cap56): nascono da un limite del bot, vedi sotto.
- **Stella delle torrette con `G.lost<=1`** (cap12): è una scelta di design, non un difetto.

---

## Contraddizioni tra i rapporti, risolte

| Tema | Chi dice cosa | Esito |
|---|---|---|
| Cassa Razzi | cap12: "sparisce nel cap. 2" (5,2 danno/$). cap34, cap56, armi: tra le più forti | **Artefatto del bot.** Nei grezzi di cap12 'bravo' nel cap. 2 costruisce 0,0 raz a partita (la scelta per elemento la scarta), 'medio' 1,0. Mio mono: 12/14 |
| Gomme | cap34: "trappola" (92% con, 97% senza). armi: miglior valore marginale (28,5). cap7: 7/7 sulla 7-5 | **Non è una trappola.** Mia prova su 4-4 e 4-5, danno x0,7, 20 seed: mazzo con gom 100%, con spu 100%, senza 100%. Le sconfitte di cap34 vengono dal bot che ne costruisce fino a 17 come arma da danno |
| 7-5 "bravo al 43%" | cap7 | **Gonfiato dall'Estintore.** Il mazzo automatico di 'bravo' lo contiene: 14 timeout su 40 nel mio recupero. Con Estintore corretto 55%; senza Estintore nel mazzo 93%. Lo scalino resta vero per medio (45–59%) e scarso (0–5%) |
| Slot Machine | armi, cap56: debole. cap7: 7/7 e 85% sulla 7-5 | **Vere entrambe.** Debole sugli sciami (frac 0,25), buona sui boss. In missione vale 9/14 |
| Idrante | cap34, cap56, armi: debole. cap7: 88% con l'arma nel mazzo | **Effetto elemento.** Il cap. 7 è debole al ghiaccio (x1,8 sul boss). Altrove è debole |
| Livello delle carte | cap34: "non cambia l'esito". cap7: "pesa troppo" | **Dipende dalla missione.** Conta solo vicino alla soglia: sulla 7-5 medio passa da 45% a 100% tra liv. 1 e 3; nei cap. 3–4 è già al 97–100% |
| Mazzo delle 6 più care | cap34: il peggiore nel cap. 4. cap56: il migliore nei cap. 5–6 (98%) | **Effetto elemento.** Nel cap. 4 contiene armi Elettro, resistite; nei cap. 5–6 contiene le esplosive, che il cap. 6 teme |
| Cap. 5–6: "prime 6 armi a liv. 2 non reggono", "ondata 2 fa il 32% delle sconfitte" | cap56 | **In gran parte limite del bot 'scarso'** (3–4 torrette nelle prime due ondate, mai liv. 3, oltre 1.000 $ non spesi). Miei 5 campioni sulla 6-5: scarso 0/5 perdendo all'ondata 2 con 3–5 torrette; stesso mazzo con tetto del medio e liv. 3: 4/5. Vero invece che il mazzo iniziale ha 4 armi Fuoco contro due capitoli che resistono al Fuoco (prime 75% e 70% contro costose 98% e 97%) |
| Correzione dell'Estintore | quattro varianti diverse | Provata quella di caos (attesa di 0,9 s per nemico): funziona. Ridurre solo 9 → 3 o 4 non basta secondo caos (non provato da me) |
| `FBHP` | cap7 4,6; caos 4,5 | Concordi; provato 4,6. Da sola non basta, vedi modifica n. 2 |

---

## (g) Cosa NON è stato misurato

- **Giocatori veri.** Tutto viene da tre bot. Il bot non vende, non usa ruoli (area, rallentamento) e 'medio' e 'scarso' costruiscono a caso.
- **Livello reale delle carte a ogni punto della campagna.** Le prove usano livelli fissi 1, 3, 5. Non si sa a che livello arriva un giocatore alla 7-5: da questo dipende se lo scalino esiste davvero.
- **Economia fuori partita**: monete, costo dei potenziamenti delle carte, ritmo dei premi lungo la campagna. Di `rollCard` sono state misurate solo le frequenze.
- **Classi diverse da 'res'** nelle partite di equilibrio, eroe 'mamma', oggetti, missione giornaliera, flashback come modalità a sé.
- **Tocchi veri, trascinamento, interfaccia, `loadRun` a metà partita, audio, salvataggi.**
- **Fluidità su un telefono vero o con GPU.** Solo Chromium headless con disegno software.
- **Effetto delle modifiche 6–14**: nessuna rigiocata. Le modifiche 1–5 sono provate una alla volta, non tutte insieme, e la n. 2 solo sulla 7-5.
- **Peculiarità delle armi**: ablazione a un solo seed (armi), non rifatta.
- **Armi di supporto (off, caf, amb)** in partite complete: solo nel laboratorio di armi.
- **Armi sbloccate 5–9 nei capitoli 1–2** (tes, gel, din, off, est): mai entrate nelle 5.000 partite di cap12.
- **Sopravvivenza oltre 40 ondate** e sulle mappe 2, 3, 5, 6.
- **Vita dei nemici oltre il massimo**: il controllo di caos leggeva il campo sbagliato.

File miei: `/tmp/claude-0/s/975676098893/scratchpad/sup/` — `rec.json` (recupero), `sweep.json` (35 missioni), `mono.json` (mono-arma), `spot.json` (riproduzioni), `fix.json` e `fix2.json` (modifiche), `perf/*.log` (fluidità), `patch.js` (genera le copie modificate).
