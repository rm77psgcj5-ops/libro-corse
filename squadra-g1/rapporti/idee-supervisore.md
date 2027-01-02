# Il Colpo: America — giro di idee n. 1

Autore: il supervisore (cercatore fisso di idee). Destinatario: De Rossi, che assegna ai reparti.
Base di lavoro: la copia in sola lettura `fumetto/index.html` (3.520 righe). Nessun file del gioco è stato toccato.

Come leggere questo documento:
- **LETTO** = l'ho visto scritto nel codice della copia (indico le righe).
- **DEDOTTO** = conseguenza logica del codice letto, non provata in partita.
- **IPOTESI** = mia supposizione, da verificare.
- Sforzo: *piccolo* = una consegna breve di Chicco; *medio* = una consegna con collaudo; *grande* = più consegne.
- Priorità: 1 = subito, 2 = prossime consegne, 3 = futuro.

Documentazione esterna: la ricerca sul web ha risposto solo con titoli e riassunti; l'apertura delle pagine è bloccata dalla rete di questa sessione (provato un sito di enciclopedia: non raggiungibile). Quindi le idee nascono dal codice, dalla documentazione della piattaforma che ospita il gioco (letta con lo strumento interno, versione del contratto 0.2.114) e dall'esperienza sul genere. Nessuna idea copia personaggi, marchi o giochi esistenti.

---

## PRIMA ONDATA — cinque cose da fare subito

| # | Idea | Perché adesso | Sforzo | Reparto |
|---|------|---------------|--------|---------|
| 21 | Prova vera su due telefoni e chiusura dei buchi del duello | Il duello non è mai stato provato su due telefoni e nel codice ci sono buchi certi (vedi sotto) | medio | Collaudo + Chicco |
| 1 | Duello a orologio comune | Oggi chi non fa partire le ondate, o mette in pausa, non può perdere | medio | Dinamiche + Collaudo |
| 2 | Rivincita e "al meglio delle tre" | A fine duello oggi c'è solo "Riprova", che fa ripartire una sopravvivenza da soli | piccolo | Chicco + Grafica |
| 5 | Fumetti-saluto | Rende vivo l'avversario con pochissimo lavoro, ed è in linea col nuovo stile a fumetto | piccolo | Grafica + Ricerca |
| 3 | Armi pari | Oggi ognuno entra col proprio mazzo potenziato: fra un amico esperto e uno nuovo il duello è deciso in partenza | medio | Dinamiche |

Ordine consigliato: prima la 21 (senza la prova su due telefoni tutto il resto è costruito sulla sabbia), poi 1 e 2 insieme, poi 5 e 3.

---

## LO STATO VERO DELL'ONLINE DI OGGI

### Cosa c'è (LETTO, righe 3476-3516)

- Tutto l'online sta in una quarantina di righe. Usa la stanza condivisa dell'artifact (`claude.use('room')`) e **soltanto la "presenza"**: ogni giocatore pubblica il proprio stato (nome, dove si trova, sfida lanciata, sfida accettata o rifiutata, dati del duello) e legge quello degli altri. Non usa messaggi, non salva niente in rete.
- Schermata Online: nome del giocatore (14 lettere), scelta di una delle 7 mappe, elenco di chi ha il gioco aperto in quel momento con lo stato "nel menu / in partita / in duello", tasto Sfida / Annulla.
- Chi riceve la sfida vede un riquadro "X ti sfida a duello in [mappa]" con Accetta / Rifiuta.
- Il duello è una **sopravvivenza in parallelo**: ognuno gioca sul proprio telefono la stessa mappa in modalità senza fine. Ogni ondata superata manda all'altro un gruppo di nemici in più (2, poi 3, poi 4...; prima i più deboli, poi i più forti). Perde chi viene invaso per primo.
- In partita si vede una sola riga: "VS nome · Ondata n · Vite n".
- Se l'avversario sparisce dalla stanza per 8 controlli di fila, vinci "perché se n'è andato".
- I dati in arrivo sono trattati con prudenza (numeri limitati, testi accorciati): bene.
- Fuori da Claude, o da un collegamento pubblico, l'online si spegne e il gioco lo dice.
- Altre modalità: storia (7 capitoli x 5 missioni), sopravvivenza per mappa con record, sfida del giorno (premio una volta al giorno), bonus del giorno (+100 monete alla prima apertura), "Sfida un amico" che condivide solo un testo col punteggio.

### Buchi e difetti visti nel codice

Certi (LETTO):
1. **Chi non gioca non perde.** Nel duello le ondate partono solo quando il giocatore preme "Ondata" (o se ha l'automatico acceso). Chi non preme mai non viene mai invaso; i rinforzi mandati dall'altro restano in coda e arrivano solo alla sua prossima ondata (riga 3496). La regola "perde chi cade per primo" premia chi sta fermo.
2. **La pausa funziona anche in duello** (riga 3415): metti in pausa e aspetti che l'altro cada.
3. **La velocità è libera e diversa per ciascuno** (x1-x4, riga 3413): chi va piano rischia meno. Conviene andare lenti, cioè il contrario del divertimento.
4. **Aprire il menu durante il duello fa perdere a tavolino senza avviso** (riga 3514: se il menu è aperto durante un duello, entro mezzo secondo il duello è dato per perso). Chi voleva solo abbassare il volume ha perso, e non vede nemmeno una schermata che glielo dica.
5. **Accettare una sfida cancella la partita in corso.** Il riquadro della sfida compare anche in mezzo a una missione della storia; accettando parte subito il duello e la missione, con il suo salvataggio, viene buttata (righe 3512, 3497, 1572). Lo stesso succede a chi ha lanciato la sfida e intanto si è messo a giocare.
6. **Chi vince sente il suono della sconfitta.** La vittoria del duello passa dalla schermata di fine partita come "non vinta" (riga 3498), che suona il motivo della sconfitta (riga 3160); poi il titolo viene corretto in "DUELLO VINTO!".
7. **Il duello sporca il record di sopravvivenza e paga monete** come una sopravvivenza normale (riga 3158), anche se i nemici in più li ha mandati l'avversario.
8. **Nessuna rivincita, nessuna traccia.** A fine duello i tasti sono "Riprova" (sopravvivenza da soli) e "Mappe". Vittorie e sconfitte non vengono salvate da nessuna parte.
9. **Niente armi pari.** Ognuno usa il proprio mazzo, i propri livelli delle carte, le proprie vite e la propria classe (riga 1576 e funzione `stat`). In più la copia parte di base in modalità Demo con tutto sbloccato (riga 1466): due telefoni con impostazioni diverse giocano due giochi diversi.
10. **Se la stanza cade, il gioco non ci riprova** (riga 3482): l'online resta spento fino a ricaricare la pagina, e un duello in corso resta appeso senza finale.
11. **La sfida del giorno non è la stessa per tutti**: la missione scelta dipende da quante missioni ha sbloccato ciascuno (riga 1968). Due amici non possono confrontarsi.
12. **L'attacco non è una scelta.** I rinforzi partono da soli a ogni ondata superata: nel duello il giocatore non decide niente contro l'avversario.

Probabili (DEDOTTO, da verificare su due telefoni):
13. **Telefono in tasca = duello perso.** Quando la pagina va in secondo piano il gioco si mette in pausa (riga 3469) e con ogni probabilità la presenza sparisce: l'altro vince dopo circa 4 secondi. Una notifica o una telefonata bastano. Non c'è ritorno in partita.
14. **Con più di due persone nella stanza la tolleranza si accorcia.** Il conteggio degli "8 controlli" avanza anche a ogni aggiornamento di un terzo giocatore, quindi i 4 secondi possono diventare 2 o meno.
15. **Doppia sconfitta.** Se i due cadono a meno di mezzo secondo di distanza, ognuno si dichiara sconfitto prima di leggere l'altro: due "DUELLO PERSO", nessun vincitore.
16. **Duello fantasma.** Chi accetta parte subito, senza aspettare conferma: se lo sfidante ha annullato in quell'istante, chi ha accettato gioca contro nessuno.
17. **La sfida non scade.** Se l'altro non risponde, il riquadro resta sullo schermo di lui e lo sfidante resta in attesa finché non annulla a mano.

Fuori dal tema online, notato leggendo:
- La mossa dell'eroe a bersaglio è **spenta nel codice** (righe 1988 e 1994 cominciano con un'uscita immediata; il tasto è nascosto). Oggi l'unica mossa attiva è la "mossa finale". Vedi idea 13.
- Le emoji nei testi vengono ridisegnate come icone da una tabella (righe 559-580). Ogni testo nuovo deve usare solo i simboli già in tabella, altrimenti comparirebbe un'emoji vera.
- Da far valutare al proprietario, rispetto al limite sulle battute di provenienza: i soprannomi dei boss con il luogo ("il Siciliano", "da Pescara", "di Leonessa", "di Velletri") e la classe "Il Brasiliano" con la spiegazione sul calcio. Non sono battute offensive, ma sono sul confine della regola.
- Il contatore dei giorni di fila (`streak`) viene calcolato ma non usato. Va bene così: non deve mai diventare una punizione per chi salta un giorno.

### Cosa permette la piattaforma (LETTO nella documentazione della piattaforma, non provato)

- **Stanza**: oltre alla presenza esistono messaggi istantanei e sotto-stanze con un nome (utili per tavoli separati). I messaggi però di base sono riservati a chi può modificare la pagina e si possono aprire solo ai collaboratori, mai ai semplici visitatori: per questo restare sulla presenza, come fa oggi il gioco, è la scelta giusta. Nella stanza **niente resta**: chi arriva dopo non vede il passato.
- **Dati che restano**: la piattaforma offre un archivio condiviso che il gioco oggi non usa (nel codice c'è solo la stanza). Serve dichiararlo, chi scrive deve essere collegato con il proprio conto e avere un livello sufficiente; i semplici visitatori non scrivono. È la via per classifiche e salvataggi senza un nostro server, ma va deciso dal proprietario e provato da Chicco.
- **IPOTESI da verificare**: quanto può pesare la presenza, ogni quanto si può aggiornare, quanto ritardo c'è fra due telefoni, con che livello entrano gli amici invitati.

Quando sotto scrivo "server che oggi non abbiamo" intendo: un arbitro imparziale che fa i conti al posto dei telefoni (contro i bari), l'abbinamento con sconosciuti, le notifiche a gioco chiuso. Niente di questo serve per giocare fra amici.

---

## A. ONLINE

### 1. Duello a orologio comune  — priorità 1
- **Cosa vede e fa il giocatore**: conto alla rovescia "3, 2, 1" uguale sui due telefoni; poi le ondate partono da sole, con al massimo 8 secondi di respiro fra una e l'altra. Velocità uguale per tutti e due; pausa sostituita da un tasto "Mi arrendo" con conferma. Una barra in alto mostra chi è avanti.
- **Perché è divertente**: diventa una gara vera, testa a testa, che dura 5-8 minuti invece di una partita che si vince stando fermi.
- **Con la stanza che c'è**: tutto. Ognuno pubblica "pronto"; quando entrambi sono pronti parte il conto alla rovescia. Non serve sincronizzare gli orologi: basta la regola del respiro massimo, applicata su ciascun telefono.
- **Servirebbe un server per**: garantire che nessuno modifichi il proprio gioco per barare. Fra amici non serve.
- **Sforzo**: medio. **Rischi**: il ritmo va tarato (troppo serrato frustra chi è meno esperto); il blocco della velocità non deve toccare la storia. **Dipende da**: idea 21. **Reparto**: Dinamiche (Fancazzista per la taratura con le sue partite simulate), Collaudo.

### 2. Rivincita e "al meglio delle tre"  — priorità 1
- **Cosa vede e fa**: a fine duello una schermata sua, a fumetto: vincitore, ondata raggiunta da ciascuno, vite rimaste, e il tasto "Rivincita". Se l'altro accetta si riparte subito; in alto resta il punteggio della serata ("Marco 2 - 1 Luca").
- **Perché è divertente**: la rivincita immediata è quello che tiene due amici a giocare mezz'ora.
- **Con la stanza**: tutto; la rivincita è una sfida già compilata, il punteggio della serata sta nella presenza e in memoria sul telefono.
- **Server per**: niente.
- **Sforzo**: piccolo. **Rischi**: nessuno di rilievo; correggere insieme il suono sbagliato del vincitore e il record di sopravvivenza sporcato. **Dipende da**: niente. **Reparto**: Chicco; Grafica (Sboccolina) per la schermata.

### 3. Armi pari  — priorità 1
- **Cosa vede e fa**: lanciando la sfida si sceglie "Armi pari" (stesso mazzo di 6 armi, stesso livello, stesse vite, nessun vantaggio di classe) oppure "Ognuno col suo" (come oggi). Chi riceve la sfida lo legge nel riquadro prima di accettare.
- **Perché è divertente**: vince chi gioca meglio, non chi ha giocato di più. È la condizione per far provare il gioco a un amico nuovo senza umiliarlo.
- **Con la stanza**: tutto; la sfida porta con sé la sigla del mazzo comune.
- **Server per**: niente.
- **Sforzo**: medio (il calcolo delle armi legge in molti punti i potenziamenti personali). **Rischi**: dimenticare un potenziamento e lasciare un vantaggio nascosto; serve un controllo di Collaudo con due profili molto diversi. **Dipende da**: tabelle di Franchino per scegliere due o tre mazzi equilibrati. **Reparto**: Dinamiche (Franchino).

### 4. Manda tu i rinforzi  — priorità 2
- **Cosa vede e fa**: nel duello compaiono tre tasti d'attacco. Spendendo sangue si manda all'avversario un pacchetto a scelta: "Sciame" (tanti e deboli), "Blindati" (pochi e corazzati), "Famiglia" (con abilità: Svelti, Incendiari, Velenosi o Elettrici, secondo la mappa). Un fumetto avvisa l'altro: "Luca ti manda i Blindati!".
- **Perché è divertente**: ogni goccia di sangue diventa una scelta, difendermi o attaccare; e si può colpire il punto debole che si vede nel campo dell'altro (idea 6).
- **Con la stanza**: tutto. La presenza porta tre contatori, uno per tipo di pacchetto, come oggi porta il contatore unico.
- **Server per**: solo contro i bari.
- **Sforzo**: medio. **Rischi**: equilibrio (un pacchetto troppo conveniente decide tutto); tre tasti in più su uno schermo già pieno. **Dipende da**: idea 1; studio sul sangue di Fancazzista. **Reparto**: Dinamiche (Fancazzista, Marietto), Grafica per i tasti.

### 5. Fumetti-saluto  — priorità 1
- **Cosa vede e fa**: un tasto apre sei nuvolette pronte, con le battute dei sette della banda (per esempio "Bel colpo!", "Ahia.", "Ci rivediamo all'ondata 20", "Tutto qui?"). La nuvoletta compare sul telefono dell'altro, attaccata al ritratto del suo avversario. Al massimo una ogni pochi secondi.
- **Perché è divertente**: si sente che dall'altra parte c'è una persona. Nessun testo libero, quindi nessun rischio di insulti.
- **Con la stanza**: tutto; nella presenza va il numero della battuta e un contatore.
- **Server per**: niente.
- **Sforzo**: piccolo. **Rischi**: battute da scrivere dentro i limiti del proprietario (niente provenienze, niente volgarità pesanti); serve un tasto per zittirle. **Dipende da**: schede delle battute di Armando. **Reparto**: Ricerca (Armando) per i testi, Grafica (Spompilova) per le nuvolette.

### 6. Spia il campo avversario  — priorità 2
- **Cosa vede e fa**: toccando la riga "VS" si apre una miniatura della mappa dell'altro: dove ha messo le torrette, di che tipo, quante vite gli restano. Si chiude con un tocco.
- **Perché è divertente**: si impara dall'altro e si sceglie l'attacco giusto (idea 4). Dà la sensazione di guardare davvero la partita dell'amico.
- **Con la stanza**: sì; la presenza porta l'elenco compatto delle torrette (posizione, tipo, livello), aggiornato solo quando cambia. Non i nemici in movimento.
- **Server per**: vedere la partita dell'altro in movimento, fotogramma per fotogramma.
- **Sforzo**: medio. **Rischi**: peso della presenza (IPOTESI: il limite non è noto, va misurato); leggibilità su schermo piccolo. **Dipende da**: idea 21 per le misure. **Reparto**: Grafica (Spompinei, che ha già misurato le prestazioni).

### 7. Tabellone della stanza e tifo  — priorità 2
- **Cosa vede e fa**: chi entra mentre due amici duellano vede nella schermata Online il tabellone in diretta ("Marco contro Luca: ondata 14 a 12, vite 9 a 15") e può mandare un fumetto di tifo a uno dei due. Finito il duello può sfidare il vincitore.
- **Perché è divertente**: il terzo amico non resta a guardare un elenco di nomi; nasce il "chi vince resta in campo".
- **Con la stanza**: tutto; i dati dei duelli sono già visibili a tutti i presenti, oggi semplicemente non vengono mostrati.
- **Server per**: niente.
- **Sforzo**: piccolo-medio. **Rischi**: con più persone nella stanza va sistemato il difetto 14. **Dipende da**: idee 5 e 21. **Reparto**: Grafica (Sboccolina), Chicco.

### 8. Colpo in coppia  — priorità 2
- **Cosa vede e fa**: due amici dalla stessa parte. Ognuno difende la propria mappa, ma le vite sono una cassa comune; tra un'ondata e l'altra ci si può passare sangue ("Ti mando 100") e una volta per partita prestare la propria mossa finale all'altro. Si vince o si perde insieme; record di coppia per mappa.
- **Perché è divertente**: è la modalità per chi non ama scontrarsi, e per giocare con qualcuno meno esperto aiutandolo.
- **Con la stanza**: sì, con soli valori assoluti: ognuno pubblica le vite perse, il sangue regalato in totale e l'ondata; ogni telefono fa la somma.
- **Server per**: difendere davvero la *stessa* mappa in due con gli stessi nemici. Quello richiede un arbitro che tenga una sola partita per entrambi.
- **Sforzo**: medio-grande. **Rischi**: se uno dei due perde la linea la cassa comune si blocca (serve l'idea 22); taratura della difficoltà in due. **Dipende da**: idee 1 e 22. **Reparto**: Dinamiche (Marietto), Collaudo.

### 9. Sfida del giorno uguale per tutti  — priorità 2
- **Cosa vede e fa**: ogni giorno una prova identica per tutti (stessa mappa, stesso mazzo imposto, stessa regola speciale, per esempio "solo armi di fuoco" o "i nemici sono tutti Svelti"). Chi è nella stanza vede la classifica di oggi dei presenti. Si può riprovare quante volte si vuole; il premio resta uno al giorno come ora, e chi salta un giorno non perde niente.
- **Perché è divertente**: dà un argomento di cui parlare ("oggi quanto hai fatto?") e fa usare armi che uno da solo non sceglierebbe.
- **Con la stanza**: la prova uguale per tutti non richiede rete (si ricava dalla data, togliendo la dipendenza dai progressi personali). La classifica dei presenti sta nella presenza.
- **Server per**: la classifica che resta anche quando gli amici non sono collegati (oppure l'archivio della piattaforma, idea 12, o il codice dell'idea 10).
- **Sforzo**: medio. **Rischi**: le prove con mazzo imposto devono essere battibili da tutti (servono le simulazioni); non aggiungere premi che spingano a tornare per forza. **Dipende da**: idea 3 (stesso meccanismo del mazzo comune). **Reparto**: Dinamiche (Collaudatore 2 per le misure di difficoltà).

### 10. Sfida a distanza con codice  — priorità 2
- **Cosa vede e fa**: finita una sopravvivenza o la sfida del giorno, il tasto "Sfida un amico" crea un codice corto (più il testo da mandare in chat). L'amico lo incolla nel gioco quando vuole: gioca la stessa prova e vede una bandierina "qui è caduto Marco" sull'ondata da battere. A fine partita può rimandare il suo codice.
- **Perché è divertente**: si gioca contro un amico anche se non si è collegati nello stesso momento, che è il caso più frequente nella vita reale.
- **Con la stanza**: non serve nemmeno la stanza; funziona anche fuori da Claude. È l'evoluzione del tasto di condivisione che c'è già, che oggi manda solo una frase.
- **Server per**: niente. Un codice si può falsificare, ma fra amici non è un problema.
- **Sforzo**: piccolo-medio. **Rischi**: incollare un codice su telefono deve essere comodissimo; IPOTESI da verificare: se dentro Claude il collegamento condiviso può portare il codice con sé. **Dipende da**: idea 9 per le prove uguali. **Reparto**: Chicco; Collaudo.

### 11. Torneo della banda  — priorità 3
- **Cosa vede e fa**: con 3-8 amici nella stanza uno apre un torneo. Il gioco fa il tabellone, chiama gli incontri ("Tocca a Marco e Luca"), gli altri guardano dal tabellone (idea 7). Alla fine il podio disegnato a fumetto, con i ritratti della banda scelti da ciascuno.
- **Perché è divertente**: trasforma una serata fra amici in un evento.
- **Con la stanza**: sì finché tutti restano collegati; ognuno pubblica i propri risultati e ogni telefono ricostruisce il tabellone.
- **Server per**: un torneo che dura più giorni o che sopravvive a chi esce e rientra (oppure l'archivio della piattaforma).
- **Sforzo**: grande. **Rischi**: molti casi limite (chi abbandona, pareggi); senza le idee 1, 2, 7 e 22 non sta in piedi. **Dipende da**: 1, 2, 7, 22. **Reparto**: Chicco, Collaudo, Grafica per il podio.

### 12. Albo d'oro che resta e salvataggio fra telefoni  — priorità 3
- **Cosa vede e fa**: una bacheca che non sparisce: record di sopravvivenza per mappa fra gli amici, vittorie nei duelli, migliori della sfida del giorno. In più i progressi della storia seguono il giocatore se cambia telefono (oggi stanno solo nella memoria del singolo telefono).
- **Perché è divertente**: i risultati contano anche domani; si può superare un amico che oggi non c'è.
- **Con la stanza**: no, perché nella stanza niente resta.
- **Cosa serve**: o un nostro server, o l'archivio condiviso della piattaforma, che richiede: dichiararlo sull'artifact, amici collegati con il proprio conto e con un livello che permetta di scrivere, una scelta del proprietario su chi vede cosa. Da provare prima in piccolo.
- **Sforzo**: grande. **Rischi**: riservatezza (nomi e orari visibili), punteggi falsificabili, limiti di scrittura per i semplici visitatori. **Dipende da**: decisione del proprietario; prova tecnica di Chicco. **Reparto**: Chicco; il supervisore prepara la prova.

---

## B. INTERATTIVITÀ IN PARTITA

### 13. La mossa dell'eroe torna in campo  — priorità 2
- **Cosa vede e fa**: il tasto dell'eroe si riaccende. Si tocca il tasto, poi il punto della mappa: lì scoppia la mossa (zona che rallenta e ferisce). Ogni membro della banda la cambia a modo suo, con il gesto e la battuta delle schede di Armando.
- **Perché è divertente**: è l'unico momento in cui il giocatore colpisce di persona, con il dito, nel punto che sceglie. Oggi durante l'ondata può solo guardare o premere la mossa finale.
- **Sforzo**: piccolo-medio (il codice c'è già, è spento: righe 1988-1994). **Rischi**: capire perché era stata spenta (chiedere a Chicco) e ritararla per non rompere la difficoltà misurata. **Dipende da**: misure di Collaudatore 2. **Reparto**: Dinamiche (Marietto), Ricerca (Armando).

### 14. "Prendete quello!"  — priorità 2
- **Cosa vede e fa**: toccando un nemico (un boss, un colosso) gli compare sopra un mirino a fumetto e per qualche secondo tutte le torrette a tiro sparano a lui. Poi il mirino si ricarica.
- **Perché è divertente**: il giocatore dirige la banda invece di assistere; salva le partite all'ultimo nemico che sta per passare.
- **Sforzo**: medio. **Rischi**: toccare un nemico piccolo su telefono (serve un'area di tocco generosa e non deve confondersi con la costruzione); equilibrio con i boss. **Dipende da**: peculiarità dei boss di Marietto. **Reparto**: Dinamiche, Grafica (Spompinei).

### 15. Il malloppo che cade  — priorità 3
- **Cosa vede e fa**: ogni tanto uno scagnozzo porta un sacchetto di gioielli; abbattuto, il sacchetto resta a terra e il giocatore lo raccoglie con un tocco: sangue in più, oppure un piccolo aiuto (una riparazione, una ricarica della mossa). Resta lì fino a fine ondata, senza fretta.
- **Perché è divertente**: lega il tocco al tema del gioco (riprendersi il malloppo) e dà qualcosa da fare con le dita durante l'ondata.
- **Sforzo**: piccolo-medio. **Rischi**: non deve diventare un obbligo di toccare in continuazione; rispetta il tetto del sangue già esistente. **Dipende da**: studio sul sangue di Fancazzista. **Reparto**: Dinamiche (Fancazzista), Grafica.

### 16. Il piano fra un'ondata e l'altra  — priorità 2
- **Cosa vede e fa**: ogni due o tre ondate la banda propone due carte e se ne sceglie una per le ondate successive: per esempio "Miccia prepara le cariche: esplosioni più larghe" oppure "Dita d'Oro apre una cassa: sangue subito". Le carte cambiano secondo la mappa e i membri già entrati in banda.
- **Perché è divertente**: ogni partita sulla stessa mappa prende una piega diversa; fa vivere i sette personaggi anche dentro la partita, non solo nelle vignette. Nel codice le scelte esistono già nel racconto: qui entrano in gioco.
- **Sforzo**: medio. **Rischi**: troppe interruzioni spezzano il ritmo (mai in mezzo a un'ondata, mai in duello a orologio); ogni carta va tarata. **Dipende da**: tabelle di Franchino. **Reparto**: Dinamiche (Franchino), Ricerca (Armando) per le battute.

---

## C. CONTENUTI E MODALITÀ FUTURE

### 17. Colpi su commissione  — priorità 2
- **Cosa vede e fa**: un taccuino con una trentina di prove facoltative, senza scadenza: "Batti Gigio usando solo il ghiaccio", "Vinci senza mossa finale", "Non più di due torrette per tipo", "Fai 20 combinazioni in una missione". Ogni prova riuscita mette un timbro sul taccuino e sblocca un pezzo di estetica (una cornice, una posa della banda).
- **Perché è divertente**: dà motivi per rigiocare le 35 missioni in modi nuovi e fa scoprire armi e combinazioni ignorate.
- **Sforzo**: medio. **Rischi**: prove impossibili con certi mazzi (vanno simulate); nessun timer, nessuna prova che scade. **Dipende da**: misure di Collaudatore 2 e tabella di Franchino. **Reparto**: Dinamiche; Grafica (Grafico 4, 5, 6 per timbri e cornici: buon primo incarico).

### 18. La resa dei sette  — priorità 2
- **Cosa vede e fa**: sbloccata a storia finita. I sette boss uno dopo l'altro sulla stessa partita, ognuno sulla sua mappa, con le vite che non si ricaricano; fra un boss e l'altro si cambia un'arma del mazzo. Alla fine il tempo e le vite rimaste, da confrontare con gli amici (idee 9-10).
- **Perché è divertente**: è la prova finale per chi ha chiuso la storia, che oggi termina con i boss "scappati giurando vendetta" e poi non offre altro che la sopravvivenza.
- **Sforzo**: medio. **Rischi**: durata (deve stare in 15-20 minuti, con salvataggio fra un boss e l'altro); taratura. **Dipende da**: taratura dei boss di Fancazzista e peculiarità di Marietto. **Reparto**: Dinamiche (Marietto).

### 19. La pagina-ricordo a fumetto  — priorità 2
- **Cosa vede e fa**: dopo ogni boss battuto il gioco compone una tavola di tre vignette con i fatti veri della partita: l'arma che ha fatto più danno, il colpo critico più grosso, il momento più rischioso, il boss che scappa. Si salva nell'album e si può mandare agli amici come immagine.
- **Perché è divertente**: ogni vittoria lascia un ricordo personale, e un'immagine bella è il modo più naturale per far conoscere il gioco.
- **Sforzo**: medio. **Rischi**: peso e tempi di disegno su telefoni lenti; le tavole devono variare, altrimenti stufano alla terza. **Dipende da**: stile a fumetto guidato da Spompilova; gesti e battute di Armando e Gigio San. **Reparto**: Grafica (Spompilova responsabile).

### 20. Il colpo al contrario  — priorità 3
- **Cosa vede e fa**: per una volta si sta dalla parte dei boss. Con un budget si compone l'ondata (quanti scagnozzi, di quale famiglia, quando entra il boss) e la si lancia contro una difesa già piazzata. In seguito, online: uno attacca e l'altro difende, poi ci si scambia.
- **Perché è divertente**: ribalta il gioco, insegna come ragionano le ondate e apre il duello più ricco che si possa fare con questo gioco.
- **Con la stanza**: la versione a due regge con la sola presenza (l'attaccante pubblica la composizione dell'ondata, il difensore la gioca e pubblica l'esito).
- **Sforzo**: grande. **Rischi**: è quasi un secondo gioco; va fatto solo dopo che il duello di base è solido. **Dipende da**: idee 1, 3, 4. **Reparto**: Dinamiche (tutti e tre), Grafica.

---

## D. CURA E QUALITÀ

### 21. Prova vera su due telefoni e chiusura dei buchi  — priorità 1
- **Cosa vede e fa il giocatore**: un duello che non si rompe. In concreto: conferma prima di arrendersi dal menu; la sfida in arrivo durante una missione chiede "vuoi lasciare la missione?" e la salva; suono giusto per chi vince; il duello non tocca il record di sopravvivenza; tolleranza di 15-20 secondi se l'altro sparisce, con la scritta "Luca ha perso la linea, lo aspettiamo"; pareggio dichiarato se si cade insieme; la sfida scade da sola dopo 30 secondi.
- **Scaletta della prova** (due telefoni diversi, almeno uno vecchio): entrare dal collegamento invitati per nome; sfidare, rifiutare, annullare; duello completo; schermo spento a metà; notifica o telefonata a metà; ricaricare la pagina a metà; terzo telefono che entra ed esce; rete del telefono al posto della rete di casa. Per ogni passo annotare cosa si vede sui due schermi e dopo quanti secondi.
- **Perché conta**: i difetti da 4 a 7 e da 13 a 17 qui sopra si incontrano alla prima serata di gioco.
- **Sforzo**: medio (prova piccola, correzioni medie). **Rischi**: servono due persone e due telefoni veri: non si può simulare tutto. **Dipende da**: il proprietario o Chicco per i telefoni. **Reparto**: Collaudo (Collaudatore 1 sui difetti, Collaudatore 2 sulle misure dei ritardi).

### 22. Linea caduta, si rientra  — priorità 2
- **Cosa vede e fa**: se il telefono va in tasca o la pagina si ricarica, rientrando il gioco propone "Riprendi il duello con Luca"; la partita riparte da dove era, l'altro nel frattempo ha visto il conto dell'attesa. Se la stanza cade, il gioco riprova da solo a collegarsi e lo dice.
- **Perché conta**: su telefono le interruzioni sono la norma, non l'eccezione.
- **Con la stanza**: sì; il duello si salva sul telefono come già si salva la partita normale, e al rientro si ripubblica lo stato.
- **Sforzo**: medio. **Rischi**: chi esce apposta per prendere fiato (limite: un solo rientro, attesa massima); stati incrociati difficili da provare. **Dipende da**: idea 21. **Reparto**: Chicco, Collaudo.

### 23. Lo sparring e l'ingresso guidato  — priorità 2
- **Cosa vede e fa**: la schermata Online spiega in tre vignette come invitare un amico (oggi è una frase sola) e mostra chi è pronto. Se non c'è nessuno, si può provare il duello contro "lo Sparring", un avversario finto che avanza con un ritmo credibile e manda rinforzi: tre livelli.
- **Perché conta**: oggi chi apre Online da solo trova una pagina vuota; con lo sparring capisce subito cos'è il duello, e il Collaudo ha uno strumento per provare le regole senza due persone.
- **Sforzo**: piccolo-medio. **Rischi**: lo sparring deve dichiararsi finto, sempre. **Dipende da**: idea 1 per le regole; misure di Collaudatore 2 per il ritmo. **Reparto**: Collaudo, Grafica (Sboccolina).

### 24. La tessera della banda  — priorità 2
- **Cosa vede e fa**: ogni giocatore ha una tessera con il ritratto del personaggio scelto, il nome, duelli vinti e persi, record di sopravvivenza, arma preferita. Nell'elenco della stanza si vede la tessera degli altri al posto del solo nome.
- **Perché conta**: oggi due giocatori senza nome si chiamano entrambi "Giocatore" e di un duello non resta traccia.
- **Con la stanza**: sì; la presenza porta pochi numeri e la sigla del ritratto. I dati restano sul telefono di ciascuno (per farli restare in rete serve l'idea 12).
- **Sforzo**: piccolo. **Rischi**: numeri dichiarati da ciascuno, quindi non verificabili: vanno presentati come vanto fra amici, non come classifica ufficiale. **Dipende da**: idea 2. **Reparto**: Grafica (uno dei nuovi assunti, sotto Spompilova).

---

## COME TENERE VIVA LA RICERCA

**Regola**: un giro di idee a ogni consegna importante (una modalità nuova, un capitolo ridisegnato, una prova su telefoni veri, una decisione del proprietario). Il giro produce al massimo 5 idee nuove e aggiorna questo registro; non un elenco che cresce e basta.

**Cosa guardare ogni volta, in quest'ordine**:
1. **Il codice che è cambiato**: rileggere le parti online e modalità (cercare NET, duel, room, startLevel, dailyPick, showEnd) e aggiornare l'elenco dei buchi: quali chiusi, quali nuovi.
2. **I rapporti del Collaudo**: dove un giocatore si è fermato, annoiato o confuso. Ogni intoppo è un'idea di cura.
3. **I numeri delle Dinamiche**: armi mai usate, mappe troppo facili o difficili, durata media di una partita. Un'arma che nessuno usa chiede una prova che la valorizzi.
4. **La parola del proprietario**: cosa ha chiesto, cosa gli è piaciuto, cosa ha bocciato. Le idee bocciate si segnano con il motivo e non si ripropongono travestite.
5. **La piattaforma**: ricontrollare cosa offre l'artifact (oggi contratto 0.2.114: stanza, archivio condiviso, voce, movimento del telefono) perché cambia nel tempo e sposta il confine fra "si può con la stanza" e "serve un server".
6. **Il mondo fuori**, quando la rete lo permette: cosa fanno i giochi di difesa a torri a due giocatori, solo per capire le meccaniche generali, mai per copiare nomi, personaggi o grafica. Se la rete è bloccata, lo si scrive e si lavora dall'esperienza.
7. **La prova dei dieci secondi**: per ogni idea, scrivere cosa vede il giocatore nei primi dieci secondi. Se non si riesce a scriverlo, l'idea non entra.
8. **Il controllo dei limiti**: niente soldi veri, niente meccaniche di dipendenza o punizioni per chi salta un giorno, niente pressione a tempo fuori dalla partita, niente scene sessuali, niente droga, niente battute su provenienze, niente copie, niente emoji standard.

**Il registro**: ogni idea ha uno stato (nuova, assegnata, in prova, fatta, scartata con motivo) e il nome di chi l'ha in mano. A ogni giro: due righe su cosa è successo alle idee del giro precedente, e per quelle fatte la domanda "il giocatore se n'è accorto?" con la risposta del Collaudo.

**Chi fa cosa**: il supervisore scrive il giro e lo consegna a De Rossi; De Rossi assegna; i reparti rispondono con una stima e un primo rischio; Chicco decide cosa entra nel file vero; il proprietario ha l'ultima parola.

**Prossimo giro previsto**: dopo la prova su due telefoni (idea 21). Da lì usciranno le misure che oggi mancano: ritardo fra i telefoni, peso sopportabile della presenza, comportamento a schermo spento. Diverse idee di questa lista (6, 8, 11, 22) andranno riviste con quei numeri.
