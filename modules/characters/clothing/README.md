# FAT LIFE · Clothing · Play 08.35

[Play 08.35](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96) · [Camerino 06G](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&clothing=06g) · [Stato dei look](STATUS.md) · Design Bible v2.109

Dalla radice di `develop` eseguire `node build.mjs` e servire `dist/` tramite HTTP. Dopo PRESS START, aprire la mappa da fermo e scegliere Clothing o toccare la vetrina del settore 06. Il percorso termina nel magazzino. Con `?clothing=06g` si entra direttamente dopo l’avvio e si salva normalmente. Con `?clothing=test` la sessione di prova non scrive i progressi.

## Integrazione e dati

- [play08.js](play08.js) collega la pagina, il catalogo, i tocchi, la memoria dei colori e i fotogrammi in strada. [portrait.js](camerino-06g/portrait.js) disegna il writer in HD. Il raccoglitore usa le coordinate logiche (464, 137) e misura 448 × 286. Il canvas è 1920 × 1080.
- [Writer 00](writer-00/wardrobe.js), [Rivet 01](rivet-01/art.js) e [Military M-65](military-m65/art.js) forniscono le pose. Il fermo è il fotogramma 0 e il passo segue 1, 2, 3, 0. [inventory.js](writer-00/inventory.js) prepara i borsoni aperti. I tre frontali chiusi si trovano in `modules/ui/bags/`. `flBags` sincronizza il borsone con il look e mantiene lo stesso inventario da otto spray.
- `fatlife.play08.wardrobe.v1` contiene il look, una terna di colori per ciascuna scheda e il borsone comune. In assenza di dati validi, la versione ufficiale legge in ordine la prova 06G v3, v2 e la prova Writer 00 v1, nello stesso browser e sullo stesso sito. Il primo salvataggio ufficiale prende poi la precedenza. Le prove autonome restano indipendenti.
- In assenza di una scelta 06G, il gioco recupera se possibile il modello di giacca e il borsone della 08.6. Per una partita nuova la base è Writer 00 con Sport. Gli acquisti precedenti rimangono nel vecchio record di gioco. Le venti tenute e i 64 elementi a pagamento sono documentati nella [versione precedente](https://github.com/vittoriogagliardi-cmd/Fatlife-game/blob/99bc7d3ab7d23ab2d621f729933b29faf302b8f6/modules/characters/clothing/README.md).

## Verifiche

La build richiede solo Node. Con `@napi-rs/canvas` disponibile eseguire dalla radice dopo la build.

```sh
node modules/characters/clothing/check.cjs
node modules/characters/clothing/check.cjs '?clothing=test'
node modules/characters/clothing/check.cjs '?clothing=06g' --full
node --expose-gc modules/characters/clothing/check.cjs --routes
```

Il controllo usa il codice di `dist/index.html`, un DOM simulato e dati in memoria. L’opzione `--full` esegue nove gruppi da 64 combinazioni. L’opzione `--routes` verifica i tragitti verso 130 destinazioni da ciascuno dei dieci settori e i 65 accessi alla pittura. Per il controllo visivo su iPad vedere il [registro](STATUS.md). Per le prove autonome conservate in archivio usare le revisioni di origine indicate nei rispettivi registri.
