// Servidor integrado do Filipe-On-PC — Node puro, SEM dependências (sem Express).
// Arranque: node server-integrado.js  → http://127.0.0.1:3011
// Podes descarregar este ficheiro diretamente do site e dar duplo clique em Arrancar-Filipe.cmd.
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawn } = require('child_process');

const HOST = '127.0.0.1';
const PORT = Number(process.env.PORT || 3011);
const ROOT = __dirname;
const MAX_OUT = 2 * 1024 * 1024;
const TIMEOUT = 30000;
const PAGES = new Set([
  'index.html',
  'Filipe.html',
  'filipe_o_gato.html',
  'filipeonpc.html',
  'acessototal_pc.html'
]);

function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');
}
function json(res, code, obj) {
  cors(res);
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}
function sendFile(res, file) {
  const full = path.join(ROOT, file);
  if (!PAGES.has(file) || !fs.existsSync(full)) {
    cors(res);
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Página não encontrada');
  }
  cors(res);
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  fs.createReadStream(full).pipe(res);
}
function run(exe, args) {
  return new Promise((resolve) => {
    const child = spawn(exe, args, { cwd: ROOT, windowsHide: true });
    let out = '', err = '', killed = false;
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
    child.stdout.on('data', d => add('out', d.toString()));
    child.stderr.on('data', d => add('err', d.toString()));
    const timer = setTimeout(() => {
      killed = true;
      child.kill();
      err += '\n[TIMEOUT — 30 s]';
    }, TIMEOUT);
    child.on('close', code => {
      clearTimeout(timer);
      resolve({ stdout: out, stderr: err, code: code == null ? 1 : code });
    });
    child.on('error', e => {
      clearTimeout(timer);
      resolve({ stdout: out, stderr: err + e.message, code: 1 });
    });
  });
}
function body(req) {
  return new Promise((resolve) => {
    let s = '';
    req.on('data', d => { s += d; if (s.length > 1024 * 1024) req.destroy(); });
    req.on('end', () => { try { resolve(JSON.parse(s || '{}')); } catch (e) { resolve({}); } });
  });
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://' + HOST + ':' + PORT);
  if (req.method === 'OPTIONS') { cors(res); res.writeHead(204); return res.end(); }
  if (url.pathname === '/api/status') {
    return json(res, 200, {
      ok: true,
      user: os.userInfo().username,
      host: os.hostname(),
      cwd: ROOT,
      plataforma: process.platform,
      node: process.version,
      servidor: 'integrado (sem dependências)'
    });
  }
  if (url.pathname === '/api/cmd' && req.method === 'POST') {
    const b = await body(req);
    const cmd = String(b.cmd || '');
    if (!cmd.trim()) return json(res, 400, { erro: 'Comando vazio' });
    return json(res, 200, await run('cmd.exe', ['/d', '/s', '/c', cmd]));
  }
  if (url.pathname === '/api/ps' && req.method === 'POST') {
    const b = await body(req);
    const cmd = String(b.cmd || '');
    if (!cmd.trim()) return json(res, 400, { erro: 'Comando vazio' });
    return json(res, 200, await run('powershell.exe', [
      '-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', cmd.trim() + ' ; exit'
    ]));
  }
  if (req.method === 'GET') {
    const page = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname.slice(1));
    return sendFile(res, page);
  }
  json(res, 404, { erro: 'Rota não encontrada' });
}).listen(PORT, HOST, () => {
  console.log('Filipe // servidor INTEGRADO (sem dependências): http://' + HOST + ':' + PORT);
  console.log('Pasta: ' + ROOT);
});
