# EqPass (v2.2) — Equation Password PWA & Entropy Analyzer

**EqPass** (*Equation Password*) is an installable, 100% client-side, offline-capable Progressive Web App (PWA) that generates memorable, high-compliance passwords formatted as **strictly true mathematical equalities (`LHS = RHS`)**.

**Official URL:** <https://mathfest.it/eqpass.html>  
**Authors:** Irene & Fabrizio Pivari ([pivari.com](https://pivari.com))  
**Release:** Version 2.2 (Single-Language Default, `docs/` Multilingual Manuals & `llms.txt`)

---

## 🌐 Multilingual Documentation / Documentazione Multilingua

Select your preferred language to read the complete technical manual, expression syntax grammar, Service Worker lifecycle, and user guide:

| Language | Code | Documentation File |
| :--- | :---: | :--- |
| 🇬🇧 **English** | `en` | [Read English Manual](./docs/README.en.md) |
| 🇮🇹 **Italiano** | `it` | [Leggi il Manuale in Italiano](./docs/README.it.md) |
| 🇪🇸 **Español** | `es` | [Leer el Manual en Español](./docs/README.es.md) |
| 🇫🇷 **Français** | `fr` | [Lire le Manuel en Français](./docs/README.fr.md) |
| 🇩🇪 **Deutsch** | `de` | [Deutsches Handbuch lesen](./docs/README.de.md) |
| 🇵🇹 **Português** | `pt` | [Ler o Manual em Português](./docs/README.pt.md) |

---

## 📁 Project Structure (v2.2)

```text
eqpass/
├── eqpass.html             # Semantic HTML5 UI, JSON-LD & hreflang metadata
├── eqpass.css              # Responsive Dark/Light theme & syntax highlighting
├── eqpass.js               # Arithmetic engine, entropy model & QR canvas renderer
├── manifest.webmanifest    # Standalone PWA manifest
├── sw.js                   # Offline cache-first Service Worker (eqpass-v2.2.0)
├── llms.txt                # AI & LLM indexing metadata (root standard)
├── README.md               # Main entry point & language index
└── docs/                   # Localized technical & user documentation
    ├── README.en.md
    ├── README.it.md
    ├── README.es.md
    ├── README.fr.md
    ├── README.de.md
    └── README.pt.md
```

---

## ✨ What's New in Version 2.2

* **Single-Language Default:** Generates equations exclusively in the active interface language (`EN`, `IT`, `ES`, `FR`, `DE`, `PT`, defaulting to `EN` or `?lang=<code>`), with an optional toggle to enable **2-language mixing**.
* **Scalable `docs/` Documentation Architecture:** All 6 complete technical & user manuals live inside `./docs/` (`README.en.md`, `README.it.md`, `README.es.md`, `README.fr.md`, `README.de.md`, `README.pt.md`), keeping the repository root clean and ready for future languages.
* **AI/LLM Indexing (`llms.txt`):** Root `llms.txt` updated to reference all localized documentation files under `./docs/`.
* **Complete Cryptographic & PWA Diagnostics:** Includes strict `LHS = RHS` verification, silent copy, zero-network 30-second self-wiping QR transfer, raw vs. structure-adjusted entropy comparison, and 3-tier brute-force estimation.

---

## 📄 License

Distributed under the **MIT License**.
