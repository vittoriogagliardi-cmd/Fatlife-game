# FAT LIFE · Punto di partenza per ogni chat

Repository vittoriogagliardi-cmd/Fatlife-game. La base di sviluppo condivisa è develop. main è riservato alle release autorizzate da Vittorio. Non pubblicare né modificare main durante lo sviluppo dei moduli.

All’inizio di ogni sessione, anche nelle chat già aperte, leggi la revisione più recente della Design Bible nella cartella `Fat Life game` della Library. Il riferimento minimo è `FAT-LIFE_Design-Bible_v2.17.md` del 28 dicembre 2026. Se alle fonti è allegata una versione precedente, applica l’ultima revisione approvata. Recupera la testa attuale di `develop`, rileggi questo file e i moduli interessati. Riallinea le modifiche locali senza perdere lavoro. Le chat non condividono automaticamente file temporanei o conversazioni.

## Base comune · Play 05D

Il riferimento per tutte le chat è [play05d.html](play05d.html) sul ramo `develop`, insieme alle 26 facciate HD in [play05b/](play05b/). La base corrisponde alla [Play 05D pubblicata, 1d78cdd](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/1d78cddaadafd20e357f3635f6df4f6855fac99a). Conservare il percorso relativo delle immagini, usato da `loadFacade`. Per esaminare la versione esistente basta aprire `play05d.html` dalla radice servita via HTTP. Il parametro `?test=aura` abilita la prova guidata dietro Big Sal’s.

La 05D contiene già dieci isolati, la scala 48, cinquanta NPC e la trasparenza locale. Per confrontare i nuovi studi selezionare 2× nella 05D. Il selettore e la vista d’isolato appartengono ancora alla versione pubblicata. Lo zoom fisso riguarda il prossimo aggiornamento.

## Regole comuni a tutte le chat · Design Bible v2.17

**Stato della build · 28 dicembre 2026.** Vittorio ha approvato le regole di design. Attendere il suo via libera prima di integrare lo zoom, generare una nuova build o pubblicarla. La Play 05D rimane il riferimento per la trasparenza.

- **Camera e interfaccia (§ 2.1).** Dalla prossima build, unica vista di gioco con **zoom fisso a 2×** dall’avvio, anche dopo una pausa o un cambio di isolato. Eliminare la modalità 3×, il selettore e ogni comando che modifica lo zoom di gioco. Conservare lo scorrimento della camera e la scala indipendente dell’interfaccia.
- **Personaggi e props (§ 4).** Il writer è alto 48 px logici. Con viewport 960 × 540 e uscita 1920 × 1080, a 2× il writer è alto 192 px e la cella misura 256 × 128 px. Usare il writer come riferimento per NPC, arredi ed edifici. Applicare il fattore 48/54 una sola volta ai personaggi della vecchia scala, ombre comprese. Conservare gli appoggi ai piedi, le differenze di statura e le collisioni.
- **Trasparenza locale (§ 2.2).** Conservare la maschera ellittica della [Play 05D](https://github.com/vittoriogagliardi-cmd/Fatlife-game/blob/1d78cddaadafd20e357f3635f6df4f6855fac99a/play05d.html#L2310-L2420). Segue il writer e rivela lo sfondo solo dove l’edificio lo copre. Il resto della facciata resta opaco. Preservare il writer, la sua ombra e l’interfaccia. Entrambi gli assi della maschera sono già all’85% delle dimensioni di riferimento. Conservare la trasparenza variabile dal centro al bordo, la retinatura e i tempi di apertura e chiusura.

### Ambienti e proiezione

Usare la **griglia dimetrica 2:1** del [Test B HD](https://vittoriogagliardi-cmd.github.io/Fatlife-game/hd-b.html?build=c3f172c) per tutti i nuovi lavori. Tile logica 64 × 32 px, assi ±26,565°. Proiezione relativa u = 32(X−Y), v = 16(X+Y) − 4Z.

Marciapiede frontale di due moduli. A Big Sal conservare la facciata a Y = 0 e portare il cordolo a Y = 2. Riallineare quote, oggetti, percorsi e spawn senza comprimere le lastre. A Sound Avenue il bordo inferiore delle tende di barbiere, dischi e pizzeria è a 60 px logici dal marciapiede, pari a 240 px nell’uscita 1920 × 1080 a 2×. A Rivera conservare le quote esistenti.

Environment usa la proiezione della 05D per le superfici. Conservare impronte, soglie e pivot. NPC mantiene gli appoggi in coordinate mondo. Le coordinate dei lotti sono definite in `sites`. Usare `project` e `screen` della 05D per la proiezione e la camera. La griglia 44 × 44 appartiene al pilota storico.

### Responsabilità dei moduli

| Chat | Cartella di lavoro | Riferimenti in `play05d.html` |
| --- | --- | --- |
| Environment | `modules/environment/` | Terreno, strutture e luce · `blocks`, `sites`, `initWorld`, `wallData`, `updateLight` |
| NPC | `modules/characters/` | Writer e cast · `writer`, `roster`, `encounters`, correzioni in `initWorld`, `tickPeople`, `drawPerson` |
| Props | `modules/props/` | Ingombri e profondità · `solids`, `valid`, `behind`, `drawMoving` |
| Interfaccia | `modules/ui/` | Comandi, mappa e HUD · `overlay04`, `showMap`, `buttons` |

La 05D contiene il proprio codice di gioco. Le cartelle dei moduli conservano i contributi, gli studi e i registri delle chat. I vecchi `modules/*/index.js` vengono caricati solo dal pilota ISO. Confrontare ogni proposta con la 05D e indicare nel resoconto il punto di integrazione. Master Control coordina le modifiche comuni dopo il via libera.

Props cura tutti gli oggetti di scena e le animazioni degli oggetti selezionati. Per ogni sprite indica funzione, punto di appoggio, ingombro al suolo, eventuale collisione e stati di animazione. Environment concorda il posizionamento e lascia libero il fondale quando il prop viene integrato. NPC tiene conto degli ostacoli condivisi. Master Control verifica che l’oggetto compaia una sola volta, che il writer passi davanti e dietro correttamente e che restino accessibili le soglie.

Ogni chat cambia soltanto la propria cartella. Per modifiche trasversali coordinarsi nella chat di integrazione Master Control. Non riscrivere iso.html o index.html. Non committare dist. Per salvare un modulo autorizzato usa un commit mirato su develop con verifica della testa attesa, senza force push. Se la testa è avanzata, rileggi, integra e ripeti i test. Se lo stesso file contiene modifiche incompatibili, conserva entrambe le versioni e risolvi prima di scrivere. Una richiesta di sola preview resta locale.

### Sviluppo autonomo e approvazioni in Master Control

Environment, NPC e Props procedono in autonomia nei rispettivi moduli, secondo le decisioni confermate e le richieste della propria chat. A ogni avanzamento significativo, prova pronta o blocco, aggiungere una voce datata in STATUS.md nella cartella del modulo su develop. Per una prova da mantenere locale, registrare solo il riferimento alla preview privata se autorizzato, senza caricare l’asset su GitHub.

Indicare cosa è cambiato, link o riferimento alla prova, verifiche e limiti, eventuali dipendenze, prossimo passo e decisione richiesta a Vittorio. Usare gli stati In corso, Da approvare, Bloccato, Approvato o Da rivedere. Conservare lo storico e distinguere sempre le proposte dalle decisioni.

Master Control raccoglie i resoconti per Vittorio. Proseguire con le attività indipendenti mentre si attende una decisione. Attendere l’approvazione esplicita in Master Control prima di consolidare le proposte o integrarle nella build condivisa. La pubblicazione su main richiede una richiesta specifica.

## Build comune

**Verifiche dopo il via libera (§ 6).** Controllare a 2× l’avvio, la ripresa, i dieci isolati in entrambi i sensi e il passaggio sotto le tende. Verificare che nessun comando cambi lo zoom. Confrontare il passaggio dietro Big Sal’s con la Play 05D a 2×. La maschera deve seguire il writer senza sfarfallare, la facciata deve tornare opaca in uscita e la tenda deve restare intatta quando si passa davanti alla vetrina.

Dopo l’autorizzazione, `node build.mjs` con Node 18 o superiore copia la base 05D in `dist/index.html` e le facciate in `dist/play05b/`. Verificare avvio, mappa, caricamento delle facciate e modulo coinvolto. Consegnare hash del commit, test e limiti. Se non hai accesso al repository segnalalo senza dichiarare sincronizzazione.

### Archivio ISO

`build-iso.mjs` conserva il precedente assemblatore di `iso.html`, `core/world.js` e dei quattro `modules/*/index.js`. Il test `test44.py` riguarda quel pilota. Entrambi gli assemblatori scrivono in `dist/`. [Istruzioni del pilota ISO](https://github.com/vittoriogagliardi-cmd/Fatlife-game/blob/eb2dda15ee13d95657e08b3d341f12699eee1c10/AGENTS.md#build-comune). Per le verifiche sulla 05D usare il file di riferimento su `develop` e i controlli indicati sopra.
