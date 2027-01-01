# NPC · Registro per Master Control

**[Play 08.35](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96) · [Master Control](../../AGENTS.md) · Design Bible v2.109**

Le indicazioni delle prove precedenti restano nello storico. Per riprendere il lavoro usare l’ultima voce di questo registro.

## 27/12/2026 · Coordinamento iniziale

Ultimo obiettivo noto a Master Control — Sviluppo del cast secondo la tavola 01 e verifica delle otto direzioni. In attesa del primo resoconto del modulo. Aggiornare in autonomia secondo AGENTS.md.

Per ogni voce riportare data, stato, modifica, riferimento alla prova, test e limiti, blocchi, passo successivo e decisione richiesta.

## 27/12/2026 · NPC 0.1 · Da approvare

- Base develop 530b7c6, AGENTS.md e Bible 2.13. Cast di 50 NPC già presente. Verificati i registri di Ambiente e Props. Nessuna modifica al runtime ISO 11.
- Prova privata di Big Sal davanti alla ferramenta con writer, zoom 3×, 1920 × 1080, marciapiede di due moduli. Video 8,5 s · Atlas RGBA · Confronto.
- Atlas sperimentale 4×, celle 192 × 272, pivot (96,248), righe S SO O NO N NE E SE. Colonna 0 sosta, 1–8 passo. Ombra separata. Il video mostra andata e ritorno su fondo fisso e le otto direzioni sul posto.
- Test superati: node build.mjs, margini delle 72 celle, compensazione matematica dell’appoggio su otto assi, distanza dal writer superiore a 0,85 celle sul percorso campione. test44.py non avviato oltre il lancio del browser per assenza di Chromium. Restano da verificare camera mobile, ostacoli, occlusioni e cambio direzione in gioco. Il runtime usa ancora 44 × 44.
- Decisione richiesta a Vittorio in Master Control: valutare silhouette, finitura rispetto al writer e cadenza a otto pose. Nessuna integrazione prima dell’approvazione e della migrazione condivisa 64 × 32.
- Prossimo sviluppo indipendente: verificare gli appoggi nelle svolte e predisporre il controllo dei frame per il resto del cast.

### 27/12/2026 · NPC 0.1.1 · In corso

Controllo indipendente su modules/characters/index.js con Canvas in Node. Tutte le 2.000 celle del cast tecnico esistente (50 × 8 × 5) hanno pixel visibili. Build ripetuta con successo. Il controllo rileva frame vuoti, la continuità del passo resta da verificare. Riferimenti, limiti, prossime prove e richiesta di approvazione invariati rispetto alla 0.1.

## 27/12/2026 · NPC 02 · Approvato

Vittorio ha approvato la resa dei cinque personaggi del video BigSal_Test02.mp4. La scena riuniva il gruppo per il confronto delle animazioni. La Design Bible v2.14 registra la distribuzione lungo il quartiere, con più persone ferme e pochi passanti nei quadri abitati. Restano da verificare le altre direzioni e le attività individuali.

## 27/12/2026 · NPC 03 · Da approvare

- [Studio di distribuzione](studies/mott-haven.mjs) separato dal gioco. Prova di 39 soste e 11 percorsi nei dieci isolati di Mott Haven. Ogni personaggio conserva la propria identità, la zona e la possibilità di camminare. I numeri valgono per questa prova.
- Anteprima privata BigSal_Test03.mp4, 12 s a 3× in Full HD. Big Sal cambia posa vicino alla vetrina, Frank resta al cordolo e Denise passa dietro al writer. Visibile A01. Verificati anche gli ingombri proposti per cestino, distributore e parchimetro, tenuti fuori dall’immagine.
- Controlli superati con node build.mjs, test44.py e Chromium. La funzione verify(district, fatModules.characters.cast) ha esaminato 4.069 campioni, con 50 identità distinte e passaggi liberi rispetto agli ostacoli e agli altri NPC. Verificata la percorribilità fra le dieci tappe in entrambi i sensi sulla geometria esistente.
- Limiti e seguito. ISO 11 usa ancora la griglia 44 × 44. La prova HD riguarda soltanto la ferramenta. Dopo la migrazione comune, verificare gli incontri a camera mobile, la precedenza del writer e le occlusioni in tutto il quartiere.
- Per Master Control resta da valutare la distribuzione proposta prima dell’integrazione. Nessun cambiamento alla build condivisa o a main.

## 27/12/2026 · Statici 01 · Da approvare

- 100 figure statiche S001–S100 in dieci raccolte dedicate a Mott Haven 1985. Serie aggiuntiva indipendente dai 50 NPC mobili. Riferimento Cast 01 e Bible 2.14. Anteprima · Catalogo · PNG e manifest.
- Verificati 100 ID distinti, lettura PNG e trasparenza agli angoli, campioni su fondo chiaro, sintassi JS e integrità ZIP. Catalogo da provare su dispositivo. Sagome e dimensioni di disegno richiedono controllo a 3×. Accessori incorporati, tra cui gli sgabelli S021–030 e il tavolo di S082 per S081–082.
- Master Control: valutare la direzione e la varietà delle pose. Posizionamento sospeso fino al completamento di edifici, mappa e props. Poi verificare appoggi, scala, occlusioni e passaggi. Nessuna modifica a build, Bible o main.

## 30/12/2026 · Master Control · Play 08 come base comune · Approvato

Vittorio ha approvato la [Play 08](../../play08.html) come base di sviluppo su `develop`. Alla ripresa leggere [AGENTS.md](../../AGENTS.md) e la Design Bible v2.50 o la revisione successiva approvata. Verificare con `node build.mjs` a 2×. Il [riferimento pubblicato e8ffd56](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=e8ffd56) resta invariato. Le singole proposte mantengono il proprio stato.

- La 08 contiene 50 NPC, di cui 39 in zona e 11 su percorso. Otto usano ancora la resa semplificata in `drawPerson`. Conservare il riferimento Cast 01 e la resa approvata dei cinque personaggi del Test 02.
- Controllati i 90 collegamenti tra settori per il writer. Restano da verificare le otto direzioni, gli appoggi, le ombre e le attività dei singoli NPC nella 08, con il writer di 48 px logici a 2×.
- I 100 statici S001–S100 restano una raccolta distinta in valutazione. Posizionarli dopo edifici, mappa e props.

## 30/12/2026 · Master Control · Play 08.2 · Distribuzione da approvare

Vittorio ha richiesto il posizionamento dei 100 NPC statici. Base `develop` [32331d5](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/32331d53943218ca8c587ae5ea378b4f56f510fe), aggiornata a [899e7f1](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/899e7f17ae8ca2f53a49c7cf3c5f00c086d9f849). Integrazione [3ebde05](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/3ebde0561fc0fee6ce27b0c33110e817c8f91367) con `placeResidents` e `drawResident` in [play08.html](../../play08.html). Pubblicazione [025dd05](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/025dd051263dfe4b74f17223afa7807610511fc1).

- [S001–S100](static100/residents.js) usano un solo atlante a 2× con fattore 48/54 già applicato. Big Sal’s 7, Rivera 11, Cypress 13, Handball 13, Willow 10, Rosa’s 11, Sound Avenue 8, Ramos 9, Scuola 9 e Freight 9. I 50 personaggi esistenti sono ancora presenti. Spostato di 0,05 moduli Big Sal per liberare il passaggio di Denise.
- In [Play 08.2](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=025dd05) aprire MAPPA → VISTE → NPC. Verificare il [cortile di Big Sal’s](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?zona=N01&build=025dd05), gli [scacchi di Cypress Court](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?zona=N03&build=025dd05), il [domino di Willow](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?zona=N05&build=025dd05) e la [sopraelevata al Freight Yard](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?zona=N10&build=025dd05).
- WebKit a 2× ha confermato 100 ID unici, un punto raggiungibile da cui vedere ogni figura, i dieci arrivi diretti e a piedi e tutte le tappe degli 11 passanti. Controllati anche 90 collegamenti tra settori, 20 tragitti e otto tour con ritorno. Otto passanti conservano gli sprite semplificati. Resta il controllo su iPad.
- Vittorio deve valutare la distribuzione e la densità, soprattutto a Cypress Court e Handball. Indicando il codice N01–N10 si può circoscrivere una correzione senza spostare gli altri gruppi.

## 30/12/2026 · Master Control · Orientamento degli NPC · Da approvare

Base [2ed501b](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/2ed501b5a14daf8187b78b873b5d370b1902d4fb) · [Play 08.3 su `develop`](../../play08.html) · integrazione [0af5734](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/0af5734644ca98ed67d1c3ce86f6066eb197d479). La 08.2 resta pubblica. La prova privata apre Cypress Court dopo PRESS START.

- [Posizioni e orientamenti](static100/residents.js) · Invertiti orizzontalmente 44 dei 100 statici e 22 persone ferme del cast. Scelta stabile per ogni posa, con sguardi rivolti in direzioni diverse a Ramos Auto. Invariati appoggio dei piedi, coppie ai tavoli e direzioni di chi cammina. Spostati Hector presso Keys e due musicisti a Willow per evitare gli ingombri.
- In WebKit, verificati i 150 personaggi, l’accesso in prossimità di ciascuno dei 100 statici e le tappe degli 11 passanti in 180 secondi simulati. Controllo visivo delle scene a 2×. Prova fisica su iPad da completare.
- Vittorio, in MAPPA → VISTE → NPC verifica se a Ramos Auto gli sguardi risultano naturali e se a Cypress e Willow i gruppi restano leggibili. La selezione delle pose è da confermare.

## 31/12/2026 · Master Control · Allineamento dei moduli

[Regole comuni](../../AGENTS.md) · Design Bible v2.55 · Base verificata [7cd8b34](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/7cd8b34c404597dfafae22be0fcb47e2c28fae68) su `develop`. [Play 08.3](../../play08.html) in prova. La [08.2](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=025dd05) resta pubblicata.

**Da approvare · Distribuzione e sguardi.** Verificati nei dati 50 personaggi del cast, di cui 11 in movimento, e 100 statici distinti. Le 66 pose riorientate nella 08.3 riguardano 44 statici e 22 persone ferme del cast. Otto passanti usano ancora la grafica semplificata.

In MAPPA → VISTE → NPC controllare su iPad i tavoli di Cypress N03 e Willow N05, la densità di Handball N04 e gli sguardi a Ramos N08. Verificare gli appoggi vicino a sedute e aiuole con Environment e Props. Restano da confermare composizione e orientamenti.

## 31/12/2026 · Play 08.4 · Piazzali

Le pose S001–S100 della 08.3 mantengono le correzioni di orientamento. Dodici nuove figure statiche nel passaggio di disegno di Props portano il totale a 162 NPC. Le coppie completano piragua, hot dog, frutta e fototessera. Le altre figure presidiano metro, edicola, furgone dei gelati e veicolo in disuso. Verificati i segmenti degli undici passanti. Restano gli otto passanti con animazione semplificata della base. Verificare su iPad la densità di Q03 e Q06.

Prova integrata da develop c80d40a in play08.html, MAPPA → VISTE → PIAZZALI. Avvio diretto con ?zona=Q02. Verifica locale con node build.mjs e 510 tragitti calcolati dai dieci settori alle 43 viste e agli otto itinerari. La pubblicazione è autorizzata da Vittorio. La valutazione delle nuove scene su dispositivo resta aperta.

## 31/12/2026 · Writer 01 · Da approvare

Cinque alternative originali accanto al writer estratto da Play 08.3. Tavola · Metro. Verifica visiva su fondale Metro V1 a 1920 × 1080, altezza nominale 192 px. Studi statici più dettagliati del riferimento. Scelta richiesta a Vittorio prima di uniformare la grana e studiare retro, borsa e otto direzioni. Nessuna modifica al gioco o alla Bible.

## 31/12/2026 · Borse 01 · Design Bible 2.61

Vittorio ha approvato Sport (iniziale), Workwear e Military, chiuse e aperte. Confronto 2× · Inventari.

Prossima build su develop · dalla radice usare `node modules/characters/bags/build.mjs`. Esegue build.mjs e integra nel solo dist/index.html le sei immagini di skins.json e il codice bags.js. Il comando standard da solo non carica la variante. Nessuna modifica a main, ai moduli vicini o alla pagina sorgente condivisa.

Clothing, settore 06 · tocco sulla facciata, percorso al banco, acquisto e uso. Prezzo di prova $5 per alternativa, da confermare da Master Control. Inventario condiviso con sei spray, tre marker, tappini, Blackbook e Walkman. Salvataggio nel record esistente. Nessun cambio al corpo del Writer.

Test su HTML develop ff57cdf · applicazione e sintassi, sei immagini decodificate, test isolato Node Canvas dei tre stati, acquisti senza doppio addebito, fondi insufficienti, ripristino, slot e Blackbook. Chromium locale non disponibile. Mancano collaudo completo del percorso, Walkman e trascinamento su iPad. Master Control deve richiamare l'assemblatore del modulo per la prossima release.

## 01/01/2027 · Play 08.7 pubblicata

[Play 08.7](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=be14b79) · [Camerino 06G](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=be14b79&clothing=06g) · [Master Control](../../AGENTS.md) · Design Bible v2.79 · Sorgenti `4365b12` · Pages `be14b79`

Il [guardaroba di Clothing](clothing/STATUS.md) sostituisce la selezione a pagamento della 08.6. I tre look e i tre borsoni sono liberi. La scelta vale sul ritratto, nelle otto direzioni a quattro pose e nel borsone dell’interfaccia. Nessuna seconda build per le borse. Sono da valutare su iPad la presa delle mani, le inversioni e gli arresti.

Popolazione invariata, 162 presenze. Il cast è composto da 39 personaggi di zona e 11 con percorso, oltre a 100 residenti statici e 12 figure dei piazzali. Verificati gli 11 percorsi e l’elenco delle 66 pose specchiate. Otto passanti usano ancora la grafica semplificata. Verificare appoggi e direzione degli sguardi a [Cypress N03](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=be14b79&zona=N03), [Willow N05](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=be14b79&zona=N05) e [Ramos N08](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=be14b79&zona=N08).

## 01/01/2027 · Play 08.34 pubblicata

Codice [55c7e2b](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/55c7e2b8871676b2ba555c473bb422533a32942d) su `develop` · Pubblicazione [714110f](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/714110f7226999ba9daf4ca19da27a474edb87a7) su `main` · [GitHub Pages](https://github.com/vittoriogagliardi-cmd/Fatlife-game/actions/runs/53210818869) · Design Bible v2.108

Il [camerino 06G](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=714110f&clothing=06g) è collegato alla strada e ai tre borsoni frontali. I 50 personaggi del cast comprendono 39 figure di zona e 11 su percorso. Con 100 residenti statici e 12 figure dei piazzali si arriva a 162 presenze. La coppia della fototessera è con la cabina nel piazzale della [Public School Q09](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=714110f&zona=Q09).

Verificati gli 11 percorsi mobili e i 65 accessi alla pittura. Otto passanti conservano la grafica provvisoria, visibile anche a Q09. La sostituzione delle otto figure resta aperta. Su iPad controllare gli appoggi, i gruppi di N03, N05 e N08 e la presa sul borsone nelle inversioni.
