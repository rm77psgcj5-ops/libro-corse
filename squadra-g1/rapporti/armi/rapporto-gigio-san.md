# Armi a fumetto: inventario, regole e piano di lavoro

Gigio San, squadra G1. Ricerca soltanto: nessuna modifica al gioco.

## 0. Cose da sapere prima di cominciare

1. **Le armi sono 30**, non "circa 30": 9 di base (dentro `drawTower`) e 21 aggiunte (`WX[k].draw`).
2. **Oggi convivono due stili.** Le 9 di base (petardi, razzi, spumante, tesla, roulette, idrante, cassaforte, slot, officina) sono quasi tutte **senza contorno**. Le 21 aggiunte hanno il contorno viola `#24093a`. Nelle armi non ci sono sfumature vere (`createGradient`): "volume" e riflessi sono rettangoli e cerchi bianchi o neri semitrasparenti, più aloni additivi (`lighter`).
3. **Bobina Tesla è ancora un albero di Natale** (nel codice: "albero di Natale Tesla"). Va ridisegnata come bobina. L'Officina ha il commento "officina degli elfi" (residuo, il disegno è un garage).
4. **Balestra e Laser del Caveau sparano gettoni d'oro**, e **Estintore e Distributore di Gomme sparano la goccia azzurra** dell'idrante: in `render()` i controlli `p.w===2` e `p.w===1` vengono prima di quello per le armi aggiunte. Dedotto leggendo il codice, non visto in partita.
5. **Le carte tagliano le armi alte** (vedi `schermo-campo.png`, barra in basso, e `schermo-scheda.png`).

## 1. Inventario

Rarità da `WRAR`, elemento da `WEL`. "Mira" = la parte che ruota verso il bersaglio. Leggibilità giudicata a occhio su `oggi-vera.png` (casella 43 px, livello 1).

| # | Arma (chiave) | Oggetto | Elemento | Rarità | Com'è disegnata oggi; cosa si muove | A 43 px |
|---|---|---|---|---|---|---|
| 1 | Borsone Petardi (pet) | borsone con miccette | Fuoco | Comune | borsa antracite, banconote verdi, cerniera gialla; **mira**: 3/4/5 candelotti rossi (viola al 3) | così così: la borsa si legge, i candelotti sembrano staccati |
| 2 | Cassa Razzi (raz) | cassa di botti su ruote | Esplosione | Comune | cassa legno, scritta BOTTI; **mira**: rampa blu notte con 2/3/4 razzi bianco-azzurri | bene la sagoma; la scritta no |
| 3 | Fionda (fio) | fionda su palo | Fuoco | Comune | legno, biglie, sacchetto; **mira**: forcella con elastico che si tende | così così: la Y si vede, la base è affollata |
| 4 | Spumante (spu) | secchiello con bottiglia | Ghiaccio | Comune | secchiello giallo, cubetti, calici al liv. 2, bollicine al 3; **mira**: bottiglia verde | così così: giallo su fondo chiaro, niente contorno |
| 5 | Sparachiodi (spa) | compressore con pistola | Fuoco | Comune | arancio, manometro, tubo azzurro; **mira**: pistola con rinculo | così così: troppi pezzi piccoli |
| 6 | Carretto degli Hot Dog (hot) | carretto | Fuoco | Comune | strisce bianche e rosse, ombrellone, vapore; **mira**: flacone di senape | bene: ombrellone e ruote |
| 7 | Bobina Tesla (tes) | oggi: albero di Natale | Elettro | Raro | coni verde petrolio, luci, stella bianca, scariche; nessuna mira | male come identità (è un albero) |
| 8 | Carretto dei Gelati (gel) | carretto | Ghiaccio | Raro | rosa e bianco, ombrellone; **mira**: cono gelato gigante | bene |
| 9 | Cassa di Dinamite (din) | cassa con sveglia | Esplosione | Raro | legno, TNT, sveglia che ticchetta; **mira**: fascio di candelotti | bene |
| 10 | Officina (off) | garage | Cura | Raro | muro grigio, serranda, insegna OFFICINA; chiave che oscilla, ingranaggio e fumo ai livelli alti | male: grigio senza contorno, domina la scritta |
| 11 | Estintore (est) | estintore | Ghiaccio | Raro | rosso, etichetta, manometro con lancetta; **mira**: lancia a cono | bene |
| 12 | Roulette di Fuoco (gir) | ruota del casinò | Fuoco | Epico | disco rosso e nero che gira, girandola veloce, fiammelle al 3; nessuna mira | bene: cerchio pieno |
| 13 | Insegna al Neon (neo) | cartello OPEN | Elettro | Raro | pannello scuro, neon rosa e ciano, elettrodi, scariche; nessuna mira | bene |
| 14 | Idrante (idr) | idrante | Ghiaccio | Raro | rosso, bulloni; **mira**: bocchetta scura che gocciola | così così: macchia rossa senza contorno |
| 15 | Macchina del Caffè (caf) | macchina da bar | Cura | Comune | rame e cromo, manometro, tazzina, vapore; nessuna mira | così così: scatola piena di dettagli |
| 16 | Barbecue (bbq) | griglia | Fuoco | Epico | conca rossa, coperchio, tre fiamme, salsicce, fumo; nessuna mira | bene |
| 17 | Cassaforte (mor) | cassaforte mortaio | Esplosione | Epico | scatola grigio-blu, volantino che gira; **mira**: canna nera | così così: la canna sembra un blocco staccato |
| 18 | Balestra (bal) | balestra su treppiede | Elettro | Raro | arco verde, legno; **mira**: arco e dardo | bene: arco riconoscibile |
| 19 | Bazooka Artigianale (bzk) | tubo di stufa su cavalletto | Esplosione | Epico | grigio-blu, fasce, mirino; **mira**: tubo con rinculo | male: sottile, sembra un cannocchiale |
| 20 | Distributore di Gomme (gom) | distributore a boccia | Ghiaccio | Comune | boccia con palline colorate, base rossa; **mira**: beccuccio | bene |
| 21 | Jukebox (jbx) | jukebox | Elettro | Epico | arco al neon, disco che gira, note; nessuna mira | bene la sagoma ad arco |
| 22 | Slot Machine (slt) | slot | Elettro | Mitico | prugna e oro, rulli, leva che si muove, lampeggiante; nessuna mira | bene |
| 23 | Friggitrice (fri) | friggitrice | Fuoco | Epico | vasca d'acciaio, patatine, olio che schizza, termostato; nessuna mira | così così |
| 24 | Cannone del Circo (cir) | cannone | Esplosione | Mitico | affusto blu, ruote che girano; **mira**: canna a strisce con miccia | così così: in verticale sembra un bicchiere |
| 25 | Macchina del Ghiaccio (gra) | distributore di ghiaccio | Ghiaccio | Epico | azzurro, scritta ICE, cubetti, brina; **mira**: bocchetta in cima | bene |
| 26 | Cabina Telefonica (tel) | cabina | Elettro | Mitico | blu, cornetta rossa che penzola, arco sul tetto; nessuna mira | bene |
| 27 | Pompa di Benzina (ben) | pompa | Fuoco | Mitico | rossa, globo, quadrante, pistola con fiamma, fiammelle; nessuna mira | così così: le fiamme confondono la sagoma |
| 28 | Ambulanza (amb) | furgone | Cura | Leggendario | bianca, croce verde, lampeggianti, crocette che salgono; nessuna mira | bene |
| 29 | Pianoforte a Coda (pia) | pianoforte su catapulta | Esplosione | Leggendario | scuro e oro, ruote, molla, note; **mira**: l'intero piano | così così: scuro, sembra un'arpa |
| 30 | Laser del Caveau (lsr) | cassaforte con testa laser | Elettro | Leggendario | acciaio, sirena, lente rossa; **mira**: testa laser | così così: la lente è piccola |

Totali: Fuoco 8, Esplosione 6, Elettro 7, Ghiaccio 6, Cura 3. Ruotano con la mira 18, 12 no.

L'elemento oggi **non si capisce dall'oggetto** (Fionda = fuoco, Balestra e Slot = elettro, Gomme = ghiaccio: lo ereditano dall'arma "madre" `like`). E il dischetto sotto ha 30 colori diversi (`TT[k].col`) che non dicono nulla.

## 2. Dove si vedono le armi

Misure in px CSS con schermo 390x844.

| Punto | Funzione | Grandezza | Livello | Note |
|---|---|---|---|---|
| Campo | `render()` > `drawTower` | casella 43 px; arma circa 37 px di larghezza, 41-60 di altezza al liv. 3; con zoom fino a x2,6 | 1-3, animata | versione più importante |
| Anteprima di piazzamento e trascinamento | `render()` | come il campo, opacità 0,6 | 1 | |
| Carte in partita | `buildBar()` > `drawTower` (canvas 88, scala 1,72) | 64-68 px, **ritagliata** dalla finestrella | 0 (senza stelle) | |
| Banda e armi: lista, mazzo, scheda scelta | `armPage()` > `cardIcon` | 58, 48, 54 px | 1 | |
| Potenzia: lista e dettaglio | `openCards()` > `cardIcon` | 56 px; dettaglio fino a 96 | 1 | |
| Mazzo | `openDeck()` > `cardIcon` | 52 px | 1 | |
| Negozio | `openShop()` > `cardIcon` | 56 px | 1 | |
| Collezione | `openColl()` > `cardIcon` | 84-98 px | 1 | |
| Apertura pacchetto | `givePack()` > `cardIcon` | 64 px (da CSS) | 1 | |
| Mappe, armi che si sbloccano | `openMaps()` > `cardIcon` | 44 px | 1 | |
| Guida, elenco | `openGuide('armi')` > `drawTower` | 71x84 px | 3 | |
| Guida, scheda | `openGuide` (canvas 336, scala 3,3) | 157 px (la più grande) | 3 | |
| Anteprima skin | `openSkin()` | canvas 600x250, scala 2,1 | 1 | solo pet, tes, gir |
| Duello, campo avversario | `oppPaint()` | mini 110x170 (armi di circa 15-20 px); ingrandito 340x510 | 1-3 | |

Serve **un solo disegno vettoriale** con due livelli di dettaglio: pieno (sopra circa 60 px) e ridotto (campo, mappe, duello). Vincoli in unità di `drawTower` (origine al centro della casella):

- base d'appoggio a y = 18, larghezza utile x tra -27 e +27;
- per non essere tagliata nelle carte: y tra -31 e +22 (la canna che mira può uscire solo poco);
- perno della parte mobile tra y -8 e -12: i colpi partono da `(cos*22, -8+sin*22)`;
- la barra della vita sta a y = -50 (-60 per tes);
- maschera e stemma della skin "Eroi" stanno a y = -18 e y = 9, l'anello "Spazio" ha centro (0,-5) e raggio 26.

## 3. Regole per ridisegnarle a fumetto

Le regole vengono **dalla mia conoscenza del mestiere**. Ho fatto tre ricerche rapide sul web e ho letto solo i riassunti dei risultati, non le pagine: dove una fonte le appoggia lo segnalo. Per legno e vetro non ho trovato fonti.

**Linea**
1. Contorno seppia `#2a1a12`, uguale per tutte, spessore uniforme come nei personaggi: circa 2,4 unità fuori, 55% dentro. In piccolo si ingrossa, con la formula di `contorno(s)` in `personaggi.js`. Nei fumetti si può anche variare il peso della linea per dare massa ([Clip Studio](https://tips.clip-studio.com/en-us/articles/3772)); qui conviene uniforme, per coerenza con la tavola approvata.
2. Prima la sagoma, poi il resto. Un'arma deve riconoscersi tutta nera: un solo elemento "firma" grande (ombrellone, arco, boccia, ruota, croce). Il controllo in miniatura e in grigio è una pratica comune ([bugnet](https://bugnet.io/blog/readable-game-art-why-clarity-beats-detail)).
3. Un oggetto solo: canna e corpo devono toccarsi con uno snodo visibile. Niente pezzi che galleggiano.
4. Oggetti umoristici: un po' bombati, linee appena curve, proporzioni esagerate (bocche grandi, ruote grosse).

**Campiture**

5. Colori piatti, **una sola ombra** più scura, a destra, a bordo netto. Niente bianco trasparente diagonale (oggi lo aggiunge `drawTower` a tutte, riga finale): va tolto.
6. Neri pieni per le cavità: bocche delle canne, interni, sotto le ruote. Danno profondità senza sfumature ([Comics Kingdom](https://comicskingdom.com/trending/blog/2024/08/05/do-you-speak-comics-part-3-black-ink-white-paper)).
7. Lucidi: al massimo **una** virgola o barretta color carta `#fcf6e6`, in alto a sinistra. Nessuna sotto i 60 px.
8. Niente tratteggio sulle armi (a 43 px diventa sporco). Retino a puntini solo in grande e solo sullo sfondo della carta, mai in campo.

**Materiali**

| Materiale | Come si fa | In piccolo |
|---|---|---|
| Metallo | grigio caldo `#b9b0a0`, ombra `#857a6c`, banda chiara a bordo netto, 2-3 bulloni | niente bulloni |
| Legno | cuoio `#a8672f`, ombra `#7a4620`, 2 giunzioni tra le assi, una venatura a virgola | solo le giunzioni |
| Vetro | tinta chiarissima piatta, due barrette diagonali carta, contorno pieno | una barretta |
| Gomma, tubi | seppia quasi pieno, un filo chiaro | pieno |
| Tela, ombrellone | spicchi larghi pomodoro/carta (mai più di 5) | 3 spicchi |
| Fuoco | fiamma a 2-3 lingue: pomodoro fuori, senape dentro, carta al centro; contorno | 2 colori |
| Ghiaccio | poligoni a spigoli vivi, azzurro chiaro con una faccia più scura; non bolle tonde | un cristallo grande |
| Elettricità | saetta spezzata spessa, carta dentro, colore elettro, contorno; 2-3 punte, non filini | una saetta |
| Fumo, vapore | nuvoletta a smerli color carta con contorno | un solo sbuffo |

**Piccolo**

9. Sotto `s` circa 0,8 sparisce tutto ciò che è più piccolo di 3 unità (circa 2 px): manometri minuti, lancette, bulloni, scritte.
10. Scritte: solo se fanno la sagoma (TNT, OPEN, 777), al massimo 4 lettere alte almeno 8 unità. OFFICINA, JACKPOT, BOTTI diventano icone.
11. Movimento: una sola animazione per arma a riposo; lo sparo si vede con rinculo e lampo a stella.

## 4. Colori: elementi e rarità

### Elementi

Ogni elemento ha **colore + forma + tipo di colpo**, così si legge anche senza distinguere i colori.

| Elemento | Colore principale | Secondo | Forma ricorrente | Contrasto col paglierino / col seppia |
|---|---|---|---|---|
| Fuoco | pomodoro `#cc3018` | cuore senape | fiamma a lingue | 3,7 / 3,2 |
| Esplosione | senape `#f3a01b` | seppia pieno (miccia, bomba) | stella a punte | 1,5 / 7,9 |
| Elettro | susina `#6d4a8c` (nuovo) | saetta carta | saetta | 4,9 / 2,4 |
| Ghiaccio | acquamarina `#9fd3d6` (nuovo) | ombra `#58aaa6` | cristallo a spigoli | 1,2 / 10,2 |
| Cura | oliva `#5c8a34` (nuovo) | croce carta | croce o cuore | 2,9 / 4,1 |

- Servono tre tinte in più rispetto alla palette B, tutte smorzate. Senza, elettro e cura non si distinguono. Vanno approvate.
- Senape e acquamarina sul fondo chiaro hanno poco contrasto: contorno sempre.
- Il **petrolio** resta il colore della banda e delle strutture, non di un elemento.
- Regola pratica: circa il 60% dell'arma in colori "materiale" (legno, metallo, carta), il 30-40% nel colore d'elemento.
- Il **dischetto sotto l'arma** prende il colore d'elemento (oggi 30 colori a caso). È la modifica più utile per capire il campo.
- Icone di guida, colpi, impatti e carte (`EL[..].c`) vanno cambiati insieme, o restano due codici diversi.

### Rarità

Solo sulle carte, **mai sull'arma in campo** (lì ci sono già le stelle di livello). Cornice piatta con ombra piena al posto dei gradienti metallici, più **pallini da 1 a 5**.

| Rarità | Cornice | Segno |
|---|---|---|
| Comune | carta `#fcf6e6` | 1 pallino |
| Raro | rame `#b8682f` | 2 |
| Epico | grigio argento `#b9b6ad` | 3 |
| Mitico | senape | 4 + raggiera |
| Leggendario | pomodoro con doppio filo carta | 5 + raggiera e retino |

### Livelli in campo

Liv. 1: arma semplice. Liv. 2: un pezzo in più (seconda canna, campana, fascia). Liv. 3: pezzo grande in più e raggiera piatta senape dietro, al posto dell'alone additivo, che su fondo chiaro diventa una macchia giallina. Le stelle restano, con contorno seppia. I puntini rosa e turchese che girano vanno tolti o fatti senape.

## 5. Effetti di tiro

### Oggi

| Cosa | Dove | Com'è |
|---|---|---|
| Colpi per elemento (armi aggiunte) | `render()` | fuoco: goccia di fiamma con scia; boom: bomba con miccia e fumo; elettro: saetta; ghiaccio: rombo; cura: pallino con croce. Contorno viola |
| Colpi armi di base | `render()` | petardo rosso, razzo con colore a caso (`FW`), tappo, pacco rosso (cassaforte), goccia azzurra, gettone |
| Catena elettrica | `G.bolts` | linea tremolante viola trasparente + bianco |
| Impatti | `G.hits` (0,32 s) | anello, raggiera, schegge, stellina, cerchio verde |
| Particelle | `part`, `burst`, `firework` (max 700) | cerchi in fusione additiva, colori da coriandoli; sul fondo chiaro sbiadiscono |
| Scritte | `ftext`, `fcrit`, `drawPlate` | già quasi da fumetto (targhette storte), ma con gradiente, ombra viola, font Bungee |
| Gittata | `showR` | sfumatura radiale e tratteggio |

### A fumetto

- **Sparo:** lampo a stella a 6-8 punte irregolari (senape e carta, contorno), 2-3 fotogrammi, più rinculo dell'arma.
- **Scie:** 3 linee di movimento seppia che si assottigliano, al posto dei pallini trasparenti.
- **Proiettili:** grandi, uno per elemento, contorno seppia. Ogni arma aggiunta può avere la sua sagoma (chiodo, dardo, gettone, palla di gelato) col colore d'elemento.
- **Esplosione:** stella seghettata (pomodoro fuori, senape, carta) che scatta in grande, poi nuvolette a smerli che salgono e spariscono per scala, non per trasparenza.
- **Elettro:** saetta spezzata a tre passate (seppia, susina, carta), con pochi vertici fissi per tutta la sua durata.
- **Ghiaccio:** schegge a triangolo, brina come corona di punte. **Cura:** crocette oliva che salgono.
- **Particelle:** modo normale (`source-over`), forme piene, poche e più grosse. `firework` diventa coriandoli di carta in palette.
- **Onomatopee:** Bangers è incorporato e precaricato, ma non ho trovato punti che lo usino (le scritte usano Bungee). BUM, ZAP, FSSS, CRAC, TONF, DING: colore d'elemento, contorno seppia spesso, inclinate. Solo per colpi pesanti, critici e combinazioni: al massimo 2 insieme, una ogni 0,4 s circa. Usare il tetto già presente in `G.texts`.

## 6. Piano di lavoro

### Ordine

0. **Kit comune** (una persona sola, prima di tutti), partendo dalla prova di Armando se approvata: palette e `contorno(s)`; `FS` (riempi e contorna) con ombra; basamento d'elemento; stelle e raggiera di livello; ruota; cassa di legno; scatola di metallo; cilindro o bombola; ombrellone; treppiede; manometro; fiamma, cristallo, saetta, stella, nuvoletta. Più i colpi e gli effetti per elemento.
1. **Su ruote e carretti** (6): raz, hot, gel, cir, pia, amb.
2. **Scatole e macchine** (9): mor, din, off, slt, jbx, tel, caf, fri, gra.
3. **Tubi, bombole, treppiedi** (7): idr, est, spa, ben, gom, bzk, lsr.
4. **Forme uniche** (8): pet, spu, fio, bal, gir, bbq, tes, neo.

Dentro ogni gruppo, prima quelle che si sbloccano prima. Se serve un primo rilascio: le sei iniziali della barra (pet, raz, fio, spu, spa, hot).

**Carico:** con 3 grafici circa 10 armi a testa; con 4, 7-8. Le quattro della prova di Armando vanno sottratte dalle 30. Consiglio di non dividere gli effetti di tiro: un solo autore.

### Rischi

- **Fluidità.** Con un mazzo di 6 e al massimo 4 per tipo (2 per le cure) si arriva a circa 24 armi in campo. Oggi una fa 18-98 chiamate di riempimento o contorno. In Chromium senza schermo ho misurato circa 0,35 ms a disegno di media (livello 3): è solo indicativo. Rimedi: parte fissa in un canvas di cache per (arma, livello, skin, zoom), da rifare quando cambia lo zoom; `Path2D` in cache; niente `shadowBlur`, `clip`, filtri. Cache e niente `shadowBlur` sono anche nei consigli di [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas).
- **Leggibilità.** Il contorno spesso mangia spazio a 37 px: meno dettagli, non linee più sottili. Provare sempre sui fondi veri delle sette mappe, non solo sul paglierino. Barre della vita e stelle coprono parte delle armi vicine.
- **Skin.** `skTower` disegna tre skin (Eroi, Giungla, Spazio) a coordinate fisse e con contorno viola, uguali per tutte le armi. Vanno ridisegnate nello stesso stile e riprovate su tutte le 30, oppure i nuovi disegni devono rispettare gli ancoraggi della sezione 2.
- **Stile a metà.** Nemici, fondi e personaggi non ancora passati al nuovo stile faranno contrasto: conviene sostituire le armi tutte insieme.
- **Contenuto.** Diverse armi sono già a tema cibo (hot dog, gelati, caffè, barbecue, friggitrice, gomme): ridisegnarle senza aggiungere nuove gag di cibo. Nessun marchio su slot, jukebox, pompa di benzina e cabina.

## 7. Cosa non ho verificato

- Nessuna prova su un telefono vero: fluidità e leggibilità vengono da Chromium senza schermo.
- La leggibilità è un giudizio mio a occhio, sul livello 1 e su fondo piatto; non ho fatto test con persone, in grigio o per daltonici.
- Non ho provato le armi sui fondi di tutte le mappe, né le tre skin sulle armi, né gli effetti durante una partita (li ho descritti dal codice).
- Il difetto dei colpi di Balestra, Laser, Estintore e Gomme è dedotto dal codice.
- Misure dell'interfaccia solo a 390x844; il pacchetto (64 px), il Potenzia in dettaglio (96 px) e il duello vengono dal CSS o dal codice, non misurati a schermo.
- Non ho visto la prova di Armando.
- Le tre tinte nuove e le cornici di rarità sono proposte non provate su una tavola; i contrasti sono calcolati, l'effetto no.
- Delle fonti web ho letto solo i riassunti restituiti dalla ricerca.

## File in questa cartella

- `oggi.png`: le 30 armi, livello 1 e 3, grandi e a grandezza vera.
- `oggi-vera.png`: solo grandezza vera (densità x2), su paglierino e su grigio.
- `schermo-campo.png`, `schermo-scheda.png` e gli altri `schermo-*.png`: come appaiono oggi nel gioco (in campo ho messo tutte le armi a forza con `__td`, quindi non è una partita normale).
- `foglio.js`, `info.js`, `ui.js`, `ui2.js`: gli script usati.
