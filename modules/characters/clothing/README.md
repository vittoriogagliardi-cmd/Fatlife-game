# FAT LIFE · Clothing · Play 08.6

Dalla radice eseguire `node build.mjs`. Servire dist tramite HTTP. L'ingresso ordinario è sulla mappa e sul fronte di Clothing nel settore 06. Con `?clothing=1` si parte al negozio con acquisti e salvataggio normali. Con `?clothing=test` si provano i look anche in strada senza salvare i progressi della sessione.

Il comando Completi apre i look 00–19. Le frecce in alto cambiano categoria, quelle sotto le miniature sfogliano i modelli. Un tocco su un capo del writer lo seleziona. In movimento mostra il passo da otto angolazioni. La freccia curva ripristina l'abbigliamento indossato. Confermando si rientra in strada. Il prezzo totale comprende solo gli articoli nuovi.

## File

- `catalog.js` conserva identificativi, prezzi provvisori, abbinamenti e migrazione. L'ordine degli articoli è usato nei salvataggi.
- `tailor.js` assembla le tavole del camerino. Le registrazioni sono in pixel locali su un'area 400 × 790. Le immagini a–e contengono i modelli e le varianti, bags i tre appoggi della mano e room l'interno del deposito.
- `motion.js` proietta il corpo e i vestiti con profondità per pixel, in celle 96 × 108. Le otto righe vanno da est a nord-est in senso orario. La prima colonna è ferma, le quattro successive alternano contatti e passaggi. Lo stesso motore serve l'anteprima e la strada.
- `shop.js` collega le due rappresentazioni, il menu e il salvataggio. Gli asset bag0–5 riprendono i sei file approvati in ../bags/skins.json.

## Verifiche facoltative

I test Node utilizzano `@napi-rs/canvas`. La build standard usa solo Node. Con la dipendenza disponibile, eseguire dalla radice dopo la build.

```sh
node modules/characters/clothing/check.cjs
node modules/characters/clothing/check.cjs '?clothing=test'
node modules/characters/clothing/export.cjs clothing-export
```

Il test esegue il codice della scena con Canvas e un DOM simulato. Il controllo della splash riguarda la sintassi e gli asset. L'esportatore produce 20 tavole dei completi e 64 tavole di prova dei singoli elementi, montati su un abbinamento di riferimento. Le varianti miste sono calcolate a richiesta.
