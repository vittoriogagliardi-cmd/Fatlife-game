# FAT LIFE · Punto di partenza per ogni chat

Repository vittoriogagliardi-cmd/Fatlife-game. La base di sviluppo condivisa è develop. main è riservato alle release autorizzate da Vittorio. Non pubblicare né modificare main durante lo sviluppo dei moduli.

All’inizio di ogni sessione, anche nelle chat già aperte, leggi la revisione più recente della Design Bible nella cartella `Fat Life game` della Library. Il riferimento minimo è `FAT-LIFE_Design-Bible_v2.17.md` del 28 dicembre 2026. Se alle fonti è allegata una versione precedente, applica l’ultima revisione approvata. Recupera la testa attuale di `develop`, rileggi questo file e i moduli interessati. Riallinea le modifiche locali senza perdere lavoro. Le chat non condividono automaticamente file temporanei o conversazioni.

## Regole comuni a tutte le chat · Design Bible v2.17

**Stato della build · 28 dicembre 2026.** Vittorio ha approvato le regole di design. Attendere il suo via libera prima di integrare lo zoom, generare una nuova build o pubblicarla. La Play 05D rimane il riferimento per la trasparenza.

- **Camera e interfaccia (§ 2.1).** Dalla prossima build, unica vista di gioco con **zoom fisso a 2×** dall’avvio, anche dopo una pausa o un cambio di isolato. Eliminare la modalità 3×, il selettore e ogni comando che modifica lo zoom di gioco. Conservare lo scorrimento della camera e la scala indipendente dell’interfaccia.
- **Personaggi e props (§ 4).** Il writer è alto 48 px logici. Con viewport 960 × 540 e uscita 1920 × 1080, a 2× il writer è alto 192 px e la cella misura 256 × 128 px. Usare il writer come riferimento per NPC, arredi ed edifici. Applicare il fattore 48/54 una sola volta ai personaggi della vecchia scala, ombre comprese. Conservare gli appoggi ai piedi, le differenze di statura e le collisioni.
- **Trasparenza locale (§ 2.2).** Conservare la maschera ellittica della [Play 05D](https://github.com/vittoriogagliardi-cmd/Fatlife-game/blob/1d78cddaadafd20e357f3635f6df4f6855fac99a/play05d.html#L2310-L2420). Segue il writer e rivela lo sfondo solo dove l’edificio lo copre. Il resto della facciata resta opaco. Preservare il writer, la sua ombra e l’interfaccia. Entrambi gli assi della maschera sono già all’85% delle dimensioni di riferimento. Conservare la trasparenza variabile dal centro al bordo, la retinatura e i tempi di apertura e chiusura.

### Ambienti e proiezione

Usare la **griglia dimetrica 2:1** del [Test B HD](https://vittoriogagliardi-cmd.github.io/Fatlife-game/hd-b.html?build=c3f172c) per tutti i nuovi lavori. Tile logica 64 × 32 px, assi ±26,565°. Proiezione relativa u = 32(X−Y), v = 16(X+Y) − 4Z.

Marciapiede frontale di due moduli. A Big Sal conservare la facciata a Y = 0 e portare il cordolo a Y = 2. Riallineare quote, oggetti, percorsi e spawn senza comprimere le lastre. A Sound Avenue il bordo inferiore delle tende di barbiere, dischi e pizzeria è a 60 px logici dal marciapiede, pari a 240 px nell’uscita 1920 × 1080 a 2×. A Rivera conservare le quote esistenti.

Environennt usa questa proiezione per i nuovi moduli e riproietta le superfici preservando impronte, soglie e pivot. NPC mantiene gli appoggi in coordinate mondo. Il runtime ISO 11 usa ancora 44 × 44. Coordinare con Master Control la migrazione di proiezione, input e rendering prima di attivare i nuovi asset. Nessuna modifica alle release pubblicate.

### Responsabilità dei moduli

| Chat | Percorso | Responsabilità |
| --- | --- | --- |
| Environennt | modules/environment/ | Terreno, strutture, illuminazione |
| NPC | modules/characters/ | Writer, NPC, animazione |
| Props | modules/props/ | Oggetti di scena statici e animati |
| Interfaccia | modules/ui/ | HUD, inventario, controlli |

Props cura tutti gli oggetti di scena e le animazioni degli oggetti selezionati. Per ogni sprite indica funzione, punto di appoggio, ingombro al suolo, eventuale collisione e stati di animazione. Environennt concorda il posizionamento e lascia libero il fondale quando il prop viene integrato. NPC tiene conto degli ostacoli condivisi. Master Control verifica che l’oggetto compaia una sola volta, che il writer passi davanti e dietro correttamente e che restino accessibili le soglie.

Ogni chat cambia soltanto la propria cartella. Per modifiche trasversali coordinarsi nella chat di integrazione Master Control. Non riscrivere iso.html o index.html. Non committare dist. Per salvare un modulo autorizzato usa un commit mirato su develop con verifica della testa attesa, senza force push. Se la testa è avanzata, rileggi, integra e ripeti i test. Se lo stesso file contiene modifiche incompatibili, conserva entrambe le versioni e risolvi prima di scrivere. Una richiesta di sola preview resta locale.

### Sviluppo autonomo e approvazioni in Master Control

Environennt, NPC e Props procedono in autonomia nei rispettivi moduli, secondo le decisioni confermate e le richieste della propria chat. A ogni avanzamento significativo, prova pronta o blocco, aggiungere una voce datata in STATUS.md nella cartella del modulo su develop. Per una prova da mantenere locale, registrare solo il riferimento alla preview privata se autorizzato, senza caricare l’asset su GitHub.

Indicare cosa è cambiato, link o riferimento alla prova, verifiche e limiti, eventuali dipendenze, prossimo passo e decisione richiesta a Vittorio. Usare gli stati In corso, Da approvare, Bloccato, Approvato o Da rivedere. Conservare lo storico e distinguere sempre le proposte dalle decisioni.

Master Control raccoglie i resoconti per Vittorio. Proseguire con le attività indipendenti mentre si attende una decisione. Attendere l’approvazione esplicita in Master Control prima di consolidare le proposte o integrarle nella build condivisa. La pubblicazione su main richiede una richiesta specifica.

## Build comune

**Verifiche dopo il via libera (§ 6).** Controllare a 2× l’avvio, la ripresa, i dieci isolati in entrambi i sensi e il passaggio sotto le tende. Verificare che nessun comando cambi lo zoom. Confrontare il passaggio dietro Big Sal’s con la Play 05D a 2×. La maschera deve seguire il writer senza sfarfallare, la facciata deve tornare opaca in uscita e la tenda deve restare intatta quando si passa davanti alla vetrina.

Dalla radice esegui node build.mjs con Node 18 o superiore. Apri dist/index.html in un browser, verifica avvio, mappa e modulo coinvolto. Le quattro cartelle sono incluse in una sola pagina. Consegna hash del commit, test e limiti. Se non hai accesso al repository segnalalo senza dichiarare sincronizzazione.

Ogni index.js contiene una singola espressione oggetto JavaScript senza import. Il generatore incorpora soltanto questi quattro file. Per asset esterni e nuove API concordare prima il caricamento comune. frame espone ctx Canvas2D, mode, seconds, dt, hero e camera in copia, width e height. Lo stato grafico è isolato per chiamata. In modalità pilot l'ordine è environment.world, props.world, characters.world, props.foreground. ui.screen viene chiamato dopo l'HUD in ogni modalità. Solo il valore true da environment.world o characters.world sostituisce rispettivamente il fondale con graffiti o il writer originali. I metodi iniziali sono vuoti.

Il modulo pilota di develop usa core/world.js e core/kit03.mjs. Le coordinate hero.X, hero.Y sono in celle, hero.Z in quote, hero.x e hero.y in pixel proiettati. Usare frame.grid.project(X,Y,Z) e frame.grid.inverse(x,y) per il tratto di Big Sal. frame.light espone from, to, mix, brightness, label. Restituire true da environment.world sostituisce Big Sal. Il modulo ambiente deve concordare con integrazione i confini percorribili prima di attivare nuovi isolati.

Per il test eseguire node build.mjs e poi python test44.py con Playwright e Chromium installati. CHROMIUM permette di indicare un eseguibile alternativo. ISO 10 attiva mott-haven-10 e i 50 NPC. `characters.world` disegna prima del writer e `characters.front` dopo. Il renderer Kit 03 rimane archiviato. Usare district.canStand e district.elevation per la navigazione. Lo spot graffiti della vecchia mappa resta in iso.html e non è attivo nel pilota.
