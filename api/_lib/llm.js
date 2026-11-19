'use strict';
// Appelle OpenRouter. Essaie les modèles de ta liste l'un après l'autre (fallback).
// Important : on ne lit que le champ "content" de la réponse. Le champ "reasoning"
// (la réflexion des modèles de raisonnement) est ignoré et n'est jamais montré au visiteur.

const BASE_URL = (process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1').replace(/\/$/, '');

// Modèles gratuits d'OpenRouter par défaut si non spécifiés dans l'environnement
// openrouter/free route automatiquement vers le meilleur modèle gratuit disponible
const DEFAULT_FREE_MODELS = [
  'openrouter/free',
  'meta-llama/llama-3.3-70b-instruct:free',
  'google/gemini-2.0-flash-exp:free',
  'qwen/qwen-2.5-72b-instruct:free'
];

// Renvoie la liste des modèles pour une route : 'chat' ou 'match'.
// Cherche d'abord LLM_MODELS_CHAT (ou LLM_MODELS_MATCH), sinon LLM_MODELS, sinon fallback gratuit.
function getModels(route) {
  const raw = process.env['LLM_MODELS_' + route.toUpperCase()] || process.env.LLM_MODELS || '';
  const parsed = raw.split(',').map(s => s.trim()).filter(Boolean);
  return parsed.length > 0 ? parsed : DEFAULT_FREE_MODELS;
}

// Prépare le corps de la requête envoyée à OpenRouter.
function buildBody(model, { messages, maxTokens, temperature, stream, json }) {
  const body = { model, messages, max_tokens: maxTokens, temperature, stream };
  if (json) body.response_format = { type: 'json_object' };
  if (process.env.LLM_REASONING_EFFORT) {
    body.reasoning = { effort: process.env.LLM_REASONING_EFFORT };
  }
  return body;
}

// Envoie la requête. timeoutMs = délai maximal avant d'abandonner.
function post(body, timeoutMs) {
  const referer = process.env.APP_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000');
  return fetch(`${BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': referer,
      'X-Title': 'Rahma Kefi Portfolio Assistant',
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeoutMs),
  });
}

// Extrait l'objet JSON d'un texte, même si le modèle ajoute une phrase autour.
function parseJsonLoose(text) {
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start === -1 || end <= start) throw new Error('aucun JSON dans la réponse');
  return JSON.parse(text.slice(start, end + 1));
}

// Demande une réponse JSON complète (sans streaming). Utilisé par le matching.
async function completeJson({ route, system, user, maxTokens, deadline }) {
  const models = getModels(route);
  if (models.length === 0) throw new Error('aucun modèle configuré');

  let lastError;
  for (const model of models) {
    const remaining = deadline - Date.now();
    if (remaining < 3000) break;
    try {
      console.log(`[match] tentative avec modèle : ${model}`);
      const response = await post(buildBody(model, {
        messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
        maxTokens, temperature: 0, stream: false, json: true,
      }), Math.min(25000, remaining));

      if (!response.ok) {
        let errDetail = '';
        try {
          const errData = await response.json();
          errDetail = errData.error?.message || JSON.stringify(errData);
        } catch (_) {}
        throw new Error(`${model} : HTTP ${response.status}${errDetail ? ` (${errDetail})` : ''}`);
      }

      const data = await response.json();
      const text = data.choices?.[0]?.message?.content;
      if (!text || !text.trim()) throw new Error(`${model} : réponse vide`);
      return parseJsonLoose(text);
    } catch (error) {
      console.warn(`[match] échec de ${model} :`, error.message);
      lastError = error;
    }
  }
  throw lastError || new Error('délai dépassé');
}

// Demande une réponse en streaming. onToken(texte) est appelé à chaque morceau de réponse.
async function streamChat({ route, messages, maxTokens, temperature = 0.4, onToken }) {
  const models = getModels(route);
  if (models.length === 0) throw new Error('aucun modèle configuré');

  let lastError;
  for (const model of models) {
    let started = false;
    try {
      console.log(`[chat] tentative avec modèle : ${model}`);
      const response = await post(buildBody(model, { messages, maxTokens, temperature, stream: true }), 45000);

      if (!response.ok || !response.body) {
        let errDetail = '';
        try {
          const errData = await response.json();
          errDetail = errData.error?.message || JSON.stringify(errData);
        } catch (_) {}
        throw new Error(`${model} : HTTP ${response.status}${errDetail ? ` (${errDetail})` : ''}`);
      }

      const decoder = new TextDecoder();
      let buffer = '';

      for await (const chunk of response.body) {
        buffer += decoder.decode(chunk, { stream: true });

        let newline;
        while ((newline = buffer.indexOf('\n')) !== -1) {
          const line = buffer.slice(0, newline).trim();
          buffer = buffer.slice(newline + 1);
          if (!line.startsWith('data:')) continue;

          const payload = line.slice(5).trim();
          if (payload === '[DONE]') {
            if (!started) throw new Error(`${model} : réponse vide`);
            console.log(`[chat] succès avec modèle : ${model}`);
            return;
          }
          let json;
          try { json = JSON.parse(payload); } catch (_) { continue; }
          if (json.error) throw new Error(`${model} : ${json.error.message || 'erreur du flux'}`);

          const text = json.choices?.[0]?.delta?.content;
          if (text) {
            started = true;
            onToken(text);
          }
        }
      }
      if (!started) throw new Error(`${model} : réponse vide`);
      console.log(`[chat] succès avec modèle : ${model}`);
      return;
    } catch (error) {
      console.warn(`[chat] échec de ${model} :`, error.message);
      lastError = error;
      if (started) throw error;
    }
  }
  throw lastError || new Error('aucun modèle disponible');
}

module.exports = { completeJson, streamChat };
