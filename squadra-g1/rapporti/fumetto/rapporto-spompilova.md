# Il Colpo: America · nuovo stile a fumetto · rapporto della direzione

Spompilova, responsabile di grafica e design, squadra G1. Fase finale: revisione dei tre esempi, correzioni, tavola per il proprietario.

## In breve

- Ci sono tre esempi veri in HTML (menu, partita, racconto) nelle due palette, a 430×880 e a 360×740, più tre pagine in più del racconto (premio, carta del personaggio, flashback).
- Nei tre esempi non resta nessuna cucitura: nessun tratteggio, nessuna sfocatura, nessuna ombra sfumata, nessuna emoji (controllato in automatico e guardando gli screenshot).
- Ho corretto solo il menu (tre ritocchi). Partita e racconto hanno passato la revisione senza modifiche.
- Non è stato toccato il gioco. Niente è stato provato su un telefono vero.
- La tavola da far vedere è `/tmp/claude-0/s/975676098893/scratchpad/fumetto/tavola.png` (pagina sorgente: `/tmp/claude-0/s/975676098893/scratchpad/fumetto/tavola.html`).

## Il concetto: "Albo di rapina"

Il gioco diventa un albo a fumetti tascabile, di quelli da edicola. Ogni schermata è una pagina dell'albo, fatta di vignette con il bordo d'inchiostro, didascalie, nuvolette e onomatopee. Dentro le vignette c'è la roba della banda: manifesti RICERCATO, prime pagine di giornale, cartellini delle prove, casseforti, fascette di banconote, gemme. Si stampa con pochi inchiostri piatti; le ombre sono a puntini, mai sfumate.

Il documento completo, con le misure, è `/tmp/claude-0/s/975676098893/scratchpad/fumetto/direzione/concetto.md`; le classi pronte sono in `/tmp/claude-0/s/975676098893/scratchpad/fumetto/direzione/base.css`.

## Le regole

### Palette (due varianti, stessi ruoli)

| Ruolo | A · Notte del colpo | B · Albo d'epoca | Dove si usa |
|---|---|---|---|
| Fondo | `#10243a` | `#ecd7a6` | la pagina, lo spazio fra le vignette |
| Carta | `#f6eedb` | `#fcf6e6` | vignette, nuvolette, carte |
| Inchiostro | `#0b0f17` | `#2a1a12` | tutti i bordi, le ombre piene, il testo |
| Accento | `#ffc41f` | `#f3a01b` | il tasto da toccare, didascalie, selezione |
| Pericolo | `#ff4a38` | `#cc3018` | vite, sangue accumulato, boss, avvisi |
| Premio | `#2fcf9f` | `#0f7378` | bottino, gemme, "fatto", barre di avanzamento |

- Mezzi toni (stesso inchiostro più carico): fondo-2 `#1c3a57` / `#dcc084`, carta-2 `#e3d6b8` / `#efe2c2`.
- Tre inchiostri in più solo per gli elementi delle armi: fuoco `#ff8a1f` / `#e8641a`, elettro `#6f9bff` / `#3a5fc4`, ghiaccio `#9be3ff` / `#7fc8d8`.
- A è notturna e noir: pagina blu notte, vignette avorio. B è calda: carta paglierina, seppia, senape, rosso pomodoro, petrolio.
- Fra A e B cambia solo l'elenco dei colori: disegni e regole sono gli stessi. Si passa dall'una all'altra cambiando una classe.
- Il viola, il fucsia e il blu acceso di oggi non esistono più.
- Contrasto del testo calcolato con la formula WCAG sui codici veri di `base.css`: tutte le coppie della tabella del concetto (capitolo 3) passano 4,5:1, tranne il titolo rosso sulla pagina in B (3,71), ammesso solo da 22px in su e con il contorno d'inchiostro. Il testo grigio dei pulsanti spenti non è nella tabella.
- Accostamenti vietati: in A il rosso pieno come scritta sulla carta (si usa il rosso scuro `#c4271a`); in B la senape sulla pagina senza bordo d'inchiostro.
- Il campo di gioco tiene i suoi colori di scena (sabbia, mare, legno): sono il disegno, non l'interfaccia.

### Bordi

- Bordo d'inchiostro di 3px su vignette, pulsanti e carte; 2,5px sui pezzi piccoli.
- Ombra piena di 4px in basso a destra, attaccata al bordo. Mai ombre sfumate.
- I lati non sono paralleli: tre forme pronte con scarti di 1–3px. Vignette vicine usano forme diverse.
- Angoli vivi. Tondi solo nuvolette e bolli.
- Ogni pagina ha una vignetta grande almeno il doppio delle altre: niente griglie di riquadri tutti uguali.
- Scelto = doppio filetto d'accento dentro il bordo, oppure un timbro. Mai aloni.
- Nessun `dashed` o `dotted` in tutto il gioco.

### Retino a puntini

- Puntini tondi su griglia sfalsata (passo 7px; fitto 5px; largo 11px).
- Serve per le ombre, le cose spente, la parte vuota delle barre, gli angoli della pagina.
- Sostituisce i grigi e le sfumature. Mai testo appoggiato sul retino largo.

### Didascalie, nuvolette, onomatopee

- Didascalia (rettangolo pieno, un filo storto): titoli di sezione e voce del narratore. Sostituisce nastri, fiocchi ed etichette cucite.
- Nuvoletta: parlano solo i personaggi. Al massimo tre righe e 60 caratteri; le frasi fra «…» della storia escono dal testo ed entrano nella nuvoletta.
- Nuvoletta urlata a punte: avvisi e numeri ("31").
- Onomatopea: una per pagina (CLANK!, BZZZT!, CLAC!), con sotto la spiegazione in chiaro.

### Oggetti da rapina (uno per funzione, sempre lo stesso)

| Oggetto | Significa | Dove si vede negli esempi |
|---|---|---|
| Cartellino delle prove | un numero: monete, costo, quantità | monete nel menu, sangue e costi in partita, "+140" nel premio |
| Gemme | il bottino ripreso, una per boss | fila di sette nel menu, gemma nella cassaforte del premio |
| Manifesto RICERCATO | la carta di un membro della banda | carta di Dita d'Oro |
| Prima pagina di giornale | fine missione | "La Gazzetta del Colpo" (testata inventata) |
| Timbro | uno stato ("IN CAMPO") | carta del personaggio |
| Confronto all'americana (tacche dell'altezza) | la banda | vignetta "La banda", ritratto della carta |
| Bacheca con puntine e filo rosso | collezione | vignetta "Collezione" |
| Planimetria | schede tecniche | vignetta "Scheda delle armi" |
| Valigetta, cassaforte, piede di porco | negozio, premi, potenziamenti | menu e premio |
| Nastro della polizia | contenuto chiuso | previsto, non ancora mostrato in un esempio |

## La revisione dei tre esempi

Ho aperto tutti gli `esempio.png`, `esempio_b.png` ed `esempio_360.png`, più le pagine in più del racconto.

- **Stesso albo?** Sì. I tre usano `base.css` senza ridefinirlo: stessi bordi, stesse didascalie, stessi cartellini.
- **Resti di toppa o cucitura?** No. Il controllo automatico su tutte le pagine (24 combinazioni di pagina, misura e palette) non trova tratteggi, sfocature, ombre sfumate né emoji.
- **Testi leggibili?** Sì a 430 e a 360, senza scorrere e senza sbordare. Due sole scritte sotto i 13px: i nomi delle armi sulle carte (12,5px; 11px a 360) e le linguette in basso (12,5px). A 360 "IMPOSTAZIONI" va a capo con il trattino.
- **Rapina e gioielli?** Forte nel premio e nella carta del personaggio. Nel menu i gioielli mancavano: corretto. In partita il tema passa dalla frase dell'eroe e dagli oggetti, non da una gemma. Nella scena di storia scelta non ci sono gioielli, perché il testo vero del gioco parla di sugo e polpette.
- **Finto o generico?** Il piede di porco del menu sembrava un gancio: corretto. Le monete avevano due icone diverse: corretto.

### Cosa ho corretto (solo nel menu)

1. **Gemme del bottino**: aggiunta sotto le monete una fila di sette gemme con "1/7", una piena e sei vuote. È la stessa gemma della cassaforte del premio. È un elemento nuovo: oggi nel gioco non c'è.
2. **Monete**: il cartellino era giallo con una moneta diversa da quella del premio. Ora è di carta, con la stessa moneta, come il cartellino del sangue in partita.
3. **Piede di porco**: ridisegnato come sagoma rossa piena con contorno, collo d'oca con la forcella e punta piegata.

Dopo le correzioni ho rifatto `esempio.html`, `esempio.png`, `esempio_b.png`, `esempio_360.png` e i quattro scatti del menu, e ho ripetuto il controllo automatico. Al primo tentativo la fila di gemme mandava a capo il titolo a 360: sistemato prima di rifare gli scatti.

### Cosa non ho corretto, pur avendolo visto

- In B il titolo rosso con il contorno seppia è un po' pesante. Ho provato tre alternative (senape, carta con ombra rossa, rosso con contorno chiaro): nessuna era chiaramente migliore senza rompere la regola "contorno sempre d'inchiostro". Resta com'è.
- Nella carta del personaggio c'è un vuoto sotto le tre barre.
- In partita il codino della nuvoletta dell'eroe è lungo e passa sopra il portone.
- Il contorno delle figure della banda è viola scuro, perché sono le figure del gioco di oggi. Va ridisegnato in inchiostro quando si porta lo stile nel gioco.

## Lavoro stimato per tutto il gioco

Stima a occhio, non misurata, in giornate di una persona che conosce il file. Il gioco è un solo file di 3.520 righe. Oggi contiene 12 tratteggi, 134 sfumature nel CSS, 19 sfumature nel Canvas, 109 angoli tondi e 265 emoji da sostituire.

| Schermata o pezzo | Stato | Giornate |
|---|---|---|
| Base: palette, `base.css` dentro il gioco, via i vecchi stili | regole pronte | 1 |
| Menu · Banda e armi | esempio fatto | 0,5 |
| Menu · Gioca (eroe, capitoli, sfida del giorno, online, malloppo) | da disegnare | 1 |
| Menu · Impostazioni (volume, interruttori, progressi, aiuto) | da disegnare | 0,5 |
| Avvio | da disegnare | 0,5 |
| Potenzia le armi | da disegnare | 0,5 |
| Il mazzo | da disegnare | 0,5 |
| La banda (elenco) e carta del personaggio | carta fatta | 0,5 |
| Skin | da disegnare | 0,5 |
| Negozio e apertura del pacchetto | da disegnare | 1 |
| Collezione | da disegnare | 0,5 |
| Scheda delle armi e guida | da disegnare | 0,5 |
| Capitoli e missioni | da disegnare | 1 |
| Malloppo, progressi, online | da disegnare | 1 |
| Storia e flashback (7 flashback e una quindicina di altre scene: serve un modello di pagina che valga per tutte) | esempio fatto | 1,5 |
| Premio e sconfitta | premio fatto | 0,5 |
| Partita: barra in alto, carte, pannello della torretta, tutorial, mossa finale | esempio fatto in parte | 1,5 |
| Partita nel Canvas: contorni, nuvoletta, onomatopee, numeri, barre della vita | esempio fermo | 1,5 |
| I sette campi di gioco ridisegnati piatti | fatto solo il molo | 3–4 |
| Icone nuove al posto delle emoji (56 emoji diverse nel file di oggi) | poche fatte | 2 |
| Prove su telefoni veri e rifiniture | da fare | 2 |
| **Totale** | | **circa 21,5–22,5** |

Ordine consigliato: base e menu, poi le schermate a elenco, poi storia e premio, per ultima la partita, che è la più rischiosa.

## Rischi

- **Costo in partita.** Le regole vietano filtri e sfumature a ogni fotogramma, ma l'esempio è una scena ferma: 1 ms circa a fotogramma nel browser di prova su computer, non su un telefono e non con il gioco vero che gira.
- **I sette campi.** È la voce più grossa e meno certa: solo il molo è stato ridisegnato.
- **Figure di stili diversi.** La banda ha il contorno spesso, boss e nemici no. Negli esempi il contorno è aggiunto con un filtro, ammesso solo su immagini ferme; nel gioco va preparato una volta su una tela nascosta.
- **Storia.** Le tre vignette dell'esempio sono disegnate a mano per una scena. Per tutte le scene del gioco serve un modello che si componga da solo con le figure del gioco: il risultato sarà più semplice dell'esempio.
- **Testi del gioco.** Il primo boss è "Gigio il Siciliano", con pasta, sugo e "Picciotti": è testo di oggi, non l'abbiamo cambiato né calcato nel disegno, ma va deciso se rientra nella regola sulle caricature. Il flashback dice che "nel sugo c'era qualcosa di strano": stessa cosa per la regola sulla droga.
- **Schermi stretti.** A 360 i nomi delle armi sono a 11px e "IMPOSTAZIONI" va a capo.
- **Gemme del bottino.** Sono un elemento nuovo: va collegato all'avanzamento vero dei capitoli.

## Cosa NON è stato verificato

- Nessuna prova su un telefono vero, né su Safari o iOS. Tutto è stato visto solo nel Chromium di Playwright.
- Niente è stato portato nel gioco: la copia del gioco non è stata modificata.
- Il costo in partita sul telefono e con il gioco che gira davvero.
- Le due palette sugli altri sei campi di gioco.
- La resa per chi non distingue rosso e verde: nessuna simulazione.
- Le animazioni di entrata e il tocco dei pulsanti: ho guardato solo immagini ferme.
- Nomi inventati e onomatopee ("La Gazzetta del Colpo", CLANK!, BZZZT!, CLAC!) non sono stati controllati contro marchi registrati.
- Le misure intermedie fra 360 e 430 e gli schermi più larghi di 430.
- Il contrasto è calcolato sui colori pieni: non sul testo sopra il retino e non sul testo grigio dei pulsanti spenti.

## File

- Tavola: `/tmp/claude-0/s/975676098893/scratchpad/fumetto/tavola.png` (1320px logici a 2x, quindi 2640×8962 punti; circa 10 MB) e `/tmp/claude-0/s/975676098893/scratchpad/fumetto/tavola.html`.
- Menu: `/tmp/claude-0/s/975676098893/scratchpad/fumetto/menu/esempio.html`, con `esempio.png`, `esempio_b.png`, `esempio_360.png` nella stessa cartella.
- Partita: `/tmp/claude-0/s/975676098893/scratchpad/fumetto/partita/esempio.html`, con gli stessi tre scatti.
- Racconto: `/tmp/claude-0/s/975676098893/scratchpad/fumetto/racconto/esempio.html` (viste `?vista=storia`, `premio`, `carta&campo=1`, `flashback`; palette `&pal=a` o `&pal=b`), scatti in `/tmp/claude-0/s/975676098893/scratchpad/fumetto/racconto/scatti/`.
- Concetto e classi: `/tmp/claude-0/s/975676098893/scratchpad/fumetto/direzione/concetto.md` (aggiunto il capitolo 11 con le decisioni finali) e `/tmp/claude-0/s/975676098893/scratchpad/fumetto/direzione/base.css` (non modificato in questa fase).
