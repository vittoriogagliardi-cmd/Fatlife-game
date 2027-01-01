# FAT LIFE · Camerino 06G · 1 gennaio 2027

**01/01/2027 · Design Bible v2.108 · [Play 08.34](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=714110f) · [Camerino 06G](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=714110f&clothing=06g)**. Il modulo è integrato nella versione ufficiale. Per la partita, i salvataggi e i test attuali vedere il [registro di Clothing](../STATUS.md). Le istruzioni qui sotto descrivono la prova autonoma al momento della sua pubblicazione.

## Storico della prova

[Prova per iPad](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play-camerino-06g.html?build=344f5ad) · [Pubblicazione separata](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/344f5adee46fa86e1079e24a8eca0225bc2131e2). Su main è stata aggiunta solo play-camerino-06g.html. I 152 file preesistenti restano identici, inclusi la Play 08 ufficiale e la prova Writer 00.

## Riferimento e asset

Vittorio ha scelto il 06G. Si conserva l’inquadratura del magazzino con il Writer 00 HD a tre quarti. Il catalogo è disegnato sul piano di 960 × 540 in (464, 137) con una dimensione di 448 × 286. L’ingrandimento a 2× avviene senza interpolazione. Il file book.png contiene il catalogo originale con Sport. parts.png contiene scritte, coperture, segni di selezione e gli altri due modelli ricavati dalle immagini dell’inventario. I nomi aggiuntivi usano lettere Caveat Bold rasterizzate. portrait.js applica la sagoma specifica del borsone scelto alla posa HD.

## Interazioni della prova

- Frecce accanto al nome oppure scorrimento orizzontale su quella riga per richiamare Original, Olive, Bordeaux, Black, Mix 1 e Mix 2. Ogni combinazione conserva il borsone.
- Dodici campioni per cambiare le tinte. Custom indica una terna diversa dai sei abbinamenti. Da Custom, avanti richiama Original e indietro Mix 2.
- Toccare la metà sinistra o destra della pagina del borsone o scorrere sulla pagina per passare tra Sport, Workwear e Military. Si mantiene il contenuto. Nessuna logica di acquisto.
- Toccare il writer o il fondale fuori dal raccoglitore per tornare in strada. Il comando Camerino riapre il catalogo. Con tastiera, sinistra e destra cambiano abbinamento, su e giù cambiano borsone, Invio o Esc chiudono.
- La sola chiave locale è `fatlife.writer00.06g.v1`. I quattro indici sono indipendenti dalla prova precedente e dai progressi di gioco.

## Riproduzione e verifica

Dalla radice del progetto con le dipendenze del Writer 00 e @napi-rs/canvas disponibili, eseguire `node modules/characters/clothing/camerino-06g/build.cjs` e poi `node modules/characters/clothing/camerino-06g/check.cjs`. La pagina generata in dist usa le risorse comuni del sito. Per la prova su Pages serve solo il nuovo HTML accanto alla build esistente.

Superati i controlli in simulazione canvas sulle 192 selezioni, sulle frecce e gli scorrimenti, sulla cancellazione del tocco, il rientro, gli slot, l’apertura delle borse, la minimappa, la camminata e l’arresto in otto direzioni. Restano da valutare su iPad la comodità dei bersagli, la resa delle mani e dei manici, la fluidità e i cambi d’orientamento.
