# Clothing · Writer B · 31 dicembre 2026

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
