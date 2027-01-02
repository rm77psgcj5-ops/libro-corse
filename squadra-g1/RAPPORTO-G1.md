# RAPPORTO G1 — supervisione (Il Colpo: America, copia congelata)

Copia esaminata: `/tmp/claude-0/s/975676098893/scratchpad/g1/index.html` (non modificata).
Mie prove: `/tmp/claude-0/s/975676098893/scratchpad/g1/sup/` (script `v1.js`, `v2.js`; screenshot `n360_tut6.png`, `n430_tut6.png`, `d430_shop.png`, `d430_x4.png`, `d430_finale_cap7.png`, `pack_r2_360.png`, `pack_r2_430.png`, `d360_rAll.png`, `d430_menu.png`). Questo rapporto è anche in `/tmp/claude-0/s/975676098893/scratchpad/g1/sup/rapporto.md`.
Metodo: Playwright, una pagina alla volta, 430x880 e 360x740, demo e normale. Errori JavaScript nelle mie sessioni: 0.

## (a) La squadra

| Ruolo | Cartella | Prove presenti | Giudizio | Motivo |
|---|---|---|---|---|
| test1 Collaudatore menu | test1 | 183 png, 7 script, registri | **completo** | Percorsi giocati davvero, misure ripetibili. 5 suoi punti riprovati da me: tutti confermati. Mancano demo a 430, finale cap. 7, "Ricomincia la missione". Ha sforato il tempo. |
| test2 Collaudatore partita | test2 | 157 png, 15 script, log | **completo** | 21 missioni, 8 mosse, 3 duelli con stanza finta. Il punto "Riprova" della sfida del giorno è confermato dal codice (r.3012). Non provati: trascinamento, sfida in arrivo durante una missione, stanza vera. Ha sforato il tempo. |
| din1 Economia | din1 | 2 png, 3 script, out.json | **completo** | Formule citate per riga e controllate da me a campione (r.2894 prezzo Negozio uguale per rarità; r.2809-2814 nessun filtro sulle carte al massimo). La campagna è simulata a mano con il vero `rollCard`, non giocata; cap. 7 stimato con i dati del cap. 6. |
| din2 Gioco e strategia | din2 | 18 png, 5 script, el.json (236 partite) | **parziale** | Tabella armi solida ma ricavata dai grezzi altrui. Prova da principiante ferma al passo 10 di 13; tutorial 2 solo letto. Nella cartella ci sono file di un giro precedente (`nov.*`). Miccia e duello non controllati. |
| graf1 Grafico menu | graf1 | 93 png, 2 script, audit json | **parziale** | Revisione ampia a 430 in demo. A 360 cattura interrotta; stati "bloccato" e partita da zero non visti; `ovEnd` fotografato con testo finto. Il file rapporto.md nella sua cartella è superato dal messaggio (lo dice lui). |
| graf2 Grafico partita | graf2 | 45 png, 6 script | **parziale, con 2 errori** | Sbagliato il punto "emoji sulla tela" e sbagliato "il flashback non è in bianco e nero" (vedi sotto). 5 mosse finali su 8 viste solo in miniatura, sconfitta non catturata, scene con soldi/vite forzati. Il resto (etichette impilate, cornice x4, Albero Tesla) regge. |
| ric1 Ricerca giochi | ric1 | solo rapporto.md | **parziale** | Nessuna pagina aperta (WebFetch bloccato): 12 idee appoggiate solo a riassunti di ricerca. Le verifiche "da noi" sono letture di codice, corrette dove le ho controllate. Lo dichiara apertamente. |
| ric2 Ricerca resa/comandi | ric2 | 6 png, 3 script | **parziale** | Stesso limite sulle fonti. Le misure sul gioco sono sue e ripetibili (HUD 30 px confermato da me). Fluidità non misurata. |

## Riprove mie (compito 2)

| # | Problema | Segnalato da | Esito | Prova |
|---|---|---|---|---|
| 1 | Tutorial 2 passo 6/7: il riquadro copre Mossa finale e Puzza | test1 | **confermato, ed è peggio** | 430: riquadro y659-794, tasto y698-774, il tocco non fa nulla. 360: il tocco sul tasto finisce su "Salta il tutorial" e chiude il tutorial (`G.tut` passa a null). `n360_tut6.png` |
| 2 | Premi: "Continua" a tratti non risponde | test1 | **confermato** | Pacchetto dorato (r2): 2 tocchi reali su 8 a vuoto (uno a 430, uno a 360); da 3 a 14 punti su 50 del tasto coperti da `#packB`. Con r1 0 su 15. |
| 3 | Premi: scorrimento laterale | test1 | **confermato** | `#ovPack` scrollWidth 634-666 su 360/430 a cassaforte chiusa, fino a 934 da aperta; anche verticale 1082 su 880. In `pack_r2_360.png` i raggi finiscono in basso a destra, fuori posto. |
| 4 | Menu visibile dietro le schermate | test1, graf1 | **confermato** | `d430_shop.png`: dietro il Negozio si leggono "AMERICA", "RIGIOCA", i gettoni. Fondo calcolato rgba(...,0.93/0.96), `ovStart` resta acceso. |
| 5 | Conferma "Ricomincia tutto" tagliata | test1 | **confermato, anche a 430** | Tasto largo 610 px (x12-622) a 360 e a 430. |
| 6 | "Sfida del giorno" tagliata | test1, graf1, ric2 | **confermato a 360 e 430** | clientHeight 36, scrollHeight 43. |
| 7 | Cornice di fiamme a x4 copre il campo | graf2 | **confermato** | `d430_x4.png`: colonne 0 e 8, barre vita e ingresso nemici sotto le fiamme. |
| 8 | Emoji standard sulla tela | graf2 | **NON confermato (errore di graf2)** | `fillText` è sostituito a r.518-523: le emoji diventano le icone disegnate di `ICN` (che contiene ⛽ e 💵). In `d430_finale_cap7.png` la pompa è l'icona vettoriale. Caratteri nel codice fuori da `ICN`: solo ▶ (9 volte), ⓘ, ∞. |
| 9 | Flashback non in bianco e nero | graf2 | **NON confermato (errore di graf2)** | `#cv.bn{filter:grayscale(1)...}` a r.284, attivato a r.1523 per L>0. Misurato: cap. 2 e 4 hanno classe `bn` ed etichetta, cap. 1 no. Ha ragione test2: manca solo al capitolo 1. |
| 10 | Albero Tesla = albero di Natale | graf1, graf2, test1 | **confermato** | `d430_shop.png`, `d430_x4.png`; commento a r.2463. |
| 11 | Sagoma bianca nella mossa finale | test2, graf2 | **confermato** | `d430_finale_cap7.png`: rettangolo bianco arrotondato senza dettagli al centro. |
| 12 | "Riprova" toglie la sfida del giorno | test2 | **confermato dal codice** | r.3012: `startLevel(G.level,G.mis,G.endless)` senza il quarto parametro. Non rigiocato. |
| 13 | Ricarica a metà ondata | test1, test2 | **confermato dal codice** | `saveRun()` compare solo a r.1782 (fine ondata). Non rigiocato. |
| 14 | Barra in alto che sfora | graf2 | **non verificabile con i miei dati** | Io l'ho vista sforare di 24 px ma con soldi forzati a 100.000; con valori normali non l'ho rimisurata. |

Fonti delle ricerche: 39 URL, domini tutti reali e plausibili per l'argomento. **Nessuno è stato aperto** da ric1 o ric2 (WebFetch bloccato, dichiarato): valgono come piste, non come prove. Da ricontrollare per primi, perché non verificabili nemmeno a occhio: `jmir.org/2026/1/e85823`, `smashingmagazine.com/2026/02/designing-streak-system-ux-psychology/`, `vaporlens.app/app/4754260/...`, `gamebrain.co/game/tower-defense-towerlands-td`, i due post itch.io (ric1 non sa quale frase sta in quale) e l'articolo Medium (attribuzione incerta). Neanch'io li ho aperti.

## Incroci (compito 3)

**Contraddizioni**
- Flashback: graf2 "nessun filtro nel codice" contro test2 "filtro in 6 capitoli su 7". Ha ragione test2; graf2 ha guardato solo il capitolo 1.
- Emoji sulla tela: graf2 le dà per violazione, test2 non ne trova. Ha ragione test2.
- Tutorial 1: test1 e din2 contano 13 passi, ric1 ne conta 19. Non risolto da me.
- Tasto mossa a 360: test2 41x60, ric2 42x62, io 41x59. Stessa cosa, arrotondamenti.
- Rarità: din2 dice che le leggendarie rendono 1,36 in media, ma il Laser (leggendario) è a 0,65. Non è una contraddizione: la media nasconde il caso peggiore.

**Doppioni** (contati una volta sola nell'elenco)
- Serie giornaliera: test1, din1, din2, ric2.
- Residui natalizi: test1, graf1, graf2, ric2.
- Doppio "Picciotto": test1, din2, graf1, graf2.
- Stereotipi: test1, test2, graf1.
- Sfida del giorno tagliata: test1, graf1, ric2. Menu in trasparenza: test1, graf1, din2.
- Tasti sotto 44 px e testi sotto 12 px: test1, graf1, ric2. Nomi tagliati in Collezione: test1, graf1.
- Sagoma bianca del Montante: test2, graf2. Duello vinto trattato da sconfitta: test2, din1.

**Cose che si spiegano a vicenda**
- din2 non è riuscito a finire il tutorial 1 con lo script; test1 ha trovato che nel tutorial 2 il riquadro copre i tasti. Possibile stessa famiglia di difetto (ipotesi: non ho riprovato il passo 10 del tutorial 1).
- din1 (premio x4 = 8.050 monete, più di tutta la campagna) + graf2 (cornice di fiamme a x4) + test2 (a x4 il disegno costa 15 volte la logica): la velocità più premiata è la meno leggibile e la più pesante.
- din1 (carte = vero blocco, Negozio con prezzo unico) + din2 (7-5 dipende dal livello carte: 43% a liv. 1, 96% a liv. 3) + ric1 idea 12: l'ultima missione è un muro di carte che si aggira solo scoprendo il Negozio.
- din2 (Estintore/Idrante mandano le partite in stallo) + din2 (sopravvivenza senza fine): in `prove/armi` io conto oggi 199 partite su 3.600 finite a tempo scaduto; la causa non l'ho isolata.
- ric1 (dato `G.dm` già registrato e mai mostrato) + din2 (57 coppie di armi dominate): il riepilogo danni a fine missione renderebbe visibile lo squilibrio al giocatore.

## (b) Elenco unico delle cose da fare

Stato: **C** = confermato da me; **Cc** = confermato da me sul codice, non giocato; **S** = verificato solo dallo specialista; **I** = ipotesi.

| # | Cosa | Perché | Dove | Sforzo | Chi | Stato |
|---|---|---|---|---|---|---|
| 1 | Tutorial 2: spostare il riquadro in alto quando evidenzia `#finale` o `#heroB` | Il giocatore nuovo non può premere il tasto richiesto; a 360 il tocco chiude il tutorial | `tutTick` r.1559 | piccolo | test1 | C |
| 2 | Premi: `.gift::before` e `.gift.done` con `pointer-events:none`; `#ovPack{overflow-x:hidden}` | "Continua" a vuoto 1 volta su 4 nei pacchetti dorati; schermata che scorre di lato | r.243-246 | piccolo | test1 | C |
| 3 | Duello: ondate automatiche forzate, pausa spenta, vincitore deciso sull'ondata | Chi non avvia le ondate non può perdere | r.3055-3070 | medio | test2 | S (fermo 10 s visto; esito finale ipotesi) |
| 4 | Duello: ramo proprio in `showEnd` (testo, suono, premio, "Rivincita"); messaggio "si è ritirato"; conferma all'abbandono | Il vincitore riceve record e premio da sconfitta; chi abbandona non vede nulla | r.2729-2736, r.3070, r.3086 | medio | test2, din1 | Cc |
| 5 | Salvare la partita anche a inizio ondata, al piazzamento e su `visibilitychange`; salvare le vite perse | Una telefonata a metà ondata fa perdere tutto; ricaricando si riprendono le vite | `saveRun` r.1763, unica chiamata r.1782 | piccolo | test1, test2 | Cc |
| 6 | Togliere i residui natalizi: Albero Tesla → bobina; "Regali persi/rimasti" → "Vite"; neve e aurora dalle scene storia; abeti innevati | Regola "niente Natale" | r.2463, r.2266, r.2936, `artBg` r.2161-2166 | medio | graf1, graf2, test1 | C (albero, testo); S (scene) |
| 7 | Scagnozzi: via barba bianca e cappello a punta, figure umane come gli altri; rinominare uno dei due "Picciotto" | 7 nemici su 12 sono gnomi natalizi e fuori stile; due nemici con lo stesso nome e debolezze opposte | `drawGnome`, r.1441, r.1460 | grande | graf1, graf2, din2 | C a vista (gnomi in `d430_x4.png`); S il resto |
| 8 | Decidere con i committenti i soprannomi di provenienza ("il Siciliano", "il Brasiliano", "da Pescara"...) e i testi su pasta/coppola | Regola "niente stereotipi" | r.2191 e storie cap. 1 | piccolo | test1, test2, graf1 | S |
| 9 | Bonus giornaliero senza serie: importo fisso, via "di fila" e il premio del 7° giorno | Regola "niente meccaniche da dipendenza": saltare un giorno riporta da 250 a 50 | r.2907-2910 | piccolo | test1, din1, din2, ric2 | Cc |
| 10 | Fondo opaco per le schermate di menu | Il menu si legge dietro Negozio, Mazzo, Skin, Malloppo, Online | `.ov` r.89 | piccolo | test1, graf1 | C |
| 11 | Riequilibrio armi (Circo, Dinamite, Fionda troppo forti; Idrante, Estintore, Gomme, Neon, Laser troppo deboli) e blocco del respingimento ripetuto | Resa da 0,25 a 2,52; il mazzo delle prime sei armi vince tutto; partite in stallo | TT r.1423-1432, WX | medio | din2 | S (dati altrui); numeri proposti da rimisurare |
| 12 | Negozio e potenziamenti con prezzo per rarità; rarità visibile nel Negozio; "Comprale al Negozio" accanto a "Servono altre N carte" | 12.000 monete ferme a fine campagna; una leggendaria costa come una comune; senza Negozio servono circa 15.000 ripetizioni | r.2894, r.1437 | medio | din1 | Cc (prezzo unico); S (simulazioni) |
| 13 | Carte di armi/eroe già al massimo: escluderle o convertirle in monete, in tutti e 5 i punti di premio | Dal livello massimo dell'eroe un quinto dei tiri non vale niente | r.2809-2814, r.1775-1777, r.2909 | piccolo | din1 | Cc |
| 14 | Sfida del giorno: "Riprova" deve passare `G.daily` | Chi riprova vince senza premio | r.3012 | piccolo | test2 | Cc |
| 15 | Cornice di fiamme a x4: ridurla a 22-26 unità o spostarla sul tasto | Copre due colonne di torrette e l'ingresso dei nemici | `fireFrame` r.2620, r.2685 | piccolo | graf2 | C |
| 16 | Etichette di danno: una per tipo ogni 0,6 s, numeri sommati per nemico, un totale nella mossa finale | Nel punto dove si spara non si vedono più nemici né barre | `drawBadge` r.2561, r.2676 | medio | graf2 | S |
| 17 | Testi tagliati: conferma "Ricomincia tutto" (610 px), "Sfida del giorno", nomi in Collezione, nomi carte in partita a 360 | Scritte mozzate, la conferma distruttiva non si legge | r.3010, `#dailyCh` r.374, `.fn`, `.tb .nm` r.68 | piccolo | test1, graf1, ric2, test2 | C (primi due); S (altri) |
| 18 | Tasti ad almeno 44 px e staccati: barra in alto (oggi alti 30), Vendi/Potenzia (39, a 6 px), interruttori, schede Guida | Tocchi sbagliati; Vendi è senza conferma accanto a Potenzia | `#hud`, r.2798, `.hb`, `.tog`, `.upx` | medio | ric2, test1, graf1 | C (HUD 30 px); S (resto) |
| 19 | Testi ad almeno 11-12 px (oggi fino a 7,1-7,5 px) | Illeggibili su telefono, zoom bloccato a r.7 | `.upc.dk.in b`, `.rr`, etichette eroe | piccolo | graf1, ric2, test1 | S |
| 20 | Premio di ripetizione legato al capitolo; tetto al premio velocità e testo corretto | La 1-3 rende più della 7-5 per minuto; x4 vale più di tutta la campagna e il messaggio dice +120 invece di 230 | r.1774-1781, `SPR`, r.2986 | piccolo | din1 | S |
| 21 | Fluidità a x4: tetto alle particelle, meno scintille e testi; non disegnare la partita sotto il menu | A x4 in sopravvivenza il disegno pesa 90 ms su 100 | render r.3024-3036, particelle | medio | test2, ric2 | S (solo su macchina di prova, non su telefono) |
| 22 | Elemento consigliato: non mostrarlo in 1-1; correggere 7-5 dove il Ghiaccio consigliato perde sempre | Il giocatore non ha l'arma consigliata; chi segue il consiglio perde | r.1517, r.1455-1470 | piccolo/medio | din2 | S |
| 23 | Testi sbagliati: tutorial "fino a x8" (è x4), "menu → Carte" (si chiama "Potenzia le armi"), "FORTEZZA INVASA... festa", avviso reset incompleto, testo Online che cita Claude | Istruzioni false o fuori tema | r.1540, r.1551, r.2731, r.3010 | piccolo | test1, test2, graf1 | Cc (x8, Carte, Fortezza) |
| 24 | Mosse finali: disegnare il braccio del Montante (oggi rettangolo bianco), petali più grandi, meno fuochi generici; non sovrapporre la fascia dell'ondata | Sembra un segnaposto | `finale` r.1794, disegno `G.ha` | medio | test2, graf2 | C (rettangolo) |
| 25 | Una sola carta-arma in tutto il gioco (Negozio compreso) e barra superiore fissa Indietro · titolo · monete | Tre stili per la stessa arma; "Indietro" copre le carte scorrendo | `openShop` r.2892, `.ov` | medio | graf1 | C a vista per il Negozio (colori diversi, nessuna rarità); S il resto |
| 26 | Ritratti nitidi e miniatura capitolo non deformata | Canvas 128 px mostrati a 106 su schermi 2x-3x; miniatura allungata del 38% | `drawMember`, `mapThumb` | piccolo | graf1 | S |
| 27 | Puzza diversa per personaggio; nel cap. 7 far pesare il personaggio scelto | La Puzza è identica per tutti; nel capitolo finale la scelta non conta | r.1787-1791, `team()` r.1381 | medio | din2 | Cc (Puzza senza rami per classe) |
| 28 | Abilità delle armi a liv. 2 e 4, una leggendaria prima; chiusura della sopravvivenza oltre l'ondata 20 | Il giocatore medio finisce con 3,5 armi a liv. 3; le leggendarie arrivano a gioco quasi finito; la sopravvivenza non finisce | r.1333, `UNLOCK`, `hpMult` r.1503 | medio | din1, din2 | S |
| 29 | Opzione "Effetti schermo" e rispetto di `prefers-reduced-motion` sulla tela; vibrazione slegata dall'audio e nascosta dove non esiste | Scuotimento senza interruttore; su iPhone il tasto Vibrazione non fa nulla | r.2633, r.547, r.48 | piccolo | ric2 | S |
| 30 | Pulizia: "▶" fuori dalla tabella icone, schermata Progressi irraggiungibile, `P.bank`, `HEROES.mamma`, cap. 1 senza filtro flashback, "Vite 20" nel menu contro 26 in partita | Residui; "▶" può apparire come emoji su alcuni telefoni (ipotesi) | r.505, `openProg`, r.1438, r.1523 | piccolo | test1, graf1, din1, test2 | C (▶ unico simbolo fuori tabella; flashback cap. 1); S (resto) |

Da NON fare: la correzione "emoji sulla tela" proposta da graf2 (il problema non esiste).

## (c) Le 5 idee migliori dalle ricerche

Tutte le fonti sono state viste dai ricercatori solo nel riassunto del motore di ricerca, non aperte.

1. **Riepilogo "chi ha fatto il danno" a fine missione** (ric1). Il dato `G.dm` esiste già (r.1745). Sforzo piccolo. Fonte: gamedeveloper.com/design/optimizing-tower-defense-for-focus-and-thinking---defender-s-quest
2. **Anteprima della prossima ondata con avviso boss** (ric1). `makeWave` è calcolabile in anticipo; dà senso alla scelta dell'elemento. Sforzo piccolo/medio. Fonti: stesso articolo; westicles.itch.io/crownfall
3. **Tutorial "prima fai, poi leggi"** (ric1): primo passo un'azione, un concetto per volta, pannelli corti. Si somma alla voce 1 dell'elenco. Fonte: gamedeveloper.com/design/gdc-2012-10-tutorial-tips-from-i-plants-vs-zombies-i-creator-george-fan
4. **Tasto "Ondata" grande in basso, vicino al mazzo** (ric2): oggi è 51x30 in alto, il pollice lavora in basso. Fonte: smashingmagazine.com/2016/09/the-thumb-zone-designing-for-mobile-users ; misure minime da developer.apple.com/design/tips
5. **Stemma dell'elemento su ogni carta del mazzo e sui nemici** (ric2): oggi l'elemento si riconosce solo dal colore di fondo. L'icona esiste già in `EL.i`. Fonte: learn.microsoft.com/en-gb/gaming/accessibility/xbox-accessibility-guidelines/103

Subito dopo: duello con stesso seme, "Rivincita" e bilancio a due (ric2, senza fonte solida, si lega alle voci 3-4); una sfida a restrizione per missione già vinta (ric1).

## (d) Cosa non è stato controllato da nessuno

- **Telefono vero**: tutto è stato fatto in Chromium senza scheda grafica. Fluidità reale, resa dei font, "▶" come emoji, gesti a due dita, vibrazione, audio.
- **Duello con la stanza vera** e con due telefoni: latenze, uscita dell'avversario, sfida ricevuta durante una missione (dal codice r.3058 accettare cancella la partita in corso: non provato), pausa in duello, vittoria di chi resta fermo giocata fino in fondo.
- **Finale del capitolo 7 fino ai titoli di coda**, "Ricomincia la missione", "Ricomincia tutto" in demo.
- **Tutorial 1 giocato per intero** (din2 fermo al passo 10, test2 l'ha disattivato, test1 l'ha finito ma il conteggio dei passi non torna con ric1).
- **Partita da zero a 360x740** e demo a 430 in modo sistematico; stati "bloccato" di carte, capitoli, skin.
- **Schermata di sconfitta a vista**; 5 mosse finali su 8 a grandezza piena; proiettili delle 30 armi uno per uno; mosse dei boss; velocità x2 e x3; mappa di Miami a grandezza piena.
- **Equilibrio del capitolo 7** nei conti economici (stimato col cap. 6); causa delle partite in stallo; resa delle combinazioni tra elementi; Miccia; Gomme in squadra.
- **Contrasto colori e daltonismo**; trascinamento delle carte sulla mappa; pacchetto da 6 carte (non si sa se esiste in gioco).
- **Fonti delle ricerche**: nessuna pagina aperta, da nessuno.
- **Non riprovati da me** (restano sulla parola dello specialista): tutte le voci marcate S, in particolare etichette impilate, ritratti sfocati, numeri di economia e di equilibrio. Non esiste un VERDETTO.md dell'altra squadra.
