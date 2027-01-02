# Prova boss B — Giulio, Leo, Lollo (squadra G1, Grafico 6)

**File (tutti in `/tmp/claude-0/s/975676098893/scratchpad/personaggi/boss_b/`):**
`boss_b.js` (`FUM.b4`, `FUM.b5`, `FUM.b6`), `prova.html` + `prova.png` (tavola di controllo a densità 2), `rapporto.md`.
In più, gli attrezzi usati per i controlli: `foto.js` (rifà la foto), `misura.js` (costo di disegno), `respiro.js` (buchi nel respiro).
`boss_b.js` va caricato **dopo** `personaggi.js`: usa `FUMKIT` e non lo ricopia. Nessun file fuori dalla cartella è stato toccato; niente git; nel gioco non è entrato niente.

## Com'è venuto ogni personaggio

### Giulio (`b4`) — «ti chiude fuori casa»
- Cappotto lungo antracite a doppio petto (arriva quasi alle scarpe, sotto spuntano i pantaloni scuri), camicia e cravatta pomodoro, ricci scuri voluminosi a festoni, barba piena con ghigno bianco, sopracciglia cattive. Niente cappello.
- **Segno:** braccio teso di lato con un grosso anello e tre chiavi d'epoca color senape, tenute **fuori dalla sagoma del corpo**, così si staccano dallo sfondo. In campo le chiavi passano a una versione semplificata (senza foro, più aperte a ventaglio, anello più spesso).
- **Accento:** prugna smorzato (`#8a4a68`) solo sulla sciarpa: un giro al collo e un capo che pende. Scartata la sciarpa con due capi simmetrici: sembrava una stola.
- L'altra mano è in tasca (si vede la manica che entra nella patta).

### Leo (`b5`) — dai ricci «esce di tutto»
- Completo antracite chiaro (`#908076`), cravatta pomodoro, polsini bianchi, ricci castani enormi (più larghi e più alti di quelli di Giulio), pizzetto a cerchio con sorriso aperto.
- **Segno:** dai ricci spunta una chiave inglese (in alto a destra, resta anche a 44 px) e, da carta in su, una matita a sinistra. In mano la cassetta degli attrezzi; l'altro pugno è sul fianco.
- **Accento:** arancio bruciato (`#d07a2c`) solo sulla cassetta.
- È l'unico con gli **occhi aperti** (stessa sagoma dell'occhio del kit, senza palpebra pesante): fa il simpatico tra due furbi, e si distingue da Giulio anche dalla faccia.
- Pelle un tono più calda (`#e4a877` / ombra `#c4824f`), come oggi nel gioco. Per questo naso, pugno e occhio sono rifatti nel mio file con la pelle a parametro (stessi tracciati del kit).

### Lollo il Breakdancer (`b6`) — il boss finale
- Tuta antracite con **due** strisce pomodoro sulle maniche e una sui pantaloni (due e non tre, per non ricordare un marchio), polsini pomodoro, catena senape, caschetto nero con frangia dritta e riflesso, orecchino ad anello che spunta sotto i capelli, scarpe da ginnastica chiare con striscia pomodoro.
- **Posa:** braccia conserte, maniche tirate su; tatuaggi a linea sugli avambracci (due fasce, uno zigzag, un rombo, un'onda): solo geometria, nessun simbolo. Sorriso storto, un sopracciglio alzato.
- **Più imponente:** tutta la figura è disegnata in scala uniforme 1,06 (proporzioni identiche, contorno dello stesso spessore degli altri). Nessun accento in più oltre a pomodoro e senape.

## Le scelte comuni
- Stessa costruzione: punto a terra tra i piedi, testa del kit (`B.head` per Giulio e Lollo, `G.head` per Leo), stessa quota di occhi, naso e bocca; orecchie, naso, pugno, occhio, ombra a terra, gambe e scarpe presi dal kit. Contorno seppia, linee interne al 55%, colori piatti, una sola ombra a destra. Niente clip, sfumature, bagliori, immagini.
- Livelli di dettaglio come negli approvati (`D1 = s>=.58`, `D2 = s>=1.35`). A 44 px restano sagoma, colori e segno.
- Respiro leggero (busto e testa), come negli approvati.
- I ricci sono un pezzo nuovo condivisibile: `festoni()` (contorno a festoni da una lista di punti) e `archetti()` (i riccioli interni), dentro `boss_b.js`.

## Ingombro misurato (pixel, t = 0)
| | s = 1 (larg. × alt.) | s = 0,4 |
|---|---|---|
| Gigio (riferimento) | 69 × 115 | 28 × 47 |
| Giulio | 93 × 115 (61 a sinistra del centro, per le chiavi) | 39 × 47 |
| Leo | 92 × 121 (ricci e chiave inglese sporgono sopra) | 37 × 49 |
| Lollo | 72 × 113 | 28 × 46 |

## Costo di disegno a s = 0,4
Chromium senza scheda grafica (rasterizzazione software), media su 2000 disegni, mediana di 7 giri. La macchina era condivisa e i numeri ballano del 15–20% da un giro all'altro: conta il confronto con i due approvati misurati nello stesso giro.

| | densità 1 | densità 2 | chiamate al canvas a s = 0,4 |
|---|---|---|---|
| Il Ciotto (riferimento) | 0,21–0,32 ms | 0,40–0,41 ms | 119 (59 fill/stroke) |
| Gigio (riferimento) | 0,20 ms | 0,37–0,46 ms | 122 (60) |
| Giulio `b4` | 0,25–0,26 ms | 0,44–0,52 ms | 123 (57) |
| Leo `b5` | 0,25–0,27 ms | 0,42 ms | 112 (52) |
| Lollo `b6` | 0,18–0,19 ms | 0,26–0,34 ms | 111 (54) |

Giulio e Leo costano circa il 20–25% più di Gigio: il contorno spesso dei ricci a festoni (tante giunture tonde) vale da solo circa 0,03–0,05 ms. Lollo costa meno di Gigio.

## Cosa ho verificato
- Tavola fotografata a densità 2 e guardata a ogni giro; in più ritratti a s = 6,6 per facce, mani e oggetti, e una lente sui piccoli a densità 1 e a densità 2.
- Almeno tre giri di correzione a testa. Giulio: sciarpa e cravatta nascoste dalla barba e mano in tasca; chiavi impastate in piccolo; polsino. Leo: occhi e pizzetto; polsini coperti dai pugni; presa sulla cassetta. Lollo: ordine delle braccia, catena nascosta dal mento, tatuaggio che sembrava una «W»; polsini, colletto e orecchino; pieghe delle maniche.
- Un errore mio trovato guardando la foto: in un giro avevo scambiato bocca, sopracciglia e polsino tra Giulio e Leo. Corretto e ricontrollato.
- Le tre grandezze su carta, paglierino `#ecd7a6`, petrolio `#0f7378`, grigio asfalto `#8a8577`, accanto al Ciotto con bandana e a Gigio.
- Respiro a t = 0, massimo, minimo e tre fasi intermedie, a s = 3 su fondo magenta: nessun buco nuovo tra i pezzi (conteggio automatico dei pixel di fondo chiusi dentro la figura, stabile, più controllo a occhio).
- Nessun errore in console durante le foto. Ogni funzione lavora dentro `save`/`restore` (letto nel codice, non provato con un test).

## Cosa NON ho verificato
- **Non è montato nel gioco:** mai visti sul campo vero, con sfondi, effetti, camminata (`wob`) e attacchi. C'è solo la posa ferma con respiro.
- **Nessun telefono vero:** solo Chromium da tavolo senza scheda grafica; niente Safari/iPhone, niente misura dei fotogrammi su un dispositivo.
- **Chiavi di Giulio a densità 1:** a 44 px su schermi vecchi si leggono come «grappolo dorato che pende dalla mano», non come tre chiavi distinte. A densità 2 si leggono bene.
- **Confronto con gli altri 11 personaggi:** ho confrontato solo con il Ciotto e Gigio. Non ho visto i lavori degli altri grafici: non so se due sagome si somigliano. Da guardare insieme: Giulio e Leo tra loro (tutti e due ricci, barba, grigio: li separano colore e taglia dei capelli, cappotto lungo, oggetti, occhi) e i capelli scuri di Giulio contro altri personaggi scuri.
- **Originalità e limiti di contenuto:** disegnati da zero e senza marchi, ma senza un confronto sistematico con personaggi esistenti. Serve un occhio umano su tre punti: la pelle più calda di Leo insieme ai ricci enormi (se non convince, basta mettere `PELB`/`PELB2` uguali a `PELLE`/`PELLE2`); i tatuaggi geometrici di Lollo; la tuta a strisce.
- **Altezze:** Leo supera i 110 px (121 con ricci e chiave inglese); Lollo è in scala 1,06 per scelta. Se nel gioco c'è un limite rigido di altezza, vanno rivisti.
- **Accento di Lollo:** l'incarico non ne chiedeva uno e non l'ho aggiunto. Da confermare.
- **Colori nuovi:** prugna, arancio bruciato, antracite chiaro, i due castani e il nero dei capelli li ho scelti a occhio sulla tavola; non sono stati provati su tutti gli sfondi del gioco né per chi distingue male i colori.
- Le scritte della tavola usano Inter, non i caratteri del gioco.
