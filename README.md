# Filipe On PC

Site principal (unificado): https://filipe-onpc.vercel.app/

Este repositório reúne as variantes do assistente virtual **Filipe** num único site coordenado:

- **Filipe (PC) — principal:** https://filipe-onpc.vercel.app/ (`index.html`)
- **Modo Gato:** https://filipe-onpc.vercel.app/filipe_o_gato.html
- **Versão Simples:** https://filipe-onpc.vercel.app/Filipe.html

## Acesso total ao PC (local)

- `acessototal_pc.html` + `acessototal_pc.hta` — consola local com **CMD** e **PowerShell**, atalhos (`whoami`, `ipconfig`, `tasklist`, `dir`, `systeminfo`) e voz de confirmação.
- Abrir sempre `acessototal_pc.hta` (o `.html` sozinho no browser não tem permissão para executar comandos).
- Ligação ao Filipe: botão **Acesso PC** na barra inferior do site.

## Usar como "executável" (brincar com o Filipe)

- **Windows (.exe):** abrir `Filipe.exe` (na mesma pasta do `index.html`) — abre o Filipe em modo app.
- **Windows (.hta):** abrir `Filipe.hta` (alternativa nativa Windows).
- **Windows (atalho):** `Abrir-Filipe.bat`.
- **Android (.apk):** não incluído neste repo (gerar um APK requer Android SDK/build). No Android, abre o site e escolhe **"Adicionar ao ecrã principal"** para usar como app.

Variantes/espelhos anteriores:
- https://filipeonpc.vercel.app/
- https://filipeogato.vercel.app/

> Inspirado no conceito de assistente virtual em HTML (referência: canal Broken Arcade Machine).
