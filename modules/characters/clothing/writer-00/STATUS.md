# Writer 00 · Prova guardaroba · 1 gennaio 2027

**01/01/2027 · Design Bible v2.108 · [Play 08.34](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=714110f) · [Camerino 06G](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=714110f&clothing=06g)**. Il modulo è integrato nella versione ufficiale. Per la partita, i salvataggi e i test attuali vedere il [registro di Clothing](../STATUS.md). Le istruzioni qui sotto descrivono la prova autonoma al momento della sua pubblicazione.

## Storico della prova

[Pagina iPad su GitHub Pages](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play-writer-00.html?build=3dadc3c) · Aggiunta isolata su main nel commit 3dadc3c. Tutti i 151 file preesistenti restano identici, inclusi Play 08 e la prova B. La pagina usa le risorse pubbliche della Play 08.6. I sorgenti del Writer 00 restano in questo modulo su develop.

## Decisioni di Vittorio

- Un solo look, accesso libero. Cappellino, bomber e jeans con quattro colori ciascuno. I quattro preset e i due mix approvati impostano solo i colori.
- Sport, Workwear e Military hanno lo stesso contenuto. Il modello scelto vale in camerino HD, in strada e nelle due viste dell'inventario. I numeri 001–064 riguardano Sport, 065–128 Workwear e 129–192 Military.
- Il camerino apre la prova. “Prova in strada” porta alla scena di gioco a 2×. Il tasto “Camerino” permette di rientrare. La prova conserva soltanto i quattro indici in fatlife.writer00.preview1. I progressi di gioco e i salvataggi ufficiali rimangono separati.
- Borsone 220 × 144 chiuso, 262 × 145 aperto come Play 08.2 del 30 dicembre (025dd05). La minimappa segue la successiva indicazione di Vittorio. Quadrante LCD stile Casio da 116 × 116, cursore centrale fisso e quartiere che scorre sotto il punto. Misure sul piano 960 × 540.
- Strada B, 147 × 203 per fotogramma, resa 168 × 232. Otto direzioni, quattro pose, sequenza 1 → 2 → 3 → 0, arresto in 0, velocità massima 8/3. In HD si utilizzano i tre riferimenti approvati a tre quarti. Le altre direzioni in strada usano maschere di profondità per manici e gambe, da valutare su iPad.

## Riproduzione

Eseguire dalla radice con Node e @napi-rs/canvas per test ed esportazione.

```sh
node build.mjs
node modules/characters/clothing/writer-00/build.cjs
node modules/characters/clothing/writer-00/check.cjs
node --expose-gc modules/characters/clothing/writer-00/export.cjs out-writer-00
```

La build riutilizza il generatore della prova B. Servire dist/ e aprire play-writer-00.html. Le 192 tavole Street e le 192 viste HD sono esportabili separatamente per il controllo grafico. La pagina compone le pose su richiesta dai master condivisi e mantiene in memoria le sole 32 pose del look in uso.

Verifiche locali superate con la simulazione canvas. Selettore completo, cambio preset e borsa, sei spray, marker, Blackbook, tappini, area Walkman, mappa mobile, direzioni, passo e arresto. In esportazione sono stati verificati unicità delle tavole, presenza e margini di tutte le 6.144 celle. Restano da verificare a vista su iPad le sovrapposizioni durante la camminata, la risposta al tocco e la fluidità.
