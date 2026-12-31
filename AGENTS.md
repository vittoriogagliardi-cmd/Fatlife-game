# FAT LIFE · Punto di partenza per ogni chat

Repository vittoriogagliardi-cmd/Fatlife-game. La base di sviluppo condivisa è develop. main è riservato alle release autorizzate da Vittorio. Non pubblicare né modificare main durante lo sviluppo dei moduli.

All’inizio di ogni sessione, anche nelle chat già aperte, leggi la revisione più recente della Design Bible nella cartella `Fat Life game` della Library. Al 31 dicembre 2026 il riferimento è `FAT-LIFE_Design-Bible_v2.55.md`. Se alle fonti è allegata una versione precedente, applica l’ultima revisione approvata. Recupera la testa attuale di `develop`, rileggi questo file e le ultime voci dei registri dei moduli interessati. Riallinea le modifiche locali senza perdere lavoro. Le chat non condividono automaticamente file temporanei o conversazioni.

## Master Control · 31 dicembre 2026

| Uso | Riferimento | Stato |
| --- | --- | --- |
| Base di sviluppo | [Play 08.3](play08.html) in prova su `develop` · [0af5734](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/0af5734644ca98ed67d1c3ce86f6066eb197d479) | Partire da qui per sviluppo, integrazione e prove in tutti i moduli. [build.mjs](build.mjs) genera `dist/index.html`. |
| Build ufficiale | [Play 08.2](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=025dd05) · sviluppo [3ebde05](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/3ebde0561fc0fee6ce27b0c33110e817c8f91367) · pubblicazione [025dd05](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/025dd051263dfe4b74f17223afa7807610511fc1) | I 43 file comprendono la pagina, nove script, 26 livelli HD, cinque immagini dei props, un atlante dei personaggi e la sequenza di apertura. Conservare indirizzo e salvataggi della 08. |
| Regole comuni di design | Design Bible v2.55, §§ 2.1–2.3, 2.6, 3.1–3.3, 4–7 | Helvetica confermata. La prossima interfaccia deve conservare la scelta visiva delle cassette. |
| Studi di interfaccia | [LCD 01](modules/ui/lcd01/README.md) e [LCD 02](modules/ui/lcd02/build.cjs) | Prove separate sulla 08.3. La direzione grafica della minimappa è confermata. Ingombri, comandi e integrazione restano da approvare. |

**Allineamento del 31 dicembre** · Confronto tra `main` a `025dd05` e `develop` a [7cd8b34](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/7cd8b34c404597dfafae22be0fcb47e2c28fae68). Le correzioni della 08.3 attendono la verifica su iPad di panchine, appoggi degli oggetti e sguardi degli NPC. Valutare la LCD 02 separatamente. Per riprendere il lavoro usare sempre l’ultima revisione di `develop`.

La [Play 05D](play05d.html) e le immagini in [play05b/](play05b/) rimangono in archivio per confronto. Le prove 06 e 07 sono storiche. Le cartelle `play06/` e `play07/` contengono risorse ancora necessarie alla 08. La Bible v2.6 in `modules/environment/` è una copia storica.

## Regole comuni a tutte le chat · Design Bible v2.55

- **Camera e interfaccia (§ 2.1).** Unica vista di gioco con **zoom fisso a 2×** dall’avvio, anche dopo una pausa o un cambio di settore. Escludere 3× e selettore di zoom dai nuovi lavori. Conservare lo scorrimento della camera e la scala indipendente dell’interfaccia.
- **Personaggi e props (§ 4).** Il writer è alto 48 px logici. Con viewport 960 × 540 e uscita 1920 × 1080, a 2× il writer è alto 192 px e la cella misura 256 × 128 px. Usare il writer come riferimento per NPC, arredi ed edifici. Applicare il fattore 48/54 una sola volta ai personaggi della vecchia scala, ombre comprese. Conservare gli appoggi ai piedi, le differenze di statura e le collisioni.
- **Visibilità (§ 2.2).** Quando uno o più edifici coprono il percorso, farli sfumare fino al basamento come nella Play 08. Mantenere bordo e interno scuro sull’impronta reale. Lasciare visibili writer, ombra, percorso, accessi e muri utilizzabili. Ripristinare il volume all’uscita. Riferimenti di circa 290 ms in apertura e 330 ms al ritorno, con soglie distinte. Una corte visibile resta integra. La sezione è solo visiva e conserva le collisioni.
- **Occlusioni residue.** Per ostacoli come la sopraelevata conservare la [maschera ellittica della 05D](https://github.com/vittoriogagliardi-cmd/Fatlife-game/blob/1d78cddaadafd20e357f3635f6df4f6855fac99a/play05d.html#L2310-L2420) attorno al writer. Entrambi gli assi sono già all’85% delle dimensioni di riferimento. Conservare gradiente, retinatura e tempi originali.
- **Quartiere e luce (§§ 2.3 e 3.1).** D2 Organic, dieci settori su nove isolati fisici. Carreggiate uniformi di quattro moduli fra i cordoli e due moduli di marciapiede per lato. Mantenere uniti lavanderia e Sound Avenue. Conservare due moduli tra Big Sal’s e Keys e tre tra Clothing e Leon’s. Luce fissa delle **18:30 di Big Sal’s** su tutti i settori. Preservare le luci locali. Non applicare al terreno filtri di luminosità, contrasto o saturazione in base al settore del writer. La D2-U con strade da sei moduli e il ciclo orario sono studi precedenti.
- **Tipografia e interazioni (§§ 5.1–5.3).** Usare Helvetica per i testi di sistema su canvas e HTML, con Helvetica Neue, Arial e sans-serif come alternative. Preservare loghi, insegne e lettering disegnato. Il [modulo tipografico](modules/ui/typography.cjs) è applicato nelle prove LCD. L’integrazione nella pagina condivisa resta aperta. Ridurre al minimo schermate e passaggi.

### Ambienti e proiezione

Usare la **griglia dimetrica 2:1** del [Test B HD](https://vittoriogagliardi-cmd.github.io/Fatlife-game/hd-b.html?build=c3f172c) per tutti i nuovi lavori. Tile logica 64 × 32 px, assi ±26,565°. Proiezione relativa u = 32(X−Y), v = 16(X+Y) − 4Z.

Marciapiede frontale di due moduli. A Big Sal conservare la facciata a Y = 0 e portare il cordolo a Y = 2. Riallineare quote, oggetti, percorsi e spawn senza comprimere le lastre. A Sound Avenue il bordo inferiore delle tende di barbiere, dischi e pizzeria è a 60 px logici dal marciapiede, pari a 240 px nell’uscita 1920 × 1080 a 2×. A Rivera conservare le quote esistenti.

Usare `project` e `screen` per proiezione e camera. Conservare impronte, soglie, pivot e appoggi in coordinate mondo. La griglia 44 × 44 appartiene al pilota storico. Verificare su quale versione di `sites`, `stops` e `solids` si basano le coordinate di ogni prova. Ricontrollare le posizioni ereditate dalla 05D sulla D2 Organic della 08 prima di collocare oggetti e persone.

### Stato dei moduli al 31 dicembre 2026

- **[Environment](modules/environment/STATUS.md)** · Nella 08.3 controllare il passaggio davanti, dietro e alle estremità delle quattro panchine a Cypress, Willow e Public School. La posizione dei piedi determina se l’arredo copre parte del personaggio. 26 livelli HD nella Play 08, di cui nove aggiornati rispetto alla 07. Per il dettaglio a 2× usare Big Sal’s V4 e i prospetti Rivera e Luis V3. Clothing V2 con Tony’s Shoe Repair ha un’approvazione provvisoria. Sound City V1.1 è in prova. Distinguere il padiglione approvato di Willow dagli esterni di Willow e Handball & Hoops, presenti nella 08 e da valutare separatamente.
- **[NPC](modules/characters/STATUS.md)** · Cast 01 e resa dei cinque personaggi del Test 02 approvati. Dei 50 NPC della Play 08, 39 restano in zona e 11 hanno un percorso. Sono valori della base adottata. Otto passanti usano ancora gli sprite semplificati di `drawPerson`, tra cui Gloria alla lavanderia. Verificare le otto direzioni, gli appoggi e le attività del cast a 2×. La 08.2 aggiunge 100 statici S001–S100 nei dieci settori. Partire da [residents.js](modules/characters/static100/residents.js) per le coordinate e le viste N01–N10. L’atlante è già ridimensionato. Verificare che siano liberi i percorsi degli 11 passanti e le soglie. Nella 08.3 le 66 pose specchiate in `mirroredPoses` devono conservare il punto di appoggio. Verificare la distribuzione e gli sguardi a Cypress N03, Willow N05 e Ramos N08.
- **[Props](modules/props/STATUS.md)** · 132 studi P01–P132 nella raccolta Scala 48. La configurazione V3 di `modules/props/v3/` è attiva. Inizializzare gli ingombri con `dressing.init()` prima di `prepareStreets()`. A parità di 294 elementi, gli ingombri di Props V3 passano da 161 nella 08.2 a 167 nella 08.3. Verificare le trasparenze del carrello P36, gli appoggi di cartoni e cassette, le sedute e i passaggi. Evitare una seconda riduzione degli asset già a scala 48.
- **[Interfaccia](modules/ui/STATUS.md)** · I comandi della Play 08 sono in `play08.html`. Conservare la [splash Motion 02](modules/ui/uncle-daf/) e l’avvio con un solo tocco su PRESS START. La mappa offre dieci destinazioni, otto percorsi guidati e 33 viste, di cui dieci in MAPPA → VISTE → NPC. Il comando ERBACCE è in MAPPA → VISTE. Conservare l’accesso al borsone, al Blackbook e alla serranda del cortile di Big Sal’s. Distinguere le superfici riservate ai futuri spot da quelle già interattive. La LCD 01 prova borsone a sinistra e minimappa circolare a destra. Nella LCD 02 si cammina toccando il settore sulla mappa, si sceglie il colore alla porta di Big Sal’s e si disegna con gli stessi comandi nel Blackbook e sulla serranda. L’orologio è nascosto nelle prove LCD e la luce resta fissa.
- **Walkman · prossima build.** La 08.2, la 08.3 condivisa e la LCD 01 hanno già EJECT per scegliere fra cinque cassette. La LCD 02 usa i tasti di scorrimento. Conservare la prova attuale e reintrodurre la scelta visiva nella prossima interfaccia ridotta. La selezione cambia nastro, Play apre la pagina esterna di NTS.
- **Gameplay.** In Mott Haven sono accessibili il borsone, la scelta del colore da Big Sal’s, il Blackbook e la serranda del cortile. Gli altri spot richiedono interazioni dedicate. Gli inseguimenti sono disattivati. La progressione, l’economia e le crew rivali restano da sviluppare per la mappa.

I riferimenti di prova a 3× nei registri del 27 dicembre descrivono lo storico. Le verifiche correnti si eseguono a 2× secondo la Bible. Le proposte pendenti restano separate dal gioco condiviso.

### Responsabilità dei moduli

| Chat | Cartella di lavoro | Riferimenti in `play08.html` |
| --- | --- | --- |
| Environment | `modules/environment/` | Terreno, strutture e luce · `blocks`, `sites`, `initWorld`, `wallData`, `loadFacade`, `updateLight`, `sectionTarget`, `updateSection`, `displaySection` |
| NPC | `modules/characters/` | Writer e cast · `writer`, `roster`, `encounters`, correzioni in `initWorld`, `tickPeople`, `drawPerson`, `placeResidents`, `drawResident` |
| Props | `modules/props/` | Ingombri e profondità · `solids`, `fixture`, `valid`, `clear`, `behind`, `drawMoving`, `paintActor` |
| Interfaccia | `modules/ui/` | Comandi, mappa e HUD · `dafIntro`, `overlay04`, `showMap`, `showViews`, `buttons`, `try08`, `reverse08` |

La logica della Play 08 è in `play08.html`. I dati grafici sono in `play08/`, nei livelli HD e in `modules/props/v3/`, `modules/characters/static100/` e `modules/ui/uncle-daf/`. Le cartelle dei moduli conservano i contributi, gli studi e i registri delle chat. I vecchi `modules/*/index.js` vengono caricati solo dal pilota ISO. Nel resoconto indicare il commit di partenza su `develop` e il punto di integrazione. Master Control coordina le modifiche comuni dopo il via libera.

Props cura tutti gli oggetti di scena e le animazioni degli oggetti selezionati. Per ogni sprite indica funzione, punto di appoggio, ingombro al suolo, eventuale collisione e stati di animazione. Environment concorda il posizionamento e lascia libero il fondale quando il prop viene integrato. NPC tiene conto degli ostacoli condivisi. Master Control verifica che l’oggetto compaia una sola volta, che il writer passi davanti e dietro correttamente e che restino accessibili le soglie.

Ogni chat cambia soltanto la propria cartella. Per modifiche trasversali coordinarsi nella chat di integrazione Master Control. Non riscrivere iso.html o index.html. Non committare dist. Per salvare un modulo autorizzato usa un commit mirato su develop con verifica della testa attesa, senza force push. Se la testa è avanzata, rileggi, integra e ripeti i test. Se lo stesso file contiene modifiche incompatibili, conserva entrambe le versioni e risolvi prima di scrivere. Una richiesta di sola preview resta locale.

### Sviluppo autonomo e approvazioni in Master Control

Environment, NPC e Props procedono in autonomia nei rispettivi moduli, secondo le decisioni confermate e le richieste della propria chat. A ogni avanzamento significativo, prova pronta o blocco, aggiungere una voce datata in STATUS.md nella cartella del modulo su develop. Per una prova da mantenere locale, registrare solo il riferimento alla preview privata se autorizzato, senza caricare l’asset su GitHub.

Indicare cosa è cambiato, link o riferimento alla prova, verifiche e limiti, eventuali dipendenze, prossimo passo e decisione richiesta a Vittorio. Usare gli stati In corso, Da approvare, Bloccato, Approvato o Da rivedere. Conservare lo storico e distinguere sempre le proposte dalle decisioni.

Master Control raccoglie i resoconti per Vittorio. Proseguire con le attività indipendenti mentre si attende una decisione. Attendere l’approvazione esplicita in Master Control prima di consolidare le proposte o integrarle nella build condivisa. La pubblicazione su main richiede una richiesta specifica.

## Build comune

**Verifiche comuni (§ 6).** Controllare a 2× l’avvio, la ripresa, i dieci settori in entrambi i sensi e il passaggio sotto le tende. Verificare che ora e zoom restino fissi. Confrontare ingresso e ritorno con MAPPA → VICOLI E CORTILI della Play 08. A [Rosa’s](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?tour=rosa&build=025dd05) controllare porta e muro, a Sound Avenue i due volumi, a Cypress Court il fronte integro, a Freight Yard la maschera residua. In MAPPA → VISTE → NPC verificare VAI SUBITO e A PIEDI, compresi i tavoli di Cypress e Willow. A Big Sal’s controllare basamento e cortile, ripristino della facciata, tenda, ingresso e riproiezione sulla serranda.

**Verifica delle prove LCD.** Dopo l’assemblaggio comune, eseguire `node modules/ui/lcd01/build.cjs` e poi `node modules/ui/lcd02/build.cjs`. Confrontare `dist/lcd01.html` e `dist/lcd02.html` su iPad. Verificare gli spazi al tocco, il percorso sulla minimappa, la scelta del colore e il ritorno in strada dopo il disegno. Tour e viste tecniche rimangono nella pagina comune e nella LCD 01.

**Assemblaggio.** Dalla radice di `develop` eseguire `node build.mjs` con Node 18 o superiore. L’assemblatore verifica la pagina, la sequenza di avvio e il PNG in `modules/ui/uncle-daf/`, i 100 ID, le dieci viste e l’atlante in `modules/characters/static100/`, i cinque script di `play08/`, i tre script e le cinque immagini di `modules/props/v3/` e i 26 livelli HD elencati in `play08/walls.js`. Copia `play08.html` in `dist/index.html` e conserva i percorsi relativi di `loadFacade` per i WebP in `play06/` (9), `play07/` (8) e `play08/` (9).

**Prova locale.** Eseguire `python3 -m http.server 8000 --bind 127.0.0.1 --directory dist` e aprire [la build locale](http://127.0.0.1:8000/). Toccare PRESS START. Controllare l’indicazione 08.3 / 2×, le 18:30, la mappa, il caricamento delle facciate e il modulo coinvolto. Consegnare hash del commit, test e limiti. Se non hai accesso al repository segnalalo senza dichiarare sincronizzazione.

### Archivio ISO

`build-iso.mjs` conserva il precedente assemblatore di `iso.html`, `core/world.js` e dei quattro `modules/*/index.js`. Il test `test44.py` riguarda quel pilota. Entrambi gli assemblatori scrivono in `dist/`. [Istruzioni del pilota ISO](https://github.com/vittoriogagliardi-cmd/Fatlife-game/blob/eb2dda15ee13d95657e08b3d341f12699eee1c10/AGENTS.md#build-comune). Per tornare alla build corrente dopo una prova ISO, eseguire di nuovo `node build.mjs`.
