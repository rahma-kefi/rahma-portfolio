'use strict';
// Protections de l'API : origine de la requête, lecture du corps, limites par visiteur.
// Tout est écrit avec l'API de base de Node.js (req, res), sans bibliothèque.

// Compteurs gardés en mémoire : clé -> { count (nombre de requêtes), resetAt (heure de remise à zéro) }
const counters = new Map();

// Envoie une réponse JSON avec un code HTTP (200, 400, 429...).
function sendJson(res, status, data, extraHeaders) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (extraHeaders) {
    for (const [name, value] of Object.entries(extraHeaders)) res.setHeader(name, value);
  }
  res.end(JSON.stringify(data));
}

// Trouve l'adresse IP du visiteur. Vercel la met dans l'en-tête x-forwarded-for.
function clientIp(req) {
  const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return forwarded || (req.socket && req.socket.remoteAddress) || 'inconnue';
}

// Vérifie la méthode et l'origine. Renvoie true si la requête peut continuer.
function checkOrigin(req, res) {
  // ALLOWED_ORIGINS : liste de sites autorisés, séparés par des virgules (utile si le site est sur GitHub Pages)
  const allowed = (process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
  const origin = req.headers.origin; // le site qui envoie la requête (absent hors navigateur, ex. Postman)

  if (origin) {
    const host = req.headers['x-forwarded-host'] || req.headers.host; // notre propre domaine
    let sameSite = false;
    let isLocalhost = false;
    try {
      const originUrl = new URL(origin);
      sameSite = originUrl.host === host;
      isLocalhost = originUrl.hostname === 'localhost' || originUrl.hostname === '127.0.0.1';
    } catch (_) { /* origine mal formée */ }

    if (allowed.includes(origin) || isLocalhost || sameSite) {
      // CORS : on autorise ce site précis
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      res.setHeader('Access-Control-Max-Age', '86400');
    } else {
      sendJson(res, 403, { error: 'forbidden_origin' });
      return false;
    }
  }
  res.setHeader('Vary', 'Origin');

  if (req.method === 'OPTIONS') { // requête de vérification envoyée par le navigateur avant le POST
    res.statusCode = 204;
    res.end();
    return false;
  }
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'method_not_allowed' }, { Allow: 'POST, OPTIONS' });
    return false;
  }
  return true;
}

// Lit le corps JSON de la requête. maxBytes = taille maximale acceptée.
async function readJson(req, maxBytes) {
  // Sur Vercel (et dans dev-server.js), req.body est déjà lu et transformé en objet.
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') return JSON.parse(req.body);
    return req.body;
  }
  // Sinon on lit le flux nous-mêmes, morceau par morceau.
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBytes) {
      const error = new Error('payload_too_large');
      error.code = 'too_large';
      throw error;
    }
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

// Ajoute 1 au compteur de "key". Renvoie le nouveau total et le temps restant avant remise à zéro.
function hit(key, windowSeconds) {
  const now = Date.now();
  let entry = counters.get(key);
  if (!entry || entry.resetAt <= now) {            // pas de compteur, ou fenêtre terminée : on repart de zéro
    entry = { count: 0, resetAt: now + windowSeconds * 1000 };
    counters.set(key, entry);
  }
  entry.count += 1;
  return { count: entry.count, retryAfter: Math.ceil((entry.resetAt - now) / 1000) };
}

// Applique la limite par IP et le plafond global du jour. Renvoie true si la requête peut continuer.
function enforceLimits(req, res, scope, perIpPerHour) {
  const ip = clientIp(req);

  const perIp = hit(`${scope}:${ip}`, 3600); // fenêtre d'une heure par visiteur
  if (perIp.count > perIpPerHour) {
    sendJson(res, 429, { error: 'rate_limited', retryAfter: perIp.retryAfter }, { 'Retry-After': String(perIp.retryAfter) });
    return false;
  }

  const dailyCap = Number(process.env.DAILY_CAP || 400); // plafond de requêtes par jour, tous visiteurs confondus
  const global = hit(`${scope}:global`, 86400);
  if (global.count > dailyCap) {
    sendJson(res, 429, { error: 'daily_cap_reached', retryAfter: global.retryAfter }, { 'Retry-After': String(global.retryAfter) });
    return false;
  }
  return true;
}

module.exports = { checkOrigin, readJson, sendJson, enforceLimits };
