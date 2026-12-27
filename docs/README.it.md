# EqPass v2.2 — Password ad Equazione PWA (Manuale Tecnico e d'Uso)

[← Torna al README Principale](../README.md) | [Apri l'Applicazione](../eqpass.html)

**Lingue:** [EN](./README.en.md) | **IT** | [ES](./README.es.md) | [FR](./README.fr.md) | [DE](./README.de.md) | [PT](./README.pt.md)

---


**URL ufficiale:** <https://mathfest.it/eqpass.html>  
**Autori:** Irene & Fabrizio ([pivari.com](https://pivari.com))  
**Versione:** 2.2 (Modalità monolingua predefinita, manuali completi in `.md` e `llms.txt`)

---

## 1. Panoramica e Guida all'Uso

**EqPass** (*Equation Password*) è una Progressive Web App (PWA) installabile e funzionante anche offline che genera password memorizzabili e conformi ai requisiti bancari/aziendali formattate come **vere uguaglianze matematiche (`LHS = RHS`)**.

A differenza delle stringhe casuali difficili da ricordare o delle parole semplici vulnerabili agli attacchi a dizionario, una password EqPass è un'espressione aritmetica esatta che combina **cifre**, **numeri scritti in lettere**, le **quattro operazioni aritmetiche (`+`, `-`, `*`/`x`, `/`)** e il **segno di uguale (`=`)**.

### Funzionalità Principali
- **Modalità monolingua predefinita (v2.2):** per impostazione predefinita genera equazioni esclusivamente nella lingua selezionata nell'interfaccia (`EN`, `IT`, `ES`, `FR`, `DE`, `PT`, con `EN` predefinito o tramite parametro `?lang=it`). Una casella opzionale consente di attivare la **combinazione a 2 lingue** solo quando desiderato.
- **Conformità ai requisiti bancari:** ogni password viene verificata in tempo reale su 5 criteri:
  1. Lunghezza minima $\ge 8$ caratteri (configurabile da `8` a `32`).
  2. Almeno 1 lettera maiuscola (`A–Z`).
  3. Almeno 1 cifra numerica (`0–9`).
  4. Almeno 1 carattere speciale (`+`, `-`, `*`, `/`, `=`).
  5. Verità matematica rigorosa (`LHS = RHS`).
- **Copia e Copia silenziosa:** *Copia* copia negli appunti mostrando un messaggio di conferma; *Copia silenziosa* copia negli appunti senza alcun avviso visivo sullo schermo (utile in ambienti condivisi).
- **QR temporaneo locale (Zero Rete):** genera localmente su `<canvas>` un codice QR (Versioni 1–4, ECC L) con **timer di autodistruzione di 30 secondi** che cancella automaticamente il canvas allo scadere del tempo.
- **Indice di robustezza e analisi dettagliata:** mostra un indice `0–100`, l'entropia grezza e l'entropia stimata in bit, la distribuzione dei set di caratteri e i tempi teorici di attacco a forza bruta su tre scenari (`10²/s` online limitato, `10¹⁰/s` singola GPU consumer, `10¹²/s` cluster multi-GPU).

---

## 2. Sintassi delle Espressioni (`LHS = RHS`)

Ogni password generata o verificata da EqPass rispetta una grammatica aritmetica formale in cui il membro sinistro (`LHS`, *Left-Hand Side*) e il membro destro (`RHS`, *Right-Hand Side*) producono esattamente lo stesso valore intero.

### 2.1 Token Lessicali Ammessi
| Categoria Token | Simboli / Valori Ammessi | Note Tecniche |
| :--- | :--- | :--- |
| **Cifre** | `0` – `9` (anche numeri a più cifre) | Interpretati come interi in base 10. |
| **Numeri in lettere** | Da `0` a `12` nelle lingue attive | Insensibili alle maiuscole in fase di parsing; formattati con schemi mnemonici in generazione. |
| **Addizione / Sottrazione** | `+`, `-` | Precedenza bassa (valutate dopo `*`, `x`, `/`). |
| **Moltiplicazione** | `*`, `x`, `X` | Precedenza alta; `x` e `X` vengono normalizzati in `*`. |
| **Divisione** | `/` | Precedenza alta; ammessa solo divisione intera esatta (`a % b === 0`, `b !== 0`). |
| **Separatore di uguaglianza** | `=` | Deve comparire **una sola volta**, dividendo la stringa in `LHS` e `RHS`. |

### 2.2 Lessico Numerico Multilingua (`0`–`12`)
| Valore | EN | IT | ES | FR | DE | PT |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **0** | `zero` | `zero` | `cero` | `zero` | `null` | `zero` |
| **1** | `one` | `uno` | `uno` | `un` | `eins` | `um` |
| **2** | `two` | `due` | `dos` | `deux` | `zwei` | `dois` |
| **3** | `three` | `tre` | `tres` | `trois` | `drei` | `tres` |
| **4** | `four` | `quattro` | `cuatro` | `quatre` | `vier` | `quatro` |
| **5** | `five` | `cinque` | `cinco` | `cinq` | `fuenf` | `cinco` |
| **6** | `six` | `sei` | `seis` | `six` | `sechs` | `seis` |
| **7** | `seven` | `sette` | `siete` | `sept` | `sieben` | `sete` |
| **8** | `eight` | `otto` | `ocho` | `huit` | `acht` | `oito` |
| **9** | `nine` | `nove` | `nueve` | `neuf` | `neun` | `nove` |
| **10** | `ten` | `dieci` | `diez` | `dix` | `zehn` | `dez` |
| **11** | `eleven` | `undici` | `once` | `onze` | `elf` | `onze` |
| **12** | `twelve` | `dodici` | `doce` | `douze` | `zwoelf` | `doze` |

### 2.3 Precedenza degli Operatori e Schemi delle Maiuscole
- **Precedenza aritmetica:** valutatore a due passaggi. Il primo passaggio risolve `*` e `/` da sinistra a destra; il secondo passaggio risolve `+` e `-` da sinistra a destra. Esempio: `4/4+1=DuE` calcola `(4 / 4) + 1 = 1 + 1 = 2`, che corrisponde a `DuE` (`2`).
- **Schemi mnemonici per le maiuscole:**
  - `first_and_last`: prima e ultima lettera maiuscole (`Tre+trE=6`).
  - `first_letter`: solo la prima lettera maiuscola (`Nove=6+3`).
  - `last_letter`: solo l'ultima lettera maiuscola (`2+2+2=seI`).
  - `standout_letter`: lettera centrale/chiave maiuscola (`uNo+2=TrE`).

---

## 3. Comportamento Offline del Service Worker (`sw.js`)

EqPass integra un Service Worker dedicato (`sw.js`) privo di dipendenze esterne, basato su cache versionata (`CACHE_NAME = "eqpass-v2.2.0"`).

### 3.1 Ciclo di Vita e Strategia di Caching
1. **Evento `install`:** apre la cache `eqpass-v2.2.0` e pre-carica le 6 risorse locali fondamentali (`./eqpass.html`, `./eqpass.css`, `./eqpass.js`, `./manifest.webmanifest`, `./favicon.png`, `./eqpass-og.jpeg`), quindi invoca `self.skipWaiting()`.
2. **Evento `activate`:** esamina tutte le chiavi in `caches.keys()`, elimina eventuali cache obsolete che iniziano con `eqpass-` diverse da `eqpass-v2.2.0` e chiama `self.clients.claim()`.
3. **Evento `fetch` (solo richieste `GET` same-origin):**
   - **Richieste di navigazione (`request.mode === "navigate"`):** strategia *cache-first* con aggiornamento in background dalla rete. In assenza di connessione, `./eqpass.html` viene servita istantaneamente dalla cache locale.
   - **Risorse statiche:** ricerca immediata in cache; in caso di cache miss, scarica dalla rete e salva in `eqpass-v2.2.0` le risorse appartenenti a `CORE_ASSETS`.
4. **Banner di Aggiornamento PWA:** quando una nuova versione del Service Worker entra nello stato `installed` in presenza di un controller attivo, `eqpass.js` mostra il banner `#pwa-update-banner` che permette all'utente di inviare `SKIP_WAITING` e ricaricare l'applicazione.

---

## 4. Struttura del File `manifest.webmanifest`

Il file `manifest.webmanifest` definisce i metadati per l'installazione come applicazione autonoma su desktop (ChromeOS, Windows, macOS, Linux) e dispositivi mobili (Android, iOS/iPadOS):

```json
{
  "name": "EqPass — Equation Password Generator",
  "short_name": "EqPass",
  "start_url": "./eqpass.html",
  "scope": "./",
  "display": "standalone",
  "orientation": "portrait-primary",
  "background_color": "#0b1020",
  "theme_color": "#0b1020",
  "lang": "en",
  "categories": ["security", "utilities", "education"]
}
```
- **`start_url` e `scope` (`./eqpass.html`, `./`):** garantiscono la risoluzione corretta dei percorsi relativi sia nella root di un dominio sia in una sottocartella (`https://mathfest.it/eqpass.html`).
- **`display: "standalone"`:** avvia EqPass in una finestra dedicata senza barra degli indirizzi del browser, sincronizzando il colore della barra di stato (`theme-color`) con il tema Scuro (`#0b1020`) o Chiaro (`#f8fafc`).
- **`icons` e `screenshots`:** puntano esclusivamente ad asset locali (`./favicon.png` per icone `192x192` e `512x512` `any maskable`, ed `./eqpass-og.jpeg` `1200x630` per l'anteprima).

---

## 5. Casi d'Uso Pratici

1. **Portali Bancari, Pubblica Amministrazione e Aziende:** permette di creare password conformi a policy severe (lunghezza, maiuscole, cifre, simboli) senza dover ricorrere a sequenze casuali impossibili da memorizzare.
2. **Ambienti Isolati o Senza Rete (Offline / Air-Gapped):** una volta installata o aperta la prima volta, EqPass funziona interamente offline su PC, Chromebook e smartphone anche in modalità aereo.
3. **Trasferimento Sicuro tra PC e Smartphone tramite QR Temporaneo:** genera la password sul computer e inquadra il QR locale da smartphone entro 30 secondi, evitando di inviare credenziali tramite email, chat o app cloud.
4. **Didattica dell'Informatica e della Matematica:** strumento interattivo per spiegare in aula la precedenza degli operatori, il calcolo dell'entropia di Shannon rispetto alla prevedibilità strutturale e i tempi teorici di forza bruta.
5. **Mnemotecnica Bilingue (Opzione a 2 Lingue):** chi conosce due lingue può attivare l'opzione bilingue per combinare parole come `Tre+threE=6` (`IT` + `EN`), ampliando il dizionario lessicale pur mantenendo l'uguaglianza immediatamente leggibile.
