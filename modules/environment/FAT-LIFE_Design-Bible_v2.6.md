# FAT LIFE · Design Bible v2.6
Mott Haven, South Bronx · 1985 | 27 dicembre 2026

## Istruzione per ogni nuova chat
Verifica in Fat Life game quale sia la revisione più recente della Design Bible, anche se alle fonti è allegata una versione precedente. Leggi questo documento prima di progettare, generare o integrare asset di FAT LIFE. Dichiara quale elemento modifichi, quali riferimenti usi e cosa rimane invariato. Applica la versione approvata più recente. Se manca un riferimento necessario, recuperalo o chiedilo prima di sostituirlo. Se una richiesta cambia una regola, indica il conflitto e chiedi conferma della sola deroga. Una prova resta una prova finché Vittorio non la approva. Aggiorna la Design Bible nella stessa sessione in cui Vittorio conferma una scelta di design, prima di applicarla ai lavori successivi. Una deroga locale non cambia le regole generali.

## 1 · Revisione ambienti
27 dicembre 2026 · v2.0 · Decisione di Vittorio. Ricostruzione degli ambienti da zero con le regole documentate del client classico di Ultima Online. Motivo della revisione è garantire coerenza fra disegno, quota, movimento e occlusione. Sostituisce la geometria della Griglia 01, la scala metrica e i fondali precedenti. Conservare v1.0 in archivio. Nessuna modifica alla build. P indica un parametro di prova.

Il Bronx del 1985, il writer, il borsone, Big Sal e le interazioni restano originali di FAT LIFE. La scena del taxi vale solo per atmosfera e materiali. Nessun asset del gioco di riferimento. Le precedenti prove di Big Sal sono archiviate.

## 2 · Coordinate e costruzione
- Assi X e Y in celle, Z in quote. Terreno piano a rombi di 44 × 44 px nativi. Origine comune sul vertice superiore della cella (0,0). u = u0 + 22(X−Y), v = v0 + 22(X+Y) − 4Z. Centro della cella a (u,v+22). Passi sul piano lungo (±22,±22), (±44,0) o (0,±44). Le diagonali mondiali misurano √2 celle. Conservare l'allineamento al pixel e testare prima a 1×.
- Costruire il terreno con quote ai vertici condivisi. Su piano usare il rombo disegnato, su dislivello una texture raccordata ai vertici. Predisporre tile di transizione per bordi e angoli tra materiali. Distribuire varianti compatibili a seme fisso. Usare pavimenti statici per solai e superfici sospese.
- Pareti per lato, raccordi d'angolo, aperture, porte mobili, finestre, scale, coperture e insegne separati. Ogni elemento ha ID, X/Y/Z, ingombro, altezza, punto di appoggio e proprietà di superficie, scala o ostacolo. Ricavare i passaggi da questi dati. Un gradino collega quote compatibili. Un oggetto decorativo non blocca automaticamente la cella.
- Ordinare dal fondo al primo piano, a parità di profondità da sinistra a destra, poi per quota crescente nella cella. Registrare lo sprite al centro della sua ultima riga, con offset esplicito rispetto all'appoggio. Dividere gli oggetti larghi in segmenti da 44 px quando il passaggio lo richiede. Occultare i piani superiori entrando sotto un solaio e ripristinarli in uscita.
- P · Campione Big Sal. Fronte di 9 celle con ingresso in quinta posizione, 3 file di marciapiede, cordolo a Z 0 e strada a Z −1. Interpiano di prova 20 Z (80 px). Nessuna equivalenza fissa in metri. Validare la scala insieme al writer prima di estendere l'isolato.

## 3 · Direzione artistica
Disegnare i moduli alla scala nativa con bordi compatibili. Vietati fondali deformati, correzioni prospettiche locali e ingrandimenti di panoramiche. La verifica geometrica precede l'illustrazione. Distinguere terreno, elementi statici, oggetti mobili, personaggi, ombre, luci, effetti e graffiti riproiettabili.

- Mattoni caldi, ombre viola e blu, lampioni ambrati, interni accesi, asfalto umido, riflessi localizzati. Usura credibile, manifesti e graffiti, attività del quartiere. Stessa luce sui lati corrispondenti. P — ricavare e versionare la palette dal campione approvato.
- Big Sal’s Hardware con insegna bianca, rosso e blu, pennellate scolorite, ferramenta, vernici e workwear esposti, accesso libero. Big Sal con baffi, camicia a quadri e jeans. Ambientazione 1985, riferimenti dei primi anni Ottanta.
- Separare terreno, architettura, elementi davanti al giocatore, oggetti, veicoli, personaggi, ombre, vapore, graffiti e interfaccia. Ogni elemento mobile ha fondale pulito e punto di appoggio. Ogni spot ha coordinate locali, maschera e superficie di riproiezione.
**EVITARE**
- Ingrandire una panoramica come fondale, confondere una generazione con un asset validato, cambiare stile in base allo zoom, sfocare per nascondere pixel mancanti.
- Disegnare il writer nel fondale, duplicare NPC o taxi, congelare effetti animati, lasciare porzioni di sfondo negli sprite. Evitare accessori anacronistici e personaggi caricaturali.
- Usare il ritaglio ingrandito della strada come close-up. Disegnare una vista dedicata e proiettare lo stesso graffito sulla superficie corrispondente.

### 3.1 · Ciclo giorno/notte — confermato
L’illuminazione del quartiere segue l’ora locale del dispositivo del giocatore. La stessa strada deve essere riconoscibile di giorno e di notte. La variazione di luce conserva geometria, coordinate, scala e materiali. Il crepuscolo è una fase del ciclo.

**Prove aperte** · Passaggi graduali, soglie orarie, intensità delle luci, palette, accensione delle finestre e riflessi restano da validare. Le ore 08:00, 13:00, 18:30 e 23:00 sono campioni di confronto. Non fissano gli orari di transizione.

**Controllo** · Confrontare lo stesso fotogramma alle quattro ore, con camera e writer fermi. Verificare leggibilità del personaggio, soglia e cordolo. Quando il ciclo sarà implementato, controllare cambio d’ora, mezzanotte e ripresa del gioco dopo una pausa.

### 3.2 · Big Sal — campioni di lavoro
La facciata deve avere profondità attraverso rientranze e sporgenze modulari. Conservare il passaggio libero. La soluzione architettonica specifica resta in valutazione.

| Campione | Parametri in prova |
|---|---|
| [Kit 01](https://chatgpt.com/library?file_id=libfile_41a2b793b12081919fc10b137081b0d4&account_id=personal) | Writer 22 × 54 px e marciapiede di tre file |
| [Kit 02](https://chatgpt.com/library?file_id=libfile_03c455bbca6081919faa62fbdc19ed7e&account_id=personal) | Fronte di nove celle e soglia centrale |
| [Kit 03](https://chatgpt.com/library?file_id=libfile_9f83be96d7bc819193e2c0a6e7514c93&account_id=personal) | Pianta 9 × 5, due piani, ballatoio, tetto e impianti |
| [Quattro luci](https://chatgpt.com/library?file_id=libfile_b18c57f416308191a9b314014e95f34f&account_id=personal) | Studi statici usati nel ciclo di prova su develop |

## 4 · Personaggi e animazione
 
### NPC di Mott Haven · 50 personaggi
Ogni NPC è uno sprite indipendente. Usare il writer del Kit 01 (22 × 54 px) come riferimento di scala e proporzioni anatomiche realistiche. Nessuna maggiorazione stilistica della testa. Variare statura, corporatura e postura in funzione del soggetto.

Tutti e 50 devono poter camminare nelle otto direzioni. Sosta, posa seduta e attività sul posto sono stati del personaggio. La distribuzione nei moduli può assegnare una sosta anche prolungata senza eliminare le animazioni di locomozione.

### Regole comuni e writer
**FARE**
- Conservare l’identità del writer in tutte le pose. Cappellino rosso, giacca arancione, jeans, scarpe chiare. Il borsone nero con cinghie rosse è il riferimento approvato per l’inventario. P — validare come portarlo sul corpo nella scheda personaggio prima di sostituire lo sprite esistente.
- Preparare una tavola con fronte, retro, profili e quattro tre quarti. Otto direzioni. Sui due assi stradali il passo proiettato segue (±1,±1). Le altre quattro direzioni sono orizzontali e verticali sullo schermo. Calcolare prima direzione e distanza nel mondo, poi proiettare. Stessa velocità al suolo per direzioni equivalenti.
- Punto di ancoraggio al suolo tra i piedi. Ingombro di collisione indipendente dalle braccia, dal copricapo e dall’ombra. Ancorare il piede di appoggio durante il contatto. Testare a camera ferma e in movimento.
- P — ciclo iniziale di quattro pose per direzione come nel prototipo: contatto sinistro, passaggio, contatto destro, passaggio. Posa ferma distinta. Cambiare fotogramma in base alla distanza percorsa, mantenere la fase nelle svolte e fermare il ciclo contro gli ostacoli. Per la corsa usare pose dedicate se cambia la falcata.
- Preservare massa, volumi, orientamento della luce, sagoma e accessori asimmetrici. Correggere a mano le pose riflesse. Ombra separata, ancorata ai piedi. Ordinare gli elementi per profondità al suolo con maschere di occlusione negli attraversamenti complessi.
- Tocco breve per raggiungere il punto, pressione continua per guidare, trascinamento sull’inventario riservato alla borsa. Camera fluida senza salti agli incroci. NPC con scala fisica comune e variazioni motivate da corporatura, età e postura.
**EVITARE**
- Ridimensionare una persona in base alla posizione sullo schermo, specchiare scritte, invertire la spalla del borsone, far slittare i piedi, accelerare sulle diagonali, deformare gli sprite o interpolare le pose con morphing.
- Simulare il movimento spostando una posa immobile. Evitare tremolii della camera, camminata sul posto contro un muro e attraversamento di ostacoli.

## 5 · Interfaccia già approvata
- Borsone trascinabile, chiuso 220 × 144 px logici, aperto 262 × 145. Nero, cinghie rosse, senza toppa esterna. Sei spray, tre marker, tasca tappini senza seconda zip, Blackbook e Walkman interno.
- Tocco per estrarre l’oggetto intero, alloggiamento vuoto, secondo tocco per riporlo e deselezionare. Cambio secco fra due pose. Walkman indipendente. Nessuna sovrapposizione o taglio ai bordi.
- La vernice corrisponde al tappo, alla cupola o al bollino. Happy Color bianca con tappo bianco e bollino colorato. Conservare interazione diretta sugli oggetti. Niente caricamento audio. Conservare l’importazione di immagini per graffiti.

## 6 · Controlli prima della consegna
- [ ] Stessa scena pulita e con griglia. Verificare raccordi a 1×, coordinate intere e continuità fra isolati.
- [ ] Confrontare writer, porta, campata e veicolo sul dispositivo. Verificare movimento nelle otto direzioni, arresti, inversioni e percorrenze equivalenti.
- [ ] Per ciascuno dei 50 NPC verificare a 1× proporzioni rispetto al writer, appoggio dei piedi, camminata e arresto in tutte le otto direzioni, anche per chi viene collocato fermo.
- [ ] Provare soglia, cordolo, incroci, scale, passaggi dietro oggetti, sparizione e ripristino dei piani.
- [ ] Controllare trasparenze, assenza di doppioni, graffiti, inventario e salvataggi interessati.
- [ ] Segnalare le prove mancanti. Attendere approvazione e richiesta esplicita per pubblicare.

## 7 · Gestione delle revisioni
Ogni modifica permanente richiede numero versione, data, regola modificata, motivo, riferimento approvato e ambito. L’approvazione di un dettaglio non autorizza modifiche collaterali. Per le chat di progetto, allegare questo file alle fonti e inserire l’istruzione iniziale nelle istruzioni del progetto.

### Procedura a ogni decisione
1. Distinguere una richiesta di prova da una scelta confermata. Registrare come proposta ogni parametro dedotto o ancora in valutazione.
2. Quando Vittorio fissa una scelta, aggiornare subito la sezione interessata e i relativi controlli. Rimuovere le istruzioni superate dal testo operativo.
3. Incrementare la versione, conservare la precedente e aggiungere una riga al registro. Collegare il riferimento approvato quando disponibile.
4. Restituire la revisione salvata. Tenere separati lo stato del design, l’implementazione e la pubblicazione della build.

### Registro delle decisioni
| Versione e data | Ambito | Decisione e motivo | Riferimento |
|---|---|---|---|
| 2.0 · 27/12/2026 | Ambienti | Adottare la griglia 44 × 44 e il sistema modulare per allineare disegno e movimento | [Revisione 2.0](https://chatgpt.com/library?file_id=libfile_00cb4c2cb6c481919b2761e8723e562f&account_id=personal) |
| 2.1 · 27/12/2026 | Architettura | Articolare la facciata per dare profondità alla ferramenta mantenendo la scala | Indicazione di Vittorio sulla tridimensionalità di Big Sal |
| 2.1 · 27/12/2026 | Illuminazione | Legare giorno e notte all’ora corrente per far vivere il quartiere nel tempo | Richiesta di Vittorio sul ciclo orario |
| 2.1 · 27/12/2026 | Metodo | Aggiornare la Bible a ogni scelta confermata per mantenere coerenti le sessioni successive | Richiesta di Vittorio sulla gestione delle decisioni |
| 2.2 · 27/12/2026 | Sviluppo condiviso | Unificare le quattro chat su develop e tenere separata la pubblicazione | [Base Git condivisa](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/429ecba431b6cd218b06cdc7c1d7b15558de2dc9) |
| 2.3 · 27/12/2026 | Personaggi | Mantenere proporzioni realistiche coerenti con il writer e consentire a tutti i 50 NPC di muoversi nelle otto direzioni anche se inizialmente fermi | Decisione di Vittorio · [Kit 01](https://chatgpt.com/library?file_id=libfile_41a2b793b12081919fc10b137081b0d4&account_id=personal) |
| 2.4 · 27/12/2026 | Integrazione | Avviare la migrazione della ISO 08 su develop con Big Sal, writer e ciclo locale per verificare la nuova griglia in gioco | [Commit 5e0b5c6](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/5e0b5c63d4ebfeedcebaa85e1a767fc5ec04e8b9) |
| 2.5 · 27/12/2026 | Esplorazione e NPC | Collegare i dieci isolati e inserire il cast per verificare la percorribilità di Mott Haven | [Sorgenti ISO 10](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/b33ce9992e0f2591221e88318f82e478b81496b2) |
| 2.6 · 27/12/2026 | Ambiente | Vittorio conferma il livello di dettaglio di Big Sal’s come riferimento per tutti i dieci isolati | [Facciata](https://chatgpt.com/library?file_id=libfile_973e29c9dc8881918637d16de5bd0d05&account_id=personal) · [Vista di gioco](https://chatgpt.com/library?file_id=libfile_e05b60cbb0948191b4a2d7028d866d11&account_id=personal) |

### 7.1 · Un solo gioco, quattro chat
Prima di iniziare ogni sessione recuperare il ramo [develop](https://github.com/vittoriogagliardi-cmd/Fatlife-game/tree/develop) e leggere [AGENTS.md](https://github.com/vittoriogagliardi-cmd/Fatlife-game/blob/develop/AGENTS.md). Ogni chat lavora sullo stesso sorgente e modifica solo il proprio modulo.

| Chat | Cartella |
|---|---|
| Ambiente | modules/environment/ |
| Personaggi | modules/characters/ |
| Oggetti e props | modules/props/ |
| Interfaccia | modules/ui/ |

La chat di integrazione gestisce le modifiche comuni. Assemblare con `node build.mjs` e verificare `dist/index.html`. Prima del commit controllare la revisione remota, integrare eventuali modifiche concorrenti e ripetere il test. Le anteprime restano locali se richiesto. Pubblicare da main solo su richiesta di Vittorio.

Le chat si scambiano le modifiche salvate tramite Git. I messaggi e i file locali delle singole sessioni non si sincronizzano automaticamente. La base giocabile su develop si genera con node build.mjs. ISO 08 e main restano invariati.

### 7.2 · Archivio ISO 09 — pilota Big Sal
Il pilota usa 11 × 6 celle percorribili, tre file di marciapiede e tre di strada. Il writer parte a (5,5 / 1,5) davanti alla porta. La vista normale usa 2× con 44 × 44 pixel logici per tile. La mappa è separata. Il tocco sulla facciata conduce al banco. Supportati anche pressione continua e frecce.

Il renderer interpola quattro stati del Kit 03 secondo il dispositivo e mantiene la notte tra le 23 e le 05. Orari e intensità restano parametri di prova. Il writer è separato. Gli altri isolati e lo spot graffiti precedente restano fuori dal pilota.

Verificati in Chromium avvio, conversione di coordinate, otto direzioni, confini, cordolo, mappa, negozio, orologio e passaggio simulato a mezzanotte. Da verificare su dispositivi fisici e alla ripresa dalla sospensione. Nessuna pubblicazione.

### 7.3 · ISO 10 — Mott Haven, 27 dicembre 2026

[Build di prova](https://vittoriogagliardi-cmd.github.io/Fatlife-game/iso10.html?build=fc2905d) · Partenza davanti a Big Sal. La griglia da 44 × 44 copre 150 × 52 celle. La mappa schematica mostra il writer in rosso. Toccando il nome di uno dei dieci isolati si imposta una destinazione a piedi. La guida diretta interrompe il percorso. Il negozio di Big Sal resta interattivo.

Usare le superfici e gli ostacoli di modules/environment per il percorso e la quota. Il cast contiene 50 personaggi con camminata in otto direzioni e soste. Gli NPC evitano ostacoli e altri attori, il writer mantiene la precedenza. Le attività individuali descritte nel cast restano da realizzare.

In prova la scala di visualizzazione 1,5×, la grafica provvisoria degli isolati, la densità della folla e la modulazione della luce ambiente sull'ora locale. La resa dettagliata delle quattro luci del Kit 03 resta nella ISO 09. Testati in Chromium il percorso attraverso i dieci isolati con ritorno, le posizioni del cast, il negozio e il comando continuo. Da verificare prestazioni su dispositivi fisici e occlusioni in tutto il quartiere.

### 7.4 · ISO 10 — direzione pixel art degli ambienti

Il campione di Big Sal’s approvato stabilisce densità e scala dei dettagli. La facciata occupa nove celle con ingresso in quinta posizione. Il corpo principale è profondo cinque celle e ha due piani da 20 Z. Il lato sulla strada resta a Y = 0, da X = 1 a X = 10. Il cortile retrostante rimane libero. Conservare il rilievo di davanzali, soglia, ballatoio e cornici, le vetrine distinte per merce, le iscrizioni dipinte e la separazione fra mattoni caldi e lato in ombra.

Costruire alla risoluzione nativa dei moduli. Controllare le fughe delle pavimentazioni, le crepe, il bordo strada e i riflessi localizzati a scala di gioco. Le variazioni di usura devono restare stabili tra fotogrammi. Il riferimento storico è a 2×, la verifica nella build ISO 10 avviene a 1,5× su 960 × 540. Mantenere separati i personaggi. Il renderer corrente usa la luminosità condivisa della ISO 10. Le quattro illuminazioni locali del pilota restano un riferimento per lo sviluppo successivo.

| Isolato | Elementi da conservare |
|---|---|
| 01 · Big Sal’s | Ferramenta, insegna rossa e blu, ballatoio e corte di servizio |
| 02 · Rivera Grocery | Tenda verde e crema, cassette, panetteria |
| 03 · Cypress Court | Corpi a L, scale antincendio, alberi e corte |
| 04 · Basket | Fondo verde, aree rosse, due canestri e muro dipinto |
| 05 · Playground | Scivolo, altalene, sabbiera e rete |
| 06 · Coin Laundry | Oblò, insegna blu e sartoria |
| 07 · Sound Avenue | Dischi, barbiere e pizzeria con tende rosse |
| 08 · Ramos Auto | Serrande, stalli, pneumatici e asfalto macchiato |
| 09 · Public School | Ingresso a gradini, finestre verticali e campana |
| 10 · Freight Yard | Banchina, depositi e ferrovia sopraelevata |

La decisione riguarda il trattamento comune. Le singole soluzioni dei nove isolati sono alla prima revisione. Il sorgente attivo è modules/environment/index.js su develop. Mott-Haven.html resta lo studio volumetrico iniziale. Il collegamento alla build di prova della sezione 7.3 identifica la pubblicazione precedente.

## 8 · Fonti e limiti
- [Raph Koster, Ultima Online terrain](https://www.raphkoster.com/games/snippets/ultima-online-terrain/) · fonte diretta su quote, ordinamento, muri, superfici, transizioni e produzione.
- [ServUO, UOFiddler Land Tiles/Textures](https://www.servuo.dev/threads/uofiddler-land-tiles-textures.9455/) · documentazione comunitaria sul rombo 44 × 44.
- [UO Home Decor, Castle/Keep Floor Height](https://uohomedecor.com/castlekeep-customization-tips/castlekeep-floor-height-information/) · esempio di piano a 20 Z. L'applicazione a Big Sal è una proposta.
- [Ultima Online, Building a Custom House](https://uo.com/wiki/ultima-online-wiki/gameplay/houses-placing-a-house/house-owning-2-building-a-custom-house/) · componenti dell'edilizia modulare.

Le formule traducono le misure documentate per FAT LIFE. Il documento non pretende di descrivere ogni eccezione interna del client originale.
