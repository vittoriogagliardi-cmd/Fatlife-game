# FAT LIFE · Punto di partenza per ogni chat

Repository vittoriogagliardi-cmd/Fatlife-game. La base di sviluppo condivisa è develop. main è riservato alle release autorizzate da Vittorio. Non pubblicare né modificare main durante lo sviluppo dei moduli.

Prima di lavorare leggi la revisione più recente della Design Bible nella cartella Fat Life game della Library (almeno v2.2). Recupera la testa attuale di develop e leggi questo file e i moduli interessati. Se una chat era già aperta, riallinea prima le modifiche locali senza perdere lavoro. Non assumere che le altre chat condividano file temporanei o conversazioni.

| Chat | Percorso | Responsabilità |
| --- | --- | --- |
| Ambiente | modules/environment/ | Terreno, strutture, illuminazione |
| Personaggi | modules/characters/ | Writer, NPC, animazione |
| Oggetti e props | modules/props/ | Oggetti del mondo, arredo, occlusioni |
| Interfaccia | modules/ui/ | HUD, inventario, controlli |

Ogni chat cambia soltanto la propria cartella. Per modifiche trasversali coordinarsi nella chat di integrazione. Non riscrivere iso.html o index.html. Non committare dist. Per salvare un modulo autorizzato usa un commit mirato su develop con verifica della testa attesa, senza force push. Se la testa è avanzata, rileggi, integra e ripeti i test. Se lo stesso file contiene modifiche incompatibili, conserva entrambe le versioni e risolvi prima di scrivere. Una richiesta di sola preview resta locale.

## Build comune

Dalla radice esegui node build.mjs con Node 18 o superiore. Apri dist/index.html in un browser, verifica avvio, mappa e modulo coinvolto. Le quattro cartelle sono incluse in una sola pagina. Consegna hash del commit, test e limiti. Se non hai accesso al repository segnalalo senza dichiarare sincronizzazione.

Ogni index.js contiene una singola espressione oggetto JavaScript senza import. Il generatore incorpora soltanto questi quattro file. Per asset esterni e nuove API concordare prima il caricamento comune. frame espone ctx Canvas2D, mode, seconds, dt, hero e camera in copia, width e height. Lo stato grafico è isolato per chiamata. In modalità pilot l'ordine è environment.world, props.world, characters.world, props.foreground. ui.screen viene chiamato dopo l'HUD in ogni modalità. Solo il valore true da environment.world o characters.world sostituisce rispettivamente il fondale con graffiti o il writer originali. I metodi iniziali sono vuoti.

Il runtime ISO 08 usa ancora la proiezione 2:1. Preparare i nuovi asset secondo la Bible 44 × 44. Conversione delle coordinate, occlusioni condivise, input e migrazione della navigazione competono all'integrazione prima di attivare i nuovi ambienti. La presenza di una preview in Library non la rende parte del gioco.
