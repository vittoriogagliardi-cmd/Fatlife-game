# Uncle DAF’s Graffiti Simulator · Skyline 02 + Electric Yard

Design Bible v2.109 · [Stato dell’interfaccia](../STATUS.md) · [Master Control](../../../AGENTS.md)

Approvata da Vittorio il 31 dicembre 2026 e integrata nella [Play 08.35](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=6958b96). Il punto di ingresso è `dafIntro` in `play08.html`. Il gioco si prepara durante la sequenza e parte con `dafIntro.loaded(start85)`. Il Walkman è indipendente.

## Sequenza

- Il canvas 1920 × 1080 segue l’orientamento della strada. Il fondale è `skyline/haven.webp`. Il treno passa una volta a 24 fps con i palazzi in primo piano.
- I tre atlanti `title0.webp`, `title1.webp` e `title2.webp` contengono le 81 celle di Motion 02 ricomposte a 576 × 390. Disegnare a 2× senza interpolazione. Il file `motion02.png` rimane il riferimento storico.
- Il titolo parte dall’esplosione a 12 fps. Dopo il riflesso rimane visibile. PRESS START usa `start.png` dal fotogramma 63 (5,25 s) con nove fotogrammi accesi e tre spenti. Anche durante il lampeggio accetta tocco, Invio o barra spaziatrice.
- `skyline/electric-yard.wav` è il passaggio approvato da 19,237 s, quattro battute stereo a 48 kHz, 411426 campioni per canale. L’ultimo tratto di 5 ms raccorda la coda all’attacco. Un solo AudioBufferSourceNode ripete il brano senza riavviare la grafica.
- Se il browser sospende l’audio, toccare la scena o Attiva audio per sbloccarlo. PRESS START entra direttamente in strada anche in silenzio. Il primo tocco arresta la sorgente e chiude il contesto audio anche se le risorse della strada stanno ancora caricando. In background la sequenza va in pausa.

## Verifica

Dalla radice eseguire `node build.mjs` e servire `dist/` via HTTP. Il comando verifica che la pagina contenga il frammento di `splash.html` e copia i sette asset. Per la prova separata, `node modules/ui/uncle-daf/build.mjs` crea `play08-uncle-daf.html` con i soli asset dell’apertura incorporati. Servirla dalla radice.

Attendere almeno 18 secondi, cambiare scheda, tornare, ruotare il telefono, toccare PRESS START. Verificare che il titolo non si ripeta, che la musica si interrompa e che ci sia un solo ingresso in strada. Ripetere con riproduzione automatica bloccata e su rete lenta.
