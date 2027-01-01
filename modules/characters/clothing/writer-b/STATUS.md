# Clothing · Writer B · 31 dicembre 2026

**01/01/2027 · Design Bible v2.108 · [Play 08.34](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=714110f) · [Camerino 06G](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=714110f&clothing=06g)**. Questa prova è conservata per confronto. Per la partita, i salvataggi e i test attuali vedere il [registro di Clothing](../STATUS.md). Le istruzioni qui sotto descrivono la prova autonoma al momento della sua pubblicazione.

## Storico della prova

Vittorio ha approvato la definizione B della Prova 03 e la velocità massima di 8/3 moduli al secondo. Questa estensione per la Play 08.6 parte da `e9bceb5`. Resta separata dalla pagina pubblica e dai sorgenti comuni.

## Prova locale

Dalla radice del repository eseguire i due comandi in ordine.

```sh
node build.mjs
node modules/characters/clothing/writer-b/build.cjs
```

Servire `dist/` e aprire `/?clothing=test` per provare il guardaroba senza acquisti. La pagina senza parametro usa il negozio normale. Il secondo comando lavora su dist, si ferma se cambiano i punti di integrazione e riutilizza le risorse della Play 08.6 e della Prova 02. Un nuovo `node build.mjs` ripristina la versione ordinaria.

## Regole

- Miniature, camerino e strada usano le stesse pose. Ogni cella B misura 147 × 203 px. In strada occupa 168 × 232 px, con appoggio in (84, 211) e ombra separata. Il completo 00 con Sport conserva il campionamento approvato.
- Otto viste, quattro pose comprese le soste. Ciclo 1 → 2 → 3 → 0, fase per distanza × 3,4 e posa 0 all'arresto. Tocco continuo da 2,55 a 8/3, stesso massimo per tastiera e destinazione.
- Le maschere seguono le singole pose. Colori, tessuti, accessori e finiture variano sul volume comune di E. Le tre borse mantengono lo stesso ingombro nella mano destra. La cache riusa al massimo 96 superfici per gli abiti.
- Il catalogo esistente governa prezzi, acquisti e combinazioni. Switch e Track chiuse richiamano la T-shirt base. Restano 137 coppie maglia/giacca e 641.160 combinazioni.

## Verifiche di sviluppo

Con `@napi-rs/canvas` disponibile, eseguire dalla radice dopo avere preparato dist.

```sh
node --expose-gc modules/characters/clothing/writer-b/verify.cjs
node modules/characters/clothing/check.cjs
node modules/characters/clothing/check.cjs '?clothing=test'
```

Passare a verify.cjs una cartella di destinazione per esportare 84 tavole e manifest.json. Ogni riga corrisponde a una direzione, ogni colonna a una posa da 0 a 3.

Controllati indici e prezzi di tutte le combinazioni. Su 371 abbinamenti distinti verificate le 32 celle per integrità e margini, incluse tutte le coppie maglia/giacca e pantaloni/scarpe. Confronto pixel per pixel della base B, sequenza e arresto superati. Test simulati del negozio in entrambe le modalità superati su dieci settori, inclusi acquisti, saldo, ripristino e borse. Prove sul modulo e sulla pagina assemblata localmente, senza riprodurre la sequenza audio di avvio.

Resta il controllo visivo su iPad delle sovrapposizioni e dei cambi rapidi di completo, direzione e stato di marcia. I test strutturali non certificano la resa estetica di ogni combinazione.

## 1 gennaio 2027 · Prova guardaroba per iPad

Vittorio ha richiesto una pagina separata su GitHub Pages mantenendo invariata la Play 08 ufficiale. Base Writer B a2af6b8. La prova entra direttamente nel camerino senza sigla. Il pulsante Prova in strada porta davanti a Big Sal’s a 2×. Il pulsante Camerino in alto a destra riapre il guardaroba ovunque senza spostare il writer. La pagina esclude lettura e scrittura dei salvataggi e della cassetta di sessione. Ricaricando si riparte dal look 00.

Dopo il normale assemblaggio, eseguire dalla radice con Node e @napi-rs/canvas disponibile.

```sh
node modules/characters/clothing/writer-b/pages.cjs
node modules/characters/clothing/writer-b/pages-check.cjs
```

L’unico file di distribuzione aggiuntivo è `dist/play-writer-b.html`. I percorsi di script, immagini del gioco e pose E della Prova 02 sono relativi alla radice pubblica del progetto. Il generatore lascia intatti index.html e play08.html.

Verificati in simulazione partenza, cambio di completo, anteprima in movimento, ritorno dalla strada, otto direzioni con trascinamento, velocità massima, fase, arresto, dieci percorsi, tre borse e selezione delle 64 opzioni e dei 20 completi. Resta il collaudo fisico su Safari per iPad.
