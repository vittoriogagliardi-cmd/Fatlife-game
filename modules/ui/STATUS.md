# FAT LIFE · Interfaccia · Registro del modulo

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
