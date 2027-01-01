# FAT LIFE · LCD 01

Design Bible v2.109 · [Stato dell’interfaccia](../STATUS.md) · [Master Control](../../../AGENTS.md)

Studio storico. Nella [Play 08.35](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96) sono integrati la scocca circolare e il selettore di cassette. Per il gioco corrente seguire il [registro UI](../STATUS.md). Per riprodurre la prova separata usare la base 7e07985 della Play 08.3. Dalla radice del repository con Node 18 o superiore eseguire

```sh
node build.mjs
node modules/ui/lcd01/build.cjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Aprire [la prova locale](http://127.0.0.1:8000/lcd01.html). Per creare anche una copia autonoma con le immagini HD incorporate, aggiungere un percorso di uscita al secondo comando, per esempio `node modules/ui/lcd01/build.cjs dist/lcd01-offline.html`.

## Asset e collegamenti

- [case.png](case.png) è la scocca RGBA 480 × 480 con apertura trasparente di raggio 180 px, centro 240, 240. Nel gioco occupa 136 × 136 px logici a 10 px dai bordi destro e inferiore.
- [minimap.js](minimap.js) viene inserito nella chiusura di scene04. Usa lots, sites, blocks e shifts. La proiezione è quella del terreno, con gli assi a ±26,565°. I tratti esterni al quartiere sono retinati. Sono rappresentate le impronte principali e le corti. Persone, arredi e piccoli ingombri restano esclusi.
- syncLCD legge le coordinate h.x e h.y dopo move. Il ridisegno del display è indipendente dalla cache dell’interfaccia. Il tocco richiama mapToggle. I comandi di strada sono nella mappa estesa. L’inventario evita l’angolo del display. Le chiavi dei salvataggi sono isolate.
- [build.cjs](build.cjs) applica le modifiche a una copia della pagina in memoria. Se cambia la struttura di play08.html controllare i punti di inserimento prima di rigenerare.

## Percorso di verifica

Toccare PRESS START, poi la scocca. In VICOLI E CORTILI scegliere Big Sal’s. Verificare che il punto resti al centro durante il passaggio fra il negozio e Keys e che l’ingresso nel cortile sia leggibile. Riaprire la mappa e toccare RIENTRA. Controllare anche lo spostamento del borsone, il Walkman, la porta del negozio, la serranda, i salti tra i settori e la ripresa dopo rotazione.

## Revisione dell’interfaccia

Aprire [le schermate locali](http://127.0.0.1:8000/ui.html#mappa) dopo la compilazione. Il selettore apre 14 stati dello stesso gioco. Le frecce cambiano schermata e il pulsante circolare riapre quella scelta. Si può copiare il collegamento con il frammento, per esempio #borsone. Nella prova privata la radice del sito serve lcd01.html. Sul server locale usare direttamente /lcd01.html per giocare alla prova, perché la radice locale conserva la pagina condivisa.

[review.cjs](review.cjs) crea solo la pagina di revisione e usa i comandi della scena. [typography.cjs](../typography.cjs) applica Helvetica alla prova e alla revisione, con sostituzione locale solo dove il carattere manca.
