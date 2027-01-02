# I 14 personaggi nuovi provati in azione (Marietto, squadra G1)

Prova fatta sulla copia `cast/gioco_prova.html`, telefono 390x844, densità 2, confrontando la stessa scena con `__vecchi=1`. Il gioco vero non è stato toccato. Nessun errore in console nelle prove.

Tavola: `azione.png`. Strisce complete: `foto/s_*.png` (azioni) e `foto/u1..u4.png` (schermate).

## Verdetto

Da fermi funzionano: si riconoscono, le proporzioni in campo reggono, barra della vita, gelo, bagnato, lampo del colpo e sconfitta restano agganciati. **Così come sono però non si possono montare**: in partita l'eroe non tira più, i boss sono sagome che dondolano, le skin comprate spariscono e in varie schermate il disegno è tagliato.

## 1. Inventario delle azioni

Righe riferite a `gioco_prova.html`.

### Eroe e compagni

| Azione | Dove | Oggi | Nella copia di prova |
|---|---|---|---|
| Fermo | `drawSanta` r.4425 | tic per classe: saltello (pugile), chiave che gira (Dita d'Oro), volante e piede (Freccia), bomba che rimbalza, chiave inglese, cilindro | **solo respiro**, quasi invisibile |
| Lancio | `THR` in `drawSanta`; `render` r.5182; `update` r.4150 | carica, rilascio, ritorno del braccio, oggetto che sparisce dalla mano, verso destra/sinistra | **manca**: resta solo la piega di tutto il corpo, più scia e proiettile |
| Mossa finale | `finale` r.4105, `heroAnimPre/Post` r.5124, `finFx` | capriola, onde, effetti, striscione | **funziona** (ruota tutto il disegno, ombra compresa, come oggi) |
| Mossa mirata | `heroCast` r.4098 | disattivata nel codice (`return` in testa) | non si prova |
| Frasi | `heroSay` r.3890, nuvoletta in `render` | nuvoletta a `FY-22` | funziona; **il cilindro del Mago entra nella coda** |
| Skin | `SKN`, `skHero` r.3550 circa | mantello e mascherina, foglie, casco | **non compare niente** |
| Aspetto | `P.look`, `lookOf`, `fixLook` r.5536 | oggi è fisso per classe | non è una scelta del giocatore: l'unica scelta da rispettare sono le skin |
| Livello carta | `clv('santa')` | nessun cambio visivo | niente da fare |
| Moto | `drawBike` r.4381, quando scala >= 2 | in copertina e nella scheda | **sparita** |
| Compagni in fila | `drawMember` r.3569, `render` r.5181 | piccoli, con tic | fermi; più scuri sullo sfondo scuro del cap. 7 |
| Tiri dei compagni | `update` r.4152 | nessun gesto | uguale a oggi |

### Boss

| Azione | Dove | Oggi | Nella copia di prova |
|---|---|---|---|
| Camminata | `drawEnemy` r.4861 (salto e inclinazione) + `wob` in `drawDude` r.4886 (gambe, braccia) | cammina | dondola, ma **gambe e braccia ferme** (l'aggancio butta via `wob`) |
| Verso | `drawEnemy`: specchia se `dx<0` | specchiato | **funziona**; gli oggetti cambiano mano e il tatuaggio di Lollo si specchia |
| Tiro base ogni 2,2 s | `update` r.4137 | nessun gesto, proiettile dalla pancia | uguale |
| 14 mosse | `bossMove` r.3644 | scritta, suono, effetti | uguale; nessuna posa, né oggi né con il nuovo |
| Scagnozzi di Leo | `bossMove` `minions` | escono dal corpo del boss | uguale |
| Colpito, gelato, bagnato, quasi morto | `drawEnemy` | lampo bianco, icone, barra | funziona; il lampo prende pancia e petto, non la faccia |
| Sconfitta | `hurt` r.4060 | scoppio e fuochi, sparisce | uguale |
| Ingresso | `annDraw` r.5060, manifesto | faccia grande nel riquadro | **personaggio piccolo**, molto vuoto sopra |
| Rabbia di Lollo | `update` r.4138 | solo scritta e velocità | uguale |
| Scagnozzi | `drawGnome(...,minion=1)` + `scagGear` | gnomi | restano vecchi |

## 2. Cosa ho visto nelle foto

- **Lancio** (tutte le 7 classi, 6 fasi): il petardo parte ma nessuna mano si muove. È il difetto più evidente, perché succede di continuo.
- **Fermo**: accanto a oggi l'eroe sembra una figurina.
- **Boss che cammina** (destra, sinistra, curva, tutti e 7): scivolano rigidi. Oggi muovono i piedi.
- **Boss in campo**: alti 48-57 px sul telefono (oggi 45-50), quindi non più piccoli, ma la testa è molto più piccola di quella di oggi e la faccia si legge meno.
- **Eroe in campo**: 80-98 px (oggi 75-96). La scala va bene. Il Freccia è molto più largo (127 unità contro 95).
- **Barra della vita**: al posto giusto per tutti.
- **Ombre**: il boss ha due ombre sovrapposte (quella di `drawEnemy` e quella del disegno nuovo). Poco visibile, ma è da togliere. Sull'eroe non c'è doppione.

## 3. Le altre schermate

| Schermata | Esito |
|---|---|
| Copertina | sta dentro per quasi tutti; senza moto. Freccia e Miccia sforano a destra di circa 28 su 340, Dita d'Oro di 10 |
| Scheda membro | **tagliati** Miccia (53 su 360), Freccia (52), Dita d'Oro (31): il personaggio è ancora centrato per far posto alla moto |
| Carte banda, collezione, riquadro del mazzo, tondini | Freccia, Miccia e Dita d'Oro escono a destra; gli altri bene |
| Pagina skin | le tre skin mostrano tutte il disegno originale |
| Mappe (tondo del boss) | personaggio intero e minuscolo, testa tagliata in alto |
| Guida, griglia boss | intero, piccolo, testa tagliata in alto |
| Guida, scheda boss | testa tagliata (anche oggi un po', col nuovo circa il doppio) |
| Storia dopo il boss ed epilogo | **sta benissimo**, è la schermata in cui rende di più. Nell'epilogo i boss si accavallano |
| Manifesto | piccolo e basso |
| Fine missione | non mostra personaggi |
| Duello online | la finestrella dell'avversario disegna solo armi e pallini (letto nel codice, r.5663): niente da fare |

## 4. Cosa serve per montarli, in ordine

Prima di tutto un cambio all'aggancio: oggi `drawSanta` e `drawGnome` escono subito. Il disegno nuovo deve ricevere `wob`, la fase del lancio e la skin, e lasciare fuori moto e mantello. Proposta: `FUM[k](c,x,y,s,t,{thr,dir,wob,skin,busto,ombra})`.

**Minimo perché non sembri peggio di oggi**

1. **Lancio** (7). Tre pose del braccio che tira: dietro la spalla, disteso, ritorno; oggetto nascosto dopo il rilascio; braccio a destra o sinistra secondo la mira. Pugile: un diretto del guantone.
2. **Camminata boss** (7). Gambe separate dal corpo, un piede su e uno giù di 3 unità seguendo `wob`; braccia che oscillano di pochi gradi. Il salto del corpo c'è già.
3. **Skin** (7 x 3). Ogni disegno dichiara tre punti (testa con raggio, petto, schiena) e `skHero` si disegna lì invece che su coordinate fisse. Senza questo, chi ha speso monete perde ciò che ha comprato.
4. **Tagli nelle schermate**. Rimettere la moto quando la scala è >= 2 (o centrare il personaggio) e ridurre di circa il 10% Freccia, Miccia e Dita d'Oro nei riquadri stretti.
5. **Ritratti dei boss** (manifesto, mappe, guida). Un'inquadratura a mezzo busto: stessa figura, scala maggiore, tagliata alla vita.

**Subito dopo**

6. **Un tic da fermo per classe**, come oggi: saltello, chiave che gira, volante, miccia che scintilla, chiave inglese, rosa o cilindro, sgasata per il Ciotto.
7. **Boss più leggibili**: scala da 0,66 a circa 0,78 e testa un po' più grande. Poi ricontrollare barra della vita e curve.
8. **Nuvoletta**: alzarla di una decina di unità, o abbassare il cilindro.
9. **Ombra** del boss una sola; lampo del colpo più alto, sulla faccia.
10. **Compagni in fila**: un filo chiaro attorno al contorno sugli sfondi scuri e un respiro sfasato.

**Miglioria, oggi non c'è**

11. Una posa "lancio" per i boss durante le mosse e una posa per il calcio in volo di Lollo.

## 5. Coerenza con nemici e scagnozzi

Stona, ma in modo sopportabile per una fase di passaggio. Il boss nuovo ha contorni spessi, ombreggiatura e proporzioni da fumetto; picciotti, galoppini e scagnozzi sono piatti, testoni e con occhi a pallino. Il fatto che il boss sia diverso aiuta a riconoscerlo. Due problemi veri:
- **lo Spaccaossa è alto quanto il boss (55 px) e molto più largo**: il boss non sembra più il capo;
- i boss vecchi avevano la testa grande come gli altri nemici, i nuovi no: accanto sembrano più lontani.

Consiglio: ingrandire i boss (punto 7) e mettere gli scagnozzi nella lista del prossimo ridisegno.

## Cosa non ho verificato

- Telefono vero, altri formati (tablet, orizzontale), fluidità e tempi (li misura Franchino).
- Suoni, vibrazione, tutorial, prologo.
- Sfida del giorno, sopravvivenza, aloni delle famiglie di nemici sopra il boss nuovo.
- Duello online in esecuzione (solo lettura del codice).
- Finestre carte, potenziamento, pacchetti e negozio, dove compare l'icona dell'eroe.
- Skin in campo solo sul Ciotto (nella pagina skin ho visto i primi tre della banda).
- La rabbia di Lollo solo di sfuggita.
- Le animazioni sono fotogrammi a istanti fissati con orologio simulato: non ho guardato un filmato continuo.
