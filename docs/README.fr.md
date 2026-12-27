# EqPass v2.2 — Mot de Passe Équation PWA (Manuel Technique et d'Utilisation)

[← Retour au README Principal](../README.md) | [Ouvrir l'Application](../eqpass.html)

**Langues :** [EN](./README.en.md) | [IT](./README.it.md) | [ES](./README.es.md) | **FR** | [DE](./README.de.md) | [PT](./README.pt.md)

---


**URL officielle :** <https://mathfest.it/eqpass.html>  
**Auteurs :** Irene & Fabrizio ([pivari.com](https://pivari.com))  
**Version :** 2.2 (Langue unique par défaut, manuels complets en `.md` et `llms.txt`)

---

## 1. Présentation et Guide d'Utilisation

**EqPass** (*Equation Password*) est une Progressive Web App (PWA) installable et utilisable hors ligne qui génère des mots de passe mémorisables conformes aux exigences bancaires sous forme d'**égalités mathématiques strictement vraies (`LHS = RHS`)**.

### Fonctionnalités Principales
- **Une seule langue par défaut (v2.2) :** génère les équations uniquement dans la langue active (`EN`, `IT`, `ES`, `FR`, `DE`, `PT`, `EN` par défaut ou `?lang=fr`). Une case optionnelle permet d'activer le **mélange de 2 langues**.
- **Conformité bancaire :** longueur $\ge 8$ (`8`–`32`), au moins 1 majuscule, 1 chiffre, 1 caractère spécial (`+`, `-`, `*`, `/`, `=`) et égalité exacte (`LHS = RHS`).
- **Copie et Copie silencieuse :** *Copier* affiche une confirmation ; *Copie silencieuse* copie sans message à l'écran.
- **QR temporaire local (Zéro Réseau) :** génère un QR code local sur `<canvas>` (Versions 1–4, ECC L) qui expire et s'efface après **30 secondes**.
- **Indice de robustesse et entropie estimée :** score `0–100`, entropie brute vs ajustée et temps théoriques de force brute (`10²/s`, `10¹⁰/s`, `10¹²/s`).

---

## 2. Syntaxe des Expressions (`LHS = RHS`)

- **Jetons autorisés :** chiffres (`0`–`9`), nombres en lettres (`0`–`12`), opérateurs `+`, `-`, `*`/`x`, `/` (division entière exacte) et un unique signe `=`.
- **Priorité opératoire :** `*`, `x` et `/` avant `+` et `-` de gauche à droite. Exemple : `4/4+1=DeuX` $\rightarrow (4/4)+1 = 2$.
- **Schémas de majuscules :** `first_and_last` (`Trois+troiS=6`), `first_letter` (`Neuf=6+3`), `last_letter` (`2+2+2=siX`), `standout_letter` (`uN+2=TroiS`).

---

## 3. Fonctionnement Hors Ligne du Service Worker (`sw.js`)

1. **`install` :** met en cache dans `eqpass-v2.2.0` les 6 ressources locales (`eqpass.html`, `eqpass.css`, `eqpass.js`, `manifest.webmanifest`, `favicon.png`, `eqpass-og.jpeg`) et appelle `self.skipWaiting()`.
2. **`activate` :** supprime les anciens caches `eqpass-*` obsolètes et active `self.clients.claim()`.
3. **`fetch` :** stratégie *cache-first* avec mise à jour en arrière-plan pour la navigation et service local immédiat hors connexion.

---

## 4. Structure de `manifest.webmanifest`

Configure `start_url: "./eqpass.html"`, `scope: "./"`, `display: "standalone"`, les couleurs de thème (`#0b1020` / `#f8fafc`) et les icônes locales (`./favicon.png`, `./eqpass-og.jpeg`).

---

## 5. Cas d'Usage

1. **Services bancaires et portails professionnels** exigeant une complexité élevée.
2. **Utilisation hors ligne (mode avion / air-gapped)** sur ordinateur, Chromebook et smartphone.
3. **Transfert local PC $\rightarrow$ smartphone** via QR temporaire de 30 secondes sans transit réseau.
4. **Pédagogie en cybersécurité et mathématiques** (priorité des opérations, entropie et force brute).
