# EqPass v2.2 — Equation Password PWA (Technical & User Manual)

[← Back to Main README](../README.md) | [Launch Application](../eqpass.html)

**Languages:** **EN** | [IT](./README.it.md) | [ES](./README.es.md) | [FR](./README.fr.md) | [DE](./README.de.md) | [PT](./README.pt.md)

---


**Official URL:** <https://mathfest.it/eqpass.html>  
**Authors:** Irene & Fabrizio ([pivari.com](https://pivari.com))  
**Release:** Version 2.2 (Single-Language Default, Complete Multilingual Manuals & `llms.txt`)

---

## 1. Overview & User Guide

**EqPass** (*Equation Password*) is an installable, offline-capable Progressive Web App (PWA) that generates memorable, high-compliance passwords formatted as **strictly true mathematical equalities (`LHS = RHS`)**.

Unlike random character strings that are hard to recall or simple dictionary words that fail complexity checks, an EqPass password reads as a valid arithmetic equation combining **digits**, **spelled-out number words**, the **four basic arithmetic operations (`+`, `-`, `*`/`x`, `/`)**, and the **equals sign (`=`)**.

### Key Capabilities
- **Single-Language Default (v2.2):** Generates equations exclusively in the currently selected interface language (`EN`, `IT`, `ES`, `FR`, `DE`, `PT`, defaulting to `EN` or `?lang=<code>`). An optional checkbox lets you enable **2-language mixing** whenever desired.
- **Banking & Enterprise Compliance:** Every generated equation is verified in real time against 5 rules:
  1. Minimum length $\ge 8$ characters (configurable from `8` to `32`).
  2. At least 1 uppercase letter (`A–Z`).
  3. At least 1 digit (`0–9`).
  4. At least 1 special character (`+`, `-`, `*`, `/`, `=`).
  5. Strict arithmetic truth (`LHS = RHS`).
- **Copy & Silent Copy:** *Copy* copies to clipboard with a confirmation toast; *Silent Copy* copies without displaying any on-screen confirmation banner (ideal in shared spaces).
- **Local Temporary QR (Zero Network):** Encodes the password locally on `<canvas>` (QR Versions 1–4, ECC L) with a **30-second auto-destruct timer** that wipes the canvas automatically.
- **Strength Index & Detailed Robustness Breakdown:** Displays a `0–100` strength index, raw vs. equation-adjusted entropy in bits, character-class distribution, and theoretical brute-force times across three attack profiles (`10²/s` online throttled, `10¹⁰/s` single consumer GPU, `10¹²/s` multi-GPU cluster).

---

## 2. Expression Syntax & Grammar (`LHS = RHS`)

Every EqPass password must satisfy a formal arithmetic grammar where the Left-Hand Side (`LHS`) and Right-Hand Side (`RHS`) evaluate to the exact same integer value.

### 2.1 Allowed Lexical Tokens
| Token Category | Allowed Symbols / Values | Notes |
| :--- | :--- | :--- |
| **Digits** | `0` – `9` (multi-digit integers supported) | Parsed as base-10 integers. |
| **Number Words** | `0` to `12` in active language(s) | Case-insensitive during parsing; styled via capitalization rules during generation. |
| **Addition / Subtraction** | `+`, `-` | Low precedence (evaluated after `*`, `x`, `/`). |
| **Multiplication** | `*`, `x`, `X` | High precedence; `x`/`X` is normalized to `*`. |
| **Division** | `/` | High precedence; restricted to exact integer division (`a % b === 0`, `b !== 0`). |
| **Equality Separator** | `=` | Must appear **exactly once**, splitting the string into `LHS` and `RHS`. |

### 2.2 Multilingual Number Word Lexicon (`0`–`12`)
| Value | EN | IT | ES | FR | DE | PT |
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

### 2.3 Precedence & Capitalization Schemes
- **Operator Precedence:** Two-pass evaluator. Pass 1 resolves `*` and `/` left-to-right; Pass 2 resolves `+` and `-` left-to-right. Example: `4/4+1=TwO` evaluates `(4 / 4) + 1 = 1 + 1 = 2`, matching `TwO` (`2`).
- **Mnemonic Capitalization Schemes:**
  - `first_and_last`: First and last letter uppercase (`Three+threE=6`).
  - `first_letter`: Initial letter uppercase (`Nine=6+3`).
  - `last_letter`: Final letter uppercase (`2+2+2=siX`).
  - `standout_letter`: Middle/standout letter uppercase (`oNe+2=ThreE`).

---

## 3. Service Worker Offline Behavior (`sw.js`)

EqPass uses a dedicated, zero-dependency Service Worker (`sw.js`) with versioned cache storage (`CACHE_NAME = "eqpass-v2.2.0"`).

### 3.1 Lifecycle & Caching Strategy
1. **`install` Event:** Opens `eqpass-v2.2.0` and pre-caches the 6 core local assets (`./eqpass.html`, `./eqpass.css`, `./eqpass.js`, `./manifest.webmanifest`, `./favicon.png`, `./eqpass-og.jpeg`), then invokes `self.skipWaiting()`.
2. **`activate` Event:** Iterates over all `caches.keys()` and deletes any outdated cache starting with `eqpass-` whose name differs from `eqpass-v2.2.0`, then calls `self.clients.claim()`.
3. **`fetch` Event (Same-Origin GET Only):**
   - **Navigation requests (`request.mode === "navigate"`):** Cache-first fallback with background network refresh (*stale-while-revalidate* behavior). If offline, `./eqpass.html` is served immediately from cache.
   - **Static assets:** Cache-first lookup; on cache miss, fetches from network and stores matching `CORE_ASSETS` responses in `eqpass-v2.2.0`.
4. **Update Notification Banner:** When a new Service Worker transitions to `installed` while an active controller exists, `eqpass.js` displays an accessible banner (`#pwa-update-banner`) allowing the user to trigger `SKIP_WAITING` and reload cleanly.

---

## 4. Web App Manifest Structure (`manifest.webmanifest`)

The `manifest.webmanifest` file configures standalone OS integration on desktop (ChromeOS, Windows, macOS, Linux) and mobile (Android, iOS/iPadOS):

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
- **`start_url` & `scope` (`./eqpass.html`, `./`):** Ensures relative asset resolution works seamlessly both at root deployment and subdirectory hosting (`https://mathfest.it/eqpass.html`).
- **`display: "standalone"`:** Launches EqPass without browser address bars, matching the native Dark (`#0b1020`) or Light (`#f8fafc`) theme dynamically updated via `<meta name="theme-color">`.
- **`icons` & `screenshots`:** References local `./favicon.png` (`192x192` and `512x512` `any maskable`) and `./eqpass-og.jpeg` (`1200x630` wide preview).

---

## 5. Practical Use Cases

1. **Banking & Corporate Portals with Strict Password Policies:** Generates passwords satisfying length, uppercase, digit, and symbol rules without relying on unmemorable random strings.
2. **Air-Gapped & Offline Environments:** Once cached, EqPass works completely offline on laptops, Chromebooks, and smartphones—even in airplane mode.
3. **Cross-Device Password Transfer via Temp QR:** Generate an equation on a desktop computer and scan the local 30-second QR code with your phone camera without sending credentials through cloud notes, email, or messaging apps.
4. **Cybersecurity & Mathematics Education:** Demonstrates operator precedence, Shannon entropy vs. structural predictability, and brute-force keyspace math in classrooms and workshops.
5. **Multilingual Mnemonics (Optional 2-Language Mode):** Users fluent in two languages can enable the 2-language checkbox to combine words like `Three+trE=6` (`EN` + `IT`), increasing lexical search space while keeping the equation intuitive.
