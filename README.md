# Filipe-On-PC

**Nome único e canónico: `Filipe-On-PC`** — repo `filipepereira411/Filipe-On-PC`, site https://filipe-onpc.vercel.app/. Só este reina; os nomes/espelhos antigos ficam como histórico secundário.

Este repositório usa **HTML + Node** — sem `.hta` ou `.exe`. Para comandos reais há um **servidor integrado sem dependências** (`server-integrado.js`, Node puro) que se descarrega do próprio site e arranca com 1 clique (`Arrancar-Filipe.cmd`), sem servidor externo nem `npm install`.

- **Filipe (PC) — principal:** `index.html` / https://filipe-onpc.vercel.app/
- **Modo Gato:** `filipe_o_gato.html`
- **Versão Simples:** `Filipe.html`

## Modos (do Dayton para Filipe)

| Modo | O que faz |
| --- | --- |
| **🔶 Simulação** | Filipe fala, pisca, ouve e vê **sem mexer no PC**; na consola, os comandos mostram saída simulada. É o modo por omissão no site público. |
| **🟢 Modo real** | Após autorização, ativa microfone, câmara e TTS reais no browser; com o servidor integrado ativo dá acesso ao PC. |
| **▶ CMD (real)** | Abre `acessototal_pc.html` para executar **CMD / PowerShell a sério** via servidor integrado, com confirmação antes de cada comando. |
| **Outros modos (direção ao real)** | Normal, Gatinho (:3), Feliz, A dormir, Gato e Simples — estados interativos que encaminham para o modo real. |

**Comandos reais sem servidor externo:** em `acessototal_pc.html` clica em **⬇ Servidor integrado** (`server-integrado.js`, Node puro, sem Express) e **⚡ Arrancar em 1 clique** (`Arrancar-Filipe.cmd`). Guarda os dois na mesma pasta e faz duplo clique: o site deteta o servidor em `127.0.0.1:3011` e liga-se automaticamente. A ligação é automática a cada 3 s enquanto o modo real estiver selecionado.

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

Histórico (espelhos anteriores, não canónicos):
- https://filipeonpc.vercel.app/
- https://filipeogato.vercel.app/

## Origem: de Dayton para Filipe

> Inspirado no conceito de assistente virtual em HTML do **Dayton** (canal **Broken Arcade Machine**, também ligado a *Talking John Dog*): um PC interativo com quem se fala e que reage a comandos, ficheiros, câmara e microfone.
>
> **Aqui o personagem passa de Dayton para Filipe** — por isso **Filipe-On-PC** / https://filipe-onpc.vercel.app/. É o Filipe quem pede acesso total ao PC, fala, ouve e executa CMD/PowerShell (só no servidor local `127.0.0.1:3011`).
