# EqPass v2.2 — Gleichungs-Passwort PWA (Technisches & Benutzerhandbuch)

[← Zurück zur Haupt-README](../README.md) | [Anwendung starten](../eqpass.html)

**Sprachen:** [EN](./README.en.md) | [IT](./README.it.md) | [ES](./README.es.md) | [FR](./README.fr.md) | **DE** | [PT](./README.pt.md)

---


**Offizielle URL:** <https://mathfest.it/eqpass.html>  
**Autoren:** Irene & Fabrizio ([pivari.com](https://pivari.com))  
**Version:** 2.2 (Einsprachiger Standard, vollständige `.md`-Handbücher & `llms.txt`)

---

## 1. Überblick & Benutzerhandbuch

**EqPass** (*Equation Password*) ist eine installierbare, offlinefähige Progressive Web App (PWA), die einprägsame, bankenkonforme Passwörter als **streng wahre mathematische Gleichungen (`LHS = RHS`)** erzeugt.

### Hauptfunktionen
- **Einsprachiger Standard (v2.2):** Erzeugt Gleichungen standardmäßig nur in der gewählten Sprache (`EN`, `IT`, `ES`, `FR`, `DE`, `PT`, Standard `EN` oder `?lang=de`). Ein optionales Kontrollkästchen aktiviert den **2-Sprachen-Modus**.
- **Banken- und Compliance-Prüfung:** Länge $\ge 8$ (`8`–`32`), mindestens 1 Großbuchstabe, 1 Ziffer, 1 Sonderzeichen (`+`, `-`, `*`, `/`, `=`) und exakte Gleichheit (`LHS = RHS`).
- **Kopieren & Leise Kopie:** *Kopieren* zeigt eine Bestätigung; *Leise Kopie* kopiert ohne Bildschirmmeldung.
- **Lokaler Zeit-QR (Kein Netzwerk):** Erzeugt lokal auf `<canvas>` einen QR-Code (Versionen 1–4, ECC L) mit automatischer Löschung nach **30 Sekunden**.
- **Stärke-Index & Entropieanalyse:** Bewertet den Index `0–100`, Roh- vs. Gleichungsentropie und theoretische Brute-Force-Zeiten (`10²/s`, `10¹⁰/s`, `10¹²/s`).

---

## 2. Ausdruckssyntax (`LHS = RHS`)

- **Erlaubte Token:** Ziffern (`0`–`9`), Zahlwörter (`0`–`12`), Operatoren `+`, `-`, `*`/`x`, `/` (exakte ganzzahlige Division) und genau ein `=`.
- **Operatorrangfolge:** `*`, `x` und `/` vor `+` und `-` von links nach rechts. Beispiel: `4/4+1=ZweI` $\rightarrow (4/4)+1 = 2$.
- **Großbuchstaben-Schemata:** `first_and_last` (`Drei+dreI=6`), `first_letter` (`Neun=6+3`), `last_letter` (`2+2+2=sechS`), `standout_letter` (`einS+2=DreI`).

---

## 3. Offline-Verhalten des Service Workers (`sw.js`)

1. **`install`:** Speichert die 6 lokalen Kernressourcen (`eqpass.html`, `eqpass.css`, `eqpass.js`, `manifest.webmanifest`, `favicon.png`, `eqpass-og.jpeg`) im Cache `eqpass-v2.2.0` und ruft `self.skipWaiting()` auf.
2. **`activate`:** Löscht veraltete `eqpass-*`-Caches und übernimmt Clients via `self.clients.claim()`.
3. **`fetch`:** *Cache-first*-Strategie mit Hintergrundaktualisierung für Navigationen und sofortiger Offline-Auslieferung.

---

## 4. Aufbau von `manifest.webmanifest`

Definiert `start_url: "./eqpass.html"`, `scope: "./"`, `display: "standalone"`, Theme-Farben (`#0b1020` / `#f8fafc`) sowie lokale Icons (`./favicon.png`, `./eqpass-og.jpeg`).

---

## 5. Anwendungsfälle

1. **Online-Banking & Unternehmensportale** mit strengen Passwortrichtlinien.
2. **Offline- und Air-Gapped-Umgebungen** auf Desktop, Chromebook und Smartphone.
3. **Lokale Passwortübertragung (PC $\rightarrow$ Smartphone)** per 30-Sekunden-QR ohne Cloud-Dienste.
4. **IT-Sicherheits- und Mathematikunterricht** (Operatorrangfolge, Entropie und Brute-Force-Berechnung).
