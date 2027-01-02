# Come applicare una proposta (pulsanti sagomati della pagina "Banda e armi")

File: `proposta<N>-frammento.html` (N = 1…7). Ogni frammento contiene un blocco `<style>` e un `<div class="tiles icx pN">` con i 7 pulsanti.

## Passi
1. Nel file del gioco, prima `<section class="pg">` (quella con `<div class="rib">BANDA E ARMI</div>`), sostituire **tutto** il `<div class="tiles">…</div>` (i 7 `<button class="tile …">` da `#mCards` a `#mArmi`) con il `<div class="tiles icx pN">…</div>` del frammento.
2. Copiare le regole del blocco `<style>` del frammento in fondo al CSS del gioco (devono stare DOPO le regole `.tile…` esistenti, righe ~112-172 e la media query di riga ~137).
3. Non toccare altro: `.rib`, `#bandRow`, `#nav` e lo sfondo restano identici.

## Cose da NON cambiare
- Gli id dei pulsanti: `mCards`, `mDeck`, `mLook`, `mSkin`, `mShop`, `mColl`, `mArmi` (i gestori di click li cercano per id al caricamento: il markup va messo nel sorgente, non iniettato dopo).
- Gli id interni che il gioco aggiorna via JS (riga ~3145): `cardsSub`, `coinsM`, `deckSub`, `lookSub`, `skinSub`, `collSub`. Sono tutti presenti nel frammento.
- La classe `tile` sui pulsanti (font, effetto :active). La classe nuova è `icb` — NON usare `ic`, esiste già nel gioco (`.ic{width:1.32em!important…}`, icone in linea) e rompe il layout.
- Le classi `wide` e `gold` non servono più e non vanno rimesse.

## Note tecniche
- Ogni SVG usa `<defs>` + `<use href="#…">` con id prefissati `icx<N>…` (nessuna collisione con il gioco). Stili 2-6 hanno anche un piccolo `<svg width="0" height="0">` iniziale con gradienti/pattern/filtro condivisi: va tenuto dentro il div.
- Peso: 22-33 KB per proposta (testo, nessuna immagine).
- Dimensioni: `.ig` alto 146 px per i due grandi (classe `xl`), 100 px per gli altri; si regola in una riga (`.tiles.icx .tile.icb .ig{height:…}`).
- Il badge monete (`#coinsM`) è la pillola in alto a destra di "Potenzia le armi".
- Proposta 2 (neon): usa un filtro SVG `feGaussianBlur`; su telefoni molto lenti è la più costosa da disegnare.
- Rigenerare/modificare: `lib.js` (disegni in `IC`, stili in `ST`), poi `node run.js [N]` e `node tavola.js`.
- Ogni stile usa un sottoinsieme dei disegni (es. banda: "confronto all'americana" oppure "stemma"); per scambiarli basta cambiare `set:{…}` dello stile in `lib.js`.
