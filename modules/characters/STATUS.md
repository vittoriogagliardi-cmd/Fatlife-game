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
