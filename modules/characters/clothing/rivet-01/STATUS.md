# Rivet 01 · Camerino 06G · 1 gennaio 2027

**01/01/2027 · Design Bible v2.108 · [Play 08.34](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=714110f) · [Camerino 06G](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=714110f&clothing=06g)**. Il modulo è integrato nella versione ufficiale. Per la partita, i salvataggi e i test attuali vedere il [registro di Clothing](../STATUS.md). Le istruzioni qui sotto descrivono la prova autonoma al momento della sua pubblicazione.

## Storico della prova

Vittorio ha approvato Sport, Workwear e Military su Rivet 01, dopo la posa originale nelle due rese e le quattro palette. Il modulo aggiunge Rivet 01 alla prova esistente con Writer 00. La Play 08 ufficiale, il suo salvataggio, la velocità di 8/3, la minimappa Casio e le dimensioni del borsone restano invariati.

[Apri 06G su iPad](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play-camerino-06g.html?build=b152e22) · [Pubblicazione](https://github.com/vittoriogagliardi-cmd/Fatlife-game/commit/b152e22e2eabc60ae344fea465d853312f68a87f)

## Prova su iPad

- Le linguette Writer 00 e Rivet 01 selezionano il look. Si entra su Rivet 01 al primo avvio. Il catalogo memorizza le tinte separatamente per look e mantiene comune il modello del borsone.
- Le frecce in alto sulla pagina sinistra scorrono Original, Olive, Bordeaux e Black. Solo Writer 00 ha anche Mix 1 e Mix 2. Ogni tassello cambia una singola tinta. Custom indica un abbinamento libero.
- Sulla pagina destra toccare le due metà o scorrere in orizzontale. Il modello scelto vale in camerino, in strada e nelle due viste dell’inventario. I sei slot restano invariati.
- Toccare il writer o il fondale per uscire. In strada trascinare per guidare e rilasciare per fermarsi. Con borsone chiuso, il comando Camerino riapre il catalogo.
- La chiave della prova è `fatlife.camerino.06g.looks.v2`. Se disponibile, la selezione della prova precedente viene letta dalla chiave `fatlife.writer00.06g.v1` senza sovrascriverla.

## Generazione

Eseguire dalla radice di develop dopo la build di base. Per i test e l’esportazione occorre @napi-rs/canvas.

```sh
node modules/characters/clothing/rivet-01/build.cjs
node modules/characters/clothing/rivet-01/check.cjs
node --expose-gc modules/characters/clothing/rivet-01/export.cjs out-rivet-01
```

La pagina generata in dist riusa le risorse comuni del sito. La pubblicazione interessa soltanto play-camerino-06g.html. I file hd.png, street.png e tabs.png contengono la posa a tre quarti con due inserti per le borse, i fotogrammi senza borsone e i controlli del raccoglitore. art.js ricrea la posa ferma sud-est dal riferimento HD e applica alle altre pose le coordinate della mano e l’ordine di disegno del modello per direzione.

## Verifiche

Esportati 192 ritratti HD e 192 tavole Street. Per ciascuna tavola, 8 righe E, SE, S, SO, O, NO, N, NE e 4 colonne da 147 × 203 px. La sequenza in movimento è 1, 2, 3, 0 e l’arresto avviene sulla colonna 0. Le 6.144 celle hanno contenuto e margini liberi. Le 32 pose di ogni configurazione sono distinte. La posa originale SE con tutti e tre i borsoni coincide con le tre prove Street approvate nel renderer Node.

Simulazione della pagina con 384 selezioni fra i due look, ingresso, scambio delle tinte, pressione annullata, scorrimento, ritorno dalla strada, controlli delle borse, posizione del punto LCD, velocità e arresto in otto direzioni. Restano da giudicare in Safari su iPad la fluidità, le sovrapposizioni di dita, manici e gambe nelle svolte e l’orientamento dello schermo.
