# Prova boss A — Giacomino, Jacopino, Gianluca (squadra G1, Grafico 5)

**File** (tutti in `/tmp/claude-0/s/975676098893/scratchpad/personaggi/boss_a/`):
`boss_a.js` (`FUM.b1`, `FUM.b2`, `FUM.b3`), `prova.html` + `prova.png` (tavolina a densità 2), questo `rapporto.md`.
In `_lavoro/` ci sono solo gli attrezzi usati per fotografare e misurare. Nessun file toccato fuori dalla cartella.

## Com'è venuto ognuno

**b1 · Giacomino, il barman.** Capelli e barbone castani sono una sola macchia con il buco per la faccia, baffoni più chiari sopra. Gilet antracite, camicia chiara con le maniche arrotolate e gli avambracci nudi, papillon pomodoro, catenella senape. Braccio sinistro alzato che agita lo shaker, con i segni di movimento. Accento: **grembiule corto verde bottiglia**. Gli occhi guardano di lato: è quello che doveva fare il palo.

**b2 · Jacopino il Bombarolo.** Pelato, sopracciglia folte e nere, barba a contorno, bocca dritta. Giaccone antracite con spalline, bavero, cinturone con fibbia senape; pantaloni scuri infilati negli anfibi. Fazzoletto pomodoro al collo, annodato di lato. Pugno destro sul fianco, mano sinistra sulla maniglia di un **detonatore a stantuffo** rosso pomodoro, a terra accanto al piede. Accento: **bandoliera oliva** con borchie senape. È il più basso dei tre, perché non ha né cappello né capelli.

**b3 · Gianluca detto il Bello.** Ciuffo scuro pettinato con la riga, pizzetto, orecchini, sorriso larghissimo con la scintilla sull'angolo dei denti. Giacca da sera color carta aperta su gilet e pantaloni antracite, papillon pomodoro. Pugno sinistro sul fianco, nella destra uno specchietto dorato dove si vede la sua faccia riflessa. Accento: **fiore all'occhiello rosa antico**.

In piccolo (44 px) li distingue la sagoma:
- Giacomino: shaker alzato, barbone e fascia verde.
- Jacopino: pelata e cassetta rossa a terra.
- Gianluca: figura chiara con ciuffo scuro e specchietto.

## Le scelte

- **Detonatore al posto della bomba tonda.** Oggi l'artificiere della banda ha già in mano una bomba nera: con la bomba i due si sarebbero somigliati. L'incarico ammetteva tutte e due: se si preferisce la bomba, è da rifare.
- **Niente cappelli.** Il fedora resta a Gigio, e ognuno ha una testa diversa: macchia castana, pelata, ciuffo.
- **Stessa pelle per tutti e tre.** Oggi Jacopino e Gianluca sono un po' più scuri. Il pugno e le orecchie del kit hanno la pelle fissa, quindi ho tenuto la coppia del kit.
- **Stesso occhio di Gigio** (palpebra pesante) per tutti e tre: aria di famiglia. Cambiano sopracciglia e direzione dello sguardo.
- **Borchie, non cartucce**, sulla bandoliera. Nessun cibo, nessun tratto etnico o regionale, nessun marchio.
- **Specchietto con il riflesso.** Il primo, un disco con il manico, sembrava una lente d'ingrandimento.
- **Dal kit:** testa del Ciotto, orecchie, naso, pugno, occhio, ombra a terra; scarpe e gambe di Gigio per b1 e b3, stivali e gambe del Ciotto per b2; braccio sul fianco del Ciotto per b2 e b3.
- **Tinte aggiunte nel mio file:** verde bottiglia, oliva, rosa antico, acciaio dello shaker (ognuna con la sua ombra), il lucido della pelata e l'ombra dei pantaloni scuri.

## Giri di correzione (guardando le foto)

- **Giacomino:** lo shaker in piccolo era una macchia scura, ora è una sagoma sola con un contorno solo ed è più lungo; ciuffetto in cima ai capelli per rompere l'effetto casco; tolti in piccolo i risvolti bianchi delle maniche, che non si vedevano.
- **Jacopino:** il fazzoletto prima finiva sotto la bandoliera, poi la copriva tutta; ora è annodato di lato e si vedono tutti e due. Braccio del detonatore ingrossato, borchie rimesse lungo tutta la tracolla.
- **Gianluca:** specchietto rifatto con il riflesso; sorriso un po' ristretto; scintilla spostata sull'angolo della bocca, dove stacca sulla guancia; orecchini tolti in piccolo.

## Costo di disegno a s = 0,4

Chromium senza scheda grafica, mediana di 15 giri da 2000 disegni, i cinque personaggi a turno nello stesso giro.

| | Giacomino | Jacopino | Gianluca | Gigio | Ciotto |
|---|---|---|---|---|---|
| ms a densità 2 | 0,35 | 0,28 | 0,37 | 0,35 | 0,34 |
| ms a densità 1 | 0,21 | 0,17 | 0,24 | 0,20 | 0,21 |
| chiamate in campo (s = 0,4) | 52 | 62 | 60 | 60 | 59 |
| chiamate in grande (s = 2,3) | 103 | 117 | 119 | 122 | 118 |

La macchina era condivisa con altri lavori e i numeri ballano del 10–20% da un giro all'altro: i tre costano quanto i due approvati, Gianluca un filo di più.

## Cosa ho verificato

- Tavolina a densità 2: grandi (s = 2,3) accanto a Gigio, media (s = 0,64), piccoli (s = 0,4) su paglierino, petrolio e grigio asfalto, più la lente ×3.
- Piccoli anche a densità 1: la sagoma regge, le facce si semplificano come per Gigio.
- Respiro al punto più alto e più basso, in foto a s = 2 e s = 0,62: nessun buco tra i pezzi.
- Il file si carica senza errori dopo `personaggi.js`; non usa immagini, sfumature, shadowBlur, filtri né clip.

## Cosa NON ho verificato

- **Non è montato nel gioco.** Mai visti sul campo vero, con sfondi, effetti e animazioni. C'è solo la posa ferma con respiro: niente camminata, niente attacco.
- **Il detonatore sta a terra.** Quando Jacopino camminerà andrà deciso se lo porta in mano, lo trascina o sparisce.
- **Non li ho visti accanto agli altri undici personaggi nuovi.** Possibili doppioni che non posso giudicare da solo: un altro oggetto tondo alzato, un altro ciuffo. Il ciuffo di Gianluca ricorda la variante «ciuffo alto» del Ciotto, che non è quella scelta.
- **Nessun telefono vero, niente Safari/iPhone.** Solo Chromium da tavolo.
- **Respiro visto solo in foto**, non in movimento.
- **Grembiule verde su fondo petrolio:** stacca poco. Si riconosce dal resto, ma l'accento lì quasi sparisce. Non ho fatto prove per il daltonismo.
- **Originalità:** disegnati da zero, ma nessun confronto sistematico con personaggi esistenti. Serve un occhio umano.
- **Lo shaker** è un oggetto da bar: non è tra i limiti della scheda, lo segnalo.
- Le scritte della tavolina usano Inter, non i caratteri del gioco.

## Una cosa da sapere

Ho lanciato una volta `git status` su `/home/user/libro-corse`, in sola lettura, per controllare di non aver toccato nulla: l'incarico diceva di non usare git. Non ha modificato niente. Risultava già modificato `sexy-island-td/index.html`: non da me.
