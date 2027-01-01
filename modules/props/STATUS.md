# Props · Registro per Master Control

**[Play 08.35](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96) · [Master Control](../../AGENTS.md) · Design Bible v2.109**

Le indicazioni delle prove precedenti restano nello storico. Per riprendere il lavoro usare l’ultima voce di questo registro.

## 27/12/2026 · Coordinamento iniziale

Ultimo obiettivo noto a Master Control — Idrante rosso variante 02 al bordo del marciapiede con writer a zoom 3×. In attesa del primo resoconto del modulo. Aggiornare in autonomia secondo AGENTS.md.

Per ogni voce riportare data, stato, modifica, riferimento alla prova, test e limiti, blocchi, passo successivo e decisione richiesta.

## 27/12/2026 · Props v0.1 · Da approvare

- Design Bible v2.13. A01, tre finiture confrontate con il writer. Variante 02 usurata al cordolo di Big Sal’s. Preview private nella chat Props, FAT-LIFE_A01.png e BigSal_A01_02_3x.png (1920 × 1080, 3×).
- [Studio indipendente](studies/a01.mjs) con impronta, pivot, stato statico e collisione proposta. Verificato con `node modules/props/studies/a01.mjs`. Altezza 27 px su 54, base entro il cordolo, asse della quinta soglia libero, ordine davanti/dietro verificato geometricamente con raggio simulato del writer di 0,25 celle.
- Limiti. Nessuna prova dinamica in ISO 11 (griglia precedente). Restano da verificare occlusione visiva, collisioni NPC e assenza di doppioni con Environment dopo l’autorizzazione. Build e index.js invariati.
- Decisione per Vittorio in Master Control. Approvare finitura 02, altezza 27 px e posizione proposta (5,55 / 1,65 / 0)?
- Prossimo sviluppo indipendente. A09 cestino metallico a rete, confronto con il writer e controllo del passaggio sul marciapiede.


## 27/12/2026 · Props 02 · Da approvare

Design Bible v2.14. Preview privata BigSal_Arredi.html e BigSal_Arredi.png nella chat Props. Cestino a rete, distributore di giornali e parchimetro statici al cordolo con A01-02. Due NPC in scena. Verificati in Chromium zoom 2× e 3×, pulsante Arredi, distanze dai nuovi ingombri lungo la soglia centrale, corsia Y 0,86 e traiettorie dei due NPC a 30 Hz per 16 s con raggio simulato 0,25. Collisioni runtime da integrare dopo approvazione di aspetto e posizioni in Master Control. Nessun asset o modifica alla build condivisa.


## 27/12/2026 · Props 03 · Da approvare

BigSal_Angolo.html e BigSal_Angolo.png nella chat Props. Cassetta postale e telefono statici, chiusino calpestabile. Prova locale con viste Angolo e Vetrina su Test 02. Chromium 2× e 3×, cinque modalità luce, distanze simulate per due NPC e percorso centrale a 30 Hz. In attesa di conferma delle posizioni in Master Control prima di provare collisioni nel runtime. Build invariata.


## 27/12/2026 · Libreria Props 01 · In corso

Decisione di Vittorio. Sospendere il posizionamento dei props fino a completamento della libreria e dell'intera mappa con relativi edifici. Le posizioni delle preview precedenti restano prove.
Studio privato FatLife_Props01.zip, .html e .png nella chat Props. 36 PNG individuali P01–P36, manifest locale senza coordinate mondo. Design Bible 2.15. Verificati decodifica, pivot, filtro per ID, apertura scheda e integrità archivio. Impronte proposte, stati statici. Prossimo passo, revisione del catalogo e confronto con inventario definitivo di Environment. Nessun aggiornamento alla build. Da approvare in Master Control.


## 27/12/2026 · Libreria Props 02 · Da approvare

FatLife_Props02.png, .html e .zip nella chat Props. Revisione di stile dei 36 singoli elementi con materiali, patina e grafica di quartiere. Verificati caricamento delle 36 immagini, scheda e archivio. Da confermare la direzione prima di normalizzare proiezione, scala, marchi, maschere e pivot. Nessun posizionamento o modifica alla build.


## 27/12/2026 · Libreria Props 03 · Da approvare

Vittorio conferma il livello di dettaglio della revisione 02. FatLife_Props03.png, .html e .zip nella chat Props. 24 nuovi studi P37–P60 per cultura urbana, negozi, servizi, officina, deposito e cortile. Verificati caricamento PNG, scheda e integrità ZIP. Ritoccare numeri P47, verificare scala e appoggi prima dell'integrazione. Posizionamento sospeso. Build invariata.


## 27/12/2026 · Libreria Props 04 · Da approvare

FatLife_Props04.png, .html e .zip nella chat Props. 36 studi P61–P96 di piccoli rifiuti, accumuli e oggetti abbandonati. Verificati caricamento PNG, scheda e integrità ZIP. Scala e leggibilità da verificare a zoom di gioco, collisioni proposte solo per ingombri maggiori. Nessun posizionamento o modifica alla build.


## 27/12/2026 · Libreria Props 05 · Da approvare

FatLife_Props05.png, .html e .zip nella chat Props. 36 studi P97–P132 di arredo urbano, segnaletica e infrastrutture. Verificati caricamento PNG, scheda e integrità ZIP. Prima dell’integrazione rivedere grafiche provvisorie, scala, appoggi, accessi e separazione dei volumi. Semafori statici. Nessun posizionamento o modifica alla build.


## 27/12/2026 · Scala 48 · Da approvare

FatLife_Scala48.jpg, .html e .zip nella chat Props. Riferimento v2.16 a 192/288 px. 132 proposte dimensionali, 264 PNG verificati e 11 tavole in Chromium. Nessuna seconda riduzione 8/9. Controllare sedute, appoggi e leggibilità degli elementi minuti alla futura prova in mappa. Nessun posizionamento o modifica runtime.

## 30/12/2026 · Master Control · Play 08 come base comune · Approvato

Vittorio ha approvato la [Play 08](../../play08.html) come base di sviluppo su `develop`. Alla ripresa leggere [AGENTS.md](../../AGENTS.md) e la Design Bible v2.50 o la revisione successiva approvata. Verificare con `node build.mjs` a 2×. Il [riferimento pubblicato e8ffd56](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=e8ffd56) resta invariato. Le singole proposte mantengono il proprio stato.

- I 132 studi Scala 48 (P01–P132) restano da valutare. Per la scala usare il writer di 48 px logici, pari a 192 px su uscita 1920 × 1080 a 2×. Evitare una seconda riduzione.
- I test dei percorsi sono relativi alla mappa attuale. Prima del posizionamento definitivo attendere il completamento di edifici e mappa. Ricontrollare appoggi, sedute, collisioni, profondità e varchi sulle coordinate della 08.
- Concordare con Environment quali oggetti rimuovere dai fondali per evitare duplicazioni. Il posizionamento degli NPC statici segue quello dei props.

## 30/12/2026 · Props V2 a Mott Haven · Da approvare

Su richiesta di Vittorio è stata pubblicata la [prova giocabile](https://vittoriogagliardi-cmd.github.io/Fatlife-game/modules/props/v2/prova.html?build=4a122c9) su [GitHub Pages](https://github.com/vittoriogagliardi-cmd/Fatlife-game/actions/runs/52774816055). Il [commit 4a122c9](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/4a122c92b8a30a0fa6f32d5a2921442bafb79436) aggiunge sette file in `modules/props/v2/` su `main`. La prova usa gli script e i 26 livelli HD della Play 08, verificati su `develop` f5ef7e6 e `main` e8ffd56. Conserva la versione approvata, la pagina iniziale e i rispettivi salvataggi.

- **PROPS** confronta Play 08, V1 Vissuto, V2 Alta e V2 Molto alta. La prova parte da Big Sal’s. Alla densità massima il quartiere contiene 241 gruppi di scarti e 94 arredi, per un totale di 335 elementi e 102 nuovi ingombri. Il materiale a terra rimane calpestabile.
- **MAPPA → 11 VISTE** permette di raggiungere subito o a piedi dieci settori e il cortile della ferramenta. [Percorso di carico](https://vittoriogagliardi-cmd.github.io/Fatlife-game/modules/props/v2/prova.html?tour=sal&build=4a122c9) · [Willow](https://vittoriogagliardi-cmd.github.io/Fatlife-game/modules/props/v2/prova.html?zona=05&build=4a122c9) · [Ramos](https://vittoriogagliardi-cmd.github.io/Fatlife-game/modules/props/v2/prova.html?zona=08&build=4a122c9).
- **Verifiche locali** in Chromium con touch simulato a 2× e luce delle 18:30. Per ciascuna densità sono stati verificati 90 collegamenti, gli otto tour e sei accessi nei due sensi, 22 tragitti fra fermate e viste e le traiettorie dei 50 NPC rispetto ai nuovi ingombri. Verificati anche la ripresa, il borsone, il negozio e il salvataggio del segno sulla serranda. A Willow il percorso automatico passa a lato della rete come nella Play 08.
- **Prossima verifica** su iPad fisico per fluidità e leggibilità degli appoggi in movimento, in particolare al varco di Willow. Vittorio deve ancora scegliere la densità e confermare la disposizione prima di un’eventuale integrazione in Master Control.

## 30/12/2026 · Props V3 · Strade, vicoli e retri · Da approvare

Vittorio ha apprezzato il look della V2 e ha chiesto accumuli meno regolari sui margini di tutto il quartiere, con erbacce fra le lastre e al ciglio della strada. Prova separata sulla [Play 08 di develop](https://github.com/vittoriogagliardi-cmd/Fatlife-game/blob/44e4480af309da0c265d7e22b58db67566e77c7a/play08.html), con i materiali della [V2](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/4a122c92b8a30a0fa6f32d5a2921442bafb79436). Il gioco condiviso e la V2 online restano invariati.

- Distribuzione a intensità variabile sui 36 lati dei nove isolati, comprese le vie secondarie. Accumuli specifici per mercato, officina e deposito. I residui minuti sono calpestabili. Sedici varianti di vegetazione si inseriscono nei giunti, lungo i cordoli e alla base dei muri. Il confronto aggiunge 12 viste alle 11 precedenti.
- Verificati in Chromium con touch simulato i 90 collegamenti tra settori, gli otto percorsi nei due sensi, sei accessi, le 23 viste, i tragitti dei 50 personaggi rispetto agli ingombri, il negozio, il borsone e il salvataggio sulla serranda. Verificati anche la versione offline e il confronto da otto inquadrature.
- Da valutare la distribuzione, la visibilità delle erbacce e la fluidità su iPad fisico prima di un eventuale consolidamento in Master Control.

## 30/12/2026 · Props V3 su GitHub Pages · Da approvare

Vittorio ha autorizzato la pubblicazione della [prova V3](https://vittoriogagliardi-cmd.github.io/Fatlife-game/modules/props/v3/prova.html?build=667d55d) a un indirizzo separato. Il [commit 667d55d](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/667d55df66ea67caa0d7fee5407b9ce4ca08c795) aggiunge su `main` solo i nove file di `modules/props/v3/`. [Pubblicazione completata](https://github.com/vittoriogagliardi-cmd/Fatlife-game/actions/runs/52785981035). La pagina iniziale, la Play 08 e la V2 restano invariate. La prova usa salvataggi separati.

- Sul sito pubblico sono stati verificati l’avvio davanti a Big Sal’s, le 12 voci di **MAPPA → VISTE → STRADE E RETRI** e lo spostamento alla via laterale di Plumbing.
- In locale sono stati provati con touch simulato il comando **ERBACCE** e i collegamenti diretti a [Plumbing](https://vittoriogagliardi-cmd.github.io/Fatlife-game/modules/props/v3/prova.html?zona=B&build=667d55d), al [retro di Big Sal’s](https://vittoriogagliardi-cmd.github.io/Fatlife-game/modules/props/v3/prova.html?zona=C&build=667d55d) e al [vicolo della Bakery](https://vittoriogagliardi-cmd.github.io/Fatlife-game/modules/props/v3/prova.html?zona=D&build=667d55d).
- Restano da valutare la distribuzione e la fluidità su iPad fisico prima di un’eventuale integrazione in Master Control.

## 30/12/2026 · Master Control · Play 08.1

**Props V3 nella build ufficiale · In corso**

Su richiesta di Vittorio la 08.1 integra la V3 come configurazione iniziale. I tre script e i cinque atlanti di `modules/props/v3/` provengono da `667d55d`. La prova separata conserva i confronti V1–V3 e i propri salvataggi. Nel gioco si contano 294 oggetti e gruppi, 161 ingombri, margini su 36 lati e 16 varianti di vegetazione. In MAPPA → VISTE il comando ERBACCE mantiene gli stessi ingombri.

Verificati in WebKit 90 collegamenti calcolati, 20 tragitti a piedi, 23 viste e otto tour nei due sensi. La pubblicazione è autorizzata. Rimane da valutare su iPad la fluidità nelle zone più dense. Il posizionamento dei 100 NPC statici resta separato.

Base [b0acfb8](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/b0acfb87718e87b4ba39b42037d6497b27ec46ba) su `develop` · integrazione [efbb3b9](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/efbb3b93172125fdea718836c13a326df308f136) · [Play 08.1](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=78d01d9) su Pages · pubblicazione [78d01d9](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/78d01d9f9a9404b22a7e8b1056fdde0b563cd126).

## 30/12/2026 · Master Control · Ingombri, carrello e cassette · Da approvare

Base [2ed501b](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/2ed501b5a14daf8187b78b873b5d370b1902d4fb) · [Play 08.3 su `develop`](../../play08.html) · integrazione [0af5734](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/0af5734644ca98ed67d1c3ce86f6066eb197d479). La 08.2 resta pubblica. La prova privata apre Cypress Court dopo PRESS START.

- In [Props V3](v3/props.js) il carrello P36 lascia vedere il fondo tra i montanti. Riallineati ruote, pala e punti di appoggio di cartoni e cassette. Rimossa l’ombra aggiunta sulle scatole e sulle cassette a terra. Verifica visiva a Big Sal’s e Rivera.
- [Distribuzione](v3/quartiere.js) · 167 ingombri su 294 elementi. Aggiunti quelli di tre radio, due skateboard e un pallone. I residui piatti restano percorribili. Ora anche lo scorrimento laterale del writer controlla tutto il tratto.
- WebKit a 2× · 7.280 prove sui 364 ingombri complessivi, 23.585 controlli della griglia, 520 percorsi calcolati senza errori. Il comando ERBACCE mantiene il numero di ostacoli.
- Vittorio, verifica su iPad se il carrello è pulito e se le basi di scatole e cassette poggiano sul pavimento. Confermare la resa prima di pubblicare.

## 31/12/2026 · Master Control · Allineamento dei moduli

[Regole comuni](../../AGENTS.md) · Design Bible v2.55 · Base verificata [7cd8b34](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/7cd8b34c404597dfafae22be0fcb47e2c28fae68) su `develop`. [Play 08.3](../../play08.html) in prova. La [08.2](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=025dd05) resta pubblicata.

**Da approvare · Appoggi e passaggi.** Verificati nei dati i 294 elementi della distribuzione V3. Gli ingombri dei props passano da 161 a 167 nella 08.3 per tre radio, due skateboard e un pallone. I 364 ingombri citati nei test precedenti comprendono anche gli altri ostacoli del mondo.

Su iPad controllare la trasparenza tra i montanti del carrello P36 da Big Sal’s, la base di cartoni e cassette da Rivera e il passaggio radente alle sedute con Environment e NPC. Restano da confermare la resa degli appoggi e la fluidità nelle zone dense.

## 31/12/2026 · Play 08.4 · Piazzali

Aggiunti dieci WebP e un atlante in play084/. Il modulo props.js espone createPiazzali con geometria, punti di appoggio, ordinamento e dissolvenze. Alle dieci postazioni si aggiungono 12 personaggi, 12 accumuli, 12 cespugli e 24 ciuffi. Si passa da 364 a 398 ingombri. Nessuna sovrapposizione degli ingombri aggiunti. ERBACCE agisce sul verde, senza cambiare le collisioni. Gli asset sono statici. Provare gli sportelli di gelati ed edicola e il bordo del container su iPad.

Prova integrata da develop c80d40a in play08.html, MAPPA → VISTE → PIAZZALI. Avvio diretto con ?zona=Q02. Verifica locale con node build.mjs e 510 tragitti calcolati dai dieci settori alle 43 viste e agli otto itinerari. La pubblicazione è autorizzata da Vittorio. La valutazione delle nuove scene su dispositivo resta aperta.


## 31/12/2026 · Telefoni · Da approvare

Q04 spostata da Bakery a Handball, Q11 Plumbing Supply, Q12 Public School. Singola P05 e dettagli Bakery invariati. Build locale 08.5, 400 ingombri, 590 tragitti su 590 (10 settori × 45 viste, 8 tour e 6 accessi telefonici), 11 percorsi NPC liberi. Preview privata Telefoni-2x.jpg. Master Control / UI: aggiornare il sottotitolo fisso 10 soste in play08.html usando piazze.views.length (ora 12) e versione cache di props.js alla prossima pubblicazione. Nessuna modifica a main.


## 31/12/2026 · Telefoni perimetrali · Da approvare

Supera le tre posizioni precedenti. Coppie lungo i muri esterni di Cypress Court Q04, Plumbing Supply Q11 e Ramos Auto Q12. Retro a parete, ombra eliminata, ingombro ruotato. Telefono singolo invariato. Build 08.5 locale, verificati 590 tragitti e 11 percorsi dei passanti. Telefoni-Perimetro-2x.jpg in chat Props. Verifica finale su iPad alla prossima pubblicazione.


## 31/12/2026 · Telefoni perimetrali · Approvato

Vittorio approva le tre posizioni Q04, Q11, Q12 della prova a 2× senza ombre alla base. Design Bible v2.59. Integrazione d48fd61 su develop, conteggio dinamico di 12 soste e versione a5eac61 del modulo. Build locale e 590 tragitti verificati. Pubblicare con la prossima release insieme al modulo aggiornato. Nessuna modifica a main.

## 01/01/2027 · Play 08.7 pubblicata

[Play 08.7](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=be14b79) · [Camerino 06G](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=be14b79&clothing=06g) · [Master Control](../../AGENTS.md) · Design Bible v2.79 · Sorgenti `4365b12` · Pages `be14b79`

Le tre coppie approvate sono in gioco sui muri perimetrali di [Cypress Q04](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=be14b79&zona=Q04), [Plumbing Q11](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=be14b79&zona=Q11) e [Ramos Q12](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=be14b79&zona=Q12), senza ombra alla base. Il telefono singolo P05 rimane a Rivera. Le dodici postazioni sono raggiungibili da Mappa → Viste → Piazzali.

Il motore mantiene 294 elementi V3, 167 ingombri di Props e 400 volumi complessivi di collisione. Il controllo dei percorsi ha coperto 660 tragitti e 4.931 segmenti senza interruzioni. Verificare su iPad gli appoggi di cassette e cartoni a Rivera, le trasparenze del carrello P36, le sedute e il passaggio con le tre borse vicino alle cabine.


## 01/01/2027 · Fototessera Q09 · Da approvare

Spostate la cabina e la coppia da Sound Avenue al piazzale della Public School (17,85 · −7,50). Vista Q09 aggiornata, metro e accessi invariati. Build locale 08.7, 400 ingombri, 610 tragitti riusciti incluso l’avvicinamento frontale e laterale, undici percorsi mobili liberi. Preview Fototessera-Scuola-2x.jpg. Verificare su iPad dopo la prossima pubblicazione con cache aggiornata di props.js.

## 01/01/2027 · Play 08.34 pubblicata

Codice [55c7e2b](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/55c7e2b8871676b2ba555c473bb422533a32942d) su `develop` · Pubblicazione [714110f](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/714110f7226999ba9daf4ca19da27a474edb87a7) su `main` · [GitHub Pages](https://github.com/vittoriogagliardi-cmd/Fatlife-game/actions/runs/53210818869) · Design Bible v2.108

La [fototessera Q09](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=714110f&zona=Q09) e la coppia sono ora nel piazzale della Public School al centro locale (17,85 · −7,50). Confermata la posizione nell’immagine della build online. La valutazione artistica resta aperta. Al [furgone di Ramos Q05](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=714110f&zona=Q05) entrambe le parti della fiancata aprono lo [spot 19](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=714110f&spot=van). Mantenere visibilità e collisione del veicolo. Le tre coppie di telefoni restano a muro in Q04, Q11 e Q12 senza ombra alla base.

294 oggetti V3 e 167 ingombri di Props. Il gioco conta complessivamente 401 volumi di collisione. Verificati 1.300 tragitti dai dieci settori, 11 percorsi mobili e 65 accessi alla pittura. Da verificare su iPad passaggi presso la fototessera, le sedute e il carrello P36.
