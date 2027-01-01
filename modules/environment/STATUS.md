# Environment · Registro per Master Control

**[Play 08.35](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96) · [Master Control](../../AGENTS.md) · Design Bible v2.109**

Le indicazioni delle prove precedenti restano nello storico. Per riprendere il lavoro usare l’ultima voce di questo registro.

## 27/12/2026 · Coordinamento iniziale

Ultimo obiettivo noto a Master Control — Cortile posteriore e vicolo laterale di Big Sal a zoom 3×. In attesa del primo resoconto del modulo. Aggiornare in autonomia secondo AGENTS.md.

Per ogni voce riportare data, stato, modifica, riferimento alla prova, test e limiti, blocchi, passo successivo e decisione richiesta.

## 27/12/2026 · HD 06 · Da approvare

- Cortile di servizio, serranda, accesso pedonale, vicolo con drenaggio e recinzione. Studio HD 06 privato. Nove viste verificate in Chromium.
- Decisione in Master Control — convalidare l'impianto del cortile e del vicolo prima di integrarli.

## 27/12/2026 · HD 07 · In corso

- Studio interattivo privato e vista vicolo. Fondale ripulito dai bidoni, oggetti HD opzionali, griglia, ingombri e percorsi separati. Props conserva la titolarità degli sprite. Idrante HD di riferimento, variante 02 ancora da verificare.
- [Studio geometrico isolato](studies/big-sal-hd07.mjs) senza import nella build. Origine locale HD al bordo sinistro della facciata, X mondo storico = X locale + 1. Soglia locale (4.5, 0.48), cordolo Y=2, strada Z=-1. 64 × 32, 3×, 1920 × 1080. Ingombri e raggio 0.28 provvisori.
- Test con verify() in Node su quattro tracciati, 1.096 campioni, conversione inversa a quota nota e ostacoli. Nove viste e toggles in Chromium. Verificata separatamente la build storica condivisa con node build.mjs e test44.py in Chromium.
- Limiti — nessuna simulazione del cast HD. Da verificare occlusioni in movimento, ingombri definitivi Props e passaggi simultanei. ISO 11 resta 44 × 44. Nessuna modifica a runtime, Bible o main.
- Prossimo passo — verificare l'incrocio di due pedoni nel vicolo e le soglie di occultamento alla svolta. Master Control coordina la migrazione e decide se adottare questi percorsi.

## 27/12/2026 · HD 07.1 · In corso

- Verificata separatamente la proposta [Props A01-02](../props/studies/a01.mjs) con checkA01() nello studio geometrico HD 07. La preview HD 07 mostra ancora l'ingombro storico.
- Con idrante locale (5.55, 1.65), raggio 0.20 e pedone 0.28 il segmento diretto dalla partenza alla svolta interseca il prop. Passando prima da (4.5, 1) e poi lungo Y=1 restano 0.17 celle nette nel punto più vicino. I quattro percorsi corretti superano verify(). Nessun cambio a Props o alla build.
- Per Master Control — se viene approvato A01, usare il passaggio interno e rimuovere l'idrante storico. Prossimo controllo su due pedoni e occlusioni in movimento.

## 27/12/2026 · HD 08 · Da approvare in Master Control

- Vittorio ha chiesto di impostare lo sviluppo Ambiente a 2×. Preview privata con selettore 2× e 3×. A 1920 × 1080 il rombo misura 256 × 128 px, writer previsto 216 px. Proiezione e marciapiede di due moduli invariati.
- Verificate nove viste a entrambi gli zoom in Chromium. Prova di camera statica, senza verifica del cast. Big Sal HD in revisione, altri nove isolati ancora nella versione storica.
- Prossimo sviluppo Rivera Grocery HD. Master Control deve recepire il 2× prima di aggiornare camera condivisa, NPC, Props e Bible v2.14 che indica ancora 3×. Nessuna modifica alla build.

## 27/12/2026 · Rivera Grocery HD 01 · Da approvare in Master Control

- Studio privato a 2×. Impronte 10 × 14 e 6 × 8, tenda verde e crema, parete dipinta e panetteria visibile in sezione. Griglia 2:1, marciapiede di due moduli.
- Chromium touch simulato, cinque viste, griglia e cambio zoom. Da verificare su iPad, con writer, collisioni e ciclo luce. Cassette riservate a Props. Nessun asset attivato.
- Decisione richiesta sulla facciata. Prossimo isolato Cypress Court HD.

## 27/12/2026 · Rivera HD 02 · Da approvare in Master Control

- Regola confermata da Vittorio nella Design Bible v2.15. Tutti gli ambienti e gli arredi vanno costruiti in volume nella griglia 2:1. Esclusa la facciata frontale completa applicata come texture. HD 01 resta riferimento per il disegno dei singoli elementi.
- Studio privato HD 02. Rivera con ingresso arretrato, vetrine a più piani, tenda inclinata, insegna a cassonetto, pianerottoli e gradini. Comando Volumi per isolare la costruzione dalle grafiche del negozio.
- Provate cinque viste, selettore di zoom e griglia in Chromium con touch simulato. Restano panetteria, test con writer e NPC, ombre dinamiche, collisioni e iPad reale. Nessuna modifica al runtime. Verificare la resa con Vittorio prima di integrare. Applicare la regola a Cypress Court e alle revisioni di Big Sal.

## 27/12/2026 · Big Sal HD 09 e Mott Haven HD 01 · Da approvare in Master Control

- Big Sal 2× · impronta 9 × 5, due piani, ingresso arretrato nella quinta cella, vetrine e scaffali in volume, insegne, ballatoio e scala separati.
- Studio HTML e 20 PNG · Dieci viste 2× e dieci panoramiche. Rivera riprende HD 02. Prime proposte per Cypress, basket, playground, lavanderia, dischi, officina, scuola e merci. Accesso scuola spostato nella prova per leggibilità. A ogni revisione fornire PNG a Vittorio.
- Chromium touch simulato, selezione di dieci scene, griglia, volumi, panoramiche, trascinamento, export PNG e integrità ZIP. Gli arredi schematici sono riferimenti di studio del layout storico. Posizionamento Props sospeso, nessun asset del catalogo integrato.
- Scene isolate, nessuna attivazione nella build. Da rifinire materiali, ombre e raccordi. Da verificare percorso continuo, writer, camera, NPC, collisioni, ciclo luce e iPad. Attendere decisione sulla direzione dei singoli edifici.

## 27/12/2026 · Proporzioni Play 05 · Da approvare in Master Control

- Build main 0ef3dac. Sound Avenue a 3× ha bordo inferiore a 254 px e writer nominale 324 px. Rivera ha bordo a 386 px. Ridurre solo il cast lascerebbe il problema alle tende rosse.
- Confronto e prova privata. Proposta per Master Control e NPC, scala visiva comune 48/54 attorno ai piedi, ombre incluse. A Sound Avenue bordo 180 invece di 127 nelle coordinate interne, insegna riposizionata. Impronte e navigazione invariate.
- Chromium, 50 NPC caricati, dieci tappe valide a 2× e 3×. Confronto a 3× nelle stesse posizioni davanti a dischi, ferramenta e alimentari. Da verificare su iPad e in movimento. Prova separata, nessuna modifica a Pages o alle misure approvate.

## 27/12/2026 · Scala 48 · Approvato

- Vittorio ha approvato la scala e autorizzato la pubblicazione. Design Bible v2.16 · writer 48 px logici, 192 px a 2× e 288 px a 3×. Fattore unico 8/9 per cast e ombre della scala precedente. Bordo tende Sound Avenue a 60 px logici.
- [Play 05 Scala 48](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play05-scale.html?build=cc99396) · main cc99396, file autonomo. Originale invariato. Controllate le dieci tappe a entrambi gli zoom e la presenza di pixel opachi nei 24 frame writer in Chromium. Verificare su iPad lag e scomparsa dello sprite. Master Control e NPC devono mantenere la nuova scala nei prossimi assemblaggi.

## 29/12/2026 · Play 06 · Da approvare su iPad

Vittorio ha autorizzato la [prova separata](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play06.html?build=6d0560e) su Pages. [Commit 6d0560e](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/6d0560ee43ab6cceef4993db678d1df38c571820). 05D e D2-U rimangono invariate. Design Bible v2.32.

- D2, strade da 4 moduli, marciapiedi da 2, zoom 2×, luce fissa alle 18:30. Piazzale ampliato di 2 moduli a est di Ramos per allineare il margine del quartiere con la scuola.
- Dieci livelli HD in play06/ con relativi ridotti. Big Sal’s V4, Rivera e Luis V3, Cypress Court V1 con due ali e corte, Willow V1, Rosa’s V2, Clothing V2 provvisorio, Leon’s V1 e Sound City V1.1 in prova. Gli altri sedici livelli, compresa la pizzeria, rimangono quelli della 05D. Nessun nuovo NPC o prop.
- Chromium con touch simulato. Controllati i dieci punti della mappa nei due sensi, il calcolo dei 90 percorsi tra destinazioni diverse, il vicolo di Big Sal’s, la trasparenza e il rientro a 2×. Su Pages verificati l’avvio davanti alla ferramenta, la mappa e il passaggio a Sound Avenue.
- Verificare su iPad fluidità, proporzioni, caricamento HD e ripresa. Prossimo asset previsto, Nino’s Pizza dallo style frame 01. La build di prova resta separata dalla base comune.

## 29/12/2026 · Freight Yard V1 approvato · Play 07 da verificare su iPad

Vittorio ha approvato lo style frame 01 e la V1 completa del Freight Yard. Design Bible v2.37. Ha richiesto la [Play 07 separata](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play07.html?build=2971599) per la verifica complessiva. [Commit 2971599](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/29715996524eecc864469c3a4347c529237d849d). Play 06 e 05D rimangono disponibili.

- Otto nuovi livelli HD con i rispettivi ridotti per Nino’s Pizza V1, Ramos Auto V1.1 con il cartellone, Public School V1 e Freight Yard V1 con banchina e sopraelevata. Riutilizzati dieci livelli di Play 06 e otto della 05D. Invariati mappa D2 a quattro moduli, marciapiedi da due, camera a 2×, 18:30, trasparenza locale e 50 NPC.
- Verificati in Chromium con touch simulato i dieci punti nei due sensi, il calcolo dei 90 percorsi tra coppie distinte, il caricamento dei 26 livelli HD, la ripresa, il vicolo e la trasparenza dietro Big Sal’s. Verificati su Pages avvio, mappa e passaggio allo scalo.
- In attesa del riscontro di Vittorio su iPad per proporzioni, fluidità, cambi di dettaglio e occlusioni in movimento. Restano provvisori Clothing V2 e Sound City V1.1. Nessuna nuova interazione sugli spot. Nessuna integrazione nella base comune.

## 30 dicembre 2026 · Play 08 · Sezione dinamica · Da approvare

Vittorio ha scelto la sezione dinamica per la [prova separata su iPad](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=e8ffd56). [Commit e8ffd56](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/e8ffd56d77e363fe1e3916c2089a1183378956d6). Restano invariati la Play 07, le pagine precedenti e la base comune.

- In Play 08 i volumi davanti al writer sfumano in circa 300 ms fino al basamento. La maschera locale copre le occlusioni residue, inclusa la sopraelevata. La proiezione, le collisioni, i 50 NPC, il 2× e le 18:30 rimangono invariati.
- Aggiunti i cinque livelli HD di Keys, Bronx Plumbing Supply, Big Sal’s Loading Yard, Mott Haven Bakery e Rosa’s Boiler Room. Aggiornati anche campo, esterni di Willow e le due reti. In tutto 26 livelli HD, nove nella cartella play08 e diciassette riutilizzati.
- Da MAPPA scegliere VICOLI E CORTILI per avviare uno degli otto tragitti. [Partenza guidata da Rosa’s](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?tour=rosa&build=e8ffd56). RIENTRA e RIPETI permettono di controllare l’uscita e il nuovo ingresso. A Cypress Court il fronte rimane integro lungo il percorso libero.
- Verificati in Chromium locale con touch simulato i 26 livelli HD, l’avvio e il ritorno da Rosa’s, le dieci destinazioni in entrambi i sensi, la ripresa, i 90 tragitti fra settori e gli otto percorsi guidati in andata e ritorno. Restano da verificare su iPad la fluidità, il caricamento progressivo e la leggibilità dei cambi di sezione a Sound Avenue e nei passaggi stretti.

## 30 dicembre 2026 · Sezione dinamica della Play 08 · Approvato

Vittorio ha approvato la modalità di trasparenza della [Play 08](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=e8ffd56) come standard per gli ambienti. La decisione sostituisce lo stato «Da approvare» della prova precedente. Riferimento nella Design Bible v2.49, §§ 2.2 e 2.6.

- Nei passaggi coperti conservare l’impronta dell’edificio e il bordo del basamento. Lasciare visibili il writer, il percorso circostante, gli ingressi e le pareti per gli spot. Ripristinare la facciata all’uscita. Conservare la maschera locale della 05D per le occlusioni residue.
- Per i prossimi edifici controllare l’ingresso e il ritorno in entrambi i sensi. Riferimenti di confronto in MAPPA → VICOLI E CORTILI, in particolare Rosa’s, Sound Avenue e Cypress Court.
- L’approvazione riguarda la visibilità. Restano invariati gli stati dei singoli asset, la build condivisa e la prova pubblicata.

## 30/12/2026 · Master Control · Play 08 come base comune · Approvato

Vittorio ha approvato la [Play 08](../../play08.html) come base di sviluppo su `develop`. Alla ripresa leggere [AGENTS.md](../../AGENTS.md) e la Design Bible v2.50 o la revisione successiva approvata. Verificare con `node build.mjs` a 2×. Il [riferimento pubblicato e8ffd56](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=e8ffd56) resta invariato. Le singole proposte mantengono il proprio stato.

- La 08 contiene 26 livelli HD, nove aggiornati rispetto alla 07. Conservare D2 Organic, la griglia 64 × 32, le strade da quattro moduli, i marciapiedi da due e la luce delle 18:30. Adottare la sezione dinamica nei passaggi coperti e la maschera locale nelle occlusioni residue.
- Nei test touch simulati su Chromium gli otto tour si completano in entrambi i sensi. A Sound Avenue scendono due volumi, a Cypress Court il fronte rimane integro. Verificare su iPad i cambi di dettaglio e la leggibilità delle soglie.
- Clothing V2 con Tony’s rimane provvisoria e Sound City V1.1 in prova. Restano da valutare Handball & Hoops e gli esterni di Willow separatamente dal padiglione approvato.

## 30/12/2026 · Master Control · Play 08.1

**Luce delle 18:30 · Approvato come riferimento**

Vittorio ha scelto la luce di Big Sal’s per tutti i dieci settori. In `streetLight` è stato rimosso il filtro che variava luminosità, contrasto e saturazione dell’intero terreno per 450 ms al cambio di zona. Restano le ombre e le luci locali, le facciate già illuminate e la sezione dinamica.

In WebKit, con la camera ferma e i livelli di personaggi e interfaccia nascosti, il fondale è rimasto identico nei due sensi ai confini Big Sal’s–Ramos, Cypress–Rivera e Willow–Rosa’s. Con il gioco completo verificati i dieci settori nei due sensi, gli otto tour con ritorno e la ripresa. Su iPad fisico resta da controllare la fluidità durante lo scorrimento.

Base [b0acfb8](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/b0acfb87718e87b4ba39b42037d6497b27ec46ba) su `develop` · integrazione [efbb3b9](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/efbb3b93172125fdea718836c13a326df308f136) · [Play 08.1](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=78d01d9) su Pages · pubblicazione [78d01d9](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/78d01d9f9a9404b22a7e8b1056fdde0b563cd126).

## 30/12/2026 · Master Control · Panchine e giochi del parco · Da approvare

Base [2ed501b](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/2ed501b5a14daf8187b78b873b5d370b1902d4fb) · [Play 08.3 su `develop`](../../play08.html) · integrazione [0af5734](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/0af5734644ca98ed67d1c3ce86f6066eb197d479). La 08.2 resta pubblica. La prova privata apre Cypress Court dopo PRESS START.

- A Cypress Court l’ostacolo era presente, ma il gioco disegnava il writer sopra la seduta anche con i piedi dietro lo schienale. In `play08.html`, `fixture` e `paintActor` usano l’impronta al suolo e la sagoma dell’arredo per nascondere la parte coperta di writer e NPC. Applicato alle due panchine di Cypress, a quelle di Willow e Public School, alle aiuole e ai giochi di Willow. Invariati livelli HD, sezione dinamica degli edifici e luce delle 18:30.
- In WebKit provati i 16 approcci alle quattro panchine, simulando sia il tocco sia la pressione continua. Verificata a 2× la resa davanti e dietro le sedute. Restano da valutare la fluidità e il contatto su iPad fisico.
- Vittorio, verifica se al passaggio rasente la seduta le gambe restano coperte dietro lo schienale e tornano visibili davanti e alle estremità.

## 31/12/2026 · Master Control · Allineamento dei moduli

[Regole comuni](../../AGENTS.md) · Design Bible v2.55 · Base verificata [7cd8b34](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/7cd8b34c404597dfafae22be0fcb47e2c28fae68) su `develop`. [Play 08.3](../../play08.html) in prova. La [08.2](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=025dd05) resta pubblicata.

**Da approvare · Panchine e giochi.** Le due panchine di Cypress Court, quella di Willow e quella di Public School usano la posizione dei piedi per coprire le gambe dietro lo schienale. Verificare su iPad il passaggio anche alle estremità e alle aiuole di Willow, insieme a Props e NPC. La sezione dinamica degli edifici resta approvata.

I 26 livelli HD coincidono con quelli della 08.2. Restano da valutare gli esterni di Handball e Willow, separatamente dal padiglione approvato. Clothing con Tony’s resta provvisorio e Sound City V1.1 in prova.

## 31/12/2026 · Play 08.4 · Piazzali

La metro V1 della linea 6 è collocata nel piazzale della Public School (Q01). I gelati usano la sosta B a Willow (Q02). Dieci postazioni con sezione visiva temporanea quando ostacolano il writer. Restano invariati i 26 livelli HD, D2 con strade da quattro moduli, marciapiedi da due e luce delle 18:30. Verificare su iPad la lettura delle soglie e il container sul bordo est del Freight Yard. Le nuove superfici sono riservate a possibili spot futuri.

Prova integrata da develop c80d40a in play08.html, MAPPA → VISTE → PIAZZALI. Avvio diretto con ?zona=Q02. Verifica locale con node build.mjs e 510 tragitti calcolati dai dieci settori alle 43 viste e agli otto itinerari. La pubblicazione è autorizzata da Vittorio. La valutazione delle nuove scene su dispositivo resta aperta.

## 01/01/2027 · Play 08.7 pubblicata

[Play 08.7](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=be14b79) · [Camerino 06G](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=be14b79&clothing=06g) · [Master Control](../../AGENTS.md) · Design Bible v2.79 · Sorgenti `4365b12` · Pages `be14b79`

Le 26 facciate e gli altri livelli HD restano sul tracciato D2 Organic, con dieci settori su nove isolati, strade di quattro moduli e marciapiedi di due. Camera 2×, luce 18:30. Il fronte di Clothing nel settore 06 e il comando sulla mappa conducono allo stesso ingresso (19,45 · −21). Uscendo dal 06G il writer rimane lì e si volta verso la strada.

Controllati il tragitto da Big Sal’s su Pages e l’accesso da tutti i dieci settori in simulazione. Da verificare su iPad i passaggi davanti, dietro e ai lati delle quattro panchine, la metro Q01, la sosta B Q02 e il container Q10. Restano aperte le valutazioni degli esterni di Willow e Handball & Hoops, di Clothing V2 con Tony’s e di Sound City V1.1. Il giudizio sul padiglione di Willow è separato.

## 01/01/2027 · Spot 01 Big Sal’s · Approvato · Play 08.15

Vittorio ha approvato lo studio DAF in primo piano e in strada. Base 22060d4, Design Bible v2.89. Il tratto del livello v0-0 tra vetrina utensili e spigolo parte pulito. La parete dipingibile è in bigsal-spot01/spot.js, con fondale dedicato wall.webp. La maschera lascia fuori la vetrina e il basamento. Il piano segue la facciata, la camera a 2× e la sezione del cortile. Il disegno di esempio resta un riferimento.

Dalla radice eseguire node build.mjs e node modules/environment/bigsal-spot01/check.cjs. Per la prova toccare il muro nella partita normale oppure aprire play08.html?spot=sal. Controllati con Canvas il percorso, la proiezione, il cambio di dettaglio, il ritorno dal cortile e i dieci settori nei due sensi. Resta la prova su iPad fisico. Nessuna modifica alle collisioni o alla pagina pubblica.

## 01/01/2027 · Spot 02 Rivera Grocery · Approvato · Play 08.16

Base 87cb86e, Design Bible v2.90. Sul fronte v1-1 la serranda, la guida di destra e i mattoni fino alla vetrina formano un solo spot. La tenda, il lucchetto e la bottega rimangono esclusi. La funzione createPaintSpot gestisce i due primi piani e la proiezione sulla rispettiva facciata. Il disegno DAF è un riferimento. Il fondo iniziale è libero. Nessuna modifica alle collisioni.

Dopo node build.mjs eseguire node modules/environment/rivera-spot02/check.cjs e node modules/environment/bigsal-spot01/check.cjs. Controllati in simulazione il percorso da Big Sal, i limiti, la continuità sulla guida, la riproiezione a 2× e il ritorno nei dieci settori. Da controllare su iPad la resa durante lo scorrimento. Pubblicazione sospesa in attesa degli altri spot.

## 01/01/2027 · Spot 03 Nino’s Pizza · Approvato · Play 08.17

Base 87cb86e, Design Bible v2.91. Integra anche lo spot 02 di Rivera della 08.16. Sul fianco di Nino’s (v6-2) tre punti di arrivo conducono a una sola superficie di 2400 × 440 px. La trasformazione ha pendenza −1/2. Le maschere escludono griglie, protezioni e pluviale. Il disegno segue l’edificio e conserva il rilievo dei mattoni. Nessun cambiamento alle collisioni.

Dopo node build.mjs eseguire node modules/environment/nino-spot03/check.cjs e i controlli di Big Sal e Rivera. Simulati percorso dal negozio, ingresso nelle tre zone, riproiezione, ritorno e ripristino. Resta la prova su iPad. Freight Yard è in valutazione e resta fuori da questa integrazione. Nessuna pubblicazione.

## 01/01/2027 · Spot 04 Freight Yard · Approvato · Play 08.18

Base 57e4255, Design Bible v2.92. A e B sulle serrande 01 e 03 di v9-1, C sul fianco tra i pluviali. D ed E sulle serrande 04 e 06 di v9-0, F sui mattoni sopra il parapetto. Preservare i vani 02 e 05, l’ufficio, la ferramenta e le griglie. Accesso alla banchina da est con quota progressiva. Ciascun edificio riunisce i tre disegni nello stesso livello per seguire lo scorrimento e la trasparenza della facciata.

Dopo node build.mjs eseguire node modules/environment/freight-spot04/check.cjs e i tre controlli precedenti con @napi-rs/canvas. Simulati i dieci punti di arrivo, il passaggio da un edificio all’altro, il tocco in strada, la riproiezione e la riapertura delle sei tele. Da verificare su iPad la visuale dietro la ferrovia, la banchina e il cambio di dettaglio. Pagina pubblica invariata.

## 01/01/2027 · Spot 05 Ramos Auto · Approvato · Play 08.19

Base c1d31e9, Design Bible v2.93. Livello v7-0. A sulle lamelle BRAKES, B sul fianco oltre il pluviale, C sulla carta del cartellone. Lasciare liberi lucchetto, griglia, cornice e OIL CHANGE. L’officina misura 13 celle, il basamento grafico ne misura 14. La visibilità e le occlusioni usano l’ingombro dell’officina. Il corpo di servizio conserva la propria sezione. Il disegno del cartellone occupa 864 × 272 px prima della proiezione.

Accesso al tetto tramite l’ufficio, uscita dalla botola, traversata, scala e passerella. Percorso guidato in entrambi i sensi. La coordinata di navigazione a terra resta all’ufficio durante il tragitto. La camera segue il writer a 2×. Il modulo di Freight Yard espone le funzioni comuni di visualizzazione e composizione dei disegni di uno stesso edificio.

Dopo node build.mjs eseguire node modules/environment/ramos-spot05/check.cjs e i quattro controlli precedenti con @napi-rs/canvas. Simulati i cinque accessi, il passaggio in quota, la discesa, il salvataggio, la riapertura e il ritorno nei dieci settori. Da verificare in Safari su iPad. Nessuna pubblicazione.

## 01/01/2027 · Spot 06 Public School · Approvato · Play 08.20

Base 85b48e6, Design Bible v2.94. Su v8-1 si dipingono A sul fronte e B nel cortile. Su v8-0 si dipingono C a destra del portale e D sul fianco est. Il contorno di D segue il fogliame. Usare la stessa maschera per il tocco e la vernice. Ogni corpo ha una sola proiezione che conserva entrambi i lavori. Per la visibilità usare i 14 moduli effettivi del corpo principale.

Dopo node build.mjs eseguire node modules/environment/school-spot06/check.cjs e i cinque controlli precedenti con @napi-rs/canvas. Verificati in simulazione i sei punti di arrivo, il tocco in strada, il disegno su Tutta, le proiezioni e il ripristino delle quattro tele. Restano da provare su iPad i margini vicino all’albero e il passaggio fra gli arredi del cortile.

## 01/01/2027 · Spot 07 Clothing · Approvato · Play 08.21

Base e5b062c, Design Bible v2.95. Livello v5-1. Sul fianco di Tony’s Shoe Repair, A corrisponde ai mattoni e B alla serranda chiusa. La tela condivisa segue la pendenza −½. La guida in ferro separa i materiali e lascia proseguire il gesto. Mascherare anche il lucchetto, il cassonetto e lo zoccolo. Il negozio, la serranda semiaperta e il suo contenuto restano liberi.

Dopo node build.mjs eseguire node modules/environment/clothing-spot07/check.cjs e i sei test precedenti con @napi-rs/canvas. Verificati in simulazione gli accessi, il tratto da A a B, il salvataggio, il ritorno in strada e il ripristino. Provare su iPad la selezione delle lamelle accanto al passante seduto.

## 01/01/2027 · Spot 08 Rosa’s Coin Laundry · Approvato · Play 08.22

Base e5b062c, Design Bible v2.96. Integrazione congiunta di Clothing (v5-1) e Rosa’s (v5-0). Sulla lavanderia, A corrisponde alla serranda a sinistra e B ai mattoni a destra della vetrina. C e D occupano il vicolo ai due lati del primo pluviale. La maschera di A protegge il lucchetto. Riproiettare i quattro lavori sullo stesso livello con pendenza +½ sul fronte e −½ sul fianco. Conservare la sezione dinamica di Clothing lungo il vicolo.

Dopo node build.mjs eseguire node modules/environment/rosa-spot08/check.cjs e i sette controlli precedenti con @napi-rs/canvas. Verificati in simulazione tutti i sei punti di arrivo di Rosa’s, il tocco sulle pareti, il passaggio da Clothing a D e il ritorno alla serranda di Tony’s, la visibilità del vicolo e il ripristino dei cinque PNG dei due edifici. Da provare su iPad la selezione di A accanto ai sacchi e il passaggio in sezione lungo D.

## 01/01/2027 · Spot 09 Handball & Hoops · Approvato · Play 08.23

Base d884f91, Design Bible v2.97. Livello v3-0. Un solo fondale continuo per MOTT, HAVEN e stella con 1985. Le porzioni misurano 593, 654 e 742 px a 2× con altezza utile di 235 px. L’area dipingibile esclude i montanti, la copertina e lo zoccolo. Il parametro coverBase del motore di pittura permette di coprire la vecchia scritta conservando le ombre dei giunti. Solo il muro del campo attiva questa opzione.

Dopo node build.mjs eseguire node modules/environment/handball-spot09/check.cjs e gli otto test precedenti con @napi-rs/canvas. Verificati in simulazione i tre accessi dal campo, le coordinate di confine, la copertura opaca, il disegno su Tutta, la riproiezione e la riapertura. Da provare su iPad la selezione delle estremità e la fluidità a tela piena.

## 01/01/2027 · Spot 10 Cypress Court · Approvato · Play 08.24

Base f54575c, Design Bible v2.98. Le superfici A, B, C seguono il livello v2-0 e D, E, F il livello v2-1. Le due facciate hanno pendenza +1/2 e i fianchi C e F −1/2. Le sei tele hanno fondali propri e salvataggi separati. Gli elementi della corte su v2--1 e gli attori restano davanti alla pittura dove si sovrappongono. Il percorso verso D passa a lato dell’ingresso.

Dopo node build.mjs eseguire node modules/environment/cypress-spot10/check.cjs e i nove test precedenti con @napi-rs/canvas. Superati i dieci test. In simulazione Canvas verificati i sei arrivi, il tocco sulle pareti, la pittura, il rientro e il ripristino delle sei immagini. Controllate le sovrapposizioni di chioma e telefoni. Da riprovare su iPad. Nessuna pubblicazione.

## 01/01/2027 · Spot 11 Mott Haven Bakery · Approvato · Play 08.25

Base 6b04a0f, Design Bible v2.99. Sul livello v1-0, A è la serranda del fronte e B, C e D seguono il vicolo tra la Bakery e Rivera. I quattro fondali hanno tele indipendenti. La pittura esclude guide, maniglie, pluviali, griglie e basamento. Il passaggio accanto a Rivera mantiene la sezione dinamica della scena.

Dopo node build.mjs eseguire node modules/environment/bakery-spot11/check.cjs e i dieci test precedenti con @napi-rs/canvas. Superati tutti gli undici test. In simulazione Canvas verificati l’arrivo sui quattro punti, il tocco sulle aree, la riproiezione sulle due facce e il ripristino separato. Da verificare su Safari per iPad.

## 01/01/2027 · Spot 12 Keys · Approvato · Play 08.26

Base e19f518, Design Bible v2.100. Livello v0-2. A comprende solo le doghe della serranda semiaperta. B segue la sagoma dei mattoni sotto la lampada e la griglia, con un risvolto sullo spigolo in pietra. La fascia orizzontale è continua. La stessa maschera delimita le aree di tocco e il disegno. Le due superfici hanno salvataggi indipendenti.

Dopo node build.mjs eseguire node modules/environment/keys-spot12/check.cjs e gli undici test precedenti con @napi-rs/canvas. Superati i dodici test. In simulazione Canvas verificati i due arrivi, il tocco, il tratto sulla fascia continua, il ritorno alle due facce e la riapertura di entrambi i disegni. Da controllare su iPad.

## 01/01/2027 · Spot 13 Bronx Plumbing Supply · Approvato · Play 08.27

Base 4de9eba, Design Bible v2.101. Sul livello v0-1 la fascia sotto WILL CALL (A) e il muro sotto la griglia (B) seguono la stessa pendenza di −1/2. Le due sagome seguono i gradini del basamento. Le cabine restano nella posizione approvata. Il disegno prosegue sul muro dietro entrambe.

Dopo node build.mjs eseguire node modules/environment/plumbing-spot13/check.cjs e i dodici test precedenti con @napi-rs/canvas. Superati tutti i tredici test. In simulazione Canvas verificati i punti di arrivo, il tocco sulle due aree, il ritorno in strada, la visibilità tra le cabine e il ripristino dei due disegni. Da controllare su iPad.

## 01/01/2027 · Spot 14 Big Sal’s Loading Yard · Approvato · Play 08.28

Base 00e1dc3, Design Bible v2.102. Sul livello v0-3 le nuove pareti A e C e la serranda B condividono il livello di proiezione con pendenza +1/2. Le due pareti conservano PNG separati. La serranda mantiene il formato della 08.27 e il disegno già presente. La facciata, la porta e gli ingombri del cortile restano invariati.

Dopo node build.mjs eseguire node modules/environment/loading-spot14/check.cjs e i tredici test precedenti con @napi-rs/canvas. Superati tutti i quattordici test. In simulazione Canvas verificati anche la riapertura di un salvataggio della 08.27, i nuovi tratti, i tre accessi, il rientro e il ripristino. Resta la prova su iPad.

## 01/01/2027 · Spot 15 Rosa’s Boiler Room · Approvato · Play 08.29

Base 38247fa, Design Bible v2.103. Sul livello v5-2 il muro imbiancato (A) e la fascia di mattoni rossi sotto la griglia (B) seguono le pendenze +1/2 e −1/2. Le due tele sono indipendenti. Restano liberi pluviale, griglia, manometro, valvola e zoccolo.

Dopo node build.mjs eseguire node modules/environment/boiler-spot15/check.cjs e i quattordici test precedenti con @napi-rs/canvas. Superati tutti i quindici test. In simulazione Canvas verificati anche i due percorsi, il tocco sulle pareti, il tratto, il ritorno in strada, il ripristino e l’accesso diretto a B. Da verificare su iPad.

## 01/01/2027 · Spot 16 Willow Playground · Approvato · Play 08.30

Base af57165, Design Bible v2.104. Il livello v4-0 ospita il muro della targa A e le fasce sotto le finestre B e C. I due contorni della targa e della lampada determinano la corrispondenza tra le coordinate di A e i mattoni in strada. Il metodo project comune accetta anche una copia del disegno adattata alla facciata. Il telaio dell’altalena resta in primo piano e il PNG di C conserva anche il tratto nascosto.

Dopo node build.mjs eseguire node modules/environment/willow-spot16/check.cjs e i quindici test precedenti con @napi-rs/canvas. Superati tutti i sedici test. In simulazione Canvas verificati anche i tre percorsi, il tocco sulle pareti, il tratto, il ritorno al parco, il ripristino e l’accesso diretto a C. Da verificare su iPad.

## 01/01/2027 · Spot 17 Leon’s Barber Shop · Approvato · Play 08.31

Base 810d146, Design Bible v2.105. Due fasce di piastrelle blu su v6-0, sotto CUTS e SHAVES. Ciascuna usa un fondale da 1024 × 512 px, una tela da 1005 × 213 px e pendenza +1/2. Le due proiezioni restano dietro personaggi e arredi. Vetrine, porta e marciapiede sono esclusi.

Dopo node build.mjs eseguire node modules/environment/leon-spot17/check.cjs e i sedici test precedenti con @napi-rs/canvas. Superati tutti i diciassette test. In simulazione Canvas verificati anche i due percorsi, il tocco sulle fasce, il tratto, il ritorno in strada, il ripristino e l’accesso diretto a B. Da verificare su iPad.

## 01/01/2027 · Spot 18 Sound City Records · Approvato · Play 08.32

Base 9f9ca2f, Design Bible v2.106. Due pannelli in legno sotto le vetrine di v6-1. Le fasce rettificate misurano 368 × 19 e 374 × 19 px nella vista a 2×. Le proiezioni seguono la pendenza +1/2. Vetrine, telai, soglia e marciapiede restano liberi.

Dopo node build.mjs eseguire node modules/environment/sound-spot18/check.cjs e i diciassette test precedenti con @napi-rs/canvas. Superati i diciotto test. Verificati in simulazione anche i due percorsi, il tocco sulle fasce, il tratto, il ritorno in strada, il ripristino delle tele e l’accesso diretto a B. Da verificare su iPad.

## 01/01/2027 · Play 08.33 · Spot 19 · Furgone di Ramos Auto

Base f9edba7, Design Bible v2.107. A Q05 portiera e vano di carico condividono una tela da 1494 × 625 px. La proiezione viene applicata sul veicolo prima delle maschere di visibilità. Lo spot 05 sulle serrande rimane separato.

Dopo node build.mjs eseguire node modules/environment/van-spot19/check.cjs e i diciotto test precedenti con @napi-rs/canvas. Superati tutti i test. In simulazione Canvas verificati i percorsi a entrambi i punti, la sfumatura al passaggio dietro il mezzo e il ritorno alla fiancata. Collisioni invariate.

## 01/01/2027 · Play 08.34 pubblicata

Codice [55c7e2b](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/55c7e2b8871676b2ba555c473bb422533a32942d) su `develop` · Pubblicazione [714110f](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/714110f7226999ba9daf4ca19da27a474edb87a7) su `main` · [GitHub Pages](https://github.com/vittoriogagliardi-cmd/Fatlife-game/actions/runs/53210818869) · Design Bible v2.108

Ripristinate in questo registro le schede degli spot dal 10 al 19 incluse nella Play 08.33. La [lista dei 19 spot](../../AGENTS.md#spot-giocabili) permette di aprire ogni luogo direttamente. Il muro di Big Sal’s è lo spot 01. La serranda originale conserva i disegni nello spot 14B. Il cartellone di Ramos resta nel 05, la fiancata del furgone è il 19. A [Q09](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=714110f&zona=Q09) la fototessera si trova nel piazzale della Public School.

Il gioco usa 26 livelli HD e 49 fondali per il disegno. Le immagini vengono controllate al caricamento senza forzare la decodifica simultanea. I test dei 19 spot e `node --expose-gc modules/characters/clothing/check.cjs --routes` hanno coperto 65 accessi, 1.300 percorsi e 9.886 segmenti senza errori. Su iPad verificare le pareti lunghe, le maschere sul cartellone e la fiancata del camioncino. Restano aperte le valutazioni artistiche già annotate.

## 02/01/2027 · Play 08.35 · Pulizia al refresh

[Pagina ufficiale](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96) · Sorgenti [8e77d4f](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/8e77d4fdada0c8101db30541ae1c2e015aad3e28) · Pubblicazione [6958b96](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/6958b962027bb132ff396dff17f9af24ea48a2c9) · [Pages](https://github.com/vittoriogagliardi-cmd/Fatlife-game/actions/runs/53214991451) · Design Bible v2.109

Un refresh della pagina di gioco elimina i disegni da tutte le 49 tele nei 19 spot, compresa la serranda 14B. I disegni restano disponibili durante la partita e aprendo un link diretto. La vernice consumata, il borsone, gli strumenti, il look e il saldo restano invariati al refresh.

All’avvio `createPaintSpot` registra le 48 chiavi PNG interessate e salta il ripristino in caso di refresh. Quando gli asset sono pronti, `clearSpotInk85` cancella soltanto quelle chiavi e svuota `marks` nel salvataggio della partita. La cartella degli asset e i fondali originali restano invariati.

Verificati i 19 spot, i 65 accessi e 1.300 percorsi. In Chromium, il test `modules/environment/check-reload.cjs` ha verificato la pulizia delle 49 tele, la riapertura dello stesso spot e la possibilità di ricominciare a dipingere. Su iPad verificare la ricarica dal [furgone](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=van) e dalla [serranda](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&spot=loading&zona=b).
