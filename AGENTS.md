# FAT LIFE · Punto di partenza per ogni chat

Repository vittoriogagliardi-cmd/Fatlife-game. La base di sviluppo condivisa è develop. main è riservato alle release autorizzate da Vittorio. Non pubblicare né modificare main durante lo sviluppo dei moduli.

All’inizio di ogni sessione, anche nelle chat già aperte, leggi la revisione più recente della Design Bible nella cartella `Fat Life game` della Library. Al 30 dicembre 2026 il riferimento è `FAT-LIFE_Design-Bible_v2.49.md`. Se alle fonti è allegata una versione precedente, applica l’ultima revisione approvata. Recupera la testa attuale di `develop`, rileggi questo file e le ultime voci dei registri dei moduli interessati. Riallinea le modifiche locali senza perdere lavoro. Le chat non condividono automaticamente file temporanei o conversazioni.

## Master Control · 30 dicembre 2026

| Uso | Riferimento | Stato |
| --- | --- | --- |
| Base di sviluppo comune | [Play 05D](play05d.html) su `develop`, con 26 immagini in [play05b/](play05b/) | È la versione che assembla [build.mjs](build.mjs). Mantenerla fino al via libera di Vittorio per un’integrazione. |
| Ultima prova pubblicata | [Play 08](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=e8ffd56) · [sorgente e8ffd56](https://github.com/vittoriogagliardi-cmd/Fatlife-game/blob/e8ffd56d77e363fe1e3916c2089a1183378956d6/play08.html) | Prova separata per gli ambienti. La sezione dinamica è approvata. Gli asset conservano le singole approvazioni. |
| Regole comuni di design | Design Bible v2.49, §§ 2.1–2.3, 2.6, 3.1–3.3, 4–7 | Confrontare i nuovi studi con la geometria e la visibilità della Play 08. Il coordinamento delle chat lascia invariate entrambe le build. |

La 05D corrisponde alla [versione pubblicata 1d78cdd](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/1d78cddaadafd20e357f3635f6df4f6855fac99a). Per ispezionarla avviare un server HTTP dalla radice del progetto, aprire `play05d.html` e selezionare 2×. Il parametro `?test=aura` abilita la prova guidata dietro Big Sal’s. Conservare il percorso relativo delle immagini usato da `loadFacade`. Il selettore di zoom resta disponibile solo per il confronto nella 05D.

## Regole comuni a tutte le chat · Design Bible v2.49

- **Camera e interfaccia (§ 2.1).** Unica vista di gioco con **zoom fisso a 2×** dall’avvio, anche dopo una pausa o un cambio di settore. Escludere 3× e selettore di zoom dai nuovi lavori. Conservare lo scorrimento della camera e la scala indipendente dell’interfaccia.
- **Personaggi e props (§ 4).** Il writer è alto 48 px logici. Con viewport 960 × 540 e uscita 1920 × 1080, a 2× il writer è alto 192 px e la cella misura 256 × 128 px. Usare il writer come riferimento per NPC, arredi ed edifici. Applicare il fattore 48/54 una sola volta ai personaggi della vecchia scala, ombre comprese. Conservare gli appoggi ai piedi, le differenze di statura e le collisioni.
- **Visibilità (§ 2.2).** Quando uno o più edifici coprono il percorso, farli sfumare fino al basamento come nella Play 08. Mantenere bordo e interno scuro sull’impronta reale. Lasciare visibili writer, ombra, percorso, accessi e muri utilizzabili. Ripristinare il volume all’uscita. Riferimenti di circa 290 ms in apertura e 330 ms al ritorno, con soglie distinte. Una corte visibile resta integra. La sezione è solo visiva e conserva le collisioni.
- **Occlusioni residue.** Per ostacoli come la sopraelevata conservare la [maschera ellittica della 05D](https://github.com/vittoriogagliardi-cmd/Fatlife-game/blob/1d78cddaadafd20e357f3635f6df4f6855fac99a/play05d.html#L2310-L2420) attorno al writer. Entrambi gli assi sono già all’85% delle dimensioni di riferimento. Conservare gradiente, retinatura e tempi originali.
- **Quartiere e luce (§§ 2.3 e 3.1).** D2 Organic, dieci settori su nove isolati fisici. Carreggiate uniformi di quattro moduli fra i cordoli e due moduli di marciapiede per lato. Mantenere uniti lavanderia e Sound Avenue. Conservare due moduli tra Big Sal’s e Keys e tre tra Clothing e Leon’s. Luce fissa delle **18:30**. La D2-U con strade da sei moduli e il ciclo orario sono studi precedenti.

### Ambienti e proiezione

Usare la **griglia dimetrica 2:1** del [Test B HD](https://vittoriogagliardi-cmd.github.io/Fatlife-game/hd-b.html?build=c3f172c) per tutti i nuovi lavori. Tile logica 64 × 32 px, assi ±26,565°. Proiezione relativa u = 32(X−Y), v = 16(X+Y) − 4Z.

Marciapiede frontale di due moduli. A Big Sal conservare la facciata a Y = 0 e portare il cordolo a Y = 2. Riallineare quote, oggetti, percorsi e spawn senza comprimere le lastre. A Sound Avenue il bordo inferiore delle tende di barbiere, dischi e pizzeria è a 60 px logici dal marciapiede, pari a 240 px nell’uscita 1920 × 1080 a 2×. A Rivera conservare le quote esistenti.

Usare `project` e `screen` per proiezione e camera. Conservare impronte, soglie, pivot e appoggi in coordinate mondo. La griglia 44 × 44 appartiene al pilota storico. Verificare su quale versione di `sites`, `stops` e `solids` si basano le coordinate di ogni prova. Le posizioni della 05D vanno ricontrollate sulla D2 a quattro moduli prima di collocare oggetti e persone.

### Stato dei moduli al 30 dicembre 2026

- **[Environment](modules/environment/STATUS.md)** · 26 livelli HD nella Play 08, di cui nove aggiornati rispetto alla 07. Per il dettaglio a 2× usare Big Sal’s V4 e i prospetti Rivera e Luis V3. Clothing V2 con Tony’s Shoe Repair ha un’approvazione provvisoria. Sound City V1.1 è in prova. Distinguere il padiglione approvato di Willow dagli esterni di Willow e Handball & Hoops, presenti nella 08 e da valutare separatamente.
- **[NPC](modules/characters/STATUS.md)** · Cast 01 e resa dei cinque personaggi del Test 02 approvati. Dei 50 NPC della Play 08, 39 restano in zona e 11 hanno un percorso. Sono valori di questa prova. Otto passanti usano ancora gli sprite semplificati di `drawPerson`, tra cui Gloria alla lavanderia. Verificare le otto direzioni, gli appoggi e le attività del cast a 2×. I 100 statici S001–S100 sono una raccolta distinta. Il loro posizionamento segue mappa, edifici e props.
- **[Props](modules/props/STATUS.md)** · 132 studi P01–P132 nella raccolta Scala 48. Posizionamento sospeso fino al completamento della mappa e degli edifici. Verificare scala, sedute, impronte, sovrapposizioni e passaggi. Evitare una seconda riduzione degli asset già a scala 48.
- **Interfaccia** · I comandi della Play 08 sono in `play08.html`. La mappa offre dieci destinazioni e otto percorsi guidati. Conservare l’accesso al borsone, al Blackbook e alla serranda del cortile di Big Sal’s. Distinguere le superfici riservate ai futuri spot da quelle già interattive. Il Walkman apre le pagine NTS esterne.

I riferimenti di prova a 3× nei registri del 27 dicembre descrivono lo storico. Le verifiche correnti si eseguono a 2× secondo la Bible. Le proposte pendenti restano separate dal gioco condiviso.

### Responsabilità dei moduli

| Chat | Cartella di lavoro | Riferimenti in `play05d.html` |
| --- | --- | --- |
| Environment | `modules/environment/` | Terreno, strutture e luce · `blocks`, `sites`, `initWorld`, `wallData`, `updateLight` |
| NPC | `modules/characters/` | Writer e cast · `writer`, `roster`, `encounters`, correzioni in `initWorld`, `tickPeople`, `drawPerson` |
| Props | `modules/props/` | Ingombri e profondità · `solids`, `valid`, `behind`, `drawMoving` |
| Interfaccia | `modules/ui/` | Comandi, mappa e HUD · `overlay04`, `showMap`, `buttons` |

La 05D contiene il proprio codice di gioco. Le cartelle dei moduli conservano i contributi, gli studi e i registri delle chat. I vecchi `modules/*/index.js` vengono caricati solo dal pilota ISO. Nel resoconto distinguere la base di codice dalla versione usata come confronto visivo e indicare il punto di integrazione. Master Control coordina le modifiche comuni dopo il via libera.

Props cura tutti gli oggetti di scena e le animazioni degli oggetti selezionati. Per ogni sprite indica funzione, punto di appoggio, ingombro al suolo, eventuale collisione e stati di animazione. Environment concorda il posizionamento e lascia libero il fondale quando il prop viene integrato. NPC tiene conto degli ostacoli condivisi. Master Control verifica che l’oggetto compaia una sola volta, che il writer passi davanti e dietro correttamente e che restino accessibili le soglie.

Ogni chat cambia soltanto la propria cartella. Per modifiche trasversali coordinarsi nella chat di integrazione Master Control. Non riscrivere iso.html o index.html. Non committare dist. Per salvare un modulo autorizzato usa un commit mirato su develop con verifica della testa attesa, senza force push. Se la testa è avanzata, rileggi, integra e ripeti i test. Se lo stesso file contiene modifiche incompatibili, conserva entrambe le versioni e risolvi prima di scrivere. Una richiesta di sola preview resta locale.

### Sviluppo autonomo e approvazioni in Master Control

Environment, NPC e Props procedono in autonomia nei rispettivi moduli, secondo le decisioni confermate e le richieste della propria chat. A ogni avanzamento significativo, prova pronta o blocco, aggiungere una voce datata in STATUS.md nella cartella del modulo su develop. Per una prova da mantenere locale, registrare solo il riferimento alla preview privata se autorizzato, senza caricare l’asset su GitHub.

Indicare cosa è cambiato, link o riferimento alla prova, verifiche e limiti, eventuali dipendenze, prossimo passo e decisione richiesta a Vittorio. Usare gli stati In corso, Da approvare, Bloccato, Approvato o Da rivedere. Conservare lo storico e distinguere sempre le proposte dalle decisioni.

Master Control raccoglie i resoconti per Vittorio. Proseguire con le attività indipendenti mentre si attende una decisione. Attendere l’approvazione esplicita in Master Control prima di consolidare le proposte o integrarle nella build condivisa. La pubblicazione su main richiede una richiesta specifica.

## Build comune

**Verifiche dopo il via libera (§ 6).** Controllare a 2× l’avvio, la ripresa, i dieci settori in entrambi i sensi e il passaggio sotto le tende. Verificare che ora e zoom restino fissi. Confrontare ingresso e ritorno con MAPPA → VICOLI E CORTILI della Play 08. A [Rosa’s](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?tour=rosa&build=e8ffd56) controllare porta e muro, a Sound Avenue i due volumi, a Cypress Court il fronte integro, a Freight Yard la maschera residua. A Big Sal’s controllare basamento e cortile, ripristino della facciata, tenda, ingresso e riproiezione sulla serranda.

**Dipendenze della prova.** La Play 08 carica i file JavaScript di `play08/` e 26 WebP distribuiti fra `play06/` (9), `play07/` (8) e `play08/` (9). Considerare tutte le dipendenze in un’eventuale futura integrazione. L’assemblatore comune resta quello della 05D.

Dopo l’autorizzazione, `node build.mjs` con Node 18 o superiore copia la base 05D in `dist/index.html` e le facciate in `dist/play05b/`. Verificare avvio, mappa, caricamento delle facciate e modulo coinvolto. Consegnare hash del commit, test e limiti. Se non hai accesso al repository segnalalo senza dichiarare sincronizzazione.

### Archivio ISO

`build-iso.mjs` conserva il precedente assemblatore di `iso.html`, `core/world.js` e dei quattro `modules/*/index.js`. Il test `test44.py` riguarda quel pilota. Entrambi gli assemblatori scrivono in `dist/`. [Istruzioni del pilota ISO](https://github.com/vittoriogagliardi-cmd/Fatlife-game/blob/eb2dda15ee13d95657e08b3d341f12699eee1c10/AGENTS.md#build-comune). Per le verifiche sulla 05D usare il file di riferimento su `develop` e i controlli indicati sopra.
