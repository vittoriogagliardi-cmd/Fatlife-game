# FAT LIFE · Interfaccia · Registro del modulo

**[Play 08.35](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96) · [Master Control](../../AGENTS.md) · Design Bible v2.109**

Le indicazioni delle prove precedenti restano nello storico. Per riprendere il lavoro usare l’ultima voce di questo registro.

## 30/12/2026 · Uncle DAF’s · Motion 02 approvata, integrazione da provare su iPad

Vittorio ha approvato la splash V3 Motion 02. Parte dall’esplosione, senza la tag iniziale. Dopo il riflesso il titolo resta a schermo e lampeggia solo PRESS START. Il pulsante apre Play 08.1 al primo tocco, anche durante il lampeggio. Se le risorse sono ancora in caricamento l’avvio resta in attesa senza richiedere un secondo tocco.

- [Asset e generatore](uncle-daf/) · [Prova su ramo dedicato](https://github.com/vittoriogagliardi-cmd/Fatlife-game/blob/9060b5f0390249c3c39090c8a6ead7374af02381/play08-uncle-daf.html) a partire da Play 08.1. La pagina e i salvataggi ufficiali conservano i riferimenti esistenti.
- Verificati assemblaggio delle 39 dipendenze, fotogrammi, tempo di attesa, doppio tocco e ripresa con eventi simulati. Verificare su Safari iPad la rotazione e l’ingresso in strada prima dell’integrazione ufficiale.

## 30/12/2026 · Master Control · Play 08 come base comune · Approvato

Vittorio ha approvato la [Play 08](../../play08.html) come base di sviluppo su `develop`. Alla ripresa leggere [AGENTS.md](../../AGENTS.md) e la Design Bible v2.50 o la revisione successiva approvata. Verificare con `node build.mjs` a 2×. Il [riferimento pubblicato e8ffd56](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=e8ffd56) resta invariato. Le singole proposte mantengono il proprio stato.

- I comandi della 08 sono in `play08.html`. Riferimenti in `overlay04`, `showMap`, `buttons`, `try08` e `reverse08`. `modules/ui/index.js` appartiene al pilota ISO.
- Conservare lo zoom fisso a 2× e la scala indipendente dell’interfaccia. La mappa offre dieci destinazioni e otto tour in VICOLI E CORTILI. Mantenere borsone, accesso al Blackbook, collegamenti esterni NTS del Walkman e accesso alla serranda di Big Sal’s.
- In Chromium con touch simulato verificati gli otto tour nei due sensi, l’apertura del borsone e l’ingresso nell’editor della serranda. Restano da verificare su iPad la ripresa, i comandi e la riproiezione dei segni. Le superfici predisposte per gli spot futuri conservano il proprio stato di interazione.

## 30/12/2026 · Master Control · Play 08.1

**Mappa e salvataggi · In corso**

La 08.1 conserva il percorso `play08.html` e le chiavi dei salvataggi della Play 08. Il menu MAPPA → VISTE raccoglie 12 punti in STRADE E RETRI e 11 in FRONTI E CORTI. Le erbacce sono attive di default. I confronti delle densità restano nella prova V3.

Verificati in WebKit i 23 accessi diretti, il comando ERBACCE, il borsone, il negozio e il salvataggio di un segno sulla serranda con ritorno in strada. Da ricontrollare touch e ripresa su iPad fisico.

Base [b0acfb8](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/b0acfb87718e87b4ba39b42037d6497b27ec46ba) su `develop` · integrazione [efbb3b9](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/efbb3b93172125fdea718836c13a326df308f136) · [Play 08.1](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=78d01d9) su Pages · pubblicazione [78d01d9](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/78d01d9f9a9404b22a7e8b1056fdde0b563cd126).

## 30/12/2026 · Master Control · Play 08.2 · Motion 02 e viste NPC · In corso

Vittorio ha chiesto di inserire la splash definitiva nella prossima build. L’asset approvato di [899e7f1](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/899e7f17ae8ca2f53a49c7cf3c5f00c086d9f849) è in [play08.html](../../play08.html) con `dafIntro.loaded(start85)`. Integrazione [3ebde05](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/3ebde0561fc0fee6ce27b0c33110e817c8f91367), pubblicazione [025dd05](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/025dd051263dfe4b74f17223afa7807610511fc1). La pagina di prova della 08.1 resta separata.

- [Play 08.2](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=025dd05) carica il gioco durante la sequenza. Il titolo resta fermo dopo il riflesso. PRESS START è attivo dal fotogramma 63, anche quando lampeggia. Conservati i salvataggi Play 08.
- In MAPPA → VISTE le dieci scene NPC si aggiungono alle 23 viste esistenti. Si può scegliere VAI SUBITO o A PIEDI. [Esempio N03](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?zona=N03&build=025dd05).
- Verificati in WebKit il formato 4:3, la permanenza del titolo oltre 12 secondi, l’avvio singolo con due clic simulati, la ripresa, le 33 viste, il borsone, il negozio e il salvataggio sulla serranda. L’assemblatore controlla la sequenza di avvio prima di preparare i 43 file.
- Prossimo controllo su Safari iPad con rotazione, passaggio di scheda e primo tocco. Nessuna nuova scelta grafica richiesta sulla Motion 02.

## 30/12/2026 · Master Control · Avvio della prova e prossimo studio · In corso

Base [2ed501b](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/2ed501b5a14daf8187b78b873b5d370b1902d4fb) · [Play 08.3 su `develop`](../../play08.html) · integrazione [0af5734](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/0af5734644ca98ed67d1c3ce86f6066eb197d479). La 08.2 resta pubblica. La prova privata apre Cypress Court dopo PRESS START.

- [Assemblatore della splash](uncle-daf/build.mjs) · La pagina separata legge la versione del gioco da `play08.html`. Motion 02 e il tocco su PRESS START restano invariati. Avvio della copia privata e caricamento dei settori di prova verificati in WebKit. Nessuna prova fisica su iPad.
- Prossimo studio proposto da Vittorio per la chat Interfaccia · Una piccola mappa in basso a destra. Lo stesso angolo ospita NEGOZIO, SERRANDA e DIPINGI. Verificare su iPad i margini dello schermo, la leggibilità a 2× e lo spazio per il dito. La 08.3 mantiene la sola mappa esistente. Nessuna nuova approvazione richiesta per la splash. La posizione della minimappa sarà da valutare dopo una prova grafica.

## 30/12/2026 · LCD 01 · Da approvare in gioco

Vittorio ha approvato lo style frame della minimappa circolare e ha richiesto la prova in basso a destra, con il borsone a sinistra. Base Play 08.3 su `develop` [7e07985](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/7e079853cd9c77cab9256bef56c147c2b225fcee). [Modulo e istruzioni](lcd01/README.md) · prova privata FAT-LIFE_Play08.3_LCD01.html. Nessuna modifica alla pagina condivisa o a main.

- Nella prova, la strada mostra solo i due oggetti. La minimappa segue il writer sul piano 2:1, con punto rosso fisso al centro. La luce resta alle 18:30. La rimozione dell'ora dal display vale per la prova richiesta da Vittorio.
- Un tocco apre la mappa estesa con destinazioni, viste, tour, schermo intero, negozio e serranda. RIENTRA e RIPETI sono nella mappa durante i tour. Restano le interazioni dirette con la porta e la serranda nel cortile.
- WebKit con input simulato a 2×, avvio singolo, scorrimento durante il cammino, apertura e chiusura, borsone, viste NPC, dieci settori, andata e ritorno a Big Sal’s, negozio ed editor della serranda con ritorno in strada. Controllato anche il file autonomo. Da valutare su iPad la leggibilità, lo spazio per il dito e la nuova collocazione delle azioni. Attendere il via libera di Master Control prima di integrare.

## 30/12/2026 · Helvetica confermata e revisione delle schermate

Vittorio ha scelto Helvetica come font di sistema del gioco. Il modulo applica la stessa famiglia ai testi del canvas e ai controlli HTML. Dove manca il font usa Helvetica Neue, Arial o il sans-serif disponibile. Insegne, loghi e lettering delle illustrazioni restano invariati.

- Prova LCD 01 e 14 schermate interattive su Play 08.3. Accesso privato. La barra di revisione è esterna al gioco. I salvataggi della partita restano separati.
- Verificati assemblaggio, rendering dei 14 stati e selezione delle schermate in Chrome. Provato il ritorno dalla serranda alla mappa con il pulsante successivo. Su iPad restano da verificare la resa del font e la leggibilità dei comandi.
- Grafica delle singole schermate da sviluppare con Vittorio. Integrazione della tipografia nella pagina condivisa da coordinare con Master Control. Nessuna modifica alla release 08.2.

## 30/12/2026 · LCD 02 · Da approvare

Vittorio ha chiesto di ridurre al minimo i passaggi dell’interfaccia. Prova privata LCD 02 su Play 08.3, base cc876d7. Il prototipo resta separato. Per riprodurlo dalla radice eseguire in ordine `node build.mjs`, `node modules/ui/lcd01/build.cjs` e `node modules/ui/lcd02/build.cjs`. Aprire `dist/lcd02.html` dal server locale.

- In strada restano il borsone e la minimappa ridotti. Sulla mappa si tocca il settore per andarci a piedi. Il percorso appare sul display. Viste tecniche, tour e salti immediati rimangono nella LCD 01.
- La porta di Big Sal’s apre la striscia di colori. Il Walkman cambia cassetta dai tasti e apre NTS esternamente. Blackbook e serranda usano gli stessi comandi di disegno. La pagina del Blackbook rimane in memoria per la sessione. Niente importazione di foto sulla serranda.
- Verificati in Chrome avvio, mappa e scelta del colore alla porta con ripresa nel borsone. In simulazione controllati i dieci arrivi a piedi, il Blackbook, Annulla e la registrazione del disegno sulla serranda. Su iPad valutare gli ingombri, i comandi e la facilità di scoprire gli accessi. Integrazione in play08.html subordinata al via libera di Master Control.

## 31/12/2026 · Walkman · Prossima build

- [x] Reintrodurre la schermata di selezione delle cassette del Walkman nella prossima build, come richiesto da Vittorio. Riferimento LCD 01. La prova LCD 02 resta invariata.

## 31/12/2026 · Master Control · Allineamento dei moduli

[Regole comuni](../../AGENTS.md) · Design Bible v2.55 · Base verificata [7cd8b34](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/7cd8b34c404597dfafae22be0fcb47e2c28fae68) su `develop`. [Play 08.3](../../play08.html) in prova. La [08.2](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=025dd05) resta pubblicata.

**In corso · Interfaccia minima.** Motion 02 con PRESS START è approvata e pubblicata nella 08.2. Helvetica è confermata per l’interfaccia. Le prove [LCD 01](lcd01/README.md) e [LCD 02](lcd02/build.cjs) applicano già la tipografia. La loro integrazione nella pagina comune resta da approvare. Verificare su iPad borsone, minimappa, percorso a piedi, scelta del colore alla porta e comandi di disegno.

**Walkman · richiesta confermata.** Verificato nel codice che la 08.2 e la 08.3 condivisa mantengono EJECT e le cinque cassette. Il selettore è disponibile anche nella LCD 01. La variante ridotta LCD 02 lo sostituisce con lo scorrimento fra i nastri. Lasciare intatto il prototipo e reintrodurre la scelta visiva nella prossima build dell’interfaccia ridotta. Controllare che la scelta del nastro sia separata dall’apertura di NTS con Play.

## 31/12/2026 · Motion 02 · Rotazione su telefono · Da approvare

Vittorio ha chiesto che apertura e gioco mantengano lo stesso orientamento. La prova privata Uncle-DAF_Play08.3_Mobile.html applica la [correzione mobile](uncle-daf/mobile-landscape.patch) alla Play 08.3 di [b709561](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/b709561fbfc7e79bf10ac240fb3fe4fe956f9c00). In verticale la splash ruota di 90° come la strada. In orizzontale rimane dritta. Titolo, pulsante e messaggi condividono il contenitore. Il ricalcolo usa area sicura e visualViewport anche dopo la ripresa. Fotogrammi, tempi e logica di gioco restano invariati.

Per Master Control, dopo il via libera applicare dalla radice `git apply modules/ui/uncle-daf/mobile-landscape.patch`. Aggiorna insieme il modello e la sua copia in play08.html, che devono coincidere per il controllo di build. Lasciare intatta la 08.2 pubblicata fino alla release autorizzata.

Verificati applicazione della patch, build con 42 dipendenze, confronto geometrico con fitScreen in verticale e orizzontale ed eventi simulati di rotazione, ripresa, tocco singolo e doppio durante il caricamento. Resta la prova su telefono fisico, compresa la rotazione durante PRESS START.

## 31/12/2026 · Play 08.4 · Piazzali

Applicata la correzione di orientamento mobile a splash e gioco e lo stack Helvetica del modulo tipografico. Le 33 viste esistenti sono affiancate dalle dieci Q01–Q10 nella scheda PIAZZALI. Conservati PRESS START, VAI SUBITO, A PIEDI, ERBACCE ed EJECT con cinque cassette. Le prove LCD restano separate. In Chromium touch sono stati provati avvio, cammino, mappa e cambio vista. In verticale 390 × 844 i due riquadri hanno identica geometria. Resta la prova su telefono e iPad fisici.

Prova integrata da develop c80d40a in play08.html, MAPPA → VISTE → PIAZZALI. Avvio diretto con ?zona=Q02. Verifica locale con node build.mjs e 510 tragitti calcolati dai dieci settori alle 43 viste e agli otto itinerari. La pubblicazione è autorizzata da Vittorio. La valutazione delle nuove scene su dispositivo resta aperta.

## 31/12/2026 · Play 08.5 · LCD e Walkman · Da verificare su iPad

Vittorio ha chiesto di integrare tutte le modifiche di interfaccia nella pagina ufficiale. L’interfaccia minima della LCD 02 è ora in play08.html, a partire dalla 08.4 (3ab7b09). In strada rimangono il borsone e la minimappa ridotti. Il tocco sul quadrante apre la mappa. Il tocco su un settore avvia il percorso a piedi, visibile sul quadrante. La mappa mantiene Viste, Vicoli e cortili, accesso alla serranda e schermo intero. Viste comprende le dieci soste Q01–Q10.

La porta di Big Sal’s apre la striscia di colori. Il Blackbook conserva la pagina durante la sessione. Annulla e Fine sono comuni ai due editor. Pulisci è disponibile sul Blackbook. La serranda non offre l’importazione di foto. Il Walkman conserva i comandi grandi e recupera EJECT con tutte e cinque le etichette della LCD 01. Selezionare un nastro e avviare Play restano azioni distinte. I prototipi storici sono separati.

Assemblare con node build.mjs dalla radice di develop. Il pacchetto contiene 55 file, inclusa la scocca in modules/ui/lcd01/case.png. Si conservano gli identificatori di salvataggio, i piazzali e le 26 facciate. Verificati in Chromium touch PRESS START, mappa, percorso, accesso a Q02, scelta della cassetta e del colore, Blackbook, annullamento, salvataggio su serranda e ripresa in verticale. Resta la prova su iPad fisico. Controllare la leggibilità del quadrante durante il movimento e l’accesso agli strumenti con una mano.

## 31/12/2026 · Skyline 02 + Electric Yard · Approvato

Vittorio ha approvato la splash con treno e attacco al climax di Electric Yard. Integrazione per la prossima build dalla base `022be3f`, in [dafIntro](../../play08.html), [modulo](uncle-daf/) e [assemblatore](../../build.mjs). La musica ripete quattro battute fino a PRESS START. Il titolo si compone una volta e rimane visibile. Il tocco ferma subito la musica anche se la strada non è pronta. Se il browser richiede un gesto per riprodurre il suono, Attiva audio è facoltativo. Walkman e salvataggi invariati.

Verificati i 61 file della build, avvio touch in Chromium, due ripetizioni, pausa e ripresa, rotazione, blocco audio simulato, partenza silenziosa e attesa degli asset. Resta la prova su Safari iPad fisico alla prossima release. La versione pubblica resta invariata.

## 01/01/2027 · Play 08.7 pubblicata

[Play 08.7](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=be14b79) · [Camerino 06G](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=be14b79&clothing=06g) · [Master Control](../../AGENTS.md) · Design Bible v2.79 · Sorgenti `4365b12` · Pages `be14b79`

Skyline 02 con treno ed Electric Yard è in apertura. Il brano si ripete fino a PRESS START. La mappa LCD a punto fisso è a destra (116 × 116), il borsone trascinabile a sinistra (chiuso 220 × 144, aperto 262 × 145). Il modello segue la scelta fatta nel [catalogo 06G](../characters/clothing/STATUS.md). Mappa → Clothing apre il negozio dopo il tragitto. Il tocco fuori dal raccoglitore riporta in strada. Mappa → Viste ha 45 destinazioni, comprese 12 in Piazzali. Il Walkman conserva EJECT con tutte e cinque le cassette. Play apre NTS.

Provati sulla pagina pubblica in Chrome il titolo e l’avvio, il cambio di look, le tinte, le borse, la mappa, il ritorno in strada e il ripristino alla riapertura. In simulazione controllati anche selettore cassette, Blackbook, annullamento, serranda e minimappa. Verificare su Safari iPad la rotazione, l’attivazione dell’audio e il suo arresto, il trascinamento, i tocchi sui campioni, gli editor e la fluidità.

## 01/01/2027 · Borsoni frontali · Approvato

Vittorio ha approvato Sport, Workwear e Military frontali nell’inventario chiuso per la prossima build. Base di sviluppo 5f72959, Design Bible v2.80, § 5. La pagina pubblica 08.7 conserva la versione precedente.

- [Sport](bags/sport.png), [Workwear](bags/workwear.png) e [Military](bags/military.png) hanno la larghezza visibile della tavola approvata, circa il 95% del rispettivo modello aperto. Il disegno è centrato su 524 × 290 px trasparenti.
- In [play08.html](../../play08.html), `flBags` usa le nuove immagini solo da chiuso. `pouchRect` conserva lo stesso centro e 262 × 145 px logici nei due stati. `pouchDown` lascia liberi i margini laterali. Restano le tre viste aperte, le sei bombolette, gli strumenti, le pose in mano, il catalogo e i salvataggi.
- [build.mjs](../../build.mjs) include le tre immagini aggiuntive, per 87 file. [Verifiche](../characters/clothing/steps-087.js) superate in Canvas con ingresso ordinario, test e 06G. Provati i tre modelli, il trascinamento, il ritorno alla stessa posizione, l’apertura e la chiusura, gli strumenti, il Blackbook e le cinque cassette. Verificare su Safari per iPad alla prossima pubblicazione.

## 1 gennaio 2027 · Play 08.8 locale · Design Bible v2.82

Vittorio ha approvato 24 tinte e la disposizione di partenza. Ogni modello usa i sei codici 1501, 1602, 7745, 7765, 2110 e 7722. I due atlanti in [spray24](spray24/) mantengono le bombolette con il tappo. Il salvataggio contiene la sequenza sprayCodes. Un salvataggio senza sei codici validi e distinti parte con le sei tinte approvate. I disegni salvati conservano i colori originali.

Big Sal’s 03 è una prova con il bancone in primo piano e gli attrezzi ai lati. Toccare una delle 12 Krylon in alto o delle 12 Rust-Oleum in basso, poi il tappo da sostituire. La prova è gratuita. Le aree di tocco usano le stesse coordinate dei due ripiani. Il cartellino mostra nome, codice, marchio e tinta. La X riporta in strada. Gli espositori laterali fanno parte dello scenario. Per accedere direttamente usare play08.html?shop=sal.

Build di 91 file. Verifiche Canvas superate con accesso normale, test e 06G. Verificati i 144 abbinamenti tinta e posizione in una simulazione separata. Restano da verificare Safari su iPad e il passaggio al repository condiviso.

### Play 08.9 locale · 1 gennaio 2027

I tre borsoni condividono un solo marker sotto l’elastico centrale. Rimossi Blackbook e relativo comando dall’inventario. I sei spray, la tasca dei tappini e il Walkman restano al loro posto. Il selettore di prova marker.html permette di avviare una sessione con Pilot, Mini-Wide, Uni-Wide o Mop DIY. Il campo marker è un singolo identificatore. Per il primo avvio si usa provvisoriamente il Pilot nero.

### Play 08.10 locale · 1 gennaio 2027

Inventario 4 × 2 con vano singolo per il marker ridotto di 44 px su 524.
Le prime tre colonne restano in posizione. Nella quarta si aggiungono
Krylon Glowing Blue 3107 e Rust-Oleum Hunter Green 7738. Il salvataggio
precedente mantiene i sei colori e la tinta attiva. Le sostituzioni a Big
Sal’s coprono tutte le 192 combinazioni di tinta e posizione.

### Play 08.11 locale · Big Sal’s 04 · Archivio
Confermata la disposizione da otto spray. La griglia metallica a sinistra
offre quattro marker. L’ampolla a destra apre il vassoio dei cinque ugelli.
La schermata evita cartellini e istruzioni scritte. Toccare un marker o un
ugello aggiorna la scelta salvata. Restano le 24 tinte e gli otto posti.

### Play 08.12 locale · Big Sal’s 05 · Archivio

Il negozio è senza personaggio. I due espositori in rete metallica
ospitano quattro marker a sinistra e 24 spray su due ripiani al centro.
Gli otto colori sul banco corrispondono ai posti nel borsone. Rimossi
ampolla, vassoio e selezione degli ugelli dal negozio. L’ugello scelto
nel borsone resta attivo anche cambiando marker o tinta.

### Play 08.13 · Big Sal’s 06 · Approvato il 1 gennaio 2027

Vittorio ha approvato l’interno 06. La finestra sul Bronx al tramonto
occupa lo spazio dell’insegna. Restano la rastrelliera metallica con
12 Krylon e 12 Rust-Oleum e l’espositore sul banco con i quattro marker.
Nessun personaggio, cartello o selettore di ugelli nel negozio.
La facciata esterna è invariata.

Toccare uno spray e poi il colore da sostituire fra gli otto sul banco.
Un tocco su un marker sostituisce quello trasportato. La X riporta in
strada. Per scegliere l’ugello usare la tasca del borsone.
Per provare direttamente il negozio aprire play08.html?shop=sal.
Verificati in Canvas il confronto con la preview 06 a 1920 × 1080,
le 192 combinazioni di tinta e posto e i quattro marker. Resta la prova
su iPad. Vedi Design Bible v2.87.

### Play 08.14 · Consumo 01 · Approvato il 1 gennaio 2027

Vittorio ha approvato gli anelli e le riserve indipendenti per ciascuna
delle otto posizioni. Le borse Sport, Workwear e Military condividono la
dotazione. Il tratto indica la vernice rimasta. È avorio dal 25% in su,
arancione sotto il 25% e rosso sotto il 10%. Il vano si svuota a zero.
Per lo spray in mano l’anello resta visibile attorno al vano di origine.

Sulla serranda conta la pressione effettiva, anche da fermi. Skinny dura
90 s, Original 60 s, Soft New York 50 s, Fat Pink 40 s e Astro Fat 30 s.
I nuovi salvataggi partono con Original. I precedenti conservano il
tappino e i colori. Annulla cancella il tratto e lascia invariata la
quantità già consumata. I marker restano indipendenti dagli spray.

A Big Sal’s scegliere una tinta e poi un posto sul banco, anche vuoto.
Il nuovo spray è pieno. Si possono prendere più esemplari identici.
Il registro sprayLevels di fatlife.test.play08 contiene otto frazioni
allineate a sprayCodes. Uno zero rappresenta il vano libero, anche dopo
aver riaperto il gioco. Il consumo si ferma al rilascio o all’interruzione.

Prove locali dalla radice con Node e le dipendenze @napi-rs/canvas e pngjs

    node build.mjs
    node modules/ui/spray24/check-reserve.cjs
    node modules/ui/spray24/check-wall.cjs
    node modules/characters/clothing/check.cjs

Restano i controlli tattili su iPad. La pagina pubblica è invariata.

## 01/01/2027 · Spot 01 Big Sal’s · Approvato · Play 08.15

Base 22060d4, Design Bible v2.89. Il tocco sui mattoni a destra della vetrina conduce al close-up. Il borsone conserva le otto riserve, i cinque tappini e il marker. Annulla non ricarica la bomboletta. Fine salva il livello trasparente nella chiave fatlife.test.play08.bigsal.front.01 e riporta il writer davanti al pezzo. Toccare di nuovo il muro per continuare. La serranda resta separata. Nessun caricamento di immagini.

Prova diretta con play08.html?spot=sal. Simulati tocco, cambio tappino, marker, annullamento, bordi protetti, rientro e ripristino in una nuova sessione. Controllare in Safari sul dispositivo la precisione del tocco e il salvataggio. Pagina pubblica invariata.

## 01/01/2027 · Spot 02 Rivera Grocery · Approvato · Play 08.16

Base 87cb86e, Design Bible v2.90. Tocco su lamelle o mattoni a destra, percorso fino a Rivera, editor unico con borsone, Annulla e Fine. Accesso diretto con play08.html?spot=rivera. Il PNG trasparente nella chiave fatlife.test.play08.rivera.front.02 consente di riprendere il lavoro senza toccare la parete o la serranda di Big Sal. Nessuna importazione di immagini.

Simulati tocco sulle due superfici, spray, marker, cambio tappino, consumo, Annulla e ripresa in una nuova sessione. Resta la prova su Safari per iPad. Pagina pubblica invariata.

## 01/01/2027 · Spot 03 Nino’s Pizza · Approvato · Play 08.17

Design Bible v2.91. Tocco sul fianco, avvicinamento e primo piano nella zona corrispondente. A, B, C e Tutta condividono disegno, Annulla e Fine. Il PNG trasparente viene salvato in fatlife.test.play08.nino.side.03, separato da Rivera e Big Sal. Nessuna importazione di immagini.

Accesso diretto con play08.html?spot=nino oppure con &parte=a, &parte=b, &parte=c in coda. Verificati in simulazione cambio di zona, tratto continuo, consumo, salvataggio e ripresa. Safari su iPad da provare. Pagina pubblica invariata.

## 01/01/2027 · Spot 04 Freight Yard · Approvato · Play 08.18

Design Bible v2.92. Il tocco conduce alla superficie. Quattro serrande e due pareti conservano sei PNG indipendenti nelle chiavi fatlife.test.play08.freight.04.a fino a .f. Su C e F le viste 1, 2, 3 e Tutta condividono la stessa tela della parete. Alto e Basso in dettaglio permettono di raggiungere tutti i margini. Strumenti, consumo, Annulla e Fine restano quelli della partita.

Accesso diretto con play08.html?spot=freight&zona=f. Valori da a a f. Su c e f aggiungere &parte=1, &parte=2 o &parte=3 per il dettaglio. Verificati in simulazione l’accesso diretto, il percorso dal primo spot, le sei riaperture e i tre spot precedenti. Da provare su Safari per iPad. Nessuna pubblicazione.

## 01/01/2027 · Spot 05 Ramos Auto · Approvato · Play 08.19

Design Bible v2.93. Toccare BRAKES per A, i mattoni a destra per B e la porta dell’ufficio, la scala o il cartellone per C. B riusa le tre viste comunicanti, Alto, Basso e Tutta. C mantiene le proporzioni panoramiche. Fine salva e mostra il pezzo sulla passerella prima del rientro automatico. Esc inverte il tragitto durante la salita. Tre PNG indipendenti nelle chiavi fatlife.test.play08.ramos.05.a, .b e .c.

Accesso diretto con play08.html?spot=ramos&zona=c. Valori da a a c. Per il dettaglio di B aggiungere &parte=1, &parte=2 o &parte=3. In simulazione Canvas verificati tap, viaggio, cambio di vista, disegno, proiezione e ripristino. Resta la prova su iPad. Pagina pubblica invariata.

## 01/01/2027 · Spot 06 Public School · Approvato · Play 08.20

Design Bible v2.94. Toccare i mattoni per raggiungere il fronte A, il cortile B, il muro C a destra del portale o il fianco est D. B ha tre dettagli comunicanti con Alto e Basso. Tutta mostra lo stesso disegno in un’unica vista. Fine salva la tela trasparente e la mostra in strada. Chiavi da fatlife.test.play08.school.06.a a .d.

Accesso diretto con play08.html?spot=school&zona=b dopo PRESS START. Valori da a a d. Per il dettaglio di B aggiungere &parte=1, &parte=2 o &parte=3. Accesso diretto alla seconda porzione, selezione in strada, riproiezione e ripristino verificati in simulazione Canvas. Prova fisica su iPad ancora aperta.

## 01/01/2027 · Spot 07 Clothing · Approvato · Play 08.21

Design Bible v2.95. La vetrina frontale continua ad aprire il camerino. Nel vicolo toccare il muro A o la serranda B per raggiungere il dettaglio. Alto e Basso spostano l’inquadratura. Tutta permette di disegnare sui due materiali con un unico gesto. Fine salva un PNG di 1416 × 822 in fatlife.test.play08.clothing.07 e riproietta il lavoro in strada.

Dopo PRESS START, play08.html?spot=clothing apre Tutta. Aggiungere &zona=a o &zona=b per i dettagli. Verificati in simulazione Canvas i tocchi su entrambe le superfici, il cambio di vista, l’accesso diretto a Tutta e B e il ripristino. Da verificare su Safari per iPad.

## 01/01/2027 · Spot 08 Rosa’s Coin Laundry · Approvato · Play 08.22

Design Bible v2.96. A e B sul fronte, C e D nel vicolo. D apre tre dettagli comunicanti, con Alto e Basso e una vista Tutta per il tratto continuo. Fine salva e torna in strada. Quattro PNG distinti nelle chiavi da fatlife.test.play08.rosa.08.a a .d, separati dal disegno di Clothing e dal camerino.

Dopo PRESS START, play08.html?spot=rosa&zona=d apre la parete lunga. Aggiungere &parte=1, &parte=2 o &parte=3 per il dettaglio. In simulazione Canvas verificati l’accesso diretto alla seconda porzione, il tratto continuo, la riapertura delle quattro tele e il ritorno da Clothing. Safari su iPad da provare.

## 01/01/2027 · Spot 09 Handball & Hoops · Approvato · Play 08.23

Design Bible v2.97. Dal campo toccare MOTT per A, HAVEN per B o la stella e 1985 per C. Tutta permette un tratto senza interruzioni. A, B e C ingrandiscono la stessa tela. Fine conserva un PNG trasparente da 2984 × 353 px in fatlife.test.play08.handball.09 e torna al campo.

Dopo PRESS START, play08.html?spot=handball apre Tutta. Aggiungere &zona=a, &zona=b o &zona=c per i dettagli. Verificati in simulazione Canvas l’accesso diretto a Tutta e C, il tocco sulle tre parti del muro, i cambi di vista e il ripristino. Resta la prova su Safari per iPad.

## 01/01/2027 · Spot 10 Cypress Court · Approvato · Play 08.24

Design Bible v2.98. Toccare i mattoni ai lati del primo portone (A e B), il fianco verso la corte (C), i due lati del portone di fondo (D ed E) e il fianco est (F). Si apre soltanto la parete raggiunta. Fine salva il singolo disegno e lo mostra in strada. Gli indicatori gialli restano nelle tavole di studio.

Dopo PRESS START, play08.html?spot=cypress&zona=f apre il fianco est. Cambiare la lettera per le altre cinque pareti. Verificati in simulazione l’accesso diretto a F, i sei tocchi dalla strada e la riapertura di ogni disegno dopo ricarica. Da verificare il tocco vicino a chioma e telefoni su Safari per iPad.

## 01/01/2027 · Spot 11 Mott Haven Bakery · Approvato · Play 08.25

Design Bible v2.99. Toccare la serranda illuminata sul fronte (A), i mattoni sotto le griglie (B), il muro oltre il pluviale (C) o la serranda di carico (D). Fine riporta in strada. Lo stesso browser conserva i quattro disegni separatamente. Nessuna etichetta aggiuntiva in strada.

Dopo PRESS START, play08.html?spot=bakery&zona=b apre la parete lunga. Cambiare la lettera per le altre aree. Provati i quattro tocchi, la riapertura di ogni parete e l’accesso diretto a D in simulazione. Resta la prova su iPad.

## 01/01/2027 · Spot 12 Keys · Approvato · Play 08.26

Design Bible v2.100. Toccare la serranda sotto la chiave a bandiera (A) o il fianco in mattoni nel vicolo (B). Il writer raggiunge la superficie e apre il close-up corrispondente. Fine riporta il disegno in strada. Non aggiungere pulsanti alla scena.

Dopo PRESS START, play08.html?spot=keys&zona=b apre il fianco. Usare zona=a per la serranda. Provati i due tocchi, la riapertura dei disegni e l’accesso diretto a B in simulazione. Resta la prova su Safari per iPad.

## 01/01/2027 · Spot 13 Bronx Plumbing Supply · Approvato · Play 08.27

Design Bible v2.101. Toccare il muro sotto WILL CALL (A) o la fascia dietro le cabine (B). Il writer apre il close-up al termine del percorso. Fine salva il singolo disegno e lo mostra in strada. Solo pareti resta un comando della galleria di studio.

Dopo PRESS START, play08.html?spot=plumbing&zona=b apre il muro dietro le cabine. Usare zona=a per la fascia lunga. Provati i due tocchi, la riapertura di entrambe le immagini e l’accesso diretto a B in simulazione. Resta la prova su Safari per iPad.

## 01/01/2027 · Spot 14 Big Sal’s Loading Yard · Approvato · Play 08.28

Design Bible v2.102. Toccare i mattoni sotto la doppia griglia (A), la serranda di carico (B) o i mattoni oltre STAFF ONLY (C). Fine salva la superficie scelta e riporta il writer in strada.

Dopo PRESS START, play08.html?spot=loading&zona=b apre la serranda. Usare zona=a e zona=c per i mattoni. Verificati in simulazione l’accesso diretto a B, i tocchi, la persistenza e la compatibilità con il disegno precedente. Verificare su Safari per iPad la selezione di C con il deposito in primo piano.

## 01/01/2027 · Spot 15 Rosa’s Boiler Room · Approvato · Play 08.29

Design Bible v2.103. Toccare i mattoni imbiancati oltre la porta BOILER ROOM (A) o la fascia sotto la griglia (B). Il writer raggiunge la parete e apre il close-up. Fine salva il singolo disegno e lo mostra in strada.

Dopo PRESS START, play08.html?spot=boiler&zona=a apre il muro imbiancato. Usare zona=b per il fianco. Provati i due tocchi e la riapertura di entrambe le immagini in simulazione. Su Safari per iPad verificare la selezione della fascia stretta.

## 01/01/2027 · Spot 16 Willow Playground · Approvato · Play 08.30

Design Bible v2.104. Toccare i mattoni attorno alla targa (A) o la fascia sotto la vetrata frontale (B) e laterale (C). Fine salva la singola tela e mostra il pezzo nel parco.

Dopo PRESS START, play08.html?spot=willow&zona=a apre la parete della targa. Usare zona=b e zona=c per i basamenti. Provati i tre tocchi e la riapertura dei disegni in simulazione. Su Safari per iPad verificare la selezione delle fasce strette.

## 01/01/2027 · Spot 17 Leon’s Barber Shop · Approvato · Play 08.31

Design Bible v2.105. Toccare le piastrelle sotto CUTS (A) o SHAVES (B). Invio sceglie il più vicino dei due punti di arrivo. Fine salva la singola tela e mostra il pezzo su Sound Avenue.

Dopo PRESS START, play08.html?spot=leon&zona=a apre il lato sinistro. Usare zona=b per il lato destro. Provati i due tocchi e la riapertura delle immagini in simulazione. Su Safari per iPad verificare la selezione delle fasce fra i personaggi e il distributore.

## 01/01/2027 · Spot 18 Sound City Records · Approvato · Play 08.32

Design Bible v2.106. Toccare il legno sotto le copertine (A) o sotto i vinili (B). Il borsone si può trascinare sopra le fasce. Fine salva la tela scelta e mostra il pezzo su Sound Avenue.

Dopo PRESS START, play08.html?spot=sound&zona=a apre il pannello sinistro. Usare zona=b per il lato destro. Verificati i due tocchi e la riapertura delle immagini in simulazione. Su Safari per iPad controllare la precisione del tocco sui 19 px di altezza e la leggibilità delle tag.

## 01/01/2027 · Play 08.33 · Spot 19 · Una tela per la fiancata

Tocco su portiera o vano di carico per aprire A o B. Tutta permette un tratto continuo tra i due lati. Fine salva un PNG in fatlife.test.play08.van.19. Per la prova diretta dopo PRESS START usare play08.html?spot=van e aggiungere &zona=a oppure &zona=b per i dettagli.

In simulazione Canvas verificati tocco, cambio di vista, tratto sulla giunzione, Annulla, riproiezione, ripristino alla riapertura e accesso diretto alle tre viste. Restano da verificare su Safari per iPad il tratto vicino ai passaruota e la fluidità con la tela piena.

## 01/01/2027 · Play 08.34 pubblicata

Codice [55c7e2b](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/55c7e2b8871676b2ba555c473bb422533a32942d) su `develop` · Pubblicazione [714110f](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/714110f7226999ba9daf4ca19da27a474edb87a7) su `main` · [GitHub Pages](https://github.com/vittoriogagliardi-cmd/Fatlife-game/actions/runs/53210818869) · Design Bible v2.108

Registrate le viste e le interazioni degli spot dal 10 al 19. [Indice completo](../../AGENTS.md#spot-giocabili). Skyline 02 e Electric Yard precedono l’avvio a 2×. Il quadrante a destra mantiene il punto fisso e offre 45 viste. A sinistra il borsone trascinabile usa il modello scelto a Clothing. Sono disponibili otto bombolette, un marker, cinque tappini e il Walkman con cinque cassette tramite EJECT. Play apre NTS in una pagina esterna. Il Blackbook resta fuori dal borsone.

Da [Big Sal’s 06](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=714110f&shop=sal) scegliere fra 12 Krylon e 12 Rust-Oleum, poi toccare uno degli otto posti. Ogni esemplare ha una riserva propria. Sono disponibili Pilot, Mini-Wide, Uni-Wide e Mop DIY. Lo spray si consuma finché si tiene premuto. Annulla non ricarica. Fine salva sul dispositivo e riporta in strada. Lo [spot 19](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=714110f&spot=van) usa una tela sola per A, B e Tutta.

Sulla pagina pubblica in Chromium touch verificati avvio, mappa, borsone, cambio di tinta, abito e borsa, apertura di Q09, tratto sul furgone e recupero del disegno e della riserva. Da riprovare su iPad audio, precisione dei tocchi, trascinamento e prestazioni sulle tele ampie.

## 02/01/2027 · Play 08.35 · Pulizia al refresh

[Pagina ufficiale](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96) · Sorgenti [8e77d4f](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/8e77d4fdada0c8101db30541ae1c2e015aad3e28) · Pubblicazione [6958b96](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/6958b962027bb132ff396dff17f9af24ea48a2c9) · [Pages](https://github.com/vittoriogagliardi-cmd/Fatlife-game/actions/runs/53214991451) · Design Bible v2.109

Un refresh della pagina di gioco elimina i disegni da tutte le 49 tele nei 19 spot, compresa la serranda 14B. I disegni restano disponibili durante la partita e aprendo un link diretto. La vernice consumata, il borsone, gli strumenti, il look e il saldo restano invariati al refresh.

**Fine** mantiene il pezzo nel quartiere. **Annulla** toglie l’ultimo tratto. Ricaricando la pagina si eliminano definitivamente anche i graffiti salvati prima della 08.35. Nessun comando aggiunto a schermo. La prova isolata del camerino `?clothing=test` resta esclusa.

In Chromium verificate due ricariche effettive, dal furgone e dalla serranda. Controllati anche un posto vuoto, la riserva della bomboletta usata, il marker, il tappino, l’abbigliamento, il modello di borsone e la cassetta selezionata. Resta il riscontro su Safari per iPad.
