# Prova banda A — Il Brasiliano, Jessica, Il Mago (squadra G1, Sboccolina)

È una prova su tavola: nel gioco non è entrato niente. Non ho toccato `/home/user/libro-corse`, non ho usato git, non ho modificato niente fuori da questa cartella.

**File:** `banda_a.js` (`FUM.pic`, `FUM.mec`, `FUM.tat`), `prova.html` + `prova.png` (tavolina, densità 2). Attrezzi di controllo: `foto.js`, `misura.js`, `buchi.js`, `ingombro.js`.
`banda_a.js` va caricato dopo `personaggi.js`: usa il kit `FUMKIT`.

## Com'è venuto ogni personaggio

**Il Brasiliano (`pic`)**
- Guardia alta: due guantoni senape grandi ai lati del viso, con polsino chiaro. A 44 px sono la prima cosa che si vede.
- Canotta petrolio, cintura da campione, pantaloncini da ring chiari con fascia e bande petrolio, scarponcini scuri con bordo senape.
- Restano i capelli corti scuri a punte e lo sguardo serio.
- Nessun riferimento nazionale. La fibbia era nata come un rombo senape con un tondo al centro: ricordava una bandiera, l'ho rifatta ovale.

**Jessica la Sbullonatrice (`mec`)**
- Salopette petrolio su maglietta chiara, coda bionda con fiocco senape, occhialoni sulla fronte, sorriso aperto.
- Chiave inglese grande appoggiata alla spalla: sporge sopra la testa e fa la sagoma. L'altra mano è sul fianco.
- Guanti da lavoro senape (oggi li ha gialli): danno due macchie di colore di squadra anche in piccolo.
- Stesse proporzioni e stessa testa degli uomini: cambiano capelli, occhi e vestiti.
- Tolti gli occhiali tondi di oggi: con gli occhialoni erano troppi segni sulla faccia.

**Il Mago (`tat`)**
- Cilindro scuro con fascia petrolio e carta infilata, mantello scuro con fodera petrolio tenuto aperto da una mano.
- Papillon senape, gilet scuro con bottoni senape, maniche e guanti chiari, tre rose rosse nell'altra mano.
- Restano baffi a manubrio e pizzetto. In piccolo il pizzetto sparisce, restano i baffi.
- È l'unico con un cappello alto: non si confonde con il fedora di Gigio.

## Scelte comuni
- **Stessa costruzione dei due approvati:** punto a terra tra i piedi, testa larga ±19,5, occhi, naso e bocca alla stessa quota.
- **Pezzi presi dal kit:** testa del Ciotto (pugile e Mago; per Jessica la stessa con il mento più tondo), occhio di Gigio, gambe e stivali del Ciotto per Jessica, gambe e scarpe di Gigio per il Mago. Gli scarponcini del pugile sono lo stivale del Ciotto con il gambale più alto.
- **Pelle:** due coppie nuove base/ombra, `#b8784a/#935a33` (pugile) e `#9c6645/#784a2d` (Mago).
- **Kit ricopiato in parte:** orecchie, naso, pugno e occhio del kit hanno la pelle chiara fissa. Ho ricopiato gli stessi tracciati nel mio file con il colore a scelta. Sarebbe meglio aggiungere il parametro al kit.
- **Altre tinte mie:** biondo `#f4d680/#dcae4c`, acciaio `#d9d2c1/#a79e8d`, capelli scuri `#33241f`, lucido dei guantoni `#f9c661`.
- **Rosso:** solo nelle rose, nel seme della carta e nella bocca di Jessica.
- **Correzioni:** tre giri e più a testa, guardando le foto. Quelle grosse: braccia e guantoni del pugile, pantaloncini che sembravano mutande, macchia di grasso sulla guancia di Jessica (sembrava un livido, tolta), occhi del Mago più aperti, cilindro alzato, orlo del mantello.

## Misure

| | ms per disegno a s = 0,4 | chiamate a s = 0,4 | chiamate a s = 2,3 | ingombro a s = 1 |
|---|---|---|---|---|
| Il Brasiliano | circa 0,24 (0,23–0,27) | 68 | 107 | largo −44…43, alto 113 |
| Jessica | circa 0,28 (0,27–0,31) | 70 | 126 | largo −41…47, alto 116 |
| Il Mago | circa 0,26 (0,24–0,28) | 69 | 120 | largo −44…47, alto 124 |
| Il Ciotto (confronto) | circa 0,21 | 59 | 118 | largo −42…42, alto 106 |
| Gigio (confronto) | circa 0,20 | 60 | 122 | largo −36…34, alto 114 |

Media su 2000 disegni, mediana di 5 giri, ripetuta tre volte, in Chromium senza scheda grafica. Tra un giro e l'altro i numeri ballano del 20% circa. I tre nuovi costano il 15–30% più dei due approvati.

## Cosa ho verificato
- Tavolina fotografata a densità 2 e guardata a ogni giro.
- Le tre grandezze (s = 2,3 · 0,64 · 0,4) su carta, paglierino, petrolio e grigio asfalto.
- A densità 1, ingrandita, solo nei ritagli di lavoro: la sagoma regge, le facce si semplificano.
- Respiro a t = 0, al massimo e al minimo, ai tre livelli di dettaglio: nessuna fessura tra i pezzi. Controllato a occhio in grande e con un conteggio automatico delle isole trasparenti (`buchi.js`).
- Nessun errore in pagina.

## Cosa NON ho verificato
- **Non è nel gioco:** mai visti sul campo vero, con sfondi, effetti e animazioni. C'è solo la posa ferma con respiro: niente attacco, niente camminata.
- **Nessun telefono vero:** solo Chromium da tavolo; niente Safari o iPhone, niente misura dei fotogrammi.
- **Confronto con gli altri 11:** li ho visti solo accanto al Ciotto e a Gigio. Non so se in piccolo si distinguono dagli altri della banda e dagli altri boss.
- **Ingombro:** la chiave di Jessica e il cilindro del Mago sporgono. Non ho controllato se stanno nelle carte e nelle caselle del gioco.
- **Originalità:** disegnati da zero, ma senza un confronto sistematico con personaggi esistenti. Pugile, meccanica con occhialoni e mago col cilindro sono tipi molto usati.
- **Lettura culturale, serve un occhio umano:**
  - Il pugile si chiama «Il Brasiliano» e porta i colori di squadra, petrolio e senape: qualcuno può leggerci un verde-oro. Sono i colori di tutta la banda.
  - Il Mago ha pelle scura, cilindro e guanti bianchi: è l'abito classico del prestigiatore, i tratti del viso sono quelli del kit, senza caricatura.
- **Daltonismo:** nessuna prova.
- **Tinte nuove:** le ho scelte io a occhio, nessuno le ha approvate.
- **Scritte della tavolina:** usano Inter, non i caratteri del gioco.
