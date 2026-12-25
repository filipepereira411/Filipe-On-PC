# Filipe On PC

Site principal (unificado): https://filipe-onpc.vercel.app/

Este repositório usa **apenas HTML + Node sem dependências** (sem `.hta`, `.exe` ou `.bat`).

- **Filipe (PC) — principal:** `index.html` / https://filipe-onpc.vercel.app/
- **Modo Gato:** `filipe_o_gato.html`
- **Versão Simples:** `Filipe.html`

## Executar TUDO no PC (local)

1. Na pasta do projeto: `npm start` (ou `node server.js`).
2. Abre `http://127.0.0.1:3011` (ou o `index.html`).
3. O Filipe pergunta **“Posso aceder a todo o PC? Autoriza / Recusa”**.
   - **Autorizar** → abre `acessototal_pc.html` e a consola liga-se ao servidor local.
   - **Recusar** → o Filipe continua só a brincar.
4. Na consola: botões **▶ CMD** e **▶ PowerShell**, atalhos (`whoami`, `ipconfig`, `tasklist`, `dir`, `systeminfo`) e confirmação antes de executar.

O servidor escuta só em `127.0.0.1:3011` (não acessível de outros PCs). Para mudar a porta: `$env:PORT=3012; node server.js`.

> Nota: microfone/câmara/TTS na versão web exigem HTTPS e permissão do browser. No site público (Vercel) não há servidor local, por isso a consola mostra “Servidor desligado”.

## Android

Não há `.apk`. No Android, abre o site e escolhe **“Adicionar ao ecrã principal”**.

Variantes/espelhos anteriores:
- https://filipeonpc.vercel.app/
- https://filipeogato.vercel.app/

> Inspirado no conceito de assistente virtual em HTML (referência: canal Broken Arcade Machine / Talking John Dog).
