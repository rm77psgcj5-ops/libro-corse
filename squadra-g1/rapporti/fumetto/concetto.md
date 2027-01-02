# Il Colpo: America · concetto grafico "ALBO DI RAPINA"

Direzione: Spompilova, responsabile di grafica e design, squadra G1.
Vale per tutto il gioco. I tre esempi (menu, partita, racconto) lo applicano alla lettera.

## 1. L'idea in tre righe

1. Il gioco è **un albo a fumetti di rapina**, di quelli tascabili da edicola: ogni schermata è una pagina dell'albo, fatta di vignette con il bordo d'inchiostro, didascalie, nuvolette e onomatopee.
2. Dentro le vignette c'è **la roba della banda**: manifesti RICERCATO, prime pagine di giornale, nastro della polizia, planimetrie del caveau, cartellini delle prove, fascette di banconote, gemme. Niente più toppe e cuciture.
3. Si stampa **con pochi inchiostri piatti**: sei colori per palette, ombre fatte con il retino a puntini e con l'ombra piena, mai con sfumature o bagliori.

## 2. Che cosa ho visto oggi (screenshot in `oggi/`)

- Menu: fondo viola scuro, titoli gialli, pulsanti fucsia lucidi a pillola, riquadri blu con il tratteggio di cucitura (`02`, `01`, `03`).
- La banda: carte lucide con cornice tratteggiata e raggiera che gira (`04`, `05`).
- Partita: campo chiaro e molto illustrato; barra in alto e carte in basso a pillola con riflessi (`10`, `11`).
- Storia: un solo riquadro con il disegno, testo bianco sotto, pulsante fucsia (`12`, `13`). Non sembra un racconto: è un avviso.
- Premio: titolo giallo, monete a pillola, cassaforte su alone viola (`14`, `15`).
- Guida: riquadri arrotondati con bordo colorato e sfumatura (`06`).
- Nota utile: la banda è già disegnata con un contorno scuro spesso (va benissimo per il fumetto); boss, scagnozzi e torrette invece non hanno contorno. Va reso uguale (vedi 6.12).

## 3. Le due palette

Stessi ruoli, stessi nomi di variabile: si cambia palette cambiando la classe sul `body` (`pal-a` oppure `pal-b`). Sei colori ciascuna.
I "mezzi toni" (`fondo-2`, `carta-2`, `pericolo-testo`) non sono colori nuovi: sono lo stesso inchiostro più carico o più scarico, come in tipografia.

### Palette A · NOTTE DEL COLPO (notturna, noir)
Pagina blu notte, vignette in carta avorio, giallo da nastro della polizia. È la notte della rapina vista con la torcia.

| Ruolo | Variabile | Codice | Dove si usa |
|---|---|---|---|
| Fondo | `--fondo` | `#10243a` | la pagina e le canaline fra le vignette (mezzo tono `--fondo-2` `#1c3a57`) |
| Carta | `--carta` | `#f6eedb` | riempimento di vignette, nuvolette, carte; testo sopra il fondo (mezzo tono `--carta-2` `#e3d6b8`) |
| Inchiostro | `--ink` | `#0b0f17` | tutti i bordi, le ombre piene, il testo sopra la carta e sopra i colori |
| Accento | `--accento` | `#ffc41f` | azione principale (GIOCA), didascalie, selezione, titoli sulla pagina |
| Pericolo | `--pericolo` | `#ff4a38` | vite, sangue accumulato, boss, avvisi, vendere/cancellare (scritto su carta: `--pericolo-testo` `#c4271a`) |
| Premio | `--premio` | `#2fcf9f` | bottino, gemme, conferme, "fatto", barre di avanzamento |
| Testo | `--su-…` | carta su fondo; inchiostro su carta, accento, pericolo, premio | |

### Palette B · ALBO D'EPOCA (calda, stampa a quattro colori)
Pagina di carta paglierina, inchiostro seppia, senape, rosso pomodoro e petrolio. È l'albo ingiallito trovato in soffitta.

| Ruolo | Variabile | Codice | Dove si usa |
|---|---|---|---|
| Fondo | `--fondo` | `#ecd7a6` | la pagina e le canaline (mezzo tono `--fondo-2` `#dcc084`) |
| Carta | `--carta` | `#fcf6e6` | vignette, nuvolette, carte; testo sopra pericolo e premio (mezzo tono `--carta-2` `#efe2c2`) |
| Inchiostro | `--ink` | `#2a1a12` | bordi, ombre piene, testo sopra fondo, carta e accento |
| Accento | `--accento` | `#f3a01b` | azione principale, didascalie, selezione |
| Pericolo | `--pericolo` | `#cc3018` | vite, sangue accumulato, boss, avvisi; titoli sulla pagina |
| Premio | `--premio` | `#0f7378` | bottino, gemme, conferme, barre di avanzamento |
| Testo | `--su-…` | inchiostro su fondo, carta, accento; carta su pericolo e premio | |

### Inchiostri di servizio (solo per gli elementi delle armi)
Gli elementi del gioco sono cinque e devono restare riconoscibili. Tre inchiostri in più, usati **solo** su bolli, fasce e cartellini degli elementi, mai per l'interfaccia: fuoco `--fuoco` (A `#ff8a1f`, B `#e8641a`), elettro `--elettro` (A `#6f9bff`, B `#3a5fc4`), ghiaccio `--ghiaccio` (A `#9be3ff`, B `#7fc8d8`). Esplosione usa `--accento`, cura usa `--premio`. Niente viola.

### Sfondo dei ritratti della banda (fisso, uguale per tutti i grafici)
Il Ciotto `--pericolo` · Il Brasiliano `--elettro` · Jessica `--accento` · Il Mago `--fondo-2` · Dita d'Oro `--premio` · Il Freccia `--ghiaccio` · Miccia `--fuoco`.

### Contrasto del testo: verificato
Calcolato con `strumenti/contrasto.js` (formula WCAG), che legge i codici direttamente da `base.css`. Soglia per il testo normale 4,5:1; per le scritte da 22px in su 3:1.

| Accostamento | A | B |
|---|---|---|
| testo su fondo | 13,61 (carta su fondo) | 11,82 (inchiostro su fondo) |
| testo su fondo-2 | 10,14 | 9,50 |
| testo su carta | 16,60 | 15,51 |
| testo su carta-2 | 13,31 | 13,01 |
| testo su accento | 12,03 (inchiostro) | 7,85 (inchiostro) |
| testo su pericolo | 5,74 (inchiostro) | 4,86 (carta) |
| testo su premio | 9,63 (inchiostro) | 5,20 (carta) |
| carta su inchiostro | 16,60 | 15,51 |
| testo su fuoco / elettro / ghiaccio | 8,13 / 7,13 / 13,54 (inchiostro) | 5,00 (inchiostro) / 5,39 (carta) / 8,89 (inchiostro) |
| titolo colorato sulla pagina | 9,86 (giallo su fondo) | 3,71 (rosso su fondo: solo titoli ≥22px, sempre con contorno d'inchiostro) |
| rosso come scritta su carta | 4,98 con `--pericolo-testo`; il rosso pieno fa 2,89: **vietato** come testo | 4,86 |

Accostamenti vietati, perché non passano: in A il rosso pieno `--pericolo` come testo sulla carta (usare `--pericolo-testo`, già dentro `.f-timbro`) e il timbro rosso sopra `carta-2` (3,99: il timbro va solo sulla carta chiara); in B la senape sopra il fondo senza bordo d'inchiostro (1,51) e il petrolio come testo piccolo sopra il fondo (usarlo solo come forma piena con testo in carta).

### Come si accostano (esempi)
- Pagina = fondo; sopra, vignette di carta con bordo d'inchiostro. Almeno il 60% di ogni schermata di menu è carta.
- Un solo colore pieno "forte" per vignetta: o accento, o pericolo, o premio. Mai pericolo e premio attaccati senza inchiostro o carta in mezzo.
- L'accento è il colore del dito: tutto ciò che si tocca per andare avanti. Il pericolo non è mai un pulsante di avanzamento.
- Il premio compare solo quando c'è davvero qualcosa da incassare o di completato.

## 4. Le regole visive (precise e riusabili)

Le classi stanno in `base.css` (prefisso `f-`). Qui le misure; là il codice.

### 4.1 Bordo della vignetta
- Spessore **3px** d'inchiostro (`--bordo`); pezzi piccoli (didascalie, barre, cartellini) **2,5px**.
- **Ombra piena** di 4px in basso a destra, attaccata al bordo, stesso inchiostro. Mai ombre sfumate.
- **Irregolarità**: i lati non sono paralleli. Tre forme pronte (`f-vig`, `f-vig f-v2`, `f-vig f-v3`) con scarti di 1–3px agli angoli, in px e non in percentuale. Vignette vicine usano forme diverse, così le canaline non sono mai identiche.
- Angoli **vivi**. Gli unici tondi ammessi sono le nuvolette e i bolli.
- **Canalina** fra due vignette: 10px, del colore del fondo.
- Ogni pagina ha una **vignetta regina** (la più grande, almeno il doppio delle altre): niente griglie di riquadri tutti uguali.

### 4.2 Retino a puntini
- Puntini tondi su griglia sfalsata: passo 7px, raggio 1,3px (`f-retino`); fitto 5px/1,1px; largo 11px/2,4px.
- Colore: inchiostro al 18% sulla carta, carta al 14% sul fondo A, inchiostro al 13% sul fondo B (variabili `--pt-carta`, `--pt-fondo`).
- Serve a: ombre (al posto dei grigi), zone spente (pulsante disattivato = carta-2 + retino fitto), parte vuota delle barre, angoli della pagina (`f-mezzatinta`: puntini grossi che diventano piccoli).
- Mai testo appoggiato direttamente sul retino largo: il testo sta su un riquadro pieno.

### 4.3 Didascalie (`f-dida`)
- Rettangolo pieno d'accento, bordo 2,5px, ombra piena 2,5px, ruotato di −1°, testo Fredoka 700 maiuscolo 13px con spaziatura .05em. Versione grande in Bungee 17px per i titoli di sezione.
- È la voce del narratore: luogo e ora ("MIAMI · ORE 3:12"), titoli di sezione ("BANDA E ARMI"), capitolo, suggerimenti.
- Posizione tipica: a cavallo dell'angolo in alto a sinistra della vignetta (`f-angolo`). Varianti: carta (flashback, note), inchiostro (nomi sotto i ritratti), pericolo (boss), premio (fatto).

### 4.4 Nuvolette (`f-nuv`, `f-urlo`)
- Carta, bordo 3px, angoli molto tondi e un po' storti, codino a punta in basso a sinistra (o destra, o in alto). Testo Fredoka 700 15px, al massimo tre righe e 60 caratteri.
- Parlano **solo i personaggi**: frasi dell'eroe in partita, battute dei boss nella storia, suggerimenti della guida (li dice un membro della banda, con il suo bollo accanto).
- Avvisi ("ARRIVA IL BOSS!", "NUOVO!") = nuvoletta urlata a punte (`f-urlo`), Bungee.
- Nella storia, le frasi fra «…» escono dal testo ed entrano nella nuvoletta di chi le dice; il resto resta in didascalia.

### 4.5 Onomatopee (`f-ono`, `f-scoppio`)
- Bungee, colore pieno (accento, pericolo o premio), contorno d'inchiostro 2,5px, ombra piena 4px/6px, ruotata −7° e inclinata, una lettera più grossa (`<b>`).
- Sotto, in piccolo, la spiegazione in chiaro (`<small>`): l'onomatopea fa scena, la riga sotto informa.
- Le tre combinazioni diventano: CORTO CIRCUITO → **BZZZT!**, IN FRANTUMI → **CRASH!**, DEFLAGRAZIONE → **BOOOM!**, con sotto "Corto circuito x3" ecc.
- Altre: potenziamento **CLANK!**, acquisto **CA-CHING!**, cassaforte aperta **CLAC!**, mossa finale del personaggio con il suo nome.
- Quantità: **una** grossa per schermata; in partita una alla volta per tipo, per non più di 1,4 secondi.

### 4.6 Linee cinetiche
- Raggiera di messa a fuoco (`f-raggi`): linee d'inchiostro di tre spessori che convergono, vuote al centro. Dietro a chi entra in scena.
- Raggiera piena a due toni (`f-raggiera`): spicchi accento/carta da 9°, per ritratti e premi. Ferma. (Oggi gira sempre: basta.)
- Linee di velocità (`f-cine`): orizzontali, di tre spessori, che sfumano dal lato da cui arriva l'oggetto. Per GIOCA, per il furgone della fuga, per le carte appena pescate.
- In partita: solo per boss in arrivo e mossa finale, al massimo 0,4 secondi, poche linee disegnate a mano con `lineTo`.

### 4.7 Pulsante (`f-btn`)
- È una vignetta piccola che sporge: colore pieno, bordo 3px, ombra piena 4px, angoli vivi e lati storti. Etichetta in Bungee maiuscolo 17px, color inchiostro (o carta in B sopra pericolo e premio).
- Al tocco si sposta di 3px verso l'ombra e l'ombra sparisce. Nessun riflesso, nessuna sfumatura.
- Gerarchia: principale = accento (uno solo per schermata, `f-grande` alto 64px); secondario = carta; incasso/conferma = premio; vendere/cancellare = pericolo; spento = carta-2 con retino fitto e testo grigio-inchiostro.
- Altezza minima 48px (40px per i piccoli della barra di gioco); bersaglio del dito mai sotto 40px.

### 4.8 Pannello (impostazioni, elenchi, guida)
- Una `f-vig` di carta con la didascalia del titolo a cavallo dell'angolo.
- Righe separate da un filetto pieno d'inchiostro di 2px al 20%, oppure a fasce alterne carta / carta-2. **Mai tratteggi.**
- Interruttori: due caselle vicine (SÌ / NO), quella attiva d'accento; cursori del volume: barra `f-barra` con un bollo come manopola.

### 4.9 Carta
- **Carta dell'arma** (in partita e nel mazzo): vignetta orizzontale. A sinistra il disegno dell'arma su fascia del colore del suo elemento con retino; a destra il nome in Bungee 12,5–13px color inchiostro su carta; il costo in un cartellino `f-tag f-pericolo` con la goccia; il contatore "1/4" in una didascalia `f-dida f-ink` a cavallo dell'angolo in alto a sinistra; l'elemento in un bollo da 22px. Non te la puoi permettere = retino fitto sopra e cartellino in carta-2. Scelta = `f-scelta` e carta alzata di 4px.
- **Carta del personaggio** = **manifesto RICERCATO**: foglio di carta, testata "RICERCATO" in Bungee inchiostro, ritratto in una vignetta con il suo colore e le tacche dell'altezza dietro, nome in didascalia grande, soprannome/ruolo, "SEGNI PARTICOLARI" (il testo vero del personaggio), tre barre a tacche (attacco, difesa, supporto), la mossa, e il timbro inclinato "IN CAMPO" se è quello scelto. Un angolo fissato con la puntina.
- **Rarità** (non con colori nuovi): comune = bordo semplice; rara = doppio filetto; epica = doppio filetto + fascia d'accento; leggendaria = in più la raggiera dietro al disegno.

### 4.10 Titolo (`f-tit`, `f-tit-piatto`)
- Sulla pagina: Bungee, colore pieno (giallo in A, rosso in B), contorno d'inchiostro, ombra piena in basso a destra, ruotato di −2°. Misure: 44, 30, 22px.
- Dentro una vignetta di carta: `f-tit-piatto`, Bungee inchiostro senza contorno.
- Sopra il titolo può stare l'occhiello (`f-occhiello`), come sui giornali: "IL COLPO · N. 3 · MIAMI BEACH".
- Un titolo per schermata. Non si usa il giallo su fondo viola: non esiste più il viola.

### 4.11 Barra
- Piena (`f-barra`): alta 18px, bordo 2,5px, inclinata di −10°, colore piatto con il taglio d'inchiostro a destra; la parte vuota è carta-2 con retino. Vita = pericolo, avanzamento = premio, ricarica = accento.
- A tacche (`f-tacche`): cinque parallelogrammi 26×14px, pieni d'accento o vuoti. Per le statistiche da 1 a 5.
- In partita, le barre della vita sopra torrette e nemici: rettangolo 2px d'inchiostro, colore piatto, niente angoli tondi.
- Barra in alto della partita: fascia del colore del fondo chiusa sotto da un filetto d'inchiostro di 3px; dentro, vite in un bollo pericolo, sangue accumulato in un cartellino (`475` grosso e `/560` piccolo), ondata in didascalia, comandi in quattro pulsanti piccoli di carta.
- Barra di navigazione in basso (`f-schede`): tre linguette da schedario con gli angoli alti tagliati; quella attiva è d'accento e sale di 10px.

### 4.12 Figure e icone
- Le figure del gioco restano quelle di oggi. A boss, scagnozzi e torrette si aggiunge un **contorno d'inchiostro di circa 1,6px**, preparato una volta sola su una tela nascosta (negli esempi HTML: classe `f-contorno`).
- Icone nuove: SVG su griglia 48, tratto d'inchiostro 3px con giunzioni tonde, riempimenti piatti presi dalla palette, al massimo tre colori per icona.
- **Nessuna emoji**, da nessuna parte (oggi ce ne sono ancora in alcuni testi: vanno sostituite da icone disegnate).

### 4.13 Movimento
- Solo `transform` e `opacity`. Entrata tipica: la vignetta "sbatte" sulla pagina in 0,22s (`f-entra`). Le vignette di una pagina entrano una dopo l'altra, 60ms di distanza, nell'ordine di lettura.
- Niente raggiere che girano in continuazione, niente riflessi che scorrono, niente pulsazioni con bagliore.

## 5. Che cosa sostituisce la cucitura

| Oggi | Diventa |
|---|---|
| contorno tratteggiato dentro i riquadri | bordo d'inchiostro 3px + ombra piena; per i pezzi scelti, doppio filetto d'accento |
| tessuto a righine diagonali | carta piatta; ombra con il retino |
| fiocchi e nastri dei titoli ("BANDA E ARMI") | didascalia grande a cavallo della vignetta |
| etichette cucite sotto le icone del menu | didascalia sul bordo basso di ogni vignetta del menu |
| pulsanti a pillola lucidi | vignetta-pulsante piatta con ombra piena |
| alone luminoso su ciò che è scelto | doppio filetto d'accento, oppure timbro |
| contenuto bloccato in grigio | nastro della polizia di traverso + retino |
| tondini con bordo cucito | bolli: tondo, bordo d'inchiostro, colore piatto del personaggio |

## 6. Oggetti da rapina: quali e dove

| Oggetto | Dove | Classe pronta |
|---|---|---|
| Manifesto **RICERCATO** | carta di ogni membro della banda; scheda dei boss (con il timbro TRADITORE) | da costruire con `f-vig`, `f-timbro` |
| **Prima pagina di giornale** ("LA GAZZETTA DEL COLPO", testata inventata) | premio di fine missione ("EDIZIONE STRAORDINARIA"), sconfitta, sfida del giorno come strillo | `f-vig`, `f-occhiello`, `f-tit-piatto` |
| **Nastro della polizia** | contenuti chiusi (armi, capitoli, membri non ancora nella banda), avviso di boss | `f-nastro` |
| **Planimetria del caveau** | scelta dei capitoli e delle missioni, scheda delle armi, potenziamenti: linee di carta sul fondo, quadretti, quote | da costruire; vignetta `f-notte` |
| **Cartellino delle prove** | prezzi, quantità ("x3"), monete in alto, contatori | `f-tag` |
| **Fascette di banconote** | monete guadagnate, pacchetti del negozio | icona |
| **Gemme** | il malloppo ripreso ai boss (sette gemme, una per capitolo), avanzamento della storia | icona |
| **Cassaforte e borsone** | pacchetti e premi (già presenti: si ridisegnano con il contorno) | icona |
| **Puntina e filo rosso** | collezione e mappa dei capitoli come bacheca delle indagini | icona |
| **Timbri** ("INCASTRATI", "IN CAMPO", "FATTO", "TRADITORE") | stati, sopra la carta | `f-timbro` |
| **Confronto all'americana** (muro con le tacche dell'altezza) | la banda in fila nel menu e dietro ai ritratti | righe d'inchiostro + numeri |
| **Torcia** | solo palette A: cono di luce a retino dietro alla vignetta regina | `f-mezzatinta` |

Regola d'uso: **un oggetto per funzione, sempre lo stesso.** Il nastro vuol dire sempre "chiuso", il cartellino vuol dire sempre "numero", il timbro vuol dire sempre "stato". Al massimo due oggetti diversi per schermata, oltre a vignette e didascalie.

## 7. In partita (il costo conta)

- Il campo tiene i suoi **colori di scena** (sabbia, mare, bosco, asfalto): sono il disegno, non l'interfaccia, e non contano nei sei della palette. Però piatti: niente sfumature, ombre solo a retino o a macchia piena.
- Il campo è la vignetta regina della pagina: bordo d'inchiostro 3px tutto intorno, ridisegnato **una volta** su una tela nascosta a inizio missione (sentiero con bordo d'inchiostro, ombre a retino), poi solo copiato.
- Nessun `filter`, nessun `shadowBlur`, nessuna sfumatura ricalcolata a ogni fotogramma. Contorni, retini e scoppi si preparano una volta e si riusano.
- Nuvoletta dell'eroe: percorso tondo + codino, riempimento carta, tratto 3px; Bungee non serve, Fredoka 700 15px; massimo due righe.
- Onomatopee delle combinazioni: scoppio già pronto su tela nascosta (uno per tipo), scritta Bungee 26px ruotata −7°, prima l'inchiostro spostato di (3,5), poi il contorno, poi il colore.
- Flashback in bianco e nero: restano carta, carta-2, inchiostro e retino; un solo colore acceso, il pericolo.

## 8. Cosa NON fare

- Niente tratteggi, puntinati di bordo, cuciture, trame di tessuto. Nessun `dashed` o `dotted` in tutto il gioco.
- Niente viola, fucsia, blu elettrico di oggi; nessun colore fuori palette (nemmeno un grigio: i grigi sono retino).
- Niente sfumature di volume, riflessi lucidi, bagliori, ombre sfocate, vetro, neon.
- Niente pillole e angoli tondi (tranne nuvolette e bolli). Niente riquadri tutti uguali in griglia.
- Niente emoji. Niente immagini esterne, niente librerie.
- Niente testo sotto 13px; corpo del testo 15px; etichette dei pulsanti 15px o più.
- Non più di un'onomatopea grossa, un nastro e due elementi ruotati oltre i 3° per schermata. Il fumetto urla una volta per pagina.
- Niente personaggi, marchi, testate, scritte o stili riconoscibili di fumetti, film o giochi esistenti; le onomatopee sono generiche, i giornali hanno nomi inventati.
- Niente caricature di nazionalità o etnie; niente droga; niente scene sessuali; niente armi vere puntate in primo piano (le armi del gioco sono botti e trovate da banda).
- Niente "effetto fatto a macchina": simmetrie perfette dappertutto, testi finti, stelline sparse a caso, icone di stili diversi. Ogni cosa disegnata deve avere una funzione.
- Non ridefinire le classi di `base.css` nei singoli esempi: se manca qualcosa, si propone alla direzione.

## 9. I file della direzione

- `base.css` · palette e classi base (leggere i commenti in testa a ogni blocco).
- `font.css` · i due `@font-face` del gioco (Bungee, Fredoka), copiati pari pari.
- `figure.js` · le figure del gioco (banda, boss, torrette, nemici) esportate come immagini trasparenti, più nomi, testi, frasi e sentieri veri. Solo per gli esempi: nel gioco restano disegnate dal Canvas.
- `prova.html`, `prova.png`, `prova-360.png` · il foglio di prova con tutte le classi nelle due palette.
- `oggi/` · com'è il gioco adesso.
- `strumenti/` · `scatta.js` (screenshot, avvisa se la pagina sborda), `contrasto.js`, `estrai.js`, `oggi.js`.

Ordine di caricamento in ogni esempio: `font.css`, `base.css`, poi lo stile della pagina; `figure.js` prima dello script della pagina. Il `body` porta `pal-a` o `pal-b`.

## 10. Verificato e non verificato

Verificato:
- `base.css` gira in Chromium (Playwright) a 884px (due colonne da 430) e a 360px: viste le immagini `prova.png` e `prova-360.png`, nessuno sbordo orizzontale a 360.
- Contrasto di tutte le coppie della tabella, calcolato dal file `base.css` vero.
- `figure.js`: tutte le figure sono intere e ritagliate (vista la tavola `strumenti/figure-prova.png`).
- Gli screenshot di `oggi/` vengono dalla copia del gioco, non modificata.

Non verificato:
- Nessuna prova su un telefono vero né su Safari/iOS: `clip-path`, `mask` e `repeating-conic-gradient` sono usati già dal gioco attuale, ma queste classi lì non le ho viste girare.
- Il costo in partita: le regole del punto 7 sono pensate per non pesare, ma non è stato misurato niente.
- Le due palette non sono state provate sopra i sette campi di gioco (spiaggia, bosco, club…): lo dirà l'esempio della partita.
- Daltonismo: pericolo e premio si distinguono anche per posizione e forma, ma non ho fatto una simulazione.
- Le onomatopee e i nomi inventati (testata del giornale) non sono stati controllati contro marchi registrati.

## 11. Decisioni della fase finale (dopo la revisione dei tre esempi)

- **Monete**: una sola icona in tutto il gioco, il disco d'accento con l'anello (quella del premio). Il cartellino delle monete in alto è di carta, come quello del sangue in partita: cartellino di carta + icona colorata.
- **Gemme del bottino**: sette gemme in fila nella testata del menu, una per boss; piena (`--premio`) = ripresa, vuota (`--fondo-2`) = ancora in mano al boss, contorno del colore del testo sulla pagina. Stessa forma della gemma nella cassaforte del premio. È un elemento nuovo, proposto dalla direzione: oggi nel gioco non c'è.
- **Attrezzi**: gli oggetti da scasso (piede di porco, chiave inglese) sono sagome piene con contorno d'inchiostro, mai un solo tratto grosso: a tratto solo sembrano ganci.
- **Eccezione alla misura minima del testo**: i nomi delle armi sulle carte in partita (Bungee maiuscolo) scendono a 12,5px a 430 di larghezza e a 11px a 360; le linguette della barra in basso sono a 12,5px. Sono le uniche scritte sotto i 13px; tutto il resto resta da 13px in su.
- **Proposte dei grafici approvate**, da spostare in `base.css` quando si porta lo stile nel gioco: `f-dida` in Bungee 15px per le etichette delle vignette-pulsante; bollo "scelto" con doppio filetto d'accento; `f-btn`, `f-tag` e `f-dida` in misura `f-mini` per la barra di gioco e le carte; vignetta usata come pulsante.
- **Contorno delle figure della banda**: oggi è viola scuro. Quando si porta lo stile nel gioco va disegnato con `--ink`, come tutti gli altri bordi.
