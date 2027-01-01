# Military M-65 · Camerino 06G · 1 gennaio 2027

**02/01/2027 · Design Bible v2.109 · [Play 08.35](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96) · [Camerino 06G](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96&clothing=06g)**. Il modulo è integrato nella versione ufficiale. Per la partita, i salvataggi e i test attuali vedere il [registro di Clothing](../STATUS.md). Le istruzioni qui sotto descrivono la prova autonoma al momento della sua pubblicazione.

## Storico della prova

**Approvato** · Vittorio ha confermato le due rese a tre quarti, le quattro palette e la presa dei tre borsoni sul completo originale. Design Bible 2.78. Base di sviluppo 84478c8.

**Da approvare su iPad** · [Prova 06G](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play-camerino-06g.html). Al primo avvio viene proposto Military M-65. Ogni linguetta ricorda colori separati. Il modello di borsone rimane comune ai tre look. La prova legge le scelte precedenti e scrive solo nella chiave fatlife.camerino.06g.looks.v3. Play 08 rimane invariata.

Toccare i tasselli per abbinare berretto, giacca e jeans. Le frecce o lo scorrimento cambiano preset e borsa. Toccare il writer per la strada a 2×, trascinare e rilasciare. Chiudere la borsa e toccare Camerino per tornare alla prova. Verificare su Safari la presa sui manici, i cambi di direzione, lo stacco fra sosta e camminata, la leggibilità dei tre look e i tempi di apertura.

## Riproduzione

Dalla radice di develop, dopo la build di base, con Node e @napi-rs/canvas disponibili.

```sh
M=modules/characters/clothing/military-m65
node "$M/build.cjs"
node "$M/check.cjs"
node "$M/migration.cjs"
node --expose-gc "$M/export.cjs" out-military-m65
```

La build estende il catalogo 06G e usa i moduli precedenti. L’unico file di prova per Pages è dist/play-camerino-06g.html. I tre inserti a tre quarti e le tavole delle palette coincidono con le prove statiche nel renderer Node. Il fotogramma SE fermo deriva dal ritratto HD. Le altre pose usano street.png, con punti di presa e ordine dei livelli per direzione. La sequenza 1, 2, 3, 0 conserva la sosta in 0 e la velocità di 8/3 moduli al secondo.

Verificati 192 ritratti, 192 tavole da 32 pose, margini, celle non vuote e unicità. La simulazione copre 576 configurazioni, cambio di look, gesti, inventario, mappa, direzioni, arresto e migrazione dei colori. La prova fisica su iPad rimane aperta.
