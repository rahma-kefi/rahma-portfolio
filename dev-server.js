'use strict';
/**
 * dev-server.js — Serveur local de test sans dépendances externes.
 * Lance les fichiers statiques ET les fonctions /api/chat et /api/match.
 * 
 * Utilisation :
 *   node dev-server.js
 * Puis ouvrir http://localhost:3000 dans le navigateur.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

// Chargement d'un fichier .env ou .env.txt s'il existe
const possibleEnvFiles = ['.env', '.env.txt'];
for (const envFile of possibleEnvFiles) {
  const envPath = path.join(__dirname, envFile);
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    envContent.split('\n').forEach(line => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) return;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx !== -1) {
        const key = trimmed.slice(0, eqIdx).trim();
        const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
        if (!process.env[key]) {
          process.env[key] = val;
        }
      }
    });
    console.log(`✓ Variables chargées depuis ${envFile}`);
    break;
  }
}

const PORT = process.env.PORT || 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg':  'image/svg+xml',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png':  'image/png',
  '.pdf':  'application/pdf',
  '.ico':  'image/x-icon',
};

const chatHandler = require('./api/chat');
const matchHandler = require('./api/match');

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // 1. Routes API
  if (pathname === '/api/chat') {
    return chatHandler(req, res);
  }
  if (pathname === '/api/match') {
    return matchHandler(req, res);
  }

  // 2. Fichiers statiques
  let relativePath = pathname === '/' ? 'index.html' : pathname.replace(/^\//, '');
  const filePath = path.join(__dirname, relativePath);

  // Sécurité : interdire l'accès hors du dossier
  if (!filePath.startsWith(__dirname)) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const mime = MIME_TYPES[ext] || 'application/octet-stream';
    res.setHeader('Content-Type', mime);
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`\n=================================================`);
  console.log(`🚀 Serveur de développement démarré avec succès !`);
  console.log(`👉 Ouvrez votre navigateur sur : http://localhost:${PORT}`);
  console.log(`=================================================\n`);
  if (!process.env.OPENROUTER_API_KEY) {
    console.warn(`⚠️  Attention : OPENROUTER_API_KEY n'est pas configurée dans .env`);
    console.warn(`   Créez un fichier .env avec : OPENROUTER_API_KEY=votre_cle_ici\n`);
  }
});
