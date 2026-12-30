# NPC · Registro per Master Control

## 27/12/2026 · Coordinamento iniziale

Ultimo obiettivo noto a Master Control — Sviluppo del cast secondo la tavola 01 e verifica delle otto direzioni. In attesa del primo resoconto del modulo. Aggiornare in autonomia secondo AGENTS.md.

Per ogni voce riportare data, stato, modifica, riferimento alla prova, test e limiti, blocchi, passo successivo e decisione richiesta.

## 27/12/2026 · NPC 0.1 · Da approvare

- Base develop 530b7c6, AGENTS.md e Bible 2.13. Cast di 50 NPC già presente. Verificati i registri di Ambiente e Props. Nessuna modifica al runtime ISO 11.
- Prova privata di Big Sal davanti alla ferramenta con writer, zoom 3×, 1920 × 1080, marciapiede di due moduli. [Video 8,5 s](https://chatgpt.com/library?file_id=libfile_ffac7d3fe9c08191ac14d1517302fd29&account_id=personal) · [Atlas RGBA](https://chatgpt.com/library?file_id=libfile_6bb564fb1fc4819183825574466a5c7c&account_id=personal) · [Confronto](https://chatgpt.com/library?file_id=libfile_a444bb8a39b48191a56f383de304aff6&account_id=personal).
- Atlas sperimentale 4×, celle 192 × 272, pivot (96,248), righe S SO O NO N NE E SE. Colonna 0 sosta, 1–8 passo. Ombra separata. Il video mostra andata e ritorno su fondo fisso e le otto direzioni sul posto.
- Test superati: node build.mjs, margini delle 72 celle, compensazione matematica dell’appoggio su otto assi, distanza dal writer superiore a 0,85 celle sul percorso campione. test44.py non avviato oltre il lancio del browser per assenza di Chromium. Restano da verificare camera mobile, ostacoli, occlusioni e cambio direzione in gioco. Il runtime usa ancora 44 × 44.
- Decisione richiesta a Vittorio in Master Control: valutare silhouette, finitura rispetto al writer e cadenza a otto pose. Nessuna integrazione prima dell’approvazione e della migrazione condivisa 64 × 32.
- Prossimo sviluppo indipendente: verificare gli appoggi nelle svolte e predisporre il controllo dei frame per il resto del cast.

### 27/12/2026 · NPC 0.1.1 · In corso

Controllo indipendente su modules/characters/index.js con Canvas in Node. Tutte le 2.000 celle del cast tecnico esistente (50 × 8 × 5) hanno pixel visibili. Build ripetuta con successo. Il controllo rileva frame vuoti, la continuità del passo resta da verificare. Riferimenti, limiti, prossime prove e richiesta di approvazione invariati rispetto alla 0.1.

## 27/12/2026 · NPC 02 · Approvato

Vittorio ha approvato la resa dei cinque personaggi del video BigSal_Test02.mp4. La scena riuniva il gruppo per il confronto delle animazioni. La Design Bible v2.14 registra la distribuzione lungo il quartiere, con più persone ferme e pochi passanti nei quadri abitati. Restano da verificare le altre direzioni e le attività individuali.

## 27/12/2026 · NPC 03 · Da approvare

- [Studio di distribuzione](studies/mott-haven.mjs) separato dal gioco. Prova di 39 soste e 11 percorsi nei dieci isolati di Mott Haven. Ogni personaggio conserva la propria identità, la zona e la possibilità di camminare. I numeri valgono per questa prova.
- Anteprima privata BigSal_Test03.mp4, 12 s a 3× in Full HD. Big Sal cambia posa vicino alla vetrina, Frank resta al cordolo e Denise passa dietro al writer. Visibile A01. Verificati anche gli ingombri proposti per cestino, distributore e parchimetro, tenuti fuori dall’immagine.
- Controlli superati con node build.mjs, test44.py e Chromium. La funzione verify(district, fatModules.characters.cast) ha esaminato 4.069 campioni, con 50 identità distinte e passaggi liberi rispetto agli ostacoli e agli altri NPC. Verificata la percorribilità fra le dieci tappe in entrambi i sensi sulla geometria esistente.
- Limiti e seguito. ISO 11 usa ancora la griglia 44 × 44. La prova HD riguarda soltanto la ferramenta. Dopo la migrazione comune, verificare gli incontri a camera mobile, la precedenza del writer e le occlusioni in tutto il quartiere.
- Per Master Control resta da valutare la distribuzione proposta prima dell’integrazione. Nessun cambiamento alla build condivisa o a main.

## 27/12/2026 · Statici 01 · Da approvare

- 100 figure statiche S001–S100 in dieci raccolte dedicate a Mott Haven 1985. Serie aggiuntiva indipendente dai 50 NPC mobili. Riferimento Cast 01 e Bible 2.14. [Anteprima](https://chatgpt.com/library?file_id=libfile_d8f4694e81308191ac647200d8c29f29&account_id=personal) · [Catalogo](https://chatgpt.com/library?file_id=libfile_670eb4118aac819194ad812abe34e5e1&account_id=personal) · [PNG e manifest](https://chatgpt.com/library?file_id=libfile_430ead7f7fe48191baed0d0200320205&account_id=personal).
- Verificati 100 ID distinti, lettura PNG e trasparenza agli angoli, campioni su fondo chiaro, sintassi JS e integrità ZIP. Catalogo da provare su dispositivo. Sagome e dimensioni di disegno richiedono controllo a 3×. Accessori incorporati, tra cui gli sgabelli S021–030 e il tavolo di S082 per S081–082.
- Master Control: valutare la direzione e la varietà delle pose. Posizionamento sospeso fino al completamento di edifici, mappa e props. Poi verificare appoggi, scala, occlusioni e passaggi. Nessuna modifica a build, Bible o main.

## 30/12/2026 · Master Control · Play 08 come base comune · Approvato

Vittorio ha approvato la [Play 08](../../play08.html) come base di sviluppo su `develop`. Alla ripresa leggere [AGENTS.md](../../AGENTS.md) e la Design Bible v2.50 o la revisione successiva approvata. Verificare con `node build.mjs` a 2×. Il [riferimento pubblicato e8ffd56](https://vittoriogagliardi-cmd.github.io/Fatlife-game/play08.html?build=e8ffd56) resta invariato. Le singole proposte mantengono il proprio stato.

- La 08 contiene 50 NPC, di cui 39 in zona e 11 su percorso. Otto usano ancora la resa semplificata in `drawPerson`. Conservare il riferimento Cast 01 e la resa approvata dei cinque personaggi del Test 02.
- Controllati i 90 collegamenti tra settori per il writer. Restano da verificare le otto direzioni, gli appoggi, le ombre e le attività dei singoli NPC nella 08, con il writer di 48 px logici a 2×.
- I 100 statici S001–S100 restano una raccolta distinta in valutazione. Posizionarli dopo edifici, mappa e props.
