# Scheda comune: il cast a fumetto di "Il Colpo: America"

Gioco: tower defense a fumetto, palette B "Albo d'epoca". Una banda riprende il bottino ai sette boss che l'hanno fregata.
Il proprietario ha approvato lo stile della prova (motociclista con bandana + boss Gigio) e vuole **la stessa prova per tutti gli altri**:
gli altri sei della banda e gli altri sei boss. È una PROVA su tavola: nel gioco non entra niente.

## File da leggere (sola lettura, NON modificarli)
- `/tmp/claude-0/s/975676098893/scratchpad/personaggi/personaggi.js` — il kit e i due personaggi approvati (`drawBikerF`, `drawGigioF`). Leggilo tutto: è il modello da seguire tratto per tratto.
- `/tmp/claude-0/s/975676098893/scratchpad/personaggi/tavola.png` — la tavola approvata (guardala).
- `/tmp/claude-0/s/975676098893/scratchpad/personaggi/oggi/<chiave>.png` — com'è oggi il tuo personaggio nel gioco (banda_pic, banda_mec, banda_tat, banda_cas, banda_aut, banda_art, boss_1 … boss_6). `oggi/tutti.png` li mostra tutti.
- `/tmp/claude-0/s/975676098893/scratchpad/personaggi/rapporto.md` — le note di chi ha fatto i primi due.
- NON toccare `/home/user/libro-corse` (niente modifiche al gioco, niente git).

## Regole di stile (identiche ai due approvati)
- Solo canvas 2D, Path2D in cache (usa `FUMKIT.P/F/S/FS/FSH/dot/mirror`), niente immagini, sfumature, shadowBlur, filtri, clip per fotogramma.
- Contorno seppia `FUMKIT.INK` con `FUMKIT.contorno(s)`; linee interne al 55%. Colori piatti, una sola tinta d'ombra, sempre a destra. Niente viola nei contorni, niente bagliori.
- **Stessa costruzione del Ciotto e di Gigio**: punto (x,y) a terra tra i piedi; a s=1 la figura è alta circa 110 px (cappelli alti possono sporgere un po' sopra); testa circa 40% dell'altezza, stessa larghezza di testa (±19,5) e stessa quota di occhi, naso e bocca. Riusa dal kit orecchie, naso, pugno, occhio, ombraTerra e, dove va bene, le sagome di scarpe/stivali e gambe (`FUMKIT.B`, `FUMKIT.G`).
- Le donne: stesse proporzioni e stessa mano, si distinguono per capelli, viso e vestiti. Niente sessualizzazione.
- Livelli di dettaglio come nei due approvati: `D1 = s>=.58`, `D2 = s>=1.35`; in campo (s≈0,4, cioè 44 px) restano solo sagoma, colori e il segno che lo fa riconoscere.
- `t` = secondi: solo un respiro leggero come nei due approvati (nessun buco tra i pezzi a t=0, al massimo e al minimo).
- **Codice colore**: la banda porta petrolio (`PETR`) + senape (`SENAPE`); i boss antracite (`ANTR`) + pomodoro (`POMO`). Ogni boss può avere UN accento personale, smorzato per stare in palette, su un solo capo o oggetto. Pelle: se servono altri toni, aggiungi una coppia base/ombra calda e piatta nel tuo file.
- **Riconoscibilità**: ogni personaggio deve restare lui (capelli, barba, oggetto, mestiere di oggi) ma ridisegnato con questa mano. In piccolo la sagoma deve bastare a distinguerlo dagli altri 13.
- **Limiti di contenuto**: nessuno stereotipo etnico, nazionale o regionale (né nei tratti né negli oggetti), niente cibo come gag, niente droga, niente scene sessuali, niente marchi o personaggi esistenti: tutto originale.

## Cosa consegni
1. Un file JS tuo (nome indicato nel tuo incarico) fatto così:
   `(function(root){var K=root.FUMKIT; root.FUM=root.FUM||{}; root.FUM.<chiave>=function(c,x,y,s,t){…}; …})(typeof window!=='undefined'?window:globalThis);`
   Una funzione per personaggio, chiavi indicate nell'incarico. Se ti serve un pezzo nuovo condivisibile, tienilo nel tuo file.
2. Una tua tavolina di controllo (html + png a densità 2, con Playwright: `require('playwright')`, `chromium.launch()` senza opzioni) con i tuoi tre personaggi: grandi (s≈2,3) accanto al Ciotto con bandana (`drawBikerF(...,2)`) o a Gigio per confronto; media da carta (s≈0,64); piccoli da campo (s≈0,4) su paglierino `#ecd7a6`, petrolio `#0f7378`, grigio asfalto `#8a8577`.
   **Guarda la foto e correggi**: almeno tre giri di correzione per personaggio (facce, mani, oggetti, lettura in piccolo). Confronta sempre con i due approvati: devono sembrare disegnati dalla stessa persona.
3. Misura il costo di disegno a s=0,4 (ms per personaggio, media su 2000 disegni) e riportalo.
4. Rapporto finale breve: com'è venuto ogni personaggio, le scelte fatte, cosa NON hai verificato. Scrivilo anche in un file `.md` (nome nell'incarico).
