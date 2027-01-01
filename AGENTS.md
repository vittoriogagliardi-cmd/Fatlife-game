# FAT LIFE · Punto di partenza per ogni chat

Repository vittoriogagliardi-cmd/Fatlife-game. La base di sviluppo condivisa è develop. main è riservato alle release autorizzate da Vittorio. Non pubblicare né modificare main durante lo sviluppo dei moduli.

All’inizio di ogni sessione, anche nelle chat già aperte, leggere l’ultima revisione della Design Bible nella cartella `Fat Life game` della Library. Al 2 gennaio 2027 il riferimento è `FAT-LIFE_Design-Bible_v2.109.md`. Le copie precedenti restano in archivio. Recuperare la testa attuale di `develop`, questo file e l’ultima voce dei registri interessati. Le chat si scambiano il lavoro salvato su GitHub e le decisioni nella Bible. I messaggi e le anteprime locali restano nelle singole conversazioni.

## Master Control · 2 gennaio 2027

**[Gioca a Play 08.35](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96) · [Big Sal’s 06](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&shop=sal) · [Camerino 06G](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&clothing=06g) · [Fototessera Q09](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&zona=Q09) · [Furgone Q05](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=van)**

| Uso | Riferimento | Stato |
| --- | --- | --- |
| Sviluppo comune | [play08.html](play08.html) su `develop` · [8e77d4f](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/8e77d4fdada0c8101db30541ae1c2e015aad3e28) | Commit di integrazione. Riprendere dall’ultima testa del ramo, inclusi i registri successivi. |
| Pagina ufficiale | [6958b96](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/6958b962027bb132ff396dff17f9af24ea48a2c9) su `main` · [Pages](https://github.com/vittoriogagliardi-cmd/Fatlife-game/actions/runs/53214991451) | Pubblicata e provata in Chromium con input touch. Tutti i 162 file online coincidono con la build locale. Conservare `play08.html`, i salvataggi e i collegamenti alle prove separate. |
| Camerino e look | [Guida e verifiche](modules/characters/clothing/README.md) · [registro](modules/characters/clothing/STATUS.md) | 06G integrato. Writer 00, Rivet 01 e Military M-65. Tre modelli di borsone, 192 combinazioni gratuite per look. |
| Borsone e negozio | [Big Sal’s Hardware 06](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&shop=sal) · [Interfaccia](modules/ui/STATUS.md) | Otto spray, 24 tinte, quattro marker alternativi e cinque tappini con consumo differenziato. |
| Graffiti | [Indice dei 19 spot](#spot-giocabili) · [Environment](modules/environment/STATUS.md) | 49 tele distinte, 65 accessi. Fine riporta il pezzo in strada. Il refresh pulisce tutte le tele. |
| Piazzali | [Q05](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&zona=Q05) · [Q09](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&zona=Q09) · [Props](modules/props/STATUS.md) | Fiancata del furgone a Ramos Auto. Fototessera e coppia nel piazzale della Public School, posizione da valutare. |
| Revisione su iPad | Design Bible v2.109, §§ 2.6, 5, 6 e 7.1 | Restano da verificare in Safari su iPad le parti indicate nei registri. La pubblicazione conserva le approvazioni artistiche già espresse. |

La prova autonoma `play-camerino-06g.html` è conservata. Per rivedere il catalogo della 08.6 usare il [sorgente storico](https://github.com/vittoriogagliardi-cmd/Fatlife-game/tree/64999e709a62a213fd5258f30a8476dd8310f2b0). Il parametro `build` rinnova la cache della pagina pubblica e segue l’ultima pubblicazione.

La [Play 05D](play05d.html) e le immagini in [play05b/](play05b/) rimangono in archivio per confronto. Le prove 06 e 07 sono storiche. Le cartelle `play06/` e `play07/` contengono risorse ancora necessarie alla 08. La Bible v2.6 in `modules/environment/` è una copia storica.

## Regole comuni a tutte le chat · Design Bible v2.109

- **Camera e interfaccia (§ 2.1).** Unica vista di gioco con **zoom fisso a 2×** dall’avvio, anche dopo una pausa o un cambio di settore. Escludere 3× e selettore di zoom dai nuovi lavori. Conservare lo scorrimento della camera e la scala indipendente dell’interfaccia.
- **Personaggi e props (§ 4).** Il writer è alto 48 px logici. Con viewport 960 × 540 e uscita 1920 × 1080, a 2× il writer è alto 192 px e la cella misura 256 × 128 px. Usare il writer come riferimento per NPC, arredi ed edifici. Applicare il fattore 48/54 una sola volta ai personaggi della vecchia scala, ombre comprese. Conservare gli appoggi ai piedi, le differenze di statura e le collisioni.
- **Visibilità (§ 2.2).** Quando uno o più edifici coprono il percorso, farli sfumare fino al basamento come nella Play 08. Mantenere bordo e interno scuro sull’impronta reale. Lasciare visibili writer, ombra, percorso, accessi e muri utilizzabili. Ripristinare il volume all’uscita. Riferimenti di circa 290 ms in apertura e 330 ms al ritorno, con soglie distinte. Una corte visibile resta integra. La sezione è solo visiva e conserva le collisioni.
- **Occlusioni residue.** Per ostacoli come la sopraelevata conservare la [maschera ellittica della 05D](https://github.com/vittoriogagliardi-cmd/Fatlife-game/blob/1d78cddaadafd20e357f3635f6df4f6855fac99a/play05d.html#L2310-L2420) attorno al writer. Entrambi gli assi sono già all’85% delle dimensioni di riferimento. Conservare gradiente, retinatura e tempi originali.
- **Quartiere e luce (§§ 2.3 e 3.1).** D2 Organic, dieci settori su nove isolati fisici. Carreggiate uniformi di quattro moduli fra i cordoli e due moduli di marciapiede per lato. Mantenere uniti lavanderia e Sound Avenue. Conservare due moduli tra Big Sal’s e Keys e tre tra Clothing e Leon’s. Luce fissa delle **18:30 di Big Sal’s** su tutti i settori. Preservare le luci locali. Non applicare al terreno filtri di luminosità, contrasto o saturazione in base al settore del writer. La D2-U con strade da sei moduli e il ciclo orario sono studi precedenti.
- **Tipografia e interazioni (§§ 5.1–5.3).** Usare Helvetica per i testi di sistema su canvas e HTML, con Helvetica Neue, Arial e sans-serif come alternative. Preservare loghi, insegne e lettering del catalogo. Mantenere i comandi diretti e ridurre al minimo i passaggi.

### Ambienti e proiezione

Usare la **griglia dimetrica 2:1** del [Test B HD](https://vittoriogagliardi-cmd.github.io/Fatlife-game/hd-b.html?build=c3f172c) per tutti i nuovi lavori. Tile logica 64 × 32 px, assi ±26,565°. Proiezione relativa u = 32(X−Y), v = 16(X+Y) − 4Z.

Marciapiede frontale di due moduli. A Big Sal conservare la facciata a Y = 0 e portare il cordolo a Y = 2. Riallineare quote, oggetti, percorsi e spawn senza comprimere le lastre. A Sound Avenue il bordo inferiore delle tende di barbiere, dischi e pizzeria è a 60 px logici dal marciapiede, pari a 240 px nell’uscita 1920 × 1080 a 2×. A Rivera conservare le quote esistenti.

Usare `project` e `screen` per proiezione e camera. Conservare impronte, soglie, pivot e appoggi in coordinate mondo. La griglia 44 × 44 appartiene al pilota storico. Verificare su quale versione di `sites`, `stops` e `solids` si basano le coordinate di ogni prova. Ricontrollare le posizioni ereditate dalla 05D sulla D2 Organic della 08 prima di collocare oggetti e persone.

### Stato dei moduli al 2 gennaio 2027

- **[Environment](modules/environment/STATUS.md)** · 26 livelli HD e dodici soste nei piazzali. Big Sal’s V4, Rivera e Luis V3 guidano il dettaglio a 2×. Controllare le quattro panchine. Valutare gli esterni di Willow e Handball separatamente dal padiglione approvato. Clothing V2 con Tony’s è provvisorio, Sound City V1.1 in prova.
- **[NPC](modules/characters/STATUS.md)** · 50 nel cast, di cui 11 su percorso e 39 in zona, 100 statici S001–S100 e 12 figure dei piazzali. Otto passanti usano ancora la grafica semplificata. Verificare appoggi, gruppi e sguardi a N03, N05 e N08. Tenere libere le soglie.
- **[Writer, negozio e look](modules/characters/clothing/STATUS.md)** · Da fermo, quadrante → Clothing oppure tocco sulla facciata del settore 06. Il percorso apre il magazzino. Toccare il writer o il fondale fuori dal catalogo per rientrare alla porta. Otto direzioni, quattro pose per direzione, velocità massima di 8/3 moduli al secondo. Una borsa condivisa e colori separati per look.
- **[Props](modules/props/STATUS.md)** · 132 studi Scala 48. V3 attiva con 294 elementi e 167 ingombri. Eseguire `dressing.init()` prima di `prepareStreets()`. Conservare i telefoni a coppie sui muri di Q04, Q11 e Q12 senza ombra alla base. Verificare carrello P36, scatole, sedute e passaggi.
- **[Interfaccia](modules/ui/STATUS.md)** · Borsone trascinabile a sinistra, LCD circolare a destra con punto fisso. Mappa con dieci settori, otto itinerari e 45 viste. La porta di Big Sal’s apre il negozio 06. Il borsone conserva gli otto spray, un marker, i tappini e il Walkman con EJECT e cinque cassette. Play apre la pagina esterna di NTS. Il Blackbook resta fuori dal borsone.
- **[Splash](modules/ui/uncle-daf/README.md)** · Skyline 02 con treno e titolo fisso dopo l’animazione. Electric Yard in loop fino a PRESS START. Il comando Attiva audio resta disponibile quando il browser blocca l’avvio sonoro.
- **Gameplay** · I 19 spot sono giocabili e includono la serranda del cortile (14B). Inseguimenti disattivati. Progressione, economia e crew rivali restano da sviluppare. Le prove precedenti a 3× sono storiche. Verificare la versione attuale a 2×.

### Spot giocabili

I link aprono il primo piano dopo PRESS START. Il borsone resta disponibile per cambiare strumento. **Annulla** toglie il tratto e lascia invariata la vernice residua. **Fine** salva sul dispositivo fino al prossimo refresh. Quando è disponibile **Tutta**, le viste di dettaglio condividono la stessa tela.

| N. | Apri dopo PRESS START | Tele | Dove dipingere |
| ---: | --- | ---: | --- |
| 01 | [Big Sal’s Hardware](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=sal) | 1 | Mattoni a destra della vetrina degli utensili |
| 02 | [Rivera Grocery](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=rivera) | 1 | Serranda e mattoni su una tela continua |
| 03 | [Nino’s Pizza](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=nino) | 1 | Fianco in mattoni con tre viste di dettaglio |
| 04 | [Freight Yard](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=freight) | 6 | Quattro serrande e due pareti lungo i binari |
| 05 | [Ramos Auto](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=ramos) | 3 | Serranda BRAKES, vicolo e cartellone sul tetto |
| 06 | [Public School](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=school&zona=b) | 4 | Ala bassa, cortile, portale e fianco est |
| 07 | [Clothing · Tony’s Shoe Repair](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=clothing) | 1 | Mattoni e serranda nel vicolo |
| 08 | [Rosa’s Coin Laundry](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=rosa&zona=d) | 4 | Due superfici sul fronte e due nel vicolo |
| 09 | [Handball & Hoops](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=handball) | 1 | MOTT, HAVEN e stella sullo stesso muro |
| 10 | [Cypress Court](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=cypress&zona=c) | 6 | Tre pareti all’ingresso e tre nell’ala di fondo |
| 11 | [Mott Haven Bakery](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=bakery&zona=b) | 4 | Serranda sul fronte e tre superfici nel vicolo |
| 12 | [Keys](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=keys&zona=b) | 2 | Serranda semiaperta e mattoni sul fianco |
| 13 | [Bronx Plumbing Supply](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=plumbing&zona=b) | 2 | WILL CALL e mattoni dietro i telefoni |
| 14 | [Big Sal’s Loading Yard](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=loading&zona=b) | 3 | Due muri e la serranda verde del cortile |
| 15 | [Rosa’s Boiler Room](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=boiler&zona=a) | 2 | Fronte imbiancato e fascia sotto la griglia |
| 16 | [Willow Playground](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=willow&zona=a) | 3 | Targa e due fasce sotto le vetrate del padiglione |
| 17 | [Leon’s Barber Shop](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=leon&zona=a) | 2 | Piastrelle blu sotto CUTS e SHAVES |
| 18 | [Sound City Records](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=sound&zona=a) | 2 | Legno sotto le copertine e i vinili |
| 19 | [Furgone di Ramos Auto · Q05](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=van) | 1 | Portiera e vano di carico sulla stessa fiancata |
| | **Totale** | **49** | **65 punti di accesso nei dieci settori** |

**Ricarica pagina** · Un refresh della pagina di gioco elimina i disegni da tutte le 49 tele nei 19 spot, compresa la serranda 14B. I disegni restano disponibili durante la partita e aprendo un link diretto. La vernice consumata, il borsone, gli strumenti, il look e il saldo restano invariati al refresh.

Il gioco elimina solo le 48 chiavi PNG attive e la raccolta `marks` di `fatlife.test.play08` per la serranda. Conservare gli altri campi della partita e `fatlife.play08.wardrobe.v1`. La prova `?clothing=test` resta isolata. I salvataggi di una prova locale restano separati. I vecchi sei codici validi passano a otto. Senza codici compatibili si usa la dotazione iniziale.

### Responsabilità dei moduli

| Chat | Cartella di lavoro | Riferimenti in `play08.html` |
| --- | --- | --- |
| Environment | `modules/environment/` | Terreno, strutture e luce · `blocks`, `sites`, `initWorld`, `wallData`, `loadFacade`, `updateLight`, `sectionTarget`, `updateSection`, `displaySection` |
| NPC | `modules/characters/` | Writer e cast · `writer`, `roster`, `encounters`, correzioni in `initWorld`, `tickPeople`, `drawPerson`, `placeResidents`, `drawResident` |
| Camerino e look | `modules/characters/clothing/` | `mountClothing`, `clothing.restore`, `clothing.open`, `clothing.draw`, `flBags` e `scene04` |
| Props | `modules/props/` | Ingombri e profondità · `solids`, `fixture`, `valid`, `clear`, `behind`, `drawMoving`, `paintActor` |
| Graffiti | `modules/environment/*-spotNN/` | Fondali, aree dipingibili, appoggi, proiezioni e salvataggi · `preparePaint`, `openPaint` e `restoreBag` |
| Interfaccia | `modules/ui/` | Comandi, mappa e HUD · `dafIntro`, `overlay04`, `showMap`, `showViews`, `buttons`, `try08`, `reverse08` |

Il gioco parte da `play08.html` e chiama `modules/characters/clothing/play08.js` per il guardaroba e la resa in strada. I dati grafici sono in `play08/`, nei livelli HD e in `modules/props/v3/`, `modules/characters/static100/` e `modules/ui/uncle-daf/`. Le cartelle dei moduli conservano i contributi, gli studi e i registri delle chat. I vecchi `modules/*/index.js` vengono caricati solo dal pilota ISO. Nel resoconto indicare il commit di partenza su `develop` e il punto di integrazione. Master Control coordina le modifiche comuni dopo il via libera.

Props cura tutti gli oggetti di scena e le animazioni degli oggetti selezionati. Per ogni sprite indica funzione, punto di appoggio, ingombro al suolo, eventuale collisione e stati di animazione. Environment concorda il posizionamento e lascia libero il fondale quando il prop viene integrato. NPC tiene conto degli ostacoli condivisi. Master Control verifica che l’oggetto compaia una sola volta, che il writer passi davanti e dietro correttamente e che restino accessibili le soglie.

Ogni chat cambia soltanto la propria cartella. Per modifiche trasversali coordinarsi nella chat di integrazione Master Control. Non riscrivere iso.html o index.html. Non committare dist. Per salvare un modulo autorizzato usa un commit mirato su develop con verifica della testa attesa, senza force push. Se la testa è avanzata, rileggi, integra e ripeti i test. Se lo stesso file contiene modifiche incompatibili, conserva entrambe le versioni e risolvi prima di scrivere. Una richiesta di sola preview resta locale.

### Sviluppo autonomo e approvazioni in Master Control

Environment, NPC, Props e Interfaccia procedono in autonomia nei rispettivi moduli, secondo le decisioni confermate e le richieste della propria chat. A ogni avanzamento significativo, prova pronta o blocco, aggiungere una voce datata in STATUS.md nella cartella del modulo su develop. Per una prova da mantenere locale, registrare solo il riferimento alla preview privata se autorizzato, senza caricare l’asset su GitHub.

Indicare cosa è cambiato, link o riferimento alla prova, verifiche e limiti, eventuali dipendenze, prossimo passo e decisione richiesta a Vittorio. Usare gli stati In corso, Da approvare, Bloccato, Approvato o Da rivedere. Conservare lo storico e distinguere sempre le proposte dalle decisioni.

Master Control raccoglie i resoconti per Vittorio. Proseguire con le attività indipendenti mentre si attende una decisione. Attendere l’approvazione esplicita in Master Control prima di consolidare le proposte o integrarle nella build condivisa. La pubblicazione su main richiede una richiesta specifica.

## Build comune

**Verifiche comuni (§ 6).** Controllare a 2× l’avvio, la ripresa, i dieci settori in entrambi i sensi e il passaggio sotto le tende. Verificare che ora e zoom restino fissi. Confrontare ingresso e ritorno con MAPPA → VICOLI E CORTILI della Play 08. A [Rosa’s](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?tour=rosa&build=6958b96) controllare porta e muro, a Sound Avenue i due volumi, a Cypress Court il fronte integro, a Freight Yard la maschera residua. In MAPPA → VISTE → NPC verificare VAI SUBITO e A PIEDI, compresi i tavoli di Cypress e Willow. A Big Sal’s controllare basamento e cortile, ripristino della facciata, tenda, ingresso e riproiezione sulla serranda.

### Verifica della Play 08.35

Dalla radice di `develop` con Node 18 o superiore, `node build.mjs` prepara `dist/index.html` e 161 dipendenze, inclusi 36 script. Non occorre concatenare gli assemblatori delle prove. Conservare i percorsi di `loadFacade` per i 26 livelli HD in `play06/` (9), `play07/` (8) e `play08/` (9). Servire la cartella con `python3 -m http.server 8000 --bind 127.0.0.1 --directory dist` e aprire [la build locale](http://127.0.0.1:8000/). Le [prove del guardaroba](modules/characters/clothing/README.md) richiedono anche `@napi-rs/canvas`.

Dalla 08.34 il gioco controlla il caricamento delle immagini e le loro dimensioni prima di avviare il gioco. Lascia al browser la decodifica dei fondali al momento del disegno. Questo evita il blocco all’avvio osservato in Chromium con la 08.33.

Con `@napi-rs/canvas` e `pngjs` disponibili, dopo la build eseguire dalla radice

```sh
node modules/ui/spray24/check-wall.cjs
node modules/ui/spray24/check-reserve.cjs
node modules/characters/clothing/check.cjs --full
node --expose-gc modules/characters/clothing/check.cjs --routes
for testfile in modules/environment/*-spot*/check.cjs; do node "$testfile" || exit 1; done
```

- **Simulazione Canvas.** Verificati 576 abbinamenti HD e 18.432 fotogrammi in strada, 192 combinazioni di tinta e posto, cinque tappini, i 19 spot e tutti i 65 accessi all’editor. Dai dieci settori sono riusciti 1.300 percorsi su 9.886 segmenti. Controllati anche otto itinerari di andata e ritorno e 11 percorsi mobili.
- **Sito pubblico.** In Chromium con input touch sono stati verificati il passaggio da un link all’altro, due refresh reali, la pulizia delle 49 tele sia dal furgone sia dalla serranda, la possibilità di ridipingere e la conservazione di scorte e look. Per ripetere il controllo con Playwright e Chromium sul server locale eseguire `node modules/environment/check-reload.cjs http://127.0.0.1:8000/`. Il test usa un profilo temporaneo.
- **Da verificare su iPad fisico.** Primo avvio, audio, comandi tattili, leggibilità dei passaggi, presa sul borsone, Q09 e fluidità delle tele più ampie in Safari.

### Archivio ISO

`build-iso.mjs` conserva il precedente assemblatore di `iso.html`, `core/world.js` e dei quattro `modules/*/index.js`. Il test `test44.py` riguarda quel pilota. Entrambi gli assemblatori scrivono in `dist/`. [Istruzioni del pilota ISO](https://github.com/vittoriogagliardi-cmd/Fatlife-game/blob/eb2dda15ee13d95657e08b3d341f12699eee1c10/AGENTS.md#build-comune). Per tornare alla build corrente dopo una prova ISO, eseguire di nuovo `node build.mjs`.
