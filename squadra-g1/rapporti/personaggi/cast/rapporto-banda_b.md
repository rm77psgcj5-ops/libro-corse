# Prova personaggi a fumetto — banda B: Dita d'Oro, Il Freccia, Miccia (squadra G1, Grafico 4)

**File (tutti in `/tmp/claude-0/s/975676098893/scratchpad/personaggi/banda_b/`):**
`banda_b.js` (le tre funzioni `FUM.cas`, `FUM.aut`, `FUM.art`), `prova.html` + `prova.png` (la tavolina, densità 2), `rapporto.md` (questo).
Attrezzi: `shot.js` (fotografa), `misura.html` + `misura.js` (costo), cartella `lavoro/` (foto intermedie dei giri di correzione).
È una prova su tavola: nel gioco non è entrato niente, `/home/user/libro-corse` non è stato toccato, niente git.

## Com'è venuto ognuno

### Dita d'Oro (`cas`) — la scassinatrice
- Resta lei: caschetto rosso-arancio, basco, occhiali tondi, tutta scura, chiave dorata.
- Basco, dolcevita e pantaloni in cuoio/seppia (`CUOIO`, non nero pieno); collo alto a coste più chiaro sotto il mento.
- Petrolio: **tracolla porta-attrezzi** di traverso sul petto + **cintura** con fibbia senape e **borsello** da cui spuntano tre grimaldelli; scarpe morbide petrolio. In piccolo tracolla, cintura e borsello fanno una «Z» petrolio sul corpo scuro.
- Senape: **guanti lunghi** (pugno + polsino alto) e **chiave grossa** tenuta per l'anello nella mano alzata. In campo i pugni sono ingranditi del 20% apposta: a 44 px si vedono due macchie gialle, una bassa a sinistra e una alta a destra con la chiave.
- Faccia: mezzo sorriso storto, occhi che guardano di lato verso la chiave, un sopracciglio più alto. Stessa testa, stessa quota di occhi, naso e bocca del Ciotto; nessuna sessualizzazione (stessa corporatura, solo un po' più stretta di spalle).
- **Scelta fatta: niente foulard al collo.** Basco + foulard insieme tiravano verso il «ladro francese» da cartolina; ho usato l'altra strada che la scheda permetteva (cintura porta-attrezzi) e ho aggiunto la tracolla per avere più petrolio.

### Il Freccia (`aut`) — l'autista della fuga
- Resta lui: anziano, pelato, baffoni grigi, occhialoni sulla fronte, sciarpa, volante.
- Giubbotto da pilota petrolio con **banda senape** orizzontale su petto e maniche, colletto petrolio chiaro, bordo e polsini a coste; calzoni marroni (`STIV`) e stivali scuri, così non ripete i jeans del Ciotto.
- Sciarpa chiara con due righe petrolio, coda al vento verso sinistra (sporge dalla sagoma: è il suo segno insieme al volante).
- Occhialoni di cuoio con vetro petrolio chiaro, ciuffetti grigi sopra le orecchie, sopracciglia grigie folte, sorriso sotto i baffi.
- Guanti da guida marroni; volante (corona legno, razze chiare, mozzo senape) nella mano destra, braccio teso in fuori.

### Miccia (`art`) — l'artificiere
- Resta lui: pelle scura, cresta, barba, gran sorriso, bomba tonda con la miccia accesa.
- **Gilet senape** con quattro tasche (da una spunta un rotolo di miccia) sopra **maglia petrolio** a maniche corte; calzoni scuri con tasconi, scarponi con fascia senape.
- Pelle: coppia nuova piatta e calda `BRUNA #a96b40` / ombra `#854e2c`. Barba e cresta in castano scurissimo con riflessi.
- Bomba: palla scura con riflesso piatto, tappo, miccia chiara e **scintilla senape** a stella; tenuta nel pugno destro alzato. Pugno sinistro sul fianco (come il Ciotto).
- **Scelte di contenuto:** tolti gli orecchini d'oro e la cartucciera di candelotti di oggi (cresta + barba + oro ricordavano troppo un personaggio televisivo noto); occhi a mandorla con palpebra come gli altri, non tondi e sbarrati; sorriso fatto come quello del Ciotto (solo denti, niente labbra marcate).

## Regole seguite
- Solo canvas 2D, Path2D in cache tramite `FUMKIT.P/F/S/FS/FSH/dot/mirror`; niente immagini, sfumature, shadowBlur, filtri, clip. Contorno `FUMKIT.INK` con `FUMKIT.contorno(s)`, linee interne al 55%, una sola tinta d'ombra a destra.
- Stessa costruzione: punto a terra tra i piedi, testa `B.head` (±19,5), occhi a −75, naso a −70, bocca a −63. Dal kit: `B.boot`, `B.legR`, `B.jack` (per il gilet), `B.arm`, `B.belt`, `G.shoe`, `G.armR`, `naso`, `orecchie`, `ombraTerra`.
- **Pezzi ricopiati nel mio file** (`pugnoC`, `orecchieC`, `nasoC`): sono gli stessi tracciati del kit, ma nel kit pelle e guanto hanno il colore fisso; servivano in senape (guanti), cuoio (guanti da guida) e pelle scura. Se si unifica, basta aggiungere il colore come parametro a `FUMKIT.pugno/orecchie/naso`.
- Tinte aggiunte (nel mio file): rame del caschetto `#d9622b/#a8441c/#ef8f52`, grigio dei baffi `#d6ccb6/#a9997f`, pelle scura `#a96b40/#854e2c`, tre ombre/riflessi (`#4c2f1c`, `#432a1b`, `#f9c664`).
- Dettaglio: `D1 = s>=.58`, `D2 = s>=1.35` come nei due approvati. Respiro solo su busto e testa.

## Misure
- **Altezza a s = 1:** Dita d'Oro 114 px (col basco), Il Freccia 101 px (è pelato), Miccia 119 px (la cresta sporge sopra come un cappello alto).
- **Larghezza a s = 1** (dal punto a terra): Dita d'Oro −29 … +57, Il Freccia −51 … +65, Miccia −42 … +66. Sono più larghi del Ciotto (circa ±40) dal lato dell'oggetto: da tenere presente per caselle e carte.
- **Costo di disegno a s = 0,4** (Chromium senza scheda grafica, tela a densità 1, media su 2000 disegni, mediana di 7 passate, sette lanci):
  - Dita d'Oro **0,17–0,22 ms** (51 chiamate fill/stroke)
  - Il Freccia **0,22–0,25 ms** (61 chiamate)
  - Miccia **0,18–0,24 ms** (59 chiamate)
  - per confronto, stessa macchina e stessi lanci: Il Ciotto 0,19–0,28 ms (59), Gigio 0,19–0,23 ms (60).
  La macchina era condivisa con altri lavori: i numeri ballano di ±20% da un lancio all'altro. Prima dell'alleggerimento in piccolo Il Freccia era a 68 chiamate e circa 0,31 ms.
- A s = 0,64: circa 0,45 / 0,51 / 0,63 ms (96 / 121 / 124 chiamate). A s = 2,3: circa 0,75 / 0,92 / 1,03 ms (101 / 124 / 134), misurato una sola volta e prima degli ultimi ritocchi.

## Giri di correzione (foto in `lavoro/`)
- **Dita d'Oro, 4 giri:** (1) basco troppo grosso, frangia spigolosa, palpebre pesanti, anello della chiave nascosto dal pugno, grimaldelli invisibili sul scuro; (2) guanti troppo piccoli a 44 px → polsini lunghi senape e pugni più grandi in campo; (3) frangia alzata per far vedere le sopracciglia, sguardo di lato; (4) tolto un trattino della tracolla che spuntava da sotto il collo.
- **Il Freccia, 4 giri:** (1) le zampe di gallina sembravano baffi di gatto (tolte), ciuffi che sembravano seconde orecchie (rifatti sopra le orecchie), banda della manica con un buco; (2) la coda della sciarpa si fondeva col baffo → coda abbassata, baffi più corti e più grigi; (3) ciuffi più piccoli, meno pezzi in campo; (4) sopracciglia meno arrabbiate.
- **Miccia, 3 giri:** (1) occhi tondi sbarrati rifatti a mandorla, tolta un'ombra sul lato sbagliato della testa; (2) meno pezzi in campo (patte basse, contorno barba, ombra del braccio); (3) tasconi abbassati perché finivano sotto il pugno, rotolo di miccia che era nascosto dal gilet ora si vede.
- Controllati: le tre grandezze su carta, paglierino, petrolio e grigio asfalto; 44 px anche a densità 1; le soglie s = 0,57 e s = 1,34; respiro a t fermo, massimo e minimo (nessun buco tra i pezzi, guardato a s = 4,2 e s = 1); nessun errore in pagina; lo stato della tela (tratteggio, trasformazione) torna com'era dopo ogni disegno.

## Cosa NON ho verificato
- **Non è montato nel gioco.** Non li ho visti sul campo vero, con sfondi, effetti, animazioni e accanto alle torri. Le pose di lancio/attacco e la camminata non esistono: c'è solo la posa ferma col respiro.
- **Gli altri 11 personaggi nuovi non li ho visti.** Ho confrontato solo con il Ciotto e Gigio: non so se le mie sagome si confondono con quelle di Picchio, meccanica, mago o dei boss fatti dagli altri grafici (per esempio un altro con occhialoni, o con un altro gilet senape). Anche le tinte nuove (rame, grigio, pelle scura) possono non coincidere con quelle scelte dagli altri: vanno unificate.
- **Nessun telefono vero:** solo Chromium da tavolo senza scheda grafica. Niente Safari/iPhone, niente misura dei fotogrammi su un telefono. I tempi sono indicativi e rumorosi.
- **Originalità:** disegnati da zero, ma senza confronto sistematico con personaggi esistenti. Il vecchio pilota coi baffoni e la ladra col basco sono tipi molto usati; Miccia con cresta e barba resta un tipo riconoscibile anche senza oro. Serve un occhio umano.
- **Basco:** l'ho tenuto perché è suo e la scheda lo chiede; senza foulard né righe non mi pare una caricatura nazionale, ma è un giudizio mio, non verificato con nessuno.
- **A 44 px e densità 1** le facce si impastano (gli occhiali di Dita d'Oro diventano una macchia grigia): regge la sagoma, non l'espressione. Su fondo petrolio le maniche di Miccia, il giubbotto del Freccia e la tracolla si perdono nel fondo: restano contorno e senape.
- **Daltonismo e contrasto** non misurati con strumenti.
- La scala `s` è quella della prova (s = 1 ≈ 110 px), non quella di `drawMember` del gioco; i nomi dei colori aggiunti e la copia di pugno/orecchie/naso vanno riallineati al kit quando si uniscono i file.
- Le scritte della tavola usano Inter/carattere di sistema, non i caratteri del gioco.
