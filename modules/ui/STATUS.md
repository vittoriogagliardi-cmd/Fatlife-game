# FAT LIFE · Interfaccia · Registro del modulo

## 30/12/2026 · Master Control · Play 08 come base comune · Approvato

Vittorio ha approvato la [Play 08](../../play08.html) come base di sviluppo su `develop`. Alla ripresa leggere [AGENTS.md](../../AGENTS.md) e la Design Bible v2.50 o la revisione successiva approvata. Verificare con `node build.mjs` a 2×. Il [riferimento pubblicato e8ffd56](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=e8ffd56) resta invariato. Le singole proposte mantengono il proprio stato.

- I comandi della 08 sono in `play08.html`. Riferimenti in `overlay04`, `showMap`, `buttons`, `try08` e `reverse08`. `modules/ui/index.js` appartiene al pilota ISO.
- Conservare lo zoom fisso a 2× e la scala indipendente dell’interfaccia. La mappa offre dieci destinazioni e otto tour in VICOLI E CORTILI. Mantenere borsone, accesso al Blackbook, collegamenti esterni NTS del Walkman e accesso alla serranda di Big Sal’s.
- In Chromium con touch simulato verificati gli otto tour nei due sensi, l’apertura del borsone e l’ingresso nell’editor della serranda. Restano da verificare su iPad la ripresa, i comandi e la riproiezione dei segni. Le superfici predisposte per gli spot futuri conservano il proprio stato di interazione.
