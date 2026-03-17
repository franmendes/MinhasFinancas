# 🧪 Testes End‑to‑End com Playwright

Este projeto utiliza **Playwright** para realizar testes automatizados de interface (E2E). Abaixo você encontrará instruções completas para instalação, execução e boas práticas.

---

## 📌 Pré‑requisitos

Antes de começar, certifique‑se de que você tem instalado:

- **Node.js** (versão 16 ou superior)
- **npm**

Para verificar:

```bash
node -v
npm -v
```

---

## 🚀 Instalação do projeto

1. Instale as dependências:

```bash
npm install
```

2. Instale os navegadores necessários do Playwright:

```bash
npx playwright install
```

---

## ▶️ Executando os testes

### 🔹 Rodar todos os testes

```bash
npx playwright test
```

### 🔹 Rodar um teste específico

```bash
npx playwright test nome-do-arquivo.spec.ts
```

---

## 🖥️ Modo _UI_ (interface gráfica)

```bash
npx playwright test --ui
```

---

## 🐞 Modo debug

```bash
npx playwright test --debug
```

---

## 📸 Relatórios

Após rodar os testes, abra o relatório:

```bash
npx playwright show-report
```

---
