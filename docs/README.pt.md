# EqPass v2.2 — Senha de Equação PWA (Manual Técnico e de Utilização)

[← Voltar ao README Principal](../README.md) | [Abrir Aplicação](../eqpass.html)

**Idiomas:** [EN](./README.en.md) | [IT](./README.it.md) | [ES](./README.es.md) | [FR](./README.fr.md) | [DE](./README.de.md) | **PT**

---


**URL oficial:** <https://mathfest.it/eqpass.html>  
**Autores:** Irene & Fabrizio ([pivari.com](https://pivari.com))  
**Versão:** 2.2 (Idioma único por padrão, manuais completos em `.md` e `llms.txt`)

---

## 1. Visão Geral e Guia de Utilização

**EqPass** (*Equation Password*) é uma Progressive Web App (PWA) instalável e funcional offline que gera senhas memoráveis e conformes com requisitos bancários formatadas como **igualdades matemáticas verdadeiras (`LHS = RHS`)**.

### Funcionalidades Principais
- **Idioma único por padrão (v2.2):** gera equações exclusivamente no idioma selecionado (`EN`, `IT`, `ES`, `FR`, `DE`, `PT`, padrão `EN` ou `?lang=pt`). Uma opção permite ativar a **mistura de 2 idiomas**.
- **Conformidade bancária:** comprimento $\ge 8$ (`8`–`32`), pelo menos 1 maiúscula, 1 dígito, 1 símbolo (`+`, `-`, `*`, `/`, `=`) e igualdade exata (`LHS = RHS`).
- **Copiar e Cópia silenciosa:** *Copiar* mostra confirmação; *Cópia silenciosa* copia sem aviso na tela.
- **QR temporário local (Zero Rede):** gera localmente em `<canvas>` um código QR (Versões 1–4, ECC L) que expira e limpa após **30 segundos**.
- **Índice de robustez e entropia estimada:** calcula o índice `0–100`, entropia bruta vs. ajustada e tempos teóricos de força bruta (`10²/s`, `10¹⁰/s`, `10¹²/s`).

---

## 2. Sintaxe das Expressões (`LHS = RHS`)

- **Tokens permitidos:** dígitos (`0`–`9`), números por extenso (`0`–`12`), operadores `+`, `-`, `*`/`x`, `/` (divisão inteira exata) e exatamente um sinal `=`.
- **Precedência:** `*`, `x` e `/` avaliados antes de `+` e `-` da esquerda para a direita. Exemplo: `4/4+1=DoiS` $\rightarrow (4/4)+1 = 2$.
- **Esquemas de maiúsculas:** `first_and_last` (`Tres+treS=6`), `first_letter` (`Nove=6+3`), `last_letter` (`2+2+2=seiS`), `standout_letter` (`uM+2=TreS`).

---

## 3. Comportamento Offline do Service Worker (`sw.js`)

1. **`install`:** armazena no cache `eqpass-v2.2.0` os 6 arquivos locais (`eqpass.html`, `eqpass.css`, `eqpass.js`, `manifest.webmanifest`, `favicon.png`, `eqpass-og.jpeg`) e executa `self.skipWaiting()`.
2. **`activate`:** remove caches antigos `eqpass-*` e ativa `self.clients.claim()`.
3. **`fetch`:** estratégia *cache-first* com atualização em segundo plano para navegação e resposta imediata offline.

---

## 4. Estrutura do `manifest.webmanifest`

Define `start_url: "./eqpass.html"`, `scope: "./"`, `display: "standalone"`, cores de tema (`#0b1020` / `#f8fafc`) e ícones locais (`./favicon.png`, `./eqpass-og.jpeg`).

---

## 5. Casos de Uso

1. **Bancos online e portais corporativos** com políticas rígidas de senhas.
2. **Ambientes offline / air-gapped** em computadores, Chromebooks e smartphones.
3. **Transferência local PC $\rightarrow$ celular** via QR temporário de 30 segundos sem passar pela nuvem.
4. **Educação em cibersegurança e matemática** (precedência aritmética, entropia e força bruta).
