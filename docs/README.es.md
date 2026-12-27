# EqPass v2.2 — Contraseña de Ecuación PWA (Manual Técnico y de Uso)

[← Volver al README Principal](../README.md) | [Abrir Aplicación](../eqpass.html)

**Idiomas:** [EN](./README.en.md) | [IT](./README.it.md) | **ES** | [FR](./README.fr.md) | [DE](./README.de.md) | [PT](./README.pt.md)

---


**URL oficial:** <https://mathfest.it/eqpass.html>  
**Autores:** Irene & Fabrizio ([pivari.com](https://pivari.com))  
**Versión:** 2.2 (Idioma único por defecto, manuales completos en `.md` y `llms.txt`)

---

## 1. Descripción General y Guía de Uso

**EqPass** (*Equation Password*) es una Progressive Web App (PWA) instalable y operativa sin conexión que genera contraseñas memorables y conformes a requisitos bancarios formateadas como **igualdades matemáticas verdaderas (`LHS = RHS`)**.

### Características Principales
- **Un solo idioma por defecto (v2.2):** genera ecuaciones exclusivamente en el idioma seleccionado (`EN`, `IT`, `ES`, `FR`, `DE`, `PT`, con `EN` por defecto o mediante `?lang=es`). Una casilla opcional permite activar la **mezcla de 2 idiomas**.
- **Cumplimiento bancario:** verifica longitud $\ge 8$ (`8`–`32`), al menos 1 mayúscula, 1 dígito, 1 símbolo (`+`, `-`, `*`, `/`, `=`) y exactitud matemática (`LHS = RHS`).
- **Copia y Copia silenciosa:** *Copiar* muestra confirmación; *Copia silenciosa* copia al portapapeles sin mensajes en pantalla.
- **QR temporal local (Cero Red):** renderiza un código QR local en `<canvas>` (Versiones 1–4, ECC L) que caduca y se borra automáticamente tras **30 segundos**.
- **Índice de robustez y entropía estimada:** calcula el índice `0–100`, entropía bruta vs. ajustada por estructura y tiempos teóricos de fuerza bruta (`10²/s`, `10¹⁰/s`, `10¹²/s`).

---

## 2. Sintaxis de las Expresiones (`LHS = RHS`)

- **Tokens permitidos:** dígitos (`0`–`9`), números en palabras (`0`–`12`), operadores `+`, `-`, `*`/`x`, `/` (división entera exacta) y exactamente un signo `=`.
- **Precedencia:** `*`, `x` y `/` se evalúan antes que `+` y `-` de izquierda a derecha. Ejemplo: `4/4+1=DoS` $\rightarrow (4/4)+1 = 2$.
- **Esquemas de mayúsculas:** `first_and_last` (`Tres+treS=6`), `first_letter` (`Nueve=6+3`), `last_letter` (`2+2+2=seiS`), `standout_letter` (`uNo+2=TreS`).

---

## 3. Comportamiento Offline del Service Worker (`sw.js`)

1. **`install`:** almacena en `eqpass-v2.2.0` los 6 archivos locales (`eqpass.html`, `eqpass.css`, `eqpass.js`, `manifest.webmanifest`, `favicon.png`, `eqpass-og.jpeg`) y ejecuta `self.skipWaiting()`.
2. **`activate`:** elimina cachés antiguas `eqpass-*` distintas de `eqpass-v2.2.0` y toma control con `self.clients.claim()`.
3. **`fetch`:** estrategia *cache-first* con actualización en segundo plano para navegación (`./eqpass.html`) y caché local para activos estáticos.

---

## 4. Estructura de `manifest.webmanifest`

Define `start_url: "./eqpass.html"`, `scope: "./"`, `display: "standalone"`, colores adaptables (`#0b1020` / `#f8fafc`) e iconos locales (`./favicon.png`, `./eqpass-og.jpeg`).

---

## 5. Casos de Uso

1. **Banca online y portales corporativos** con reglas estrictas de complejidad.
2. **Entornos sin conexión (offline / air-gapped)** en ordenadores, Chromebooks y móviles.
3. **Transferencia local PC $\rightarrow$ móvil** mediante QR temporal de 30 segundos sin pasar por la nube.
4. **Educación en ciberseguridad y matemáticas** (precedencia aritmética, entropía y fuerza bruta).
