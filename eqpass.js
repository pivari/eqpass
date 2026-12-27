/* ==========================================================================
   EqPass v2.2 — Application Script (eqpass.js)
   1. MULTILINGUAL DICTIONARY (EN, IT, ES, FR, DE, PT)
   Uses ONLY the 4 arithmetic operations (+, -, *, /), '=', digits & number words.
   Default mode: single active language (2-language mixing optional).
   ========================================================================== */
const SUPPORTED_LANGS = ["en", "it", "es", "fr", "de", "pt"];
const QR_TTL_SECONDS = 30;

const DICTIONARY = {
  en: {
    title: "EqPass",
    versionBadge: "v2.2",
    installButton: "Install App",
    onlineBadge: "Online",
    offlineBadge: "Offline Ready",
    pwaInstalled: "EqPass is installed as a PWA.",
    pwaUpdateReady: "New EqPass v2.2 update cached. Reload to apply.",
    reloadNow: "Reload now",
    helpButton: "Help",
    docButton: "Documentation",
    themeLabel: "Theme",
    themeDark: "Dark",
    themeLight: "Light",
    expansion: "(Equation Password PWA)",
    subtitle: "Installable offline-ready PWA for memorable mathematical equations in your selected language (with optional 2-language mixing), strength index, detailed robustness breakdown, estimated entropy, silent copy, and local temporary QR transfer.",
    outputSection: "Generated Password",
    copy: "Copy",
    silentCopy: "Silent Copy",
    qrButton: "Temp QR",
    qrTitle: "Local Temporary QR (Zero Network)",
    qrHint: "Scan with your phone camera to transfer the password locally. Automatically expires and clears from screen.",
    qrRefresh: "Reset Timer (30s)",
    qrHide: "Hide QR",
    qrExpired: "QR expired and cleared locally.",
    qrTooLong: "Password exceeds local QR capacity.",
    copied: "Password copied to clipboard!",
    copyFallback: "Select and copy the password manually.",
    regenerate: "Generate New",
    multi: "+4 Variants",
    use: "Use",
    clear: "Hide",
    lengthLabel: "Target length (min. 8)",
    bilingualLabel: "Use 2 languages in generated equations (optional)",
    secondLangLabel: "Second language (default: Italian when English is active):",
    highlightLabel: "Highlight uppercase letters, digits & operators",
    examplesSection: "Guided examples (click to try)",
    strengthSection: "Strength Index & Estimated Entropy",
    strengthPrefix: "Index",
    estEntropyLabel: "Estimated entropy",
    rawEntropyLabel: "Raw alphabet entropy",
    poolLabel: "Character pool",
    structLabel: "Equation factor",
    entropyNote: "Conservative estimate: accounts for length, active character classes, and LHS = RHS equation structure.",
    robSummary: "Detailed robustness breakdown (length, sets, brute-force)",
    robLenTitle: "1. Length Breakdown",
    robLenTiers: { short: "Short (<10)", good: "Good (10–13)", solid: "Solid (14–17)", long: "Long (18+)" },
    robSetsTitle: "2. Character Sets",
    robAlphabetLabel: "Alphabet",
    setLower: "Lowercase (a–z)",
    setUpper: "Uppercase (A–Z)",
    setDigit: "Digits (0–9)",
    setSpecial: "Symbols (+−*/=)",
    robEntropyTitle: "3. Estimated Entropy Model",
    robKeyspaceUnit: "keys",
    robEduNote: "Educational note: raw entropy assumes uniform random characters; the equation factor discounts structural predictability of LHS = RHS arithmetic patterns.",
    robBfTitle: "4. Theoretical Brute-Force Time (avg. 50% keyspace)",
    bfOnline: "Online throttled attack",
    bfGpu: "Single consumer GPU (fast hash)",
    bfCluster: "Multi-GPU cracking cluster",
    timeUnits: {
      instant: "< 1 millisecond",
      ms: "ms",
      sec: "sec",
      min: "min",
      hr: "hours",
      day: "days",
      yr: "years",
      cent: "centuries",
      myr: "million years",
      byr: "billion years"
    },
    ratings: {
      weak: "Weak",
      fair: "Moderate",
      strong: "Strong",
      verystrong: "Very Strong"
    },
    rulesSection: "Banking Rules & Verification",
    ruleLength: "At least 8 characters",
    ruleUpper: "At least 1 uppercase letter",
    ruleDigit: "At least 1 digit",
    ruleSpecial: "At least 1 special character",
    ruleMath: "Exact equality (LHS = RHS)",
    explainSection: "Your personal capitalization scheme",
    candidatesSection: "More generated variants",
    aboutSummary: "About EqPass v2.2 — How Equation Passwords Work (SEO & AI Guide)",
    footerCredit: "Developed by Irene and Fabrizio",
    footerVersion: "EqPass v2.2",
    seoOverview: {
      heading: "EqPass v2.2 (Equation Password PWA) — Memorable Arithmetic Passwords",
      p1: '<strong>EqPass v2.2</strong> is an installable Progressive Web App published at <a href="https://mathfest.it/eqpass.html" style="color: var(--accent);">https://mathfest.it/eqpass.html</a> that works offline and generates memorable, high-compliance passwords formatted as true mathematical equalities (<strong>LHS = RHS</strong>) in the single selected language by default (with optional 2-language mixing). Every password combines digits, spelled-out number words, the four basic arithmetic operations (<code>+</code>, <code>-</code>, <code>*</code>/<code>x</code>, <code>/</code>), and the equals sign (<code>=</code>), with strength index, detailed robustness analysis, estimated entropy, silent copy, and local temporary QR transfer.',
      bullets: [
        "<strong>Single-Language Default & Complete Documentation (v2.2):</strong> Uses only the active interface language by default (with optional 2-language toggle), adds full multilingual Markdown manuals (<code>README.md</code>, <code>docs/README.en.md</code>, <code>docs/README.it.md</code>, etc.) covering expression syntax, Service Worker offline behavior, manifest structure, and use cases, plus root <code>llms.txt</code> for AI indexing.",
        "<strong>Detailed Robustness Breakdown (v2.1):</strong> Collapsible diagnostic panel inside the Strength card showing character-length classification, proportional character-set distribution, raw vs. equation-adjusted entropy, and theoretical brute-force times.",
        "<strong>Progressive Web App (v2.0):</strong> Includes <code>manifest.webmanifest</code> and <code>sw.js</code> for standalone installation, offline asset caching, and online/offline awareness.",
        "<strong>Local Temporary QR & Silent Copy (v1.5):</strong> Generates a client-side QR code with zero network requests and automatic expiration, alongside silent clipboard copy and local favicon/OG assets (<code>./favicon.png</code>, <code>./eqpass-og.jpeg</code>).",
        "<strong>Strength Index & Estimated Entropy (v1.4):</strong> Computes estimated entropy in bits from length, active character classes, and equation structure, paired with a 0–100 strength score and qualitative rating.",
        "<strong>Strict Mathematical Truth (LHS = RHS):</strong> Every candidate equation is evaluated with standard arithmetic operator precedence (multiplication and division before addition and subtraction) so both sides are strictly equal.",
        "<strong>Privacy by Design:</strong> All password generation, verification, and QR rendering run locally in your browser with zero network requests or data storage."
      ]
    },
    exactLength: "Exact target length matched",
    adjustedLength: "Exact equation selected near target length",
    mathVerified: "LHS = RHS Verified",
    mathInvalid: "Checking equation...",
    schemeLabels: {
      first_and_last: "Example scheme: First & last letter uppercase (e.g. Three+threE=6)",
      first_letter: "Example scheme: First letter uppercase (e.g. Nine=6+3)",
      last_letter: "Example scheme: Last letter uppercase (e.g. 2+2+2=siX)",
      standout_letter: "Example scheme: Single standout letter uppercase (e.g. oNe+2=ThreE)"
    },
    mnemonicIntro: "Every password is a <strong>strictly true mathematical equality (LHS = RHS)</strong> built exclusively with digits, spelled-out numbers, the 4 basic operations (<code>+</code>, <code>-</code>, <code>*</code>/<code>x</code>, <code>/</code>), and <code>=</code>. Capital letters follow varied patterns—choose or invent your own personal capitalization scheme (such as first and last letters, initials, or a standout letter) to remember it effortlessly.",
    numberWords: {
      0: "zero", 1: "one", 2: "two", 3: "three", 4: "four",
      5: "five", 6: "six", 7: "seven", 8: "eight", 9: "nine", 10: "ten",
      11: "eleven", 12: "twelve"
    },
    examples: [
      { expr: "Three+threE=6", scheme: "first_and_last", desc: "First & last letters uppercase (Three / threE = 6)" },
      { expr: "oNe+2=ThreE", scheme: "standout_letter", desc: "Standout & outer letters uppercase (1 + 2 = 3)" },
      { expr: "Nine=6+3", scheme: "first_letter", desc: "Reversed equality with first letter uppercase" },
      { expr: "4/4+1=TwO", scheme: "first_and_last", desc: "Division before addition (1 + 1 = 2)" },
      { expr: "2+2+2=siX", scheme: "last_letter", desc: "Repeated sum with last letter uppercase (siX = 6)" },
      { expr: "4-4=ZerO", scheme: "first_and_last", desc: "Zero subtraction with outer letters uppercase" }
    ],
    help: {
      heading: "Quick Help — EqPass v2.2",
      releaseInfo: "Practical guide · https://mathfest.it/eqpass.html",
      sections: [
        {
          title: "How to Read an Equation Password",
          body: "Each password is a true equation (LHS = RHS). Both sides evaluate to the exact same numeric value using digits, spelled-out number words in your chosen language, +, -, * (or x), /, and =."
        },
        {
          title: "PWA Install, Silent Copy & Temp QR",
          items: [
            "Single-Language Default: Generates equations solely in the selected language by default; enable the optional 2-language toggle whenever you want bilingual mixing.",
            "Install App (PWA): When available in your browser, click Install App to launch EqPass standalone and use it offline.",
            "Copy vs. Silent Copy: Copy shows a confirmation message; Silent Copy copies to clipboard without showing a screen message.",
            "Temp QR (Zero Network): Displays a temporary QR code rendered locally on canvas that automatically expires and clears after 30 seconds.",
            "Generate New / +4 Variants: Click Generate New for a fresh equation or +4 Variants to compare multiple options and pick one with Use."
          ]
        }
      ]
    },
    doc: {
      heading: "EqPass v2.2 Documentation",
      releaseInfo: "Version 2.2 · Official URL: https://mathfest.it/eqpass.html",
      sections: [
        {
          title: "1. What is EqPass (Equation Password PWA)",
          body: "EqPass is a memorable password generator built on true mathematical equalities (LHS = RHS) using only digits, spelled-out number words, the four basic arithmetic operations (+, -, *, /), and the equals sign (=)."
        },
        {
          title: "2. What's New in Version 2.2",
          items: [
            "Single-Language Default: Equations now default to the single selected language (2-language mixing remains available via an optional toggle).",
            "Multilingual Technical & User Markdown Manuals: Complete standalone .md documentation files (README.md + docs/README.en.md, docs/README.it.md, docs/README.es.md, docs/README.fr.md, docs/README.de.md, docs/README.pt.md) detailing expression syntax, Service Worker offline lifecycle, manifest.webmanifest structure, and practical use cases.",
            "AI Agent Indexing (llms.txt): Added a structured llms.txt file in the site root following the llmstxt.org specification."
          ]
        },
        {
          title: "3. Features Retained from Version 2.1 (Detailed Robustness Analysis)",
          items: [
            "Collapsible Robustness Breakdown Panel inside the Strength card with length classification, proportional character-set distribution, raw vs. equation-adjusted entropy, and theoretical brute-force estimates (10^2/s online, 10^10/s GPU, 10^12/s multi-GPU)."
          ]
        },
        {
          title: "4. Features Retained from Versions 1.5–2.0",
          items: [
            "Installable offline-capable PWA (manifest.webmanifest + sw.js with cache cleanup and update banner), local favicon (./favicon.png), social sharing card (./eqpass-og.jpeg), Silent Copy, and zero-network expiring Temp QR (30s)."
          ]
        },
        {
          title: "5. Version History (v1.0 → v2.2)",
          items: [
            "Versions 1.0–1.4: Core LHS = RHS equations, varied uppercase patterns, SEO/AI metadata, optional 2-language mode, Strength Index & Estimated Entropy, Dark/Light theme, and English default.",
            "Version 1.5: Local favicon (./favicon.png), social share card (./eqpass-og.jpeg), Silent Copy, and zero-network expiring Temp QR.",
            "Version 2.0: Installable offline-capable Progressive Web App (manifest.webmanifest + sw.js).",
            "Version 2.1: Collapsible Detailed Robustness Breakdown panel and cached PWA update notification banner.",
            "Version 2.2: Single-language default mode, full multilingual Markdown technical/user documentation (.md), and root llms.txt for AI crawlers."
          ]
        }
      ]
    }
  },
  it: {
    title: "EqPass",
    versionBadge: "v2.2",
    installButton: "Installa App",
    onlineBadge: "Online",
    offlineBadge: "Offline Pronto",
    pwaInstalled: "EqPass è installata come PWA.",
    pwaUpdateReady: "Nuovo aggiornamento EqPass v2.2 in cache. Ricarica per applicarlo.",
    reloadNow: "Ricarica ora",
    helpButton: "Help",
    docButton: "Documentazione",
    themeLabel: "Tema",
    themeDark: "Scuro",
    themeLight: "Chiaro",
    expansion: "(Password ad Equazione PWA)",
    subtitle: "PWA installabile e pronta per l'uso offline con equazioni matematiche memorizzabili nella sola lingua selezionata (con opzione a 2 lingue), indice di robustezza, analisi dettagliata della robustezza, entropia stimata, copia silenziosa e QR temporaneo locale.",
    outputSection: "Password generata",
    copy: "Copia",
    silentCopy: "Copia silenziosa",
    qrButton: "QR temporaneo",
    qrTitle: "QR temporaneo locale (zero rete)",
    qrHint: "Inquadra con la fotocamera dello smartphone per trasferire la password in locale. Scade e si cancella automaticamente.",
    qrRefresh: "Riavvia timer (30s)",
    qrHide: "Nascondi QR",
    qrExpired: "QR scaduto e ripulito in locale.",
    qrTooLong: "La password supera la capacità del QR locale.",
    copied: "Password copiata negli appunti!",
    copyFallback: "Seleziona e copia la password manualmente.",
    regenerate: "Genera Nuova",
    multi: "+4 Varianti",
    use: "Usa",
    clear: "Nascondi",
    lengthLabel: "Lunghezza desiderata (min. 8)",
    bilingualLabel: "Usa 2 lingue nelle equazioni generate (opzionale)",
    secondLangLabel: "Seconda lingua (predefinita: Inglese):",
    highlightLabel: "Evidenzia visivamente maiuscole, numeri e operatori",
    examplesSection: "Esempi guidati (clicca per provare)",
    strengthSection: "Indice di robustezza e entropia stimata",
    strengthPrefix: "Indice",
    estEntropyLabel: "Entropia stimata",
    rawEntropyLabel: "Entropia alfabeto grezza",
    poolLabel: "Insieme caratteri",
    structLabel: "Fattore equazione",
    entropyNote: "Stima prudente: tiene conto della lunghezza, delle classi di caratteri presenti e della struttura ad equazione (LHS = RHS).",
    robSummary: "Analisi dettagliata della robustezza (lunghezza, set, forza bruta)",
    robLenTitle: "1. Scomposizione lunghezza",
    robLenTiers: { short: "Breve (<10)", good: "Buona (10–13)", solid: "Solida (14–17)", long: "Molto lunga (18+)" },
    robSetsTitle: "2. Scomposizione set di caratteri",
    robAlphabetLabel: "Alfabeto",
    setLower: "Minuscole (a–z)",
    setUpper: "Maiuscole (A–Z)",
    setDigit: "Cifre (0–9)",
    setSpecial: "Simboli (+−*/=)",
    robEntropyTitle: "3. Modello di entropia stimata",
    robKeyspaceUnit: "chiavi",
    robEduNote: "Nota didattica: l'entropia grezza assume caratteri casuali uniformi; il fattore equazione riduce la stima tenendo conto della struttura aritmetica LHS = RHS.",
    robBfTitle: "4. Tempi teorici di forza bruta (media 50% spazio chiavi)",
    bfOnline: "Attacco online limitato (throttled)",
    bfGpu: "Singola GPU consumer (hash veloce)",
    bfCluster: "Cluster multi-GPU dedicato",
    timeUnits: {
      instant: "< 1 millisecondo",
      ms: "ms",
      sec: "sec",
      min: "min",
      hr: "ore",
      day: "giorni",
      yr: "anni",
      cent: "secoli",
      myr: "milioni di anni",
      byr: "miliardi di anni"
    },
    ratings: {
      weak: "Debole",
      fair: "Moderata",
      strong: "Buona",
      verystrong: "Molto forte"
    },
    rulesSection: "Requisiti bancari e verifica",
    ruleLength: "Almeno 8 caratteri",
    ruleUpper: "Almeno 1 maiuscola",
    ruleDigit: "Almeno 1 numero",
    ruleSpecial: "Almeno 1 carattere speciale",
    ruleMath: "Uguaglianza esatta (LHS = RHS)",
    explainSection: "Il tuo schema personale per le maiuscole",
    candidatesSection: "Altre varianti generate",
    aboutSummary: "Informazioni su EqPass v2.2 — Come funzionano le password ad equazione (Guida SEO e AI)",
    footerCredit: "Sviluppato da Irene e Fabrizio",
    footerVersion: "EqPass v2.2",
    seoOverview: {
      heading: "EqPass v2.2 (Password ad Equazione PWA) — Password aritmetiche memorizzabili",
      p1: '<strong>EqPass v2.2</strong> è una Progressive Web App installabile pubblicata su <a href="https://mathfest.it/eqpass.html" style="color: var(--accent);">https://mathfest.it/eqpass.html</a>, operativa anche offline, che genera password memorizzabili e conformi ai requisiti standard formattate come vere uguaglianze matematiche (<strong>LHS = RHS</strong>) nella sola lingua selezionata come impostazione predefinita (con opzione a 2 lingue). Ogni password combina cifre, numeri in lettere, le quattro operazioni aritmetiche (<code>+</code>, <code>-</code>, <code>*</code>/<code>x</code>, <code>/</code>) e il segno di uguale (<code>=</code>), con indice di robustezza, analisi dettagliata, entropia stimata, copia silenziosa e QR temporaneo locale.',
      bullets: [
        "<strong>Monolingua predefinito e documentazione completa (v2.2):</strong> utilizza per impostazione predefinita solo la lingua selezionata (con interruttore opzionale per 2 lingue), introduce manuali completi in Markdown nelle varie lingue (<code>README.md</code>, <code>docs/README.it.md</code>, <code>docs/README.en.md</code>, ecc.) su sintassi delle espressioni, Service Worker offline, struttura del manifest e casi d'uso, oltre a <code>llms.txt</code> nella root del sito.",
        "<strong>Analisi dettagliata della robustezza (v2.1):</strong> pannello richiudibile nella scheda di robustezza con classificazione della lunghezza, barra dei set di caratteri, entropia grezza vs equazione e tempi teorici di forza bruta.",
        "<strong>Progressive Web App (v2.0):</strong> include <code>manifest.webmanifest</code> e <code>sw.js</code> per l'installazione in modalità standalone, il caching offline delle risorse e il rilevamento dello stato di rete.",
        "<strong>QR temporaneo locale, copia silenziosa e condivisione social (v1.5):</strong> genera un QR code locale a zero rete con scadenza automatica, copia silenziosa negli appunti, favicon locale (<code>./favicon.png</code>) e card social (<code>./eqpass-og.jpeg</code>).",
        "<strong>Indice di robustezza e entropia stimata (v1.4):</strong> calcola l’entropia stimata in bit considerando lunghezza, classi di caratteri presenti e struttura dell’equazione, associandola a un indice 0–100.",
        "<strong>Verità matematica rigorosa (LHS = RHS):</strong> ogni equazione viene valutata rispettando la precedenza degli operatori.",
        "<strong>Privacy by Design:</strong> generazione, verifica, caching locale e rendering del QR avvengono nel browser senza invio di dati a server esterni."
      ]
    },
    exactLength: "Lunghezza esatta raggiunta",
    adjustedLength: "Equazione esatta selezionata vicino alla lunghezza",
    mathVerified: "LHS = RHS Verificata",
    mathInvalid: "Verifica equazione...",
    schemeLabels: {
      first_and_last: "Esempio di schema: prima e ultima lettera maiuscole (es. Tre+trE=6)",
      first_letter: "Esempio di schema: prima lettera maiuscola (es. Nove=6+3)",
      last_letter: "Esempio di schema: ultima lettera maiuscola (es. 2+2+2=seI)",
      standout_letter: "Esempio di schema: lettera centrale/esterna maiuscola (es. uNo+2=TrE)"
    },
    mnemonicIntro: "Ogni password è un'<strong>uguaglianza matematica rigorosamente vera (LHS = RHS)</strong> formata solo da cifre, numeri in lettere, le 4 operazioni (<code>+</code>, <code>-</code>, <code>*</code>/<code>x</code>, <code>/</code>) e <code>=</code>. Le maiuscole seguono schemi variati: scegli o inventa una tua regola personale (ad es. prima e ultima lettera di tutte le parole, solo l'iniziale o una lettera chiave) per ricordarla facilmente.",
    numberWords: {
      0: "zero", 1: "uno", 2: "due", 3: "tre", 4: "quattro",
      5: "cinque", 6: "sei", 7: "sette", 8: "otto", 9: "nove", 10: "dieci",
      11: "undici", 12: "dodici"
    },
    examples: [
      { expr: "Tre+trE=6", scheme: "first_and_last", desc: "Prima e ultima lettera maiuscole (Tre / trE = 6)" },
      { expr: "uNo+2=TrE", scheme: "standout_letter", desc: "Lettera centrale ed estremi maiuscoli (1 + 2 = 3)" },
      { expr: "Nove=6+3", scheme: "first_letter", desc: "Equazione speculare con prima lettera maiuscola" },
      { expr: "4/4+1=DuE", scheme: "first_and_last", desc: "Precedenza divisione + somma (1 + 1 = 2)" },
      { expr: "2+2+2=seI", scheme: "last_letter", desc: "Somma ripetuta con ultima lettera maiuscola (seI = 6)" },
      { expr: "4-4=ZerO", scheme: "first_and_last", desc: "Sottrazione a zero con lettere esterne maiuscole" }
    ],
    help: {
      heading: "Guida rapida (Help) — EqPass v2.2",
      releaseInfo: "Uso pratico · https://mathfest.it/eqpass.html",
      sections: [
        {
          title: "Come leggere una password ad equazione",
          body: "Ogni password è un'uguaglianza vera (LHS = RHS): il membro a sinistra dell'uguale e quello a destra hanno lo stesso valore numerico usando cifre, numeri in lettere nella lingua selezionata, +, -, * (o x), / e =."
        },
        {
          title: "Installazione PWA, Copia silenziosa e QR temporaneo",
          items: [
            "Monolingua predefinito: genera equazioni nella sola lingua selezionata; attiva l'opzione a 2 lingue solo se desideri mescolare due lingue.",
            "Installa App (PWA): quando disponibile nel browser, usa Installa App per aprire EqPass in finestra autonoma e usarla anche offline.",
            "Copia e Copia silenziosa: Copia mostra conferma negli appunti; Copia silenziosa copia negli appunti senza mostrare avvisi visivi sullo schermo.",
            "QR temporaneo (zero rete): genera un QR code locale su canvas che scade e si ripulisce automaticamente dopo 30 secondi.",
            "Genera Nuova / +4 Varianti: usa Genera Nuova per una nuova equazione oppure +4 Varianti per confrontare più proposte e sceglierne una con Usa."
          ]
        }
      ]
    },
    doc: {
      heading: "Documentazione EqPass v2.2",
      releaseInfo: "Versione 2.2 · URL ufficiale: https://mathfest.it/eqpass.html",
      sections: [
        {
          title: "1. Cos'è EqPass (Password ad Equazione PWA)",
          body: "EqPass è un generatore di password memorizzabili basato su uguaglianze matematiche vere (LHS = RHS) formate esclusivamente da cifre, numeri in lettere, le quattro operazioni aritmetiche (+, -, *, /) e il segno di uguale (=)."
        },
        {
          title: "2. Novità della versione 2.2",
          items: [
            "Modalità monolingua predefinita: le equazioni vengono generate nella sola lingua selezionata (la modalità a 2 lingue resta attivabile tramite casella opzionale).",
            "Manuali tecnici e d'uso completi in Markdown (.md): guide dettagliate in 6 lingue (README.md + docs/README.en.md, docs/README.it.md, docs/README.es.md, docs/README.fr.md, docs/README.de.md, docs/README.pt.md) con sintassi delle espressioni, ciclo di vita offline del Service Worker, struttura del manifest.webmanifest e casi d'uso.",
            "Indicizzazione per agenti AI (llms.txt): file strutturato llms.txt nella root del sito conforme allo standard llmstxt.org."
          ]
        },
        {
          title: "3. Funzionalità mantenute dalla versione 2.1 (Analisi dettagliata della robustezza)",
          items: [
            "Pannello richiudibile nella scheda di robustezza con classificazione della lunghezza, barra proporzionale dei set di caratteri, entropia grezza vs stimata e tempi teorici di forza bruta (attacco online 10^2/s, singola GPU 10^10/s, cluster multi-GPU 10^12/s)."
          ]
        },
        {
          title: "4. Funzionalità mantenute dalle versioni 1.5–2.0",
          items: [
            "PWA installabile e offline-ready (manifest.webmanifest + sw.js con pulizia cache e banner aggiornamento), favicon locale (./favicon.png), card social (./eqpass-og.jpeg), Copia silenziosa e QR temporaneo locale a zero rete con scadenza a 30s."
          ]
        },
        {
          title: "5. Cronologia versioni (v1.0 → v2.2)",
          items: [
            "Versioni 1.0–1.4: uguaglianze LHS = RHS, schemi maiuscole, metadati SEO/AI, opzione a 2 lingue, Indice di robustezza ed Entropia stimata, tema Scuro/Chiaro e inglese predefinito.",
            "Versione 1.5: favicon locale (./favicon.png), card social (./eqpass-og.jpeg), Copia silenziosa e QR temporaneo locale a zero rete.",
            "Versione 2.0: conversione a Progressive Web App installabile e offline-ready (manifest.webmanifest + sw.js).",
            "Versione 2.1: pannello richiudibile di analisi dettagliata della robustezza e banner di notifica aggiornamento PWA.",
            "Versione 2.2: modalità predefinita a una sola lingua, documentazione tecnica e d'uso completa in Markdown (.md) multilingua e file llms.txt nella root."
          ]
        }
      ]
    }
  },
  es: {
    title: "EqPass",
    versionBadge: "v2.2",
    installButton: "Instalar App",
    onlineBadge: "Online",
    offlineBadge: "Offline Listo",
    pwaInstalled: "EqPass está instalada como PWA.",
    pwaUpdateReady: "Nueva actualización de EqPass v2.2 en caché. Recarga para aplicarla.",
    reloadNow: "Recargar ahora",
    helpButton: "Help",
    docButton: "Documentación",
    themeLabel: "Tema",
    themeDark: "Oscuro",
    themeLight: "Claro",
    expansion: "(Contraseña de Ecuación PWA)",
    subtitle: "PWA instalable y lista sin conexión con ecuaciones matemáticas memorables en el idioma seleccionado (con opción de 2 idiomas), índice de robustez, desglose detallado de robustez, entropía estimada, copia silenciosa y QR temporal local.",
    outputSection: "Contraseña generada",
    copy: "Copiar",
    silentCopy: "Copia silenciosa",
    qrButton: "QR temporal",
    qrTitle: "QR temporal local (cero red)",
    qrHint: "Escanea con la cámara del teléfono para transferir la contraseña localmente. Caduca y se limpia automáticamente.",
    qrRefresh: "Reiniciar (30s)",
    qrHide: "Ocultar QR",
    qrExpired: "QR caducado y limpiado localmente.",
    qrTooLong: "La contraseña supera la capacidad del QR local.",
    copied: "¡Contraseña copiada al portapapeles!",
    copyFallback: "Selecciona y copia la contraseña manualmente.",
    regenerate: "Generar Nueva",
    multi: "+4 Variantes",
    use: "Usar",
    clear: "Ocultar",
    lengthLabel: "Longitud deseada (mín. 8)",
    bilingualLabel: "Usar 2 idiomas en las ecuaciones generadas (opcional)",
    secondLangLabel: "Segundo idioma (predeterminado: Inglés):",
    highlightLabel: "Resaltar mayúsculas, dígitos y operadores",
    examplesSection: "Ejemplos guiados (haz clic para probar)",
    strengthSection: "Índice de robustez y entropía estimada",
    strengthPrefix: "Índice",
    estEntropyLabel: "Entropía estimada",
    rawEntropyLabel: "Entropía bruta del alfabeto",
    poolLabel: "Conjunto de caracteres",
    structLabel: "Factor de ecuación",
    entropyNote: "Estimación prudente: considera longitud, clases de caracteres presentes y estructura de ecuación (LHS = RHS).",
    robSummary: "Desglose detallado de robustez (longitud, conjuntos, fuerza bruta)",
    robLenTitle: "1. Desglose de longitud",
    robLenTiers: { short: "Corta (<10)", good: "Buena (10–13)", solid: "Sólida (14–17)", long: "Larga (18+)" },
    robSetsTitle: "2. Conjuntos de caracteres",
    robAlphabetLabel: "Alfabeto",
    setLower: "Minúsculas (a–z)",
    setUpper: "Mayúsculas (A–Z)",
    setDigit: "Dígitos (0–9)",
    setSpecial: "Símbolos (+−*/=)",
    robEntropyTitle: "3. Modelo de entropía estimada",
    robKeyspaceUnit: "claves",
    robEduNote: "Nota formativa: la entropía bruta asume caracteres aleatorios uniformes; el factor de ecuación descuenta la previsibilidad estructural de LHS = RHS.",
    robBfTitle: "4. Tiempos teóricos de fuerza bruta (promedio 50%)",
    bfOnline: "Ataque online limitado",
    bfGpu: "GPU individual (hash rápido)",
    bfCluster: "Clúster multi-GPU",
    timeUnits: {
      instant: "< 1 milisegundo",
      ms: "ms",
      sec: "seg",
      min: "min",
      hr: "horas",
      day: "días",
      yr: "años",
      cent: "siglos",
      myr: "millones de años",
      byr: "mil millones de años"
    },
    ratings: {
      weak: "Débil",
      fair: "Moderada",
      strong: "Fuerte",
      verystrong: "Muy fuerte"
    },
    rulesSection: "Requisitos bancarios y verificación",
    ruleLength: "Al menos 8 caracteres",
    ruleUpper: "Al menos 1 mayúscula",
    ruleDigit: "Al menos 1 dígito",
    ruleSpecial: "Al menos 1 carácter especial",
    ruleMath: "Igualdad exacta (LHS = RHS)",
    explainSection: "Tu esquema personal de mayúsculas",
    candidatesSection: "Otras variantes generadas",
    aboutSummary: "Acerca de EqPass v2.2 — Cómo funcionan las contraseñas de ecuación (Guía SEO e IA)",
    footerCredit: "Desarrollado por Irene y Fabrizio",
    footerVersion: "EqPass v2.2",
    seoOverview: {
      heading: "EqPass v2.2 (Contraseña de Ecuación PWA) — Contraseñas aritméticas memorables",
      p1: '<strong>EqPass v2.2</strong> es una Progressive Web App instalable publicada en <a href="https://mathfest.it/eqpass.html" style="color: var(--accent);">https://mathfest.it/eqpass.html</a> con soporte sin conexión que genera contraseñas memorables como igualdades matemáticas reales (<strong>LHS = RHS</strong>) en un solo idioma por defecto (con opción de 2 idiomas), índice de robustez, entropía estimada, copia silenciosa y QR temporal local.',
      bullets: [
        "<strong>Un solo idioma por defecto y documentación Markdown completa (v2.2):</strong> utiliza únicamente el idioma seleccionado por defecto (con interruptor opcional para 2 idiomas), añade manuales completos en Markdown (<code>README.md</code>, <code>docs/README.es.md</code>, etc.) y <code>llms.txt</code> en la raíz.",
        "<strong>Análisis detallado de robustez (v2.1):</strong> panel desplegable con clasificación de longitud, distribución de conjuntos de caracteres, entropía bruta vs. ecuación y tiempos teóricos de fuerza bruta.",
        "<strong>Progressive Web App (v2.0):</strong> incluye <code>manifest.webmanifest</code> y <code>sw.js</code> para instalación independiente, caché offline y estado de red.",
        "<strong>QR temporal local, copia silenciosa y social (v1.5):</strong> QR local sin red con caducidad automática, copia silenciosa, icono local (<code>./favicon.png</code>) y tarjeta social (<code>./eqpass-og.jpeg</code>).",
        "<strong>Índice de robustez y entropía estimada (v1.4):</strong> calcula la entropía estimada en bits y el índice 0–100.",
        "<strong>Igualdad matemática estricta (LHS = RHS):</strong> evaluación con precedencia estándar de operadores.",
        "<strong>Privacidad desde el diseño:</strong> ejecución local en el navegador sin enviar datos a servidores."
      ]
    },
    exactLength: "Longitud exacta alcanzada",
    adjustedLength: "Ecuación exacta seleccionada cerca de la longitud",
    mathVerified: "LHS = RHS Verificada",
    mathInvalid: "Verificando ecuación...",
    schemeLabels: {
      first_and_last: "Esquema de ejemplo: primera y última letra mayúsculas (ej. Tres+treS=6)",
      first_letter: "Esquema de ejemplo: primera letra mayúscula (ej. Nueve=6+3)",
      last_letter: "Esquema de ejemplo: última letra mayúscula (ej. 2+2+2=seiS)",
      standout_letter: "Esquema de ejemplo: letra destacada mayúscula (ej. uNo+2=TreS)"
    },
    mnemonicIntro: "Cada contraseña es una <strong>igualdad matemática estrictamente verdadera (LHS = RHS)</strong> formada solo por dígitos, números en letras, las 4 operaciones (<code>+</code>, <code>-</code>, <code>*</code>/<code>x</code>, <code>/</code>) y <code>=</code>. Las mayúsculas siguen patrones variados: elige o inventa tu propio esquema personal para recordarla fácilmente.",
    numberWords: {
      0: "cero", 1: "uno", 2: "dos", 3: "tres", 4: "cuatro",
      5: "cinco", 6: "seis", 7: "siete", 8: "ocho", 9: "nueve", 10: "diez",
      11: "once", 12: "doce"
    },
    examples: [
      { expr: "Tres+treS=6", scheme: "first_and_last", desc: "Primera y última letra mayúsculas (Tres / treS = 6)" },
      { expr: "uNo+2=TreS", scheme: "standout_letter", desc: "Letra central y extremos mayúsculos (1 + 2 = 3)" },
      { expr: "Nueve=6+3", scheme: "first_letter", desc: "Ecuación inversa con primera letra mayúscula" },
      { expr: "4/4+1=DoS", scheme: "first_and_last", desc: "División antes de suma (1 + 1 = 2)" },
      { expr: "2+2+2=seiS", scheme: "last_letter", desc: "Suma repetida con última letra mayúscula (seiS = 6)" },
      { expr: "4-4=ZerO", scheme: "first_and_last", desc: "Resta a cero con letras exteriores mayúsculas" }
    ],
    help: {
      heading: "Ayuda rápida (Help) — EqPass v2.2",
      releaseInfo: "Uso práctico · https://mathfest.it/eqpass.html",
      sections: [
        {
          title: "Cómo leer una contraseña de ecuación",
          body: "Cada contraseña es una igualdad verdadera (LHS = RHS): ambos lados tienen el mismo valor numérico usando dígitos, números en letras en el idioma seleccionado, +, -, * (o x), / y =."
        },
        {
          title: "Instalación PWA, Copia silenciosa y QR temporal",
          items: [
            "Un solo idioma por defecto: genera ecuaciones únicamente en el idioma seleccionado; activa la casilla opcional si deseas combinar 2 idiomas.",
            "Instalar App (PWA): instala EqPass en modo independiente para usarla incluso sin conexión.",
            "Copiar y Copia silenciosa: Copiar muestra aviso; Copia silenciosa copia sin mensaje en pantalla.",
            "QR temporal (cero red): QR local en canvas que caduca y se limpia tras 30 segundos.",
            "Generar Nueva / +4 Variantes: genera una ecuación nueva o muestra 4 variantes para elegir una con Usar."
          ]
        }
      ]
    },
    doc: {
      heading: "Documentación EqPass v2.2",
      releaseInfo: "Versión 2.2 · URL oficial: https://mathfest.it/eqpass.html",
      sections: [
        {
          title: "1. Qué es EqPass (Contraseña de Ecuación PWA)",
          body: "EqPass es un generador de contraseñas memorables basado en igualdades matemáticas reales (LHS = RHS) con dígitos, números en letras, las cuatro operaciones aritméticas (+, -, *, /) y el signo igual (=)."
        },
        {
          title: "2. Novedades de la versión 2.2",
          items: [
            "Un solo idioma por defecto: las ecuaciones se generan en el idioma seleccionado (la mezcla de 2 idiomas sigue disponible como opción).",
            "Manuales técnicos y de uso en Markdown (.md): documentación completa en 6 idiomas sobre sintaxis de expresiones, Service Worker offline, manifest.webmanifest y casos de uso.",
            "Indexación para agentes IA (llms.txt): archivo estructurado llms.txt en la raíz del sitio."
          ]
        },
        {
          title: "3. Funciones conservadas de la versión 2.1",
          items: [
            "Panel desplegable de análisis detallado de robustez con longitud, conjuntos de caracteres, fórmula de entropía y tiempos teóricos de fuerza bruta."
          ]
        },
        {
          title: "4. Funciones conservadas de las versiones 1.5–2.0",
          items: [
            "PWA instalable y lista sin conexión (manifest.webmanifest + sw.js), favicon local (./favicon.png), tarjeta social (./eqpass-og.jpeg), Copia silenciosa y QR temporal local a cero red (30s)."
          ]
        },
        {
          title: "5. Historial de versiones (v1.0 → v2.2)",
          items: [
            "Versiones 1.0–1.4: igualdades LHS = RHS, esquemas de mayúsculas, SEO/AI, opción a 2 idiomas, robustez y entropía, tema e inglés predeterminado.",
            "Versión 1.5: ./favicon.png, ./eqpass-og.jpeg, Copia silenciosa y QR temporal local sin red.",
            "Versión 2.0: conversión a PWA instalable y lista sin conexión.",
            "Versión 2.1: panel desplegable de análisis detallado de robustez y banner de actualización PWA.",
            "Versión 2.2: modo monolingua por defecto, manuales técnicos/uso en Markdown (.md) multilingües y archivo llms.txt en la raíz."
          ]
        }
      ]
    }
  },
  fr: {
    title: "EqPass",
    versionBadge: "v2.2",
    installButton: "Installer l'App",
    onlineBadge: "En ligne",
    offlineBadge: "Hors ligne prêt",
    pwaInstalled: "EqPass est installée en tant que PWA.",
    pwaUpdateReady: "Nouvelle mise à jour EqPass v2.2 en cache. Rechargez pour appliquer.",
    reloadNow: "Recharger maintenant",
    helpButton: "Help",
    docButton: "Documentation",
    themeLabel: "Thème",
    themeDark: "Sombre",
    themeLight: "Clair",
    expansion: "(Mot de Passe Équation PWA)",
    subtitle: "PWA installable et prête hors ligne pour équations mathématiques mémorisables dans la langue sélectionnée (avec option 2 langues), indice de robustesse, analyse détaillée de robustesse, entropie estimée, copie silencieuse et QR temporaire local.",
    outputSection: "Mot de passe généré",
    copy: "Copier",
    silentCopy: "Copie silencieuse",
    qrButton: "QR temporaire",
    qrTitle: "QR temporaire local (zéro réseau)",
    qrHint: "Scannez avec votre téléphone pour transférer le mot de passe localement. Expiration et effacement automatiques.",
    qrRefresh: "Réinitialiser (30s)",
    qrHide: "Masquer QR",
    qrExpired: "QR expiré et effacé localement.",
    qrTooLong: "Le mot de passe dépasse la capacité du QR local.",
    copied: "Mot de passe copié dans le presse-papiers !",
    copyFallback: "Sélectionnez et copiez le mot de passe manuellement.",
    regenerate: "Générer",
    multi: "+4 Variantes",
    use: "Utiliser",
    clear: "Masquer",
    lengthLabel: "Longueur souhaitée (min. 8)",
    bilingualLabel: "Utiliser 2 langues dans les équations générées (optionnel)",
    secondLangLabel: "Deuxième langue (par défaut : Anglais) :",
    highlightLabel: "Surligner majuscules, chiffres et opérateurs",
    examplesSection: "Exemples guidés (cliquez pour tester)",
    strengthSection: "Indice de robustesse et entropie estimée",
    strengthPrefix: "Indice",
    estEntropyLabel: "Entropie estimée",
    rawEntropyLabel: "Entropie brute de l'alphabet",
    poolLabel: "Jeu de caractères",
    structLabel: "Facteur d'équation",
    entropyNote: "Estimation prudente : tient compte de la longueur, des classes de caractères présentes et de la structure d'équation (LHS = RHS).",
    robSummary: "Analyse détaillée de robustesse (longueur, jeux, force brute)",
    robLenTitle: "1. Décomposition de la longueur",
    robLenTiers: { short: "Courte (<10)", good: "Bonne (10–13)", solid: "Solide (14–17)", long: "Longue (18+)" },
    robSetsTitle: "2. Jeux de caractères",
    robAlphabetLabel: "Alphabet",
    setLower: "Minuscules (a–z)",
    setUpper: "Majuscules (A–Z)",
    setDigit: "Chiffres (0–9)",
    setSpecial: "Symboles (+−*/=)",
    robEntropyTitle: "3. Modèle d'entropie estimée",
    robKeyspaceUnit: "clés",
    robEduNote: "Note pédagogique : l'entropie brute suppose des caractères aléatoires uniformes ; le facteur d'équation intègre la structure arithmétique LHS = RHS.",
    robBfTitle: "4. Temps théoriques de force brute (moy. 50%)",
    bfOnline: "Attaque en ligne limitée",
    bfGpu: "GPU grand public (hash rapide)",
    bfCluster: "Cluster multi-GPU",
    timeUnits: {
      instant: "< 1 milliseconde",
      ms: "ms",
      sec: "sec",
      min: "min",
      hr: "heures",
      day: "jours",
      yr: "ans",
      cent: "siècles",
      myr: "millions d'années",
      byr: "milliards d'années"
    },
    ratings: {
      weak: "Faible",
      fair: "Modérée",
      strong: "Forte",
      verystrong: "Très forte"
    },
    rulesSection: "Règles bancaires et vérification",
    ruleLength: "Au moins 8 caractères",
    ruleUpper: "Au moins 1 majuscule",
    ruleDigit: "Au moins 1 chiffre",
    ruleSpecial: "Au moins 1 caractère spécial",
    ruleMath: "Égalité exacte (LHS = RHS)",
    explainSection: "Votre schéma personnel de majuscules",
    candidatesSection: "Autres variantes générées",
    aboutSummary: "À propos d'EqPass v2.2 — Fonctionnement des mots de passe équation (Guide SEO & IA)",
    footerCredit: "Développé par Irene et Fabrizio",
    footerVersion: "EqPass v2.2",
    seoOverview: {
      heading: "EqPass v2.2 (Mot de Passe Équation PWA) — Mots de passe arithmétiques mémorisables",
      p1: '<strong>EqPass v2.2</strong> est une Progressive Web App installable publiée sur <a href="https://mathfest.it/eqpass.html" style="color: var(--accent);">https://mathfest.it/eqpass.html</a> fonctionnant hors ligne pour générer des mots de passe mémorisables sous forme d’égalités mathématiques (<strong>LHS = RHS</strong>) dans une seule langue par défaut (avec option 2 langues), indice de robustesse, entropie estimée, copie silencieuse et QR temporaire local.',
      bullets: [
        "<strong>Une seule langue par défaut et documentation Markdown complète (v2.2) :</strong> utilise uniquement la langue sélectionnée par défaut (option 2 langues facultative), ajoute des manuels complets en Markdown (<code>README.md</code>, <code>docs/README.fr.md</code>, etc.) et <code>llms.txt</code> à la racine.",
        "<strong>Analyse détaillée de robustesse (v2.1) :</strong> panneau repliable avec classification de la longueur, répartition des jeux de caractères, entropie brute vs équation et temps théoriques de force brute.",
        "<strong>Progressive Web App (v2.0) :</strong> intègre <code>manifest.webmanifest</code> et <code>sw.js</code> pour l'installation autonome et le cache hors ligne.",
        "<strong>QR temporaire local, copie silencieuse et partage social (v1.5) :</strong> QR local zéro réseau à expiration automatique, copie silencieuse, icône locale (<code>./favicon.png</code>) et carte sociale (<code>./eqpass-og.jpeg</code>).",
        "<strong>Indice de robustesse et entropie estimée (v1.4) :</strong> entropie estimée en bits et score 0–100.",
        "<strong>Égalité mathématique stricte (LHS = RHS) :</strong> priorité opératoire respectée.",
        "<strong>Confidentialité native :</strong> exécution locale dans le navigateur sans envoi de données."
      ]
    },
    exactLength: "Longueur cible exacte atteinte",
    adjustedLength: "Équation exacte sélectionnée près de la longueur",
    mathVerified: "LHS = RHS Vérifiée",
    mathInvalid: "Vérification de l'équation...",
    schemeLabels: {
      first_and_last: "Exemple de schéma : première et dernière lettres majuscules (ex. Trois+troiS=6)",
      first_letter: "Exemple de schéma : première lettre majuscule (ex. Neuf=6+3)",
      last_letter: "Exemple de schéma : dernière lettre majuscule (ex. 2+2+2=siX)",
      standout_letter: "Exemple de schéma : lettre clé majuscule (ex. uN+2=TroiS)"
    },
    mnemonicIntro: "Chaque mot de passe est une <strong>égalité mathématique strictement vraie (LHS = RHS)</strong> composée uniquement de chiffres, de nombres en lettres, des 4 opérations (<code>+</code>, <code>-</code>, <code>*</code>/<code>x</code>, <code>/</code>) et de <code>=</code>.",
    numberWords: {
      0: "zero", 1: "un", 2: "deux", 3: "trois", 4: "quatre",
      5: "cinq", 6: "six", 7: "sept", 8: "huit", 9: "neuf", 10: "dix",
      11: "onze", 12: "douze"
    },
    examples: [
      { expr: "Trois+troiS=6", scheme: "first_and_last", desc: "Première et dernière lettres majuscules (Trois / troiS = 6)" },
      { expr: "uN+2=TroiS", scheme: "standout_letter", desc: "Extrémités en majuscule (1 + 2 = 3)" },
      { expr: "Neuf=6+3", scheme: "first_letter", desc: "Équation inversée avec première lettre majuscule" },
      { expr: "4/4+1=DeuX", scheme: "first_and_last", desc: "Division avant addition (1 + 1 = 2)" },
      { expr: "2+2+2=siX", scheme: "last_letter", desc: "Somme répétée avec dernière lettre majuscule (siX = 6)" },
      { expr: "4-4=ZerO", scheme: "first_and_last", desc: "Soustraction à zéro avec lettres externes majuscules" }
    ],
    help: {
      heading: "Aide rapide (Help) — EqPass v2.2",
      releaseInfo: "Utilisation pratique · https://mathfest.it/eqpass.html",
      sections: [
        {
          title: "Lire un mot de passe équation",
          body: "Chaque mot de passe est une égalité vraie (LHS = RHS) : les deux membres ont la même valeur numérique avec chiffres, nombres en lettres dans la langue choisie, +, -, * (ou x), / et =."
        },
        {
          title: "Installation PWA, Copie silencieuse et QR temporaire",
          items: [
            "Mode monolingue par défaut : génère des équations dans la seule langue active ; cochez l'option 2 langues uniquement si souhaité.",
            "Installer l'App (PWA) : installe EqPass en mode autonome pour l'utiliser hors ligne.",
            "Copier et Copie silencieuse : Copier affiche une confirmation ; Copie silencieuse copie sans message à l'écran.",
            "QR temporaire (zéro réseau) : QR local sur canvas expirant après 30 secondes.",
            "Générer / +4 Variantes : crée une équation ou affiche 4 variantes à choisir avec Utiliser."
          ]
        }
      ]
    },
    doc: {
      heading: "Documentation EqPass v2.2",
      releaseInfo: "Version 2.2 · URL officielle : https://mathfest.it/eqpass.html",
      sections: [
        {
          title: "1. Qu'est-ce qu'EqPass (Mot de Passe Équation PWA)",
          body: "EqPass est un générateur de mots de passe mémorisables fondé sur de vraies égalités mathématiques (LHS = RHS) utilisant uniquement des chiffres, des nombres en lettres, les quatre opérations (+, -, *, /) et le signe égal (=)."
        },
        {
          title: "2. Nouveautés de la version 2.2",
          items: [
            "Une seule langue par défaut : les équations utilisent uniquement la langue sélectionnée (le mode 2 langues reste disponible en option).",
            "Manuels techniques et d'utilisation complets en Markdown (.md) dans les 6 langues : syntaxe des expressions, fonctionnement hors ligne du Service Worker, structure du manifest.webmanifest et cas d'usage.",
            "Indexation pour agents IA (llms.txt) : fichier structuré llms.txt à la racine du site."
          ]
        },
        {
          title: "3. Fonctions conservées de la version 2.1",
          items: [
            "Panneau repliable d'analyse détaillée de robustesse avec longueur, jeux de caractères, modèle d'entropie et temps théoriques de force brute."
          ]
        },
        {
          title: "4. Fonctions conservées des versions 1.5–2.0",
          items: [
            "PWA installable et utilisable hors ligne (manifest.webmanifest + sw.js), favicon locale (./favicon.png), carte sociale (./eqpass-og.jpeg), Copie silencieuse et QR temporaire local zéro réseau (30s)."
          ]
        },
        {
          title: "5. Historique des versions (v1.0 → v2.2)",
          items: [
            "Versions 1.0–1.4 : égalités LHS = RHS, majuscules, SEO/AI, option 2 langues, robustesse/entropie, thème et anglais par défaut.",
            "Version 1.5 : ./favicon.png, ./eqpass-og.jpeg, Copie silencieuse et QR temporaire local zéro réseau.",
            "Version 2.0 : passage en PWA installable et utilisable hors ligne.",
            "Version 2.1 : panneau repliable d'analyse détaillée de robustesse et bannière de mise à jour PWA.",
            "Version 2.2 : mode monolingue par défaut, manuels techniques/utilisation Markdown (.md) multilingues et fichier llms.txt à la racine."
          ]
        }
      ]
    }
  },
  de: {
    title: "EqPass",
    versionBadge: "v2.2",
    installButton: "App installieren",
    onlineBadge: "Online",
    offlineBadge: "Offline bereit",
    pwaInstalled: "EqPass ist als PWA installiert.",
    pwaUpdateReady: "Neues EqPass v2.2 Update im Cache. Zum Anwenden neu laden.",
    reloadNow: "Jetzt neu laden",
    helpButton: "Help",
    docButton: "Dokumentation",
    themeLabel: "Theme",
    themeDark: "Dunkel",
    themeLight: "Hell",
    expansion: "(Gleichungs-Passwort PWA)",
    subtitle: "Installierbare Offline-PWA für einprägsame Mathe-Gleichungen in der gewählten Sprache (mit optionalem 2-Sprachen-Modus), Stärke-Index, detaillierter Robustheitsanalyse, geschätzter Entropie, leiser Kopie und lokalem Zeit-QR.",
    outputSection: "Generiertes Passwort",
    copy: "Kopieren",
    silentCopy: "Leise Kopie",
    qrButton: "Zeit-QR",
    qrTitle: "Lokaler Zeit-QR (kein Netzwerk)",
    qrHint: "Mit der Smartphone-Kamera lokal scannen. Läuft automatisch ab und wird vom Bildschirm gelöscht.",
    qrRefresh: "Timer neu (30s)",
    qrHide: "QR ausblenden",
    qrExpired: "QR abgelaufen und lokal gelöscht.",
    qrTooLong: "Passwort überschreitet die Kapazität des lokalen QR.",
    copied: "Passwort in die Zwischenablage kopiert!",
    copyFallback: "Bitte Passwort manuell markieren und kopieren.",
    regenerate: "Neu erzeugen",
    multi: "+4 Varianten",
    use: "Nutzen",
    clear: "Ausblenden",
    lengthLabel: "Ziellänge (min. 8)",
    bilingualLabel: "2 Sprachen in generierten Gleichungen verwenden (optional)",
    secondLangLabel: "Zweite Sprache (Standard: Englisch):",
    highlightLabel: "Großbuchstaben, Ziffern & Operatoren hervorheben",
    examplesSection: "Geführte Beispiele (zum Testen klicken)",
    strengthSection: "Stärke-Index & geschätzte Entropie",
    strengthPrefix: "Index",
    estEntropyLabel: "Geschätzte Entropie",
    rawEntropyLabel: "Roh-Alphabet-Entropie",
    poolLabel: "Zeichenvorrat",
    structLabel: "Gleichungsfaktor",
    entropyNote: "Konservative Schätzung: berücksichtigt Länge, vorhandene Zeichenklassen und LHS = RHS-Gleichungsstruktur.",
    robSummary: "Detaillierte Robustheitsanalyse (Länge, Zeichensätze, Brute-Force)",
    robLenTitle: "1. Längenaufschlüsselung",
    robLenTiers: { short: "Kurz (<10)", good: "Gut (10–13)", solid: "Solide (14–17)", long: "Lang (18+)" },
    robSetsTitle: "2. Zeichensätze",
    robAlphabetLabel: "Alphabet",
    setLower: "Kleinbuchstaben (a–z)",
    setUpper: "Großbuchstaben (A–Z)",
    setDigit: "Ziffern (0–9)",
    setSpecial: "Symbole (+−*/=)",
    robEntropyTitle: "3. Geschätztes Entropie-Modell",
    robKeyspaceUnit: "Schlüssel",
    robEduNote: "Lernhinweis: Die Roh-Entropie setzt gleichverteilte Zufallszeichen voraus; der Gleichungsfaktor berücksichtigt die LHS = RHS-Struktur.",
    robBfTitle: "4. Theoretische Brute-Force-Zeit (Ø 50% Schlüsselraum)",
    bfOnline: "Gedrosselter Online-Angriff",
    bfGpu: "Einzelne Consumer-GPU (schneller Hash)",
    bfCluster: "Multi-GPU-Cluster",
    timeUnits: {
      instant: "< 1 Millisekunde",
      ms: "ms",
      sec: "Sek.",
      min: "Min.",
      hr: "Stunden",
      day: "Tage",
      yr: "Jahre",
      cent: "Jahrhunderte",
      myr: "Millionen Jahre",
      byr: "Milliarden Jahre"
    },
    ratings: {
      weak: "Schwach",
      fair: "Mittel",
      strong: "Stark",
      verystrong: "Sehr stark"
    },
    rulesSection: "Bankenregeln & Prüfung",
    ruleLength: "Mindestens 8 Zeichen",
    ruleUpper: "Mindestens 1 Großbuchstabe",
    ruleDigit: "Mindestens 1 Ziffer",
    ruleSpecial: "Mindestens 1 Sonderzeichen",
    ruleMath: "Exakte Gleichheit (LHS = RHS)",
    explainSection: "Dein persönliches Großbuchstaben-Schema",
    candidatesSection: "Weitere generierte Varianten",
    aboutSummary: "Über EqPass v2.2 — So funktionieren Gleichungs-Passwörter (SEO- & KI-Leitfaden)",
    footerCredit: "Entwickelt von Irene und Fabrizio",
    footerVersion: "EqPass v2.2",
    seoOverview: {
      heading: "EqPass v2.2 (Gleichungs-Passwort PWA) — Einprägsame arithmetische Passwörter",
      p1: '<strong>EqPass v2.2</strong> ist eine installierbare Progressive Web App unter <a href="https://mathfest.it/eqpass.html" style="color: var(--accent);">https://mathfest.it/eqpass.html</a> mit Offline-Unterstützung für einprägsame Gleichungs-Passwörter (<strong>LHS = RHS</strong>) standardmäßig in einer Sprache (optional 2 Sprachen), Stärke-Index, geschätzter Entropie, leiser Kopie und lokalem Zeit-QR.',
      bullets: [
        "<strong>Einsprachiger Standard & vollständige Markdown-Dokumentation (v2.2):</strong> verwendet standardmäßig nur die ausgewählte Sprache (2-Sprachen-Modus optional), ergänzt mehrsprachige Markdown-Handbücher (<code>README.md</code>, <code>docs/README.de.md</code> usw.) und <code>llms.txt</code> im Stammverzeichnis.",
        "<strong>Detaillierte Robustheitsanalyse (v2.1):</strong> Ausklappbares Panel mit Längenbewertung, Zeichensatzverteilung, Roh- vs. Gleichungsentropie und theoretischen Brute-Force-Zeiten.",
        "<strong>Progressive Web App (v2.0):</strong> Mit <code>manifest.webmanifest</code> und <code>sw.js</code> für eigenständige Installation, Offline-Cache und Netzwerkstatus.",
        "<strong>Lokaler Zeit-QR, leise Kopie & Social Card (v1.5):</strong> Lokaler QR ohne Netzwerk mit Ablauf, leiser Kopie, lokalem Favicon (<code>./favicon.png</code>) und Social Bild (<code>./eqpass-og.jpeg</code>).",
        "<strong>Stärke-Index & geschätzte Entropie (v1.4):</strong> Entropie in Bit und Index 0–100.",
        "<strong>Strenge Gleichheit (LHS = RHS):</strong> Operatorrangfolge wird geprüft.",
        "<strong>Privacy by Design:</strong> Rein lokale Ausführung im Browser."
      ]
    },
    exactLength: "Exakte Ziellänge erreicht",
    adjustedLength: "Exakte Gleichung nahe der Ziellänge gewählt",
    mathVerified: "LHS = RHS Verifiziert",
    mathInvalid: "Gleichung wird geprüft...",
    schemeLabels: {
      first_and_last: "Beispielschema: erster & letzter Buchstabe groß (z. B. Drei+dreI=6)",
      first_letter: "Beispielschema: erster Buchstabe groß (z. B. Neun=6+3)",
      last_letter: "Beispielschema: letzter Buchstabe groß (z. B. 2+2+2=sechS)",
      standout_letter: "Beispielschema: markanter Buchstabe groß (z. B. einS+2=DreI)"
    },
    mnemonicIntro: "Jedes Passwort ist eine <strong>exakt wahre mathematische Gleichung (LHS = RHS)</strong> nur aus Ziffern, Zahlwörtern, den 4 Grundrechenarten (<code>+</code>, <code>-</code>, <code>*</code>/<code>x</code>, <code>/</code>) und <code>=</code>.",
    numberWords: {
      0: "null", 1: "eins", 2: "zwei", 3: "drei", 4: "vier",
      5: "fuenf", 6: "sechs", 7: "sieben", 8: "acht", 9: "neun", 10: "zehn",
      11: "elf", 12: "zwoelf"
    },
    examples: [
      { expr: "Drei+dreI=6", scheme: "first_and_last", desc: "Erster & letzter Buchstabe groß (Drei / dreI = 6)" },
      { expr: "einS+2=DreI", scheme: "standout_letter", desc: "Außenbuchstaben groß (1 + 2 = 3)" },
      { expr: "Neun=6+3", scheme: "first_letter", desc: "Umgekehrte Gleichung mit großem Anfangsbuchstaben" },
      { expr: "4/4+1=ZweI", scheme: "first_and_last", desc: "Division vor Addition (1 + 1 = 2)" },
      { expr: "2+2+2=sechS", scheme: "last_letter", desc: "Wiederholte Summe mit letztem Buchstaben groß (sechS = 6)" },
      { expr: "4-4=NulL", scheme: "first_and_last", desc: "Subtraktion zu Null mit äußeren Großbuchstaben" }
    ],
    help: {
      heading: "Schnellhilfe (Help) — EqPass v2.2",
      releaseInfo: "Praxishilfe · https://mathfest.it/eqpass.html",
      sections: [
        {
          title: "Gleichungs-Passwörter lesen",
          body: "Jedes Passwort ist eine wahre Gleichung (LHS = RHS): beide Seiten ergeben denselben Wert mit Ziffern, Zahlwörtern in der gewählten Sprache, +, -, * (oder x), / und =."
        },
        {
          title: "PWA-Installation, Leise Kopie & Zeit-QR",
          items: [
            "Einsprachiger Standard: Erzeugt Gleichungen nur in der aktiven Sprache; aktivieren Sie die 2-Sprachen-Option bei Bedarf.",
            "App installieren (PWA): Installiert EqPass für eigenständige Nutzung und Offline-Betrieb.",
            "Kopieren & Leise Kopie: Kopieren zeigt eine Bestätigung; Leise Kopie kopiert ohne Bildschirmmeldung.",
            "Zeit-QR (kein Netzwerk): Lokaler Canvas-QR-Code mit automatischem Ablauf nach 30 Sekunden.",
            "Neu erzeugen / +4 Varianten: Erzeugt eine Gleichung oder zeigt 4 Varianten zur Auswahl mit Nutzen."
          ]
        }
      ]
    },
    doc: {
      heading: "EqPass v2.2 Dokumentation",
      releaseInfo: "Version 2.2 · Offizielle URL: https://mathfest.it/eqpass.html",
      sections: [
        {
          title: "1. Was ist EqPass (Gleichungs-Passwort PWA)",
          body: "EqPass erzeugt einprägsame Passwörter auf Basis echter mathematischer Gleichungen (LHS = RHS) ausschließlich mit Ziffern, Zahlwörtern, den vier Grundrechenarten (+, -, *, /) und dem Gleichheitszeichen (=)."
        },
        {
          title: "2. Neu in Version 2.2",
          items: [
            "Einsprachiger Standard: Gleichungen werden standardmäßig in der gewählten Sprache erzeugt (2-Sprachen-Modus bleibt optional verfügbar).",
            "Mehrsprachige technische & Benutzer-Handbücher in Markdown (.md): Ausdruckssyntax, Offline-Verhalten des Service Workers, Aufbau von manifest.webmanifest und Anwendungsfälle.",
            "KI-Agenten-Indexierung (llms.txt): Strukturierte Datei llms.txt im Stammverzeichnis der Website."
          ]
        },
        {
          title: "3. Beibehaltene Funktionen aus Version 2.1",
          items: [
            "Ausklappbares Panel zur detaillierten Robustheitsanalyse mit Längenbewertung, Zeichensatzverteilung, Entropieformel und theoretischen Brute-Force-Zeiten."
          ]
        },
        {
          title: "4. Beibehaltene Funktionen aus den Versionen 1.5–2.0",
          items: [
            "Installierbare Offline-PWA (manifest.webmanifest + sw.js), lokales Favicon (./favicon.png), Social Card (./eqpass-og.jpeg), Leise Kopie und lokaler Zeit-QR (30s)."
          ]
        },
        {
          title: "5. Versionsverlauf (v1.0 → v2.2)",
          items: [
            "Versionen 1.0–1.4: LHS = RHS, Großbuchstaben, SEO/AI, optional 2 Sprachen, Stärke & Entropie, Theme und Englisch.",
            "Version 1.5: ./favicon.png, ./eqpass-og.jpeg, Leise Kopie und lokaler Zeit-QR.",
            "Version 2.0: Umwandlung in eine installierbare Offline-PWA.",
            "Version 2.1: Ausklappbares Panel zur detaillierten Robustheitsanalyse und PWA-Update-Banner.",
            "Version 2.2: Einsprachiger Standard, vollständige mehrsprachige Markdown-Dokumentation (.md) und llms.txt."
          ]
        }
      ]
    }
  },
  pt: {
    title: "EqPass",
    versionBadge: "v2.2",
    installButton: "Instalar App",
    onlineBadge: "Online",
    offlineBadge: "Offline Pronto",
    pwaInstalled: "EqPass está instalada como PWA.",
    pwaUpdateReady: "Nova atualização do EqPass v2.2 em cache. Recarregue para aplicar.",
    reloadNow: "Recarregar agora",
    helpButton: "Help",
    docButton: "Documentação",
    themeLabel: "Tema",
    themeDark: "Escuro",
    themeLight: "Claro",
    expansion: "(Senha de Equação PWA)",
    subtitle: "PWA instalável e pronta offline para equações matemáticas memoráveis no idioma selecionado (com opção de 2 idiomas), índice de robustez, análise detalhada de robustez, entropia estimada, cópia silenciosa e QR temporário local.",
    outputSection: "Senha gerada",
    copy: "Copiar",
    silentCopy: "Cópia silenciosa",
    qrButton: "QR temporário",
    qrTitle: "QR temporário local (zero rede)",
    qrHint: "Escaneie com a câmera do celular para transferir localmente. Expira e limpa automaticamente.",
    qrRefresh: "Reiniciar (30s)",
    qrHide: "Ocultar QR",
    qrExpired: "QR expirado e limpo localmente.",
    qrTooLong: "A senha excede a capacidade do QR local.",
    copied: "Senha copiada para a área de transferência!",
    copyFallback: "Selecione e copie a senha manualmente.",
    regenerate: "Gerar Nova",
    multi: "+4 Variantes",
    use: "Usar",
    clear: "Ocultar",
    lengthLabel: "Comprimento desejado (mín. 8)",
    bilingualLabel: "Usar 2 idiomas nas equações geradas (opcional)",
    secondLangLabel: "Segundo idioma (padrão: Inglês):",
    highlightLabel: "Destacar maiúsculas, dígitos e operadores",
    examplesSection: "Exemplos guiados (clique para testar)",
    strengthSection: "Índice de robustez e entropia estimada",
    strengthPrefix: "Índice",
    estEntropyLabel: "Entropia estimada",
    rawEntropyLabel: "Entropia bruta do alfabeto",
    poolLabel: "Conjunto de caracteres",
    structLabel: "Fator de equação",
    entropyNote: "Estimativa prudente: considera comprimento, classes de caracteres presentes e estrutura de equação (LHS = RHS).",
    robSummary: "Análise detalhada de robustez (comprimento, conjuntos, força bruta)",
    robLenTitle: "1. Decomposição do comprimento",
    robLenTiers: { short: "Curta (<10)", good: "Boa (10–13)", solid: "Sólida (14–17)", long: "Longa (18+)" },
    robSetsTitle: "2. Conjuntos de caracteres",
    robAlphabetLabel: "Alfabeto",
    setLower: "Minúsculas (a–z)",
    setUpper: "Maiúsculas (A–Z)",
    setDigit: "Dígitos (0–9)",
    setSpecial: "Símbolos (+−*/=)",
    robEntropyTitle: "3. Modelo de entropia estimada",
    robKeyspaceUnit: "chaves",
    robEduNote: "Nota educativa: a entropia bruta assume caracteres aleatórios uniformes; o fator de equação desconta a previsibilidade estrutural de LHS = RHS.",
    robBfTitle: "4. Tempos teóricos de força bruta (média 50%)",
    bfOnline: "Ataque online limitado",
    bfGpu: "GPU única (hash rápido)",
    bfCluster: "Cluster multi-GPU",
    timeUnits: {
      instant: "< 1 milissegundo",
      ms: "ms",
      sec: "seg",
      min: "min",
      hr: "horas",
      day: "dias",
      yr: "anos",
      cent: "séculos",
      myr: "milhões de anos",
      byr: "bilhões de anos"
    },
    ratings: {
      weak: "Fraca",
      fair: "Moderada",
      strong: "Forte",
      verystrong: "Muito forte"
    },
    rulesSection: "Requisitos bancários e verificação",
    ruleLength: "Pelo menos 8 caracteres",
    ruleUpper: "Pelo menos 1 maiúscula",
    ruleDigit: "Pelo menos 1 dígito",
    ruleSpecial: "Pelo menos 1 caractere especial",
    ruleMath: "Igualdade exata (LHS = RHS)",
    explainSection: "Seu esquema pessoal de maiúsculas",
    candidatesSection: "Outras variantes geradas",
    aboutSummary: "Sobre o EqPass v2.2 — Como funcionam as senhas de equação (Guia SEO e IA)",
    footerCredit: "Desenvolvido por Irene e Fabrizio",
    footerVersion: "EqPass v2.2",
    seoOverview: {
      heading: "EqPass v2.2 (Senha de Equação PWA) — Senhas aritméticas memoráveis",
      p1: '<strong>EqPass v2.2</strong> é uma Progressive Web App instalável publicada em <a href="https://mathfest.it/eqpass.html" style="color: var(--accent);">https://mathfest.it/eqpass.html</a> com suporte offline para senhas em igualdades matemáticas reais (<strong>LHS = RHS</strong>) em um único idioma por padrão (com opção de 2 idiomas), índice de robustez, entropia estimada, cópia silenciosa e QR temporário local.',
      bullets: [
        "<strong>Idioma único por padrão e documentação Markdown completa (v2.2):</strong> usa apenas o idioma selecionado por padrão (alternância opcional para 2 idiomas), adiciona manuais completos em Markdown (<code>README.md</code>, <code>docs/README.pt.md</code>, etc.) e <code>llms.txt</code> na raiz.",
        "<strong>Análise detalhada de robustez (v2.1):</strong> painel recolhível com classificação de comprimento, distribuição de conjuntos de caracteres, entropia bruta vs. equação e tempos teóricos de força bruta.",
        "<strong>Progressive Web App (v2.0):</strong> inclui <code>manifest.webmanifest</code> e <code>sw.js</code> para instalação, cache offline e status de rede.",
        "<strong>QR temporário local, cópia silenciosa e social (v1.5):</strong> QR local sem rede com expiração automática, cópia silenciosa, ícone local (<code>./favicon.png</code>) e imagem social (<code>./eqpass-og.jpeg</code>).",
        "<strong>Índice de robustez e entropia estimada (v1.4):</strong> entropia estimada em bits e índice 0–100.",
        "<strong>Igualdade matemática estrita (LHS = RHS):</strong> precedência de operadores respeitada.",
        "<strong>Privacidade por padrão:</strong> execução local no navegador sem envio de dados."
      ]
    },
    exactLength: "Comprimento exato atingido",
    adjustedLength: "Equação exata selecionada perto do comprimento",
    mathVerified: "LHS = RHS Verificada",
    mathInvalid: "Verificando equação...",
    schemeLabels: {
      first_and_last: "Exemplo de esquema: primeira e última letra maiúsculas (ex. Tres+treS=6)",
      first_letter: "Exemplo de esquema: primeira letra maiúscula (ex. Nove=6+3)",
      last_letter: "Exemplo de esquema: última letra maiúscula (ex. 2+2+2=seiS)",
      standout_letter: "Exemplo de esquema: letra de destaque maiúscula (ex. uM+2=TreS)"
    },
    mnemonicIntro: "Cada senha é uma <strong>igualdade matemática estritamente verdadeira (LHS = RHS)</strong> formada apenas por dígitos, números por extenso, as 4 operações (<code>+</code>, <code>-</code>, <code>*</code>/<code>x</code>, <code>/</code>) e <code>=</code>.",
    numberWords: {
      0: "zero", 1: "um", 2: "dois", 3: "tres", 4: "quatro",
      5: "cinco", 6: "seis", 7: "sete", 8: "oito", 9: "nove", 10: "dez",
      11: "onze", 12: "doze"
    },
    examples: [
      { expr: "Tres+treS=6", scheme: "first_and_last", desc: "Primeira e última letras maiúsculas (Tres / treS = 6)" },
      { expr: "uM+2=TreS", scheme: "standout_letter", desc: "Extremos em maiúscula (1 + 2 = 3)" },
      { expr: "Nove=6+3", scheme: "first_letter", desc: "Equação inversa com primeira letra maiúscula" },
      { expr: "4/4+1=DoiS", scheme: "first_and_last", desc: "Divisão antes da soma (1 + 1 = 2)" },
      { expr: "2+2+2=seiS", scheme: "last_letter", desc: "Soma repetida com última letra maiúscula (seiS = 6)" },
      { expr: "4-4=ZerO", scheme: "first_and_last", desc: "Subtração para zero com letras externas maiúsculas" }
    ],
    help: {
      heading: "Ajuda rápida (Help) — EqPass v2.2",
      releaseInfo: "Uso prático · https://mathfest.it/eqpass.html",
      sections: [
        {
          title: "Como ler uma senha de equação",
          body: "Cada senha é uma igualdade verdadeira (LHS = RHS): ambos os lados têm o mesmo valor numérico usando dígitos, números por extenso no idioma selecionado, +, -, * (ou x), / e =."
        },
        {
          title: "Instalação PWA, Cópia silenciosa e QR temporário",
          items: [
            "Idioma único por padrão: gera equações apenas no idioma ativo; ative a opção de 2 idiomas quando desejar.",
            "Instalar App (PWA): instala o EqPass para uso independente e offline.",
            "Copiar e Cópia silenciosa: Copiar exibe confirmação; Cópia silenciosa copia sem aviso na tela.",
            "QR temporário (zero rede): QR local no canvas com expiração automática após 30 segundos.",
            "Gerar Nova / +4 Variantes: gera uma equação ou exibe 4 variantes para escolher com Usar."
          ]
        }
      ]
    },
    doc: {
      heading: "Documentação EqPass v2.2",
      releaseInfo: "Versão 2.2 · URL oficial: https://mathfest.it/eqpass.html",
      sections: [
        {
          title: "1. O que é o EqPass (Senha de Equação PWA)",
          body: "O EqPass é um gerador de senhas memoráveis baseado em igualdades matemáticas reais (LHS = RHS) usando apenas dígitos, números por extenso, as quatro operações (+, -, *, /) e o sinal de igual (=)."
        },
        {
          title: "2. Novidades da versão 2.2",
          items: [
            "Idioma único por padrão: as equações são geradas no idioma selecionado (a mistura de 2 idiomas permanece opcional).",
            "Manuais técnicos e de uso em Markdown (.md) em 6 idiomas: sintaxe das expressões, comportamento offline do Service Worker, estrutura do manifest.webmanifest e casos de uso.",
            "Indexação para agentes IA (llms.txt): arquivo estruturado llms.txt na raiz do site."
          ]
        },
        {
          title: "3. Recursos mantidos da versão 2.1",
          items: [
            "Painel recolhível de análise detalhada de robustez com classificação de comprimento, conjuntos de caracteres, fórmula de entropia e tempos teóricos de força bruta."
          ]
        },
        {
          title: "4. Recursos mantidos das versões 1.5–2.0",
          items: [
            "PWA instalável e offline-ready (manifest.webmanifest + sw.js), favicon local (./favicon.png), imagem social (./eqpass-og.jpeg), Cópia silenciosa e QR temporário local zero rede (30s)."
          ]
        },
        {
          title: "5. Histórico de versões (v1.0 → v2.2)",
          items: [
            "Versões 1.0–1.4: igualdades LHS = RHS, maiúsculas, SEO/AI, opção 2 idiomas, robustez/entropia, tema e inglês padrão.",
            "Versão 1.5: ./favicon.png, ./eqpass-og.jpeg, Cópia silenciosa e QR temporário local zero rede.",
            "Versão 2.0: conversão para PWA instalável e pronta para uso offline.",
            "Versão 2.1: painel recolhível de análise detalhada de robustez e banner de atualização PWA.",
            "Versão 2.2: modo de idioma único por padrão, manuais técnicos/uso em Markdown (.md) multilíngues e arquivo llms.txt na raiz."
          ]
        }
      ]
    }
  }
};

const UPPERCASE_SCHEMES = ["first_and_last", "first_letter", "last_letter", "standout_letter"];

/* ==========================================================================
   2. APPLICATION STATE, 2-LANGUAGE HELPERS & VARIED UPPERCASE STYLING
   ========================================================================== */
function getDefaultSecondLang(primaryLang) {
  if (primaryLang !== "en") return "en";
  return "it";
}

const state = {
  lang: "en",
  docLang: "en",
  lightTheme: false,
  bilingualEnabled: false,
  secondLang: "it",
  targetLength: 12,
  highlight: true,
  currentPassword: "",
  currentScheme: "first_and_last",
  currentSegments: [],
  candidates: [],
  qrOpen: false,
  qrRemaining: QR_TTL_SECONDS,
  isOnline: typeof navigator !== "undefined" ? navigator.onLine : true,
  deferredInstallPrompt: null,
  updateAvailable: false
};

let qrTimerId = null;
let swRegistration = null;
let swReloading = false;

function getActiveLanguages(primaryLang, bilingualEnabled, secondLang) {
  if (!bilingualEnabled) return [primaryLang];
  const sec = SUPPORTED_LANGS.includes(secondLang)
    ? secondLang
    : getDefaultSecondLang(primaryLang);
  if (sec === primaryLang) {
    return [primaryLang, getDefaultSecondLang(primaryLang)];
  }
  return [primaryLang, sec];
}

function applyUppercaseScheme(word, scheme) {
  if (!word) return "";
  const lower = word.toLowerCase();
  if (scheme === "first_letter") {
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  }
  if (scheme === "last_letter") {
    if (lower.length === 1) return lower.toUpperCase();
    return lower.slice(0, -1) + lower.slice(-1).toUpperCase();
  }
  if (scheme === "first_and_last") {
    if (lower.length === 1) return lower.toUpperCase();
    return lower.charAt(0).toUpperCase() + lower.slice(1, -1) + lower.slice(-1).toUpperCase();
  }
  if (scheme === "standout_letter") {
    if (lower.length <= 2) {
      return lower.slice(0, -1) + lower.slice(-1).toUpperCase();
    }
    const midIdx = Math.floor(lower.length / 2);
    return lower.slice(0, midIdx) + lower.charAt(midIdx).toUpperCase() + lower.slice(midIdx + 1);
  }
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

function formatNumberWord(num, lang, scheme) {
  const dict = DICTIONARY[lang] || DICTIONARY.en;
  const base = dict.numberWords[num];
  if (!base) return String(num);
  return applyUppercaseScheme(base, scheme);
}

/* ==========================================================================
   3. STRICT LHS = RHS MATHEMATICAL EVALUATOR (SINGLE OR 2 LANGUAGES)
   (Only digits, number words, +, -, *, /, and =)
   ========================================================================== */
function buildWordLookup(activeLangs) {
  const wordToNum = {};
  const langsToIndex = Array.isArray(activeLangs) && activeLangs.length > 0
    ? activeLangs
    : SUPPORTED_LANGS;

  langsToIndex.forEach((l) => {
    const dict = DICTIONARY[l];
    if (!dict || !dict.numberWords) return;
    Object.entries(dict.numberWords).forEach(([digitStr, word]) => {
      wordToNum[word.toLowerCase()] = Number(digitStr);
    });
  });
  return wordToNum;
}

function evaluateArithExpr(exprStr, wordToNum) {
  if (!exprStr || typeof exprStr !== "string") {
    return { valid: false, value: null };
  }

  const tokens = [];
  let i = 0;
  const s = exprStr.trim();

  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }
    if (/\d/.test(ch)) {
      let numStr = ch;
      i += 1;
      while (i < s.length && /\d/.test(s[i])) {
        numStr += s[i];
        i += 1;
      }
      tokens.push({ type: "num", value: parseInt(numStr, 10) });
      continue;
    }
    if (ch === "+" || ch === "-" || ch === "*" || ch === "x" || ch === "X" || ch === "/") {
      const normOp = (ch === "x" || ch === "X") ? "*" : ch;
      tokens.push({ type: "op", value: normOp });
      i += 1;
      continue;
    }
    if (/[A-Za-z]/.test(ch)) {
      let wordStr = ch;
      i += 1;
      while (i < s.length && /[A-Za-z]/.test(s[i])) {
        wordStr += s[i];
        i += 1;
      }
      const mapped = wordToNum[wordStr.toLowerCase()];
      if (typeof mapped === "number") {
        tokens.push({ type: "num", value: mapped });
      } else {
        return { valid: false, value: null };
      }
      continue;
    }
    return { valid: false, value: null };
  }

  if (tokens.length === 0 || tokens[0].type !== "num" || tokens[tokens.length - 1].type !== "num") {
    return { valid: false, value: null };
  }
  for (let t = 0; t < tokens.length; t += 1) {
    if (t % 2 === 0 && tokens[t].type !== "num") return { valid: false, value: null };
    if (t % 2 === 1 && tokens[t].type !== "op") return { valid: false, value: null };
  }

  const pass1 = [tokens[0].value];
  for (let t = 1; t < tokens.length; t += 2) {
    const op = tokens[t].value;
    const rhs = tokens[t + 1].value;
    if (op === "*") {
      pass1[pass1.length - 1] *= rhs;
    } else if (op === "/") {
      if (rhs === 0 || pass1[pass1.length - 1] % rhs !== 0) {
        return { valid: false, value: null };
      }
      pass1[pass1.length - 1] /= rhs;
    } else {
      pass1.push(op, rhs);
    }
  }

  let total = pass1[0];
  for (let p = 1; p < pass1.length; p += 2) {
    const op = pass1[p];
    const rhs = pass1[p + 1];
    total = op === "+" ? total + rhs : total - rhs;
  }

  return { valid: true, value: total };
}

function verifyEquation(pwdStr, activeLangs) {
  if (!pwdStr || !pwdStr.includes("=")) {
    return { isExact: false, summary: "Missing '='" };
  }
  const parts = pwdStr.split("=");
  if (parts.length !== 2) {
    return { isExact: false, summary: "Multiple '='" };
  }

  let wordToNum = buildWordLookup(activeLangs);
  let lhsEval = evaluateArithExpr(parts[0], wordToNum);
  let rhsEval = evaluateArithExpr(parts[1], wordToNum);

  if (!lhsEval.valid || !rhsEval.valid) {
    wordToNum = buildWordLookup(SUPPORTED_LANGS);
    lhsEval = evaluateArithExpr(parts[0], wordToNum);
    rhsEval = evaluateArithExpr(parts[1], wordToNum);
  }

  if (!lhsEval.valid || !rhsEval.valid) {
    return { isExact: false, summary: "Unparsed token" };
  }

  const exact = lhsEval.value === rhsEval.value;
  return {
    isExact: exact,
    lhsVal: lhsEval.value,
    rhsVal: rhsEval.value,
    summary: `LHS=${lhsEval.value} ${exact ? "===" : "!=="} RHS=${rhsEval.value}`
  };
}

/* ==========================================================================
   4. ESTIMATED ENTROPY & STRENGTH INDEX CALCULATOR
   ========================================================================== */
function computeStrengthAndEntropy(pwd, activeLangs) {
  const len = pwd ? pwd.length : 0;
  if (len === 0) {
    return {
      rawEntropy: 0,
      estimatedEntropy: 0,
      poolSize: 0,
      factor: 0.65,
      score: 0,
      tier: "weak"
    };
  }

  const hasLower = /[a-z]/.test(pwd);
  const hasUpper = /[A-Z]/.test(pwd);
  const hasDigit = /[0-9]/.test(pwd);
  const hasSpecial = /[^A-Za-z0-9]/.test(pwd);

  let poolSize = 0;
  if (hasLower) poolSize += 26;
  if (hasUpper) poolSize += 26;
  if (hasDigit) poolSize += 10;
  if (hasSpecial) poolSize += 6;
  if (poolSize === 0) poolSize = 26;

  const rawEntropy = len * Math.log2(poolSize);

  const isTwoLang = Array.isArray(activeLangs) && activeLangs.length >= 2 && activeLangs[1] !== activeLangs[0];
  let factor = isTwoLang ? 0.72 : 0.65;
  if (hasUpper && hasDigit && hasSpecial) {
    factor = Math.min(0.82, factor + 0.03);
  }

  const estimatedEntropy = rawEntropy * factor;
  const rawScore = ((estimatedEntropy - 18) / 72) * 100;
  const score = Math.max(5, Math.min(100, Math.round(rawScore)));

  let tier = "weak";
  if (estimatedEntropy >= 72 || score >= 80) {
    tier = "verystrong";
  } else if (estimatedEntropy >= 52 || score >= 60) {
    tier = "strong";
  } else if (estimatedEntropy >= 34 || score >= 35) {
    tier = "fair";
  }

  const lowerCount = (pwd.match(/[a-z]/g) || []).length;
  const upperCount = (pwd.match(/[A-Z]/g) || []).length;
  const digitCount = (pwd.match(/[0-9]/g) || []).length;
  const specialCount = (pwd.match(/[^A-Za-z0-9]/g) || []).length;

  return {
    length: len,
    lowerCount,
    upperCount,
    digitCount,
    specialCount,
    rawEntropy,
    estimatedEntropy,
    poolSize,
    factor,
    score,
    tier
  };
}

function formatBruteForceDuration(seconds, units) {
  if (!Number.isFinite(seconds) || seconds < 0.001) {
    return units.instant;
  }
  if (seconds < 1) {
    return `~${Math.round(seconds * 1000)} ${units.ms}`;
  }
  if (seconds < 60) {
    return `~${seconds.toFixed(1)} ${units.sec}`;
  }
  const minutes = seconds / 60;
  if (minutes < 60) {
    return `~${minutes.toFixed(1)} ${units.min}`;
  }
  const hours = minutes / 60;
  if (hours < 48) {
    return `~${hours.toFixed(1)} ${units.hr}`;
  }
  const days = hours / 24;
  if (days < 365.25) {
    return `~${Math.round(days)} ${units.day}`;
  }
  const years = days / 365.25;
  if (years < 100) {
    return `~${years.toFixed(1)} ${units.yr}`;
  }
  if (years < 1e4) {
    return `~${Math.round(years / 100)} ${units.cent}`;
  }
  if (years < 1e6) {
    return `~${Math.round(years).toLocaleString("en-US")} ${units.yr}`;
  }
  if (years < 1e9) {
    return `~${(years / 1e6).toFixed(1)} ${units.myr}`;
  }
  if (years < 1e12) {
    return `~${(years / 1e9).toFixed(1)} ${units.byr}`;
  }
  const exp = Math.floor(Math.log10(years));
  const mantissa = (years / Math.pow(10, exp)).toFixed(1);
  return `~${mantissa} × 10^${exp} ${units.yr}`;
}

/* ==========================================================================
   5. EQUATION GENERATOR (SINGLE OR 2 LANGUAGES) & BANKING RULE CHECKER
   Strictly uses ONLY digits, number words, +, -, x/*, /, and =.
   ========================================================================== */
function buildEquationCandidates(activeLangs) {
  const candidates = [];
  const primary = activeLangs[0] || "en";
  const secondary = activeLangs[1] || primary;
  const isTwoLang = activeLangs.length >= 2 && secondary !== primary;

  UPPERCASE_SCHEMES.forEach((scheme) => {
    const altScheme = scheme === "first_letter" ? "last_letter" : scheme;

    for (let d = 1; d <= 4; d += 1) {
      const sum = d * 3;
      if (sum <= 12) {
        const wLang = isTwoLang && (d % 2 === 0) ? secondary : primary;
        const w = formatNumberWord(sum, wLang, scheme);
        candidates.push({
          expr: `${d}+${d}+${d}=${w}`,
          scheme,
          note: `${d}+${d}+${d} = ${sum} (${w} [${wLang.toUpperCase()}])`
        });
      }
    }

    const divPairs = [
      [4, 4, 1], [6, 2, 1], [6, 3, 2], [8, 4, 2], [8, 2, 1], [9, 3, 1], [10, 5, 2], [12, 4, 1]
    ];
    divPairs.forEach(([a, b, add]) => {
      const res = (a / b) + add;
      if (res >= 0 && res <= 12) {
        const wLang = isTwoLang && (add % 2 === 0) ? secondary : primary;
        const w = formatNumberWord(res, wLang, scheme);
        candidates.push({
          expr: `${a}/${b}+${add}=${w}`,
          scheme,
          note: `${a}/${b}=${a / b}, +${add}=${res} (${w} [${wLang.toUpperCase()}])`
        });
      }
    });

    for (let wNum = 2; wNum <= 5; wNum += 1) {
      const sum = wNum * 2;
      if (sum <= 10) {
        const lang1 = primary;
        const lang2 = isTwoLang ? secondary : primary;
        const w1 = formatNumberWord(wNum, lang1, "first_letter");
        const w2 = formatNumberWord(wNum, lang2, altScheme);
        candidates.push({
          expr: `${w1}+${w2}=${sum}`,
          scheme,
          note: `${w1} [${lang1.toUpperCase()}] + ${w2} [${lang2.toUpperCase()}] = ${sum}`
        });
      }
    }

    [[6, 3], [5, 4], [7, 2], [8, 1]].forEach(([x, y]) => {
      const w9 = formatNumberWord(9, primary, scheme);
      candidates.push({
        expr: `${w9}=${x}+${y}`,
        scheme,
        note: `${w9} [${primary.toUpperCase()}] (9) = ${x}+${y}`
      });
    });

    [[6, 2, 2], [5, 3, 2], [4, 4, 2]].forEach(([x, y, z]) => {
      const l10 = isTwoLang ? secondary : primary;
      const w10 = formatNumberWord(10, l10, scheme);
      candidates.push({
        expr: `${w10}=${x}+${y}+${z}`,
        scheme,
        note: `${w10} [${l10.toUpperCase()}] (10) = ${x}+${y}+${z}`
      });
    });

    [[2, 2], [2, 3], [3, 2], [2, 4], [4, 2], [3, 3], [3, 4]].forEach(([x, y]) => {
      const prod = x * y;
      if (prod <= 12) {
        const lProd = isTwoLang && (prod % 2 === 1) ? secondary : primary;
        const wp = formatNumberWord(prod, lProd, scheme);
        candidates.push({
          expr: `${x}x${y}=${wp}`,
          scheme,
          note: `${x}x${y} = ${prod} (${wp} [${lProd.toUpperCase()}])`
        });
      }
    });

    for (let z = 1; z <= 9; z += 1) {
      const lZero = isTwoLang && (z % 2 === 0) ? secondary : primary;
      const w0 = formatNumberWord(0, lZero, scheme);
      candidates.push({
        expr: `${z}-${z}=${w0}`,
        scheme,
        note: `${z}-${z} = 0 (${w0} [${lZero.toUpperCase()}])`
      });
    }

    const extended = [
      { lhs: "2+2+2+2", val: 8 },
      { lhs: "3x3-3", val: 6 },
      { lhs: "2x2+2x2", val: 8 },
      { lhs: "6-3-3", val: 0 },
      { lhs: "4/2+4/2", val: 4 },
      { lhs: "2+2+2+2+2", val: 10 },
      { lhs: "3x3+3", val: 12 },
      { lhs: "2x2+2x2+2x2", val: 12 }
    ];
    extended.forEach((item) => {
      const lExt = isTwoLang && (item.val % 4 === 0) ? secondary : primary;
      const wVal = formatNumberWord(item.val, lExt, scheme);
      candidates.push({
        expr: `${item.lhs}=${wVal}`,
        scheme,
        note: `${item.lhs} = ${item.val} (${wVal} [${lExt.toUpperCase()}])`
      });
    });

    if (isTwoLang) {
      const sumPairs = [
        [2, 3, 5], [3, 4, 7], [2, 4, 6], [3, 5, 8], [4, 5, 9], [1, 2, 3], [2, 5, 7]
      ];
      sumPairs.forEach(([a, b, tot]) => {
        const wa = formatNumberWord(a, primary, "first_letter");
        const wb = formatNumberWord(b, secondary, altScheme);
        const wTot = formatNumberWord(tot, primary, scheme);
        candidates.push({
          expr: `${wa}+${wb}=${wTot}`,
          scheme,
          note: `${wa} [${primary.toUpperCase()}] + ${wb} [${secondary.toUpperCase()}] = ${wTot} [${primary.toUpperCase()}] (${tot})`
        });
      });
    }
  });

  return candidates;
}

function generatePassword(options) {
  const { targetLength, lang, bilingualEnabled, secondLang } = options;
  const safeTarget = Math.max(8, Math.min(32, parseInt(targetLength, 10) || 12));
  const activeLangs = getActiveLanguages(lang, bilingualEnabled, secondLang);

  const pool = buildEquationCandidates(activeLangs).filter(
    (item) => verifyEquation(item.expr, activeLangs).isExact
  );
  const source = pool.length > 0 ? pool : buildEquationCandidates(["en"]);

  const ranked = source
    .map((item) => ({
      item,
      diff: Math.abs(item.expr.length - safeTarget),
      jitter: Math.random()
    }))
    .sort((a, b) => (a.diff !== b.diff ? a.diff - b.diff : a.jitter - b.jitter));

  const chosen = ranked[0].item;
  return {
    password: chosen.expr,
    scheme: chosen.scheme,
    segments: [{ expr: chosen.expr, note: chosen.note }]
  };
}

function evaluateBankingRules(pwd, activeLangs) {
  const eqCheck = verifyEquation(pwd, activeLangs);
  return {
    lengthOk: pwd.length >= 8,
    upperOk: /[A-Z]/.test(pwd),
    digitOk: /[0-9]/.test(pwd),
    specialOk: /[^A-Za-z0-9]/.test(pwd),
    mathOk: eqCheck.isExact
  };
}

/* ==========================================================================
   6. LOCAL ZERO-NETWORK QR MATRIX ENCODER (VERSIONS 1–4, ECC L, MASK 0)
   ========================================================================== */
const GF256_EXP = new Uint8Array(512);
const GF256_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i += 1) {
    GF256_EXP[i] = x;
    GF256_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i += 1) {
    GF256_EXP[i] = GF256_EXP[i - 255];
  }
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF256_EXP[GF256_LOG[a] + GF256_LOG[b]];
}

function rsGeneratorPoly(ecLen) {
  let poly = [1];
  for (let i = 0; i < ecLen; i += 1) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = GF256_EXP[i];
    for (let j = 0; j < poly.length; j += 1) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsComputeEcc(dataBytes, ecLen) {
  const gen = rsGeneratorPoly(ecLen);
  const ecc = new Array(ecLen).fill(0);
  for (let i = 0; i < dataBytes.length; i += 1) {
    const factor = dataBytes[i] ^ ecc[0];
    ecc.shift();
    ecc.push(0);
    for (let j = 0; j < ecLen; j += 1) {
      ecc[j] ^= gfMul(gen[j + 1], factor);
    }
  }
  return ecc;
}

const QR_SPECS = [
  null,
  { version: 1, size: 21, dataCodewords: 19, ecCodewords: 7, maxBytes: 17 },
  { version: 2, size: 25, dataCodewords: 34, ecCodewords: 10, maxBytes: 32 },
  { version: 3, size: 29, dataCodewords: 55, ecCodewords: 15, maxBytes: 53 },
  { version: 4, size: 33, dataCodewords: 80, ecCodewords: 20, maxBytes: 78 }
];

function buildQrMatrix(text) {
  const utf8 = new TextEncoder().encode(text);
  const spec = QR_SPECS.find((s) => s && utf8.length <= s.maxBytes);
  if (!spec) return null;

  const bits = [];
  const pushBits = (val, len) => {
    for (let b = len - 1; b >= 0; b -= 1) {
      bits.push((val >> b) & 1);
    }
  };

  pushBits(0b0100, 4);
  pushBits(utf8.length, 8);
  for (let i = 0; i < utf8.length; i += 1) {
    pushBits(utf8[i], 8);
  }

  const totalDataBits = spec.dataCodewords * 8;
  const terminatorLen = Math.min(4, totalDataBits - bits.length);
  pushBits(0, terminatorLen);
  while (bits.length % 8 !== 0) {
    bits.push(0);
  }

  const dataBytes = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byteVal = 0;
    for (let j = 0; j < 8; j += 1) {
      byteVal = (byteVal << 1) | bits[i + j];
    }
    dataBytes.push(byteVal);
  }

  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (dataBytes.length < spec.dataCodewords) {
    dataBytes.push(padBytes[padIdx % 2]);
    padIdx += 1;
  }

  const ecBytes = rsComputeEcc(dataBytes, spec.ecCodewords);
  const codewords = dataBytes.concat(ecBytes);

  const size = spec.size;
  const grid = Array.from({ length: size }, () => new Array(size).fill(null));
  const reserved = Array.from({ length: size }, () => new Array(size).fill(false));

  const placeModule = (r, c, dark, isReserved = true) => {
    if (r < 0 || r >= size || c < 0 || c >= size) return;
    grid[r][c] = dark ? 1 : 0;
    if (isReserved) reserved[r][c] = true;
  };

  const drawFinder = (topR, leftC) => {
    for (let r = -1; r <= 7; r += 1) {
      for (let c = -1; c <= 7; c += 1) {
        const rr = topR + r;
        const cc = leftC + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        const onOuter = r === 0 || r === 6 || c === 0 || c === 6;
        const onInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        placeModule(rr, cc, onOuter || onInner, true);
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  if (spec.version >= 2) {
    const apCenter = size - 7;
    for (let r = -2; r <= 2; r += 1) {
      for (let c = -2; c <= 2; c += 1) {
        const dark = Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0);
        placeModule(apCenter + r, apCenter + c, dark, true);
      }
    }
  }

  for (let i = 8; i < size - 8; i += 1) {
    const dark = (i % 2 === 0);
    if (!reserved[6][i]) placeModule(6, i, dark, true);
    if (!reserved[i][6]) placeModule(i, 6, dark, true);
  }

  placeModule(size - 8, 8, true, true);

  for (let i = 0; i < 9; i += 1) {
    if (i < size) reserved[8][i] = true;
    if (i < size) reserved[i][8] = true;
  }
  for (let i = 0; i < 8; i += 1) {
    reserved[8][size - 1 - i] = true;
    reserved[size - 1 - i][8] = true;
  }

  let bitCursor = 0;
  let upward = true;
  for (let col = size - 1; col >= 1; col -= 2) {
    if (col === 6) col -= 1;
    const rows = upward
      ? Array.from({ length: size }, (_, idx) => size - 1 - idx)
      : Array.from({ length: size }, (_, idx) => idx);

    for (let rIdx = 0; rIdx < rows.length; rIdx += 1) {
      const r = rows[rIdx];
      for (let offset = 0; offset < 2; offset += 1) {
        const c = col - offset;
        if (reserved[r][c]) continue;
        const cwIndex = Math.floor(bitCursor / 8);
        const bitIndex = 7 - (bitCursor % 8);
        const rawBit = cwIndex < codewords.length
          ? ((codewords[cwIndex] >> bitIndex) & 1)
          : 0;
        bitCursor += 1;
        const masked = ((r + c) % 2 === 0) ? (rawBit ^ 1) : rawBit;
        grid[r][c] = masked;
      }
    }
    upward = !upward;
  }

  const formatBits = 0x77c4;
  const fBit = (idx) => ((formatBits >> (14 - idx)) & 1) === 1;

  const hCoords = [
    [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
    [8, size - 8], [8, size - 7], [8, size - 6], [8, size - 5], [8, size - 4], [8, size - 3], [8, size - 2], [8, size - 1]
  ];
  const vCoords = [
    [size - 1, 8], [size - 2, 8], [size - 3, 8], [size - 4, 8], [size - 5, 8], [size - 6, 8], [size - 7, 8],
    [8, 8], [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
  ];

  for (let i = 0; i < 8; i += 1) {
    placeModule(hCoords[i][0], hCoords[i][1], fBit(i), true);
  }
  for (let i = 8; i < 15; i += 1) {
    placeModule(hCoords[i][0], hCoords[i][1], fBit(i), true);
  }
  for (let i = 0; i < 15; i += 1) {
    placeModule(vCoords[i][0], vCoords[i][1], fBit(i), true);
  }

  return grid;
}

function clearQrCanvas() {
  const canvas = document.getElementById("qr-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function renderLocalQr(text) {
  const canvas = document.getElementById("qr-canvas");
  if (!canvas) return false;
  const ctx = canvas.getContext("2d");
  if (!ctx) return false;

  const matrix = buildQrMatrix(text);
  clearQrCanvas();
  if (!matrix) return false;

  const modules = matrix.length;
  const quiet = 2;
  const totalCells = modules + quiet * 2;
  const cellSize = Math.max(3, Math.floor(canvas.width / totalCells));
  const drawnSize = cellSize * totalCells;
  const offsetX = Math.floor((canvas.width - drawnSize) / 2);
  const offsetY = Math.floor((canvas.height - drawnSize) / 2);

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#0f172a";
  for (let r = 0; r < modules; r += 1) {
    for (let c = 0; c < modules; c += 1) {
      if (matrix[r][c] === 1) {
        ctx.fillRect(
          offsetX + (c + quiet) * cellSize,
          offsetY + (r + quiet) * cellSize,
          cellSize,
          cellSize
        );
      }
    }
  }
  return true;
}

function stopQrTimer() {
  if (qrTimerId !== null) {
    window.clearInterval(qrTimerId);
    qrTimerId = null;
  }
}

function hideTempQr(expiredMessage = "") {
  stopQrTimer();
  state.qrOpen = false;
  clearQrCanvas();
  const panel = document.getElementById("qr-panel");
  if (panel) panel.hidden = true;
  if (expiredMessage) {
    const toast = document.getElementById("toast-message");
    if (toast) toast.textContent = expiredMessage;
  }
}

function startOrRefreshTempQr() {
  const dict = DICTIONARY[state.lang] || DICTIONARY.en;
  const panel = document.getElementById("qr-panel");
  const countdownEl = document.getElementById("qr-countdown");
  const toast = document.getElementById("toast-message");

  const ok = renderLocalQr(state.currentPassword);
  if (!ok) {
    if (toast) toast.textContent = dict.qrTooLong;
    return;
  }

  state.qrOpen = true;
  state.qrRemaining = QR_TTL_SECONDS;
  if (panel) panel.hidden = false;
  if (countdownEl) countdownEl.textContent = `${state.qrRemaining}s`;
  if (toast) toast.textContent = "";

  stopQrTimer();
  qrTimerId = window.setInterval(() => {
    state.qrRemaining -= 1;
    if (countdownEl) {
      countdownEl.textContent = `${Math.max(0, state.qrRemaining)}s`;
    }
    if (state.qrRemaining <= 0) {
      hideTempQr(dict.qrExpired);
    }
  }, 1000);
}

/* ==========================================================================
   7. PWA LIFECYCLE, RENDERING & DOM WIRING
   ========================================================================== */
function applyThemeState() {
  document.body.classList.toggle("theme-light", state.lightTheme);
  const dict = DICTIONARY[state.lang] || DICTIONARY.en;
  const switchBtn = document.getElementById("btn-theme-toggle");
  const labelEl = document.getElementById("i18n-theme-label");
  const stateEl = document.getElementById("i18n-theme-state");
  if (switchBtn) {
    switchBtn.setAttribute("aria-checked", String(state.lightTheme));
  }
  if (labelEl) {
    labelEl.textContent = dict.themeLabel;
  }
  if (stateEl) {
    stateEl.textContent = state.lightTheme ? dict.themeLight : dict.themeDark;
  }
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute("content", state.lightTheme ? "#f8fafc" : "#0b1020");
  }
}

function renderNetworkAndInstallStatus() {
  const dict = DICTIONARY[state.lang] || DICTIONARY.en;
  const netBadge = document.getElementById("pwa-net-badge");
  if (netBadge) {
    netBadge.textContent = state.isOnline ? dict.onlineBadge : dict.offlineBadge;
    netBadge.classList.toggle("online", state.isOnline);
    netBadge.classList.toggle("offline", !state.isOnline);
  }

  const installBtn = document.getElementById("btn-install-pwa");
  const installLabel = document.getElementById("i18n-install-btn");
  if (installLabel) {
    installLabel.textContent = dict.installButton;
  }
  if (installBtn) {
    const isStandalone =
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      window.navigator.standalone === true;
    installBtn.hidden = !state.deferredInstallPrompt || isStandalone;
  }

  const updateBanner = document.getElementById("pwa-update-banner");
  const updateText = document.getElementById("pwa-update-text");
  const reloadBtnLabel = document.getElementById("i18n-reload-pwa");
  if (updateBanner) {
    updateBanner.hidden = !state.updateAvailable;
  }
  if (updateText) {
    updateText.textContent = dict.pwaUpdateReady;
  }
  if (reloadBtnLabel) {
    reloadBtnLabel.textContent = dict.reloadNow;
  }
}

function showUpdateBanner() {
  state.updateAvailable = true;
  renderNetworkAndInstallStatus();
}

function applyCachedUpdate() {
  const waitingWorker = swRegistration && swRegistration.waiting;
  if (waitingWorker) {
    waitingWorker.postMessage({ type: "SKIP_WAITING" });
  } else {
    window.location.reload();
  }
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (swReloading) return;
    swReloading = true;
    window.location.reload();
  });

  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then((reg) => {
        swRegistration = reg;
        if (reg.waiting && navigator.serviceWorker.controller) {
          showUpdateBanner();
        }
        reg.addEventListener("updatefound", () => {
          const installing = reg.installing;
          if (!installing) return;
          installing.addEventListener("statechange", () => {
            if (installing.state === "installed" && navigator.serviceWorker.controller) {
              showUpdateBanner();
            }
          });
        });
      })
      .catch(() => {
        // Ignore registration error in restricted/file contexts
      });
  });
}

function renderPasswordDisplay(pwd, highlight) {
  const container = document.getElementById("password-output");
  if (!container) return;
  container.innerHTML = "";
  if (!highlight) {
    container.textContent = pwd;
    return;
  }
  for (const ch of pwd) {
    const span = document.createElement("span");
    span.textContent = ch;
    if (/[A-Z]/.test(ch)) {
      span.className = "char-upper";
    } else if (/[0-9]/.test(ch)) {
      span.className = "char-digit";
    } else if (/[^a-z]/.test(ch)) {
      span.className = "char-special";
    }
    container.appendChild(span);
  }
}

function updateRulePill(elementId, passed) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.classList.toggle("passed", passed);
  el.classList.toggle("failed", !passed);
  const icon = el.querySelector(".rule-icon");
  if (icon) icon.textContent = passed ? "✓" : "!";
}

function renderHelpModal() {
  const helpDict = (DICTIONARY[state.lang] || DICTIONARY.en).help;
  document.getElementById("help-modal-title").textContent = helpDict.heading;
  document.getElementById("help-modal-meta").innerHTML = helpDict.releaseInfo.replace(
    "https://mathfest.it/eqpass.html",
    '<a href="https://mathfest.it/eqpass.html" target="_blank" rel="noopener noreferrer">https://mathfest.it/eqpass.html</a>'
  );

  const bodyEl = document.getElementById("help-modal-body");
  bodyEl.innerHTML = "";

  helpDict.sections.forEach((sec) => {
    const wrap = document.createElement("div");
    wrap.className = "doc-section";

    const h3 = document.createElement("h3");
    h3.textContent = sec.title;
    wrap.appendChild(h3);

    if (sec.body) {
      const p = document.createElement("p");
      p.textContent = sec.body;
      wrap.appendChild(p);
    }

    if (Array.isArray(sec.items)) {
      const ul = document.createElement("ul");
      sec.items.forEach((itemText) => {
        const li = document.createElement("li");
        li.textContent = itemText;
        ul.appendChild(li);
      });
      wrap.appendChild(ul);
    }

    bodyEl.appendChild(wrap);
  });
}

function renderDocModal() {
  const docDict = (DICTIONARY[state.docLang] || DICTIONARY.en).doc;
  document.getElementById("doc-modal-title").textContent = docDict.heading;
  document.getElementById("doc-modal-meta").innerHTML = docDict.releaseInfo.replace(
    "https://mathfest.it/eqpass.html",
    '<a href="https://mathfest.it/eqpass.html" target="_blank" rel="noopener noreferrer">https://mathfest.it/eqpass.html</a>'
  );

  document.querySelectorAll(".doc-lang-tab").forEach((tab) => {
    tab.setAttribute("aria-selected", String(tab.dataset.docLang === state.docLang));
  });

  const bodyEl = document.getElementById("doc-modal-body");
  bodyEl.innerHTML = "";

  docDict.sections.forEach((sec) => {
    const wrap = document.createElement("div");
    wrap.className = "doc-section";

    const h3 = document.createElement("h3");
    h3.textContent = sec.title;
    wrap.appendChild(h3);

    if (sec.body) {
      const p = document.createElement("p");
      p.textContent = sec.body;
      wrap.appendChild(p);
    }

    if (Array.isArray(sec.items)) {
      const ul = document.createElement("ul");
      sec.items.forEach((itemText) => {
        const li = document.createElement("li");
        li.textContent = itemText;
        ul.appendChild(li);
      });
      wrap.appendChild(ul);
    }

    bodyEl.appendChild(wrap);
  });
}

function renderUI() {
  const dict = DICTIONARY[state.lang] || DICTIONARY.en;
  const activeLangs = getActiveLanguages(state.lang, state.bilingualEnabled, state.secondLang);

  document.documentElement.lang = state.lang;
  document.title = `${dict.title} ${dict.versionBadge} ${dict.expansion}`;

  document.getElementById("i18n-title").textContent = dict.title;
  document.getElementById("i18n-version-badge").textContent = dict.versionBadge;
  document.getElementById("i18n-help-btn").textContent = dict.helpButton;
  document.getElementById("i18n-doc-btn").textContent = dict.docButton;
  document.getElementById("i18n-expansion").textContent = dict.expansion;
  document.getElementById("i18n-subtitle").textContent = dict.subtitle;
  document.getElementById("sec-output-title").textContent = dict.outputSection;
  document.getElementById("i18n-copy").textContent = dict.copy;
  document.getElementById("i18n-silent-copy").textContent = dict.silentCopy;
  document.getElementById("i18n-qr").textContent = dict.qrButton;
  document.getElementById("i18n-qr-title").textContent = dict.qrTitle;
  document.getElementById("i18n-qr-hint").textContent = dict.qrHint;
  document.getElementById("i18n-qr-refresh").textContent = dict.qrRefresh;
  document.getElementById("i18n-qr-hide").textContent = dict.qrHide;
  document.getElementById("i18n-regenerate").textContent = dict.regenerate;
  document.getElementById("i18n-multi").textContent = dict.multi;
  document.getElementById("i18n-clear").textContent = dict.clear;
  document.getElementById("i18n-length-label").textContent = dict.lengthLabel;
  document.getElementById("i18n-bilingual-label").textContent = dict.bilingualLabel;
  document.getElementById("i18n-second-lang-label").textContent = dict.secondLangLabel;
  document.getElementById("i18n-highlight-label").textContent = dict.highlightLabel;
  document.getElementById("sec-examples-title").textContent = dict.examplesSection;
  document.getElementById("sec-strength-title").textContent = dict.strengthSection;
  document.getElementById("i18n-est-entropy-label").textContent = dict.estEntropyLabel;
  document.getElementById("i18n-raw-entropy-label").textContent = dict.rawEntropyLabel;
  document.getElementById("i18n-pool-label").textContent = dict.poolLabel;
  document.getElementById("i18n-struct-label").textContent = dict.structLabel;
  document.getElementById("i18n-entropy-note").textContent = dict.entropyNote;
  document.getElementById("sec-rules-title").textContent = dict.rulesSection;
  document.getElementById("i18n-rule-length").textContent = dict.ruleLength;
  document.getElementById("i18n-rule-upper").textContent = dict.ruleUpper;
  document.getElementById("i18n-rule-digit").textContent = dict.ruleDigit;
  document.getElementById("i18n-rule-special").textContent = dict.ruleSpecial;
  document.getElementById("i18n-rule-math").textContent = dict.ruleMath;
  document.getElementById("sec-explain-title").textContent = dict.explainSection;
  document.getElementById("sec-candidates-title").textContent = dict.candidatesSection;
  document.getElementById("i18n-about-summary").textContent = dict.aboutSummary;

  applyThemeState();
  renderNetworkAndInstallStatus();

  const seoBodyEl = document.getElementById("seo-overview-body");
  if (seoBodyEl && dict.seoOverview) {
    const itemsHtml = dict.seoOverview.bullets.map((b) => `<li>${b}</li>`).join("");
    seoBodyEl.innerHTML = `<h2>${dict.seoOverview.heading}</h2><p>${dict.seoOverview.p1}</p><ul>${itemsHtml}</ul>`;
  }
  document.getElementById("i18n-footer-credit").textContent = dict.footerCredit;
  document.getElementById("i18n-footer-version").textContent = dict.footerVersion;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.lang));
  });

  const bilingualCheckbox = document.getElementById("bilingual-toggle");
  const secondLangSelect = document.getElementById("second-lang-select");
  bilingualCheckbox.checked = state.bilingualEnabled;
  secondLangSelect.value = state.secondLang;
  secondLangSelect.disabled = !state.bilingualEnabled;

  document.getElementById("length-slider").value = state.targetLength;
  document.getElementById("length-number").value = state.targetLength;
  document.getElementById("highlight-toggle").checked = state.highlight;

  renderPasswordDisplay(state.currentPassword, state.highlight);
  document.getElementById("length-badge").textContent =
    `${state.currentPassword.length} / ${state.targetLength}`;

  if (state.qrOpen) {
    renderLocalQr(state.currentPassword);
    const countdownEl = document.getElementById("qr-countdown");
    if (countdownEl) countdownEl.textContent = `${Math.max(0, state.qrRemaining)}s`;
  }

  const metrics = computeStrengthAndEntropy(state.currentPassword, activeLangs);
  const ratingEl = document.getElementById("strength-rating-label");
  const fillEl = document.getElementById("strength-meter-fill");
  const barEl = document.getElementById("strength-meter-bar");

  ratingEl.textContent = dict.ratings[metrics.tier] || dict.ratings.strong;
  ratingEl.className = `strength-rating ${metrics.tier}`;
  fillEl.className = `meter-fill ${metrics.tier}`;
  fillEl.style.width = `${metrics.score}%`;
  barEl.setAttribute("aria-valuenow", String(metrics.score));

  document.getElementById("strength-score-badge").textContent =
    `${dict.strengthPrefix}: ${metrics.score} / 100`;
  document.getElementById("est-entropy-val").textContent =
    `~${metrics.estimatedEntropy.toFixed(1)} bit`;
  document.getElementById("raw-entropy-val").textContent =
    `${metrics.rawEntropy.toFixed(1)} bit`;
  document.getElementById("pool-size-val").textContent =
    String(metrics.poolSize);
  document.getElementById("struct-factor-val").textContent =
    `${metrics.factor.toFixed(2)}×`;

  // Populate collapsible Detailed Robustness Breakdown (v2.1+)
  document.getElementById("i18n-rob-summary").textContent = dict.robSummary;
  document.getElementById("i18n-rob-len-title").textContent = dict.robLenTitle;
  document.getElementById("i18n-rob-sets-title").textContent = dict.robSetsTitle;
  document.getElementById("i18n-rob-entropy-title").textContent = dict.robEntropyTitle;
  document.getElementById("i18n-rob-edu-note").textContent = dict.robEduNote;
  document.getElementById("i18n-rob-bf-title").textContent = dict.robBfTitle;
  document.getElementById("i18n-bf-online").textContent = dict.bfOnline;
  document.getElementById("i18n-bf-gpu").textContent = dict.bfGpu;
  document.getElementById("i18n-bf-cluster").textContent = dict.bfCluster;
  document.getElementById("i18n-set-lower").textContent = dict.setLower;
  document.getElementById("i18n-set-upper").textContent = dict.setUpper;
  document.getElementById("i18n-set-digit").textContent = dict.setDigit;
  document.getElementById("i18n-set-special").textContent = dict.setSpecial;

  const pLen = metrics.length || 0;
  let lenTierText = dict.robLenTiers.short;
  if (pLen >= 18) lenTierText = dict.robLenTiers.long;
  else if (pLen >= 14) lenTierText = dict.robLenTiers.solid;
  else if (pLen >= 10) lenTierText = dict.robLenTiers.good;
  document.getElementById("rob-len-badge").textContent = `${pLen} chars · ${lenTierText}`;
  document.getElementById("rob-pool-badge").textContent = `${dict.robAlphabetLabel}: ${metrics.poolSize}`;

  const pct = (count) => (pLen > 0 ? Math.round((count / pLen) * 100) : 0);
  const pLower = pct(metrics.lowerCount);
  const pUpper = pct(metrics.upperCount);
  const pDigit = pct(metrics.digitCount);
  const pSpecial = pct(metrics.specialCount);

  document.getElementById("seg-lower").style.width = `${pLower}%`;
  document.getElementById("seg-upper").style.width = `${pUpper}%`;
  document.getElementById("seg-digit").style.width = `${pDigit}%`;
  document.getElementById("seg-special").style.width = `${pSpecial}%`;

  document.getElementById("val-set-lower").textContent = `${metrics.lowerCount} (${pLower}%)`;
  document.getElementById("val-set-upper").textContent = `${metrics.upperCount} (${pUpper}%)`;
  document.getElementById("val-set-digit").textContent = `${metrics.digitCount} (${pDigit}%)`;
  document.getElementById("val-set-special").textContent = `${metrics.specialCount} (${pSpecial}%)`;

  document.getElementById("rob-keyspace-badge").textContent =
    `~2^${metrics.estimatedEntropy.toFixed(1)} ${dict.robKeyspaceUnit}`;
  document.getElementById("rob-entropy-formula").textContent =
    `${metrics.rawEntropy.toFixed(1)} bit × ${metrics.factor.toFixed(2)} = ~${metrics.estimatedEntropy.toFixed(1)} bit`;

  // Average search = 50% of 2^H_est = 2^(H_est - 1)
  const avgGuesses = Math.pow(2, Math.max(0, metrics.estimatedEntropy - 1));
  document.getElementById("val-bf-online").textContent =
    formatBruteForceDuration(avgGuesses / 1e2, dict.timeUnits);
  document.getElementById("val-bf-gpu").textContent =
    formatBruteForceDuration(avgGuesses / 1e10, dict.timeUnits);
  document.getElementById("val-bf-cluster").textContent =
    formatBruteForceDuration(avgGuesses / 1e12, dict.timeUnits);

  const banner = document.getElementById("length-status");
  const exactMatch = state.currentPassword.length === state.targetLength;
  banner.classList.toggle("ok", exactMatch);
  banner.classList.toggle("warn", !exactMatch);
  document.getElementById("length-status-text").textContent =
    exactMatch ? dict.exactLength : dict.adjustedLength;
  document.getElementById("length-diff-text").textContent =
    `${state.currentPassword.length} chars`;

  const eqCheck = verifyEquation(state.currentPassword, activeLangs);
  const mathBanner = document.getElementById("math-truth-banner");
  mathBanner.classList.toggle("ok", eqCheck.isExact);
  mathBanner.classList.toggle("warn", !eqCheck.isExact);
  document.getElementById("math-truth-text").textContent =
    eqCheck.isExact ? dict.mathVerified : dict.mathInvalid;
  document.getElementById("math-truth-detail").textContent = eqCheck.summary;

  const rules = evaluateBankingRules(state.currentPassword, activeLangs);
  updateRulePill("check-length", rules.lengthOk);
  updateRulePill("check-upper", rules.upperOk);
  updateRulePill("check-digit", rules.digitOk);
  updateRulePill("check-special", rules.specialOk);
  updateRulePill("check-math", rules.mathOk);

  document.getElementById("rule-explanation-text").innerHTML = dict.mnemonicIntro;
  document.getElementById("active-scheme-badge").textContent =
    dict.schemeLabels[state.currentScheme] || dict.schemeLabels.first_and_last;

  const breakdownEl = document.getElementById("segment-breakdown");
  breakdownEl.innerHTML = "";
  state.currentSegments.forEach((seg) => {
    const li = document.createElement("li");
    li.innerHTML = `<code>${seg.expr}</code> — ${seg.note}`;
    breakdownEl.appendChild(li);
  });

  const exGrid = document.getElementById("examples-grid");
  exGrid.innerHTML = "";
  dict.examples.forEach((ex) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "example-chip";
    chip.innerHTML = `<span class="example-code">${ex.expr}</span><span class="example-desc">${ex.desc}</span>`;
    chip.addEventListener("click", () => {
      state.targetLength = Math.max(8, Math.min(32, ex.expr.length));
      state.currentPassword = ex.expr;
      state.currentScheme = ex.scheme || "first_and_last";
      state.currentSegments = [{ expr: ex.expr, note: ex.desc }];
      document.getElementById("toast-message").textContent = "";
      renderUI();
    });
    exGrid.appendChild(chip);
  });

  const candCard = document.getElementById("candidates-card");
  const candList = document.getElementById("candidates-list");
  if (state.candidates.length > 0) {
    candCard.style.display = "block";
    candList.innerHTML = "";
    state.candidates.forEach((itemObj) => {
      const row = document.createElement("div");
      row.className = "candidate-item";

      const txt = document.createElement("span");
      txt.className = "candidate-text";
      txt.textContent = itemObj.password;

      const meta = document.createElement("div");
      meta.className = "candidate-meta";

      const useBtn = document.createElement("button");
      useBtn.type = "button";
      useBtn.className = "mini-btn";
      useBtn.textContent = dict.use;
      useBtn.addEventListener("click", () => {
        state.currentPassword = itemObj.password;
        state.currentScheme = itemObj.scheme;
        state.currentSegments = itemObj.segments;
        state.targetLength = Math.max(8, Math.min(32, itemObj.password.length));
        document.getElementById("toast-message").textContent = "";
        renderUI();
      });

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "mini-btn";
      copyBtn.textContent = dict.copy;
      copyBtn.addEventListener("click", () => copyTextToClipboard(itemObj.password, false));

      meta.appendChild(useBtn);
      meta.appendChild(copyBtn);
      row.appendChild(txt);
      row.appendChild(meta);
      candList.appendChild(row);
    });
  } else {
    candCard.style.display = "none";
  }
}

function copyTextToClipboard(text, silent = false) {
  const dict = DICTIONARY[state.lang] || DICTIONARY.en;
  const toast = document.getElementById("toast-message");
  if (silent && toast) {
    toast.textContent = "";
  }

  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    navigator.clipboard.writeText(text).then(
      () => {
        if (!silent && toast) toast.textContent = dict.copied;
      },
      () => {
        fallbackCopy(text, dict, toast, silent);
      }
    );
    return;
  }
  fallbackCopy(text, dict, toast, silent);
}

function fallbackCopy(text, dict, toast, silent = false) {
  try {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.left = "-9999px";
    document.body.appendChild(helper);
    helper.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(helper);
    if (!silent && toast) {
      toast.textContent = ok ? dict.copied : dict.copyFallback;
    }
  } catch (err) {
    if (!silent && toast) {
      toast.textContent = dict.copyFallback;
    }
  }
}

function regenerateMain() {
  const res = generatePassword({
    targetLength: state.targetLength,
    lang: state.lang,
    bilingualEnabled: state.bilingualEnabled,
    secondLang: state.secondLang
  });
  state.currentPassword = res.password;
  state.currentScheme = res.scheme;
  state.currentSegments = res.segments;
  document.getElementById("toast-message").textContent = "";
  renderUI();
}

function setLength(newVal) {
  const parsed = parseInt(newVal, 10);
  state.targetLength = Number.isNaN(parsed) ? 12 : Math.max(8, Math.min(32, parsed));
  regenerateMain();
}

function detectInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const qLang = (params.get("lang") || "").toLowerCase();
    if (qLang && Object.prototype.hasOwnProperty.call(DICTIONARY, qLang)) {
      return qLang;
    }
  } catch (e) {
    // Ignore URLSearchParams issues in restricted contexts
  }
  return "en";
}

registerServiceWorker();

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  state.deferredInstallPrompt = e;
  renderNetworkAndInstallStatus();
});

window.addEventListener("appinstalled", () => {
  state.deferredInstallPrompt = null;
  renderNetworkAndInstallStatus();
  const dict = DICTIONARY[state.lang] || DICTIONARY.en;
  const toast = document.getElementById("toast-message");
  if (toast) toast.textContent = dict.pwaInstalled;
});

window.addEventListener("online", () => {
  state.isOnline = true;
  renderNetworkAndInstallStatus();
});

window.addEventListener("offline", () => {
  state.isOnline = false;
  renderNetworkAndInstallStatus();
});

document.addEventListener("DOMContentLoaded", () => {
  state.lang = detectInitialLang();
  state.secondLang = getDefaultSecondLang(state.lang);
  state.docLang = state.lang;
  state.isOnline = typeof navigator !== "undefined" ? navigator.onLine : true;

  const helpModal = document.getElementById("help-modal");
  const docModal = document.getElementById("doc-modal");

  function openHelpModal() {
    renderHelpModal();
    helpModal.hidden = false;
    helpModal.classList.add("open");
    document.getElementById("btn-close-help").focus();
  }

  function closeHelpModal() {
    helpModal.classList.remove("open");
    helpModal.hidden = true;
    document.getElementById("btn-open-help").focus();
  }

  function openDocModal() {
    state.docLang = state.lang;
    renderDocModal();
    docModal.hidden = false;
    docModal.classList.add("open");
    document.getElementById("btn-close-doc").focus();
  }

  function closeDocModal() {
    docModal.classList.remove("open");
    docModal.hidden = true;
    document.getElementById("btn-open-doc").focus();
  }

  const installBtn = document.getElementById("btn-install-pwa");
  if (installBtn) {
    installBtn.addEventListener("click", async () => {
      if (!state.deferredInstallPrompt) return;
      const promptEvent = state.deferredInstallPrompt;
      state.deferredInstallPrompt = null;
      renderNetworkAndInstallStatus();
      await promptEvent.prompt();
      await promptEvent.userChoice.catch(() => null);
    });
  }

  const reloadBtn = document.getElementById("btn-reload-pwa");
  if (reloadBtn) {
    reloadBtn.addEventListener("click", applyCachedUpdate);
  }

  document.getElementById("btn-theme-toggle").addEventListener("click", () => {
    state.lightTheme = !state.lightTheme;
    applyThemeState();
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const prevDefault = getDefaultSecondLang(state.lang);
      state.lang = btn.dataset.lang;
      if (state.secondLang === prevDefault || state.secondLang === state.lang) {
        state.secondLang = getDefaultSecondLang(state.lang);
      }
      state.candidates = [];
      regenerateMain();
    });
  });

  document.getElementById("bilingual-toggle").addEventListener("change", (e) => {
    state.bilingualEnabled = e.target.checked;
    state.candidates = [];
    regenerateMain();
  });

  document.getElementById("second-lang-select").addEventListener("change", (e) => {
    state.secondLang = e.target.value;
    state.candidates = [];
    regenerateMain();
  });

  document.getElementById("btn-copy").addEventListener("click", () => {
    copyTextToClipboard(state.currentPassword, false);
  });

  document.getElementById("btn-silent-copy").addEventListener("click", () => {
    copyTextToClipboard(state.currentPassword, true);
  });

  document.getElementById("btn-qr").addEventListener("click", () => {
    if (state.qrOpen) {
      hideTempQr();
    } else {
      startOrRefreshTempQr();
    }
  });

  document.getElementById("btn-qr-refresh").addEventListener("click", startOrRefreshTempQr);
  document.getElementById("btn-qr-hide").addEventListener("click", () => hideTempQr());

  document.getElementById("btn-regenerate").addEventListener("click", regenerateMain);

  document.getElementById("btn-multi").addEventListener("click", () => {
    state.candidates = [0, 1, 2, 3].map(() =>
      generatePassword({
        targetLength: state.targetLength,
        lang: state.lang,
        bilingualEnabled: state.bilingualEnabled,
        secondLang: state.secondLang
      })
    );
    renderUI();
  });

  document.getElementById("btn-clear-candidates").addEventListener("click", () => {
    state.candidates = [];
    renderUI();
  });

  document.getElementById("length-slider").addEventListener("input", (e) => {
    setLength(e.target.value);
  });

  document.getElementById("length-number").addEventListener("change", (e) => {
    setLength(e.target.value);
  });

  document.getElementById("btn-dec").addEventListener("click", () => {
    setLength(state.targetLength - 1);
  });

  document.getElementById("btn-inc").addEventListener("click", () => {
    setLength(state.targetLength + 1);
  });

  document.getElementById("highlight-toggle").addEventListener("change", (e) => {
    state.highlight = e.target.checked;
    renderUI();
  });

  document.getElementById("btn-open-help").addEventListener("click", openHelpModal);
  document.getElementById("btn-close-help").addEventListener("click", closeHelpModal);

  helpModal.addEventListener("click", (e) => {
    if (e.target === helpModal) {
      closeHelpModal();
    }
  });

  document.getElementById("btn-open-doc").addEventListener("click", openDocModal);
  document.getElementById("btn-close-doc").addEventListener("click", closeDocModal);

  docModal.addEventListener("click", (e) => {
    if (e.target === docModal) {
      closeDocModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!helpModal.hidden) closeHelpModal();
      if (!docModal.hidden) closeDocModal();
      if (state.qrOpen) hideTempQr();
    }
  });

  document.querySelectorAll(".doc-lang-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.docLang = tab.dataset.docLang;
      renderDocModal();
    });
  });

  regenerateMain();
});
