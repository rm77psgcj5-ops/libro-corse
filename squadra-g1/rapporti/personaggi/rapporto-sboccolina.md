# Prova personaggi a fumetto — Il Ciotto e Gigio (squadra G1, Sboccolina)

**File:** `personaggi.js` (le due funzioni), `tavola.html` + `tavola.png` (il foglio), `oggi_*.png` (foto di oggi, prese dal gioco senza toccarlo).

## Le scelte
- **Una sola mano.** Stesso contorno seppia `#2a1a12` (linee interne al 55%), colori piatti, una sola tinta d'ombra sempre a destra, niente sfumature, bagliori o viola. Stesse proporzioni (testa = 40% dell'altezza) e stesso "kit": orecchie, naso e pugno sono gli stessi tracciati per tutti e due; stivale e scarpa hanno la stessa sagoma.
- **Codice colore:** la banda porta petrolio + senape, i boss antracite + pomodoro. Si capisce chi è buono e chi è cattivo anche a 44 px.
- **Il Ciotto:** occhiali da sole, chiodo di pelle, maglietta, jeans col risvolto, stivali con fibbia, guanti senza dita. Pugni sui fianchi: sagoma larga, da "grosso". Capelli castano scuro, mai biondi né lunghi.
- **Gigio:** gessato antracite, cravatta pomodoro, fedora con fascia, fazzoletto senape nel taschino, anello (sulla mano al bavero), ghette. Faccia furba, sbarbato: nessun cibo, nessun tratto etnico o regionale, niente droga. Tolta la polpetta che oggi ha in mano.
- **Retino a puntini:** provato sulla mascella, sembravano lentiggini: tolto dai personaggi. È rimasto solo nello sfondo della vignetta.

## Capelli: consiglio la variante 3, bandana (`variante = 2`)
È quella che si legge meglio in piccolo: una macchia senape in testa che fa subito "biker" e "banda", e non si confonde con i cappelli dei boss. Se il proprietario vuole vedere i capelli, la seconda scelta è il ciuffo alto (`variante = 1`): sagoma forte, molto da fumetto. L'all'indietro con basette (`0`) è la più sobria ma in piccolo è la meno riconoscibile.

## Per portare lo stile agli altri
1. Tenere il kit (testa, orecchie, naso, pugno, contorno, ombra a destra) e cambiare solo sagoma del corpo, vestiti e testa: circa 50 tracciati a personaggio.
2. Gli altri 6 della banda: petrolio + senape, ognuno con il suo attrezzo. Gli altri 6 boss: antracite + pomodoro, ognuno con un cappello o un dettaglio diverso.
3. Gli scagnozzi oggi sono il boss rimpicciolito con un accessorio: andrebbero ridisegnati più semplici (meno tracciati), perché sono tanti a schermo.
4. Nel gioco le pose cambiano (il Ciotto lancia, i boss camminano con `wob`): qui c'è solo la posa ferma con respiro. Servono le pose di lancio e di camminata, e l'aggancio ai look/skin esistenti.
5. Fuori dal disegno restano gag di cibo nei testi (attacchi «Sparapolpette!», «Lanciagnocco!») e nello scagnozzo di Gigio (cappello da cuoco e mestolo).

## Cosa ho verificato
- Tavola fotografata a densità 2 e guardata più volte; quattro giri di correzione (retino, pugni, capelli, fumetti, facce in piccolo).
- Le tre grandezze, su carta, paglierino, fondo scuro e grigio. A densità 1 (schermi vecchi) a 44 px la sagoma regge, le facce si semplificano.
- Respiro a t = 0, massimo e minimo: nessun buco tra i pezzi.
- Costo in Chromium senza scheda grafica, a 44 px: circa 0,22 ms il Ciotto e 0,25 ms Gigio (oggi 0,17 e 0,08). In campo sono circa 60 chiamate a personaggio, in grande circa 120.

## Cosa NON ho verificato
- **Non è montato nel gioco:** non ho scritto in `index.html`. Non ho visto i due personaggi sul campo vero, con i suoi sfondi, gli effetti e le animazioni.
- **Nessun telefono vero:** solo Chromium da tavolo; niente Safari/iPhone, niente misura dei fotogrammi su un telefono.
- **Originalità di Gigio:** l'ho disegnato da zero, ma non ho fatto un confronto sistematico con personaggi esistenti. Un boss con fedora e gessato è un tipo molto usato: serve un occhio umano.
- **Il «sugo»:** nel disegno su canvas di oggi ho trovato la polpetta in mano, non il sugo. Non so dove sia disegnato (forse in un'altra schermata).
- La scala `s` è mia (s = 1 ≈ 110 px di altezza, punto a terra tra i piedi): non è la stessa di `drawSanta`/`drawGnome`.
- Le scritte della tavola usano Inter, non i caratteri del gioco.
