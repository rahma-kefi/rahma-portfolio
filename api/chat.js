'use strict';
// Route /api/chat : reçoit la conversation, renvoie la réponse de l'assistant en streaming.

const { checkOrigin, readJson, sendJson, enforceLimits } = require('./_lib/guard');
const { streamChat } = require('./_lib/llm');
const { getProfile } = require('./_lib/profile');
const { chatSystem } = require('./_lib/prompts');

const MAX_MESSAGES = 8;  // nombre de messages de la conversation que l'on garde
const MAX_CHARS = 600;   // longueur maximale d'un message du visiteur

module.exports = async function handler(req, res) {
  // 1. Méthode et origine
  if (!checkOrigin(req, res)) return;

  // 2. La clé API doit exister
  if (!process.env.OPENROUTER_API_KEY) return sendJson(res, 503, { error: 'not_configured' });

  // 3. Lire et nettoyer le corps de la requête
  let body;
  try {
    body = await readJson(req, 20000);
  } catch (error) {
    return sendJson(res, error.code === 'too_large' ? 413 : 400, { error: 'bad_request' });
  }

  const received = Array.isArray(body && body.messages) ? body.messages : [];
  const messages = received
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-MAX_MESSAGES)
    .map(m => ({ role: m.role, content: m.content.slice(0, m.role === 'user' ? MAX_CHARS : 1500) }));

  // Le dernier message doit venir du visiteur
  if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
    return sendJson(res, 400, { error: 'bad_request' });
  }

  // 4. Limites par visiteur et par jour
  if (!enforceLimits(req, res, 'chat', Number(process.env.CHAT_PER_HOUR || 20))) return;

  // Facultatif : afficher les questions dans les journaux de Vercel (sans adresse IP)
  if (process.env.LOG_QUESTIONS === '1') {
    console.log('[question]', messages[messages.length - 1].content.slice(0, 200).replace(/\s+/g, ' '));
  }

  // 5. Appeler le modèle et renvoyer le texte au fur et à mesure
  let headersSent = false;
  function openStream() {
    if (headersSent) return;
    headersSent = true;
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('X-Accel-Buffering', 'no'); // demande aux intermédiaires de ne pas retenir la réponse
  }

  try {
    await streamChat({
      route: 'chat',
      messages: [{ role: 'system', content: chatSystem(getProfile()) }, ...messages],
      maxTokens: Number(process.env.CHAT_MAX_TOKENS || 1200),
      onToken: text => { openStream(); res.write(text); },
    });
    openStream();
    res.end();
  } catch (error) {
    console.error('[chat] échec :', error && error.message);
    if (!headersSent) return sendJson(res, 502, { error: 'llm_unavailable' });
    res.end(); // la réponse a été coupée en route : le navigateur affichera ce qu'il a reçu
  }
};