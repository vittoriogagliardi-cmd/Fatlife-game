# Uncle DAF’s Graffiti Simulator · Splash V3 Motion 02

Versione approvata il 30 dicembre 2026 per la prova separata su Play 08.1 e inserita nella Play 08.2 su richiesta di Vittorio. Nessuna traccia audio. Il gioco mantiene i propri controlli e salvataggi.

## Asset

`motion02.png` contiene 81 celle di 320 × 180 px su una griglia di 9 × 9. Il PNG indicizzato usa 16 colori e conserva i pixel originali. Leggere le celle da sinistra a destra e dall’alto in basso, con indice da zero. Usare il campionamento nearest-neighbor.

| Celle | Funzione |
| --- | --- |
| 0–62 | Esplosione e composizione del titolo a 12 fps |
| 63–79 | Ingresso di PRESS START e riflesso finale. Il pulsante è attivo dal fotogramma 63. |
| 79 e 80 | Titolo fermo con pulsante visibile o spento. Continuare la cadenza di 9 fotogrammi accesi e 3 spenti, con origine al fotogramma 63. |

## Generazione

Dalla radice del progetto con Node 18 o successivo eseguire `node build.mjs`. La build comune controlla che `play08.html` includa la sequenza di `splash.html` e copia `motion02.png` in `dist/modules/ui/uncle-daf/`.

Per una prova separata eseguire `node modules/ui/uncle-daf/build.mjs` e servire `play08-uncle-daf.html` dalla radice con le risorse della build di partenza. Sulla 08.2 il generatore incorpora solo l’atlante nel file di prova. Sulla 08.1 aggiunge anche la sequenza. Non modifica gli ingressi ufficiali.

La pagina carica il gioco durante la splash. Il primo clic, tocco sul pulsante o Invio conferma l’avvio. Il codice attende la preparazione delle risorse prima di chiamare `start85` una sola volta. Per ripetere la sequenza ricaricare la pagina.

## Verifica su iPad

Controllare il formato in orizzontale e dopo una rotazione. Lasciare la pagina aperta oltre dieci secondi e verificare che il titolo resti visibile. Toccare PRESS START, controllare 2× e 18:30, aprire MAPPA e tornare in strada. Passare a un’altra scheda durante la presentazione e riprendere la prova.
