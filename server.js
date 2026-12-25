// Servidor local do Filipe — Express — executar CMD/PowerShell a partir do HTML.
// Arrancar: node server.js  → http://127.0.0.1:3011
const express = require('express');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawn } = require('child_process');

const app = express();
const HOST = '127.0.0.1';
const PORT = Number(process.env.PORT || 3011);
const ROOT = __dirname;
const MAX_OUT = 2 * 1024 * 1024;
const TIMEOUT = 30000;

// Lista de páginas permitidas (sempre aqui no topo, apenas uma vez)
const PAGES = new Set([
  'index.html',
  'Filipe.html',
  'filipe_o_gato.html',
  'filipeonpc.html',
  'acessototal_pc.html',
  'nova_pagina.html' // <-- Substitua pelo nome real do seu ficheiro HTML
]);

app.use((req, res, next) => {
  res.set({
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'no-store'
  });
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.use(express.json({ limit: '1mb' }));

function run(exe, args) {
  return new Promise((resolve) => {
    const child = spawn(exe, args, { cwd: ROOT, windowsHide: true });
    let out = '';
    let err = '';
    let killed = false;

    const add = (which, chunk) => {
      if (killed) return;
      if (out.length + err.length + chunk.length > MAX_OUT) {
        killed = true;
        child.kill();
        err += '\n[SAÍDA TRUNCADA — limite 2 MB]';
        return;
      }
      if (which === 'out') out += chunk; else err += chunk;
    };

    child.stdout.on('data', (d) => add('out', d.toString()));
    child.stderr.on('data', (d) => add('err', d.toString()));

    const timer = setTimeout(() => {
      killed = true;
      child.kill();
      err += '\n[TIMEOUT — 30 s]';
    }, TIMEOUT);

    child.on('close', (code) => {
      clearTimeout(timer);
      resolve({ stdout: out, stderr: err, code: code == null ? 1 : code });
    });
    child.on('error', (e) => {
      clearTimeout(timer);
      resolve({ stdout: out, stderr: err + e.message, code: 1 });
    });
  });
}

app.get('/api/status', (req, res) => {
  res.json({
    ok: true,
    user: os.userInfo().username,
    host: os.hostname(),
    cwd: ROOT,
    plataforma: process.platform,
    node: process.version
  });
});

app.post('/api/cmd', async (req, res) => {
  const cmd = String(req.body?.cmd || '');
  if (!cmd.trim()) return res.status(400).json({ erro: 'Comando vazio' });
  const r = await run('cmd.exe', ['/d', '/s', '/c', cmd]);
  res.json(r);
});

app.post('/api/ps', async (req, res) => {
  const cmd = String(req.body?.cmd || '');
  if (!cmd.trim()) return res.status(400).json({ erro: 'Comando vazio' });
  const r = await run('powershell.exe', [
    '-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', cmd.trim() + ' ; exit'
  ]);
  res.json(r);
});

app.get(['/', '/:page'], (req, res) => {
  const file = req.params.page || 'index.html';
  if (!PAGES.has(file)) {
    return res.status(404).type('text/plain; charset=utf-8').send('Página não encontrada');
  }
  const full = path.join(ROOT, file);
  if (!fs.existsSync(full)) {
    return res.status(404).type('text/plain; charset=utf-8').send('Ficheiro em falta');
  }
  res.sendFile(full);
});

app.use((err, req, res, next) => {
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ erro: 'Pedido demasiado grande' });
  }
  if (err instanceof SyntaxError) {
    return res.status(400).json({ erro: 'JSON inválido' });
  }
  res.status(500).json({ erro: err.message });
});

app.listen(PORT, HOST, () => {
  console.log('Filipe // servidor Express local: http://' + HOST + ':' + PORT);
  console.log('Pasta: ' + ROOT);
});
