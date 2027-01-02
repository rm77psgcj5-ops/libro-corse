# Lettering da fumetto per "Il Colpo: America"

Armando, ricerca G1. Prova: `prova.html` / `prova.png` (430 px, palette B). Il gioco non è stato toccato.

## 1. La raccomandazione

- **Dialoghi: Comic Neue 700** (OFL, 18,8 KB; 25,1 KB in base64). Tondo, aperto, ha la mano del letterista senza fare lo scarabocchio, accenti italiani puliti, è il più leggero fra i credibili.
- **Urla e onomatopee: Bangers** (OFL, 23,0 KB; 30,6 KB in base64). Inclinato e stretto: "DEFLAGRAZIONE" ci sta in 430 px e si riconosce subito come fumetto.
- **Titoli: resta Bungee.** I dialoghi cambiano voce, i titoli no. Totale aggiunto: circa **56 KB** in base64.

Due riserve oneste. Comic Neue nasce come versione ripulita del Comic Sans (font di Microsoft): non è una copia, ma la parentela si vede; se al proprietario dà noia, l'alternativa è **Shantell Sans 700**, più pieno e più leggibile a 12 px, che però pesa più del doppio (46,1 KB; 61,5 in base64). E a 12 px Comic Neue è più sottile del Fredoka di oggi: in partita usarlo da **13 px** in su.

Scartati: Patrick Hand (troppo stretto e leggero), Gochi Hand (illeggibile in piccolo), Kalam (scrittura a penna, più diario che fumetto), Luckiest Guy (buono e leggero, 17 KB, ma più cartellone che onomatopea).

## 2. Le convenzioni che contano per noi

| Cosa | Regola | Da noi |
|---|---|---|
| Maiuscolo | Il dialogo a mano è quasi sempre tutto maiuscolo | Nuvolette in maiuscolo; minuscolo solo per il sussurro e i testi lunghi |
| Enfasi | **Grassetto inclinato** su una o due parole, quelle che la voce calca | Il file è già grassetto: basta inclinare (`<b>` in corsivo sintetico) |
| La "I" | La I con le grazie si usa solo per il pronome inglese "I" | In italiano **sempre I semplice** |
| Punteggiatura | "?!" domanda incredula, "!!" grido; al massimo due segni. Sospensione: tre punti | Mai "!!!" o "?????" |
| Interlinea e forma | Stretta (1,05–1,1), righe centrate a rombo: corte sopra e sotto, lunga in mezzo | `line-height:1.08`, `text-wrap:balance`, 2–3 righe |
| Aria | Margine bianco intorno al testo, circa l'altezza di una lettera o più | Codino e bordo non toccano mai le lettere |
| Parlato | Ovale, **codino** curvo e appuntito verso la bocca, pezzo unico col corpo | 3 px, ombra piena 4 px |
| Pensiero | Nuvola a smerli, niente codino: **bollicine** sempre più piccole verso la testa | Tre bollicine |
| Urlo | Bordo **a punte** irregolari, lettere più grandi | Bangers |
| Sussurro | Tradizionalmente bordo tratteggiato, da noi **vietato** | Bordo sottile e **tremolante**, carta-2, niente ombra, corsivo minuscolo e piccolo |
| Didascalia | Rettangolo senza codino, voce del narratore: luogo, ora | Senape, corsivo maiuscolo |
| Onomatopea | Lettere disegnate, grandi, inclinate, colore pieno e contorno; il suono dà la forma | Bangers, −7°, una per schermata |

**"!" e "?" a fumetto:** li ho disegnati come due tracciati (cuneo che si assottiglia, punto grosso storto), con contorno e ombra piena. Non dipendono da nessun font, pesano meno di 1 KB e in canvas si usano con `new Path2D(...)` (stringhe `ESC` e `DOM` dentro `prova.html`). Usi: sopra la testa di chi è sorpreso, boss in arrivo ("!"), torretta che non può sparare ("?"), combinazioni ("?!").

## 3. Come portarlo nel gioco

Righe lette oggi in `index.html`; il file ha modifiche non salvate in git e le righe si spostano: cercare il testo indicato.

| Dove (cerca) | Oggi | Proposta |
|---|---|---|
| Frasi degli eroi, `if(G.say)` (r. 3282, canvas); testi in `FRASI` | Bungee 11,5 px | **Parlato**, Comic Neue 700 13 px, interlinea 14. `idle` in parlato (qualcuna, "Boh", in **pensiero**), `tiro` e `boss` in **urlo** con Bangers 15 px |
| Storia, `function showStory` (r. 2777), dentro `#ovStory` | testo unico in HTML | Narrazione in **didascalia**; le parti fra «…» in **nuvoletta** sotto il disegno, col codino verso chi parla (Comic Neue 15–16 px) |
| Boss sconfitto, `const AFTER=` e flashback `FLASH` | idem | Come sopra; flashback: didascalie color carta |
| Combinazioni, `CBN={` e `function drawTexts` (r. 2047) | Bungee | **Onomatopea** Bangers (BZZZT!, CRASH!, BOOOM!), sotto il nome in chiaro |
| Numeri e scritte volanti, `drawTexts` | Bungee | Restano Bungee (sono numeri) |
| Ingresso boss, `M[2].split(':')` (r. 3224) e scritta grande `strokeText(main` (r. 3160) | Bungee | **Urlo** a punte + "!" disegnato; Bangers solo per il grido |
| Suggerimenti `#info` (`function info(`) e `#tut` | riquadri | **Parlato** con il bollo di un membro della banda; avvisi secchi in **didascalia** |
| "RICERCATO", "PAUSA", barra boss, torrette | Bungee | Invariati: sono titoli e insegne |

**Perché funzioni anche in canvas** (tre cose):

1. Incorporare i due `@font-face` accanto a Bungee e Fredoka, con un commento con le righe di copyright e la licenza (l'OFL lo chiede).
2. Il canvas non aspetta il font: all'avvio chiamare `document.fonts.load("700 13px 'Comic Neue'")` e `document.fonts.load("20px Bangers")`, e se lì si prepara qualcosa su tela nascosta, rifarlo dopo.
3. `ctx.font="700 13px 'Comic Neue',Fredoka,sans-serif"`; l'enfasi con `italic 700`. La nuvoletta si disegna così: ombra, poi contorno a 6 px di corpo e codino, poi riempimento sopra: resta un pezzo solo. Corpo e codino vanno tracciati nello stesso verso, altrimenti si apre un buco dove si sovrappongono.

## 4. Non verificato

Nessun telefono vero né Safari/iOS; nessuna prova dentro il gioco né misura del costo per fotogramma; convenzioni scritte dalla mia conoscenza del mestiere, senza fonti consultate ora; leggibilità giudicata a occhio sullo screenshot.
