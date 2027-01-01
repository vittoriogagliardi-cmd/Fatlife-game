## 31 dicembre 2026 · Writer E · Prova 03

**01/01/2027 · Design Bible v2.108 · [Play 08.34](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=714110f) · [Camerino 06G](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=714110f&clothing=06g)**. Questa prova è conservata per confronto. Per la partita, i salvataggi e i test attuali vedere il [registro di Clothing](../../clothing/STATUS.md). Le istruzioni qui sotto descrivono la prova autonoma al momento della sua pubblicazione.

## Storico della prova

Approvato il movimento a quattro pose del Test 02. La velocità massima touch di 4 moduli al secondo scende di un terzo a 8/3. Tenere il minimo a 2,55. Lo stesso limite vale anche per il percorso automatico e la tastiera. La fase resta legata alla distanza percorsa.

[Prova 03 a Big Sal’s](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play-writer-e-03.html). A mantiene la definizione del Test 02. B e C usano risoluzioni interne del writer ridotte del 12,5% e del 25% per asse. Lo sprite conserva ingombro, posa e ancoraggio. B è selezionata all'apertura per confronto. Attendere la scelta prima di estendere il lavoro.

Dalla radice di develop eseguire `node modules/characters/writer-e/03/build.cjs`. La pagina riutilizza poses.webp del Test 02 e le risorse della Play 08.6. Controllati in simulazione 32 fotogrammi per variante, otto direzioni, inversioni, arresto, percorso automatico, limite massimo e ciclo a 30, 60 e 120 Hz. Play 08.6 invariata.
