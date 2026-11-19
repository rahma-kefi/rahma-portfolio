'use strict';
// Route /api/match : compare une offre d'emploi à ton profil et renvoie un score.
// Étape 1 (IA) : extraire les critères de l'offre.
// Étape 2 (IA)  : comparer chaque critère au profil, avec une citation comme preuve.
// Étape 3 (code): calculer le score. Ce n'est PAS l'IA qui donne le pourcentage.

const { checkOrigin, readJson, sendJson, enforceLimits } = require('./_lib/guard');
const { completeJson } = require('./_lib/llm');
const { getProfile } = require('./_lib/profile');
const { extractSystem, compareSystem } = require('./_lib/prompts');

const MIN_CHARS = 80;     // offre trop courte en dessous
const MAX_CHARS = 6000;   // offre trop longue au-dessus
const WEIGHT = { must: 3, nice: 1 };            // un critère indispensable compte 3 fois plus qu'un "plus"
const VALUE = { yes: 1, partial: 0.5, no: 0 };  // valeur de chaque verdict

// Met un texte en minuscules et enlève les accents : "Éducation" devient "education".
// \p{M} désigne les accents une fois le texte décomposé par normalize('NFD'). Le 'u' final est obligatoire.
function normalize(text) {
  return String(text || '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
}

// Découpe un texte en mots d'au moins 3 caractères (en gardant + # . pour C++, C#, Node.js).
function words(text) {
  return normalize(text).match(/[a-z0-9+#.]{3,}/g) || [];
}

// Vérifie que la citation donnée par l'IA existe vraiment dans le profil :
// au moins 70 % de ses mots doivent se trouver dans le profil.
function quoteIsReal(quote, profileWords) {
  const quoteWords = words(quote);
  if (quoteWords.length === 0) return false;
  const found = quoteWords.filter(word => profileWords.has(word)).length;
  return found / quoteWords.length >= 0.7;
}

// Score = 100 x (somme poids x valeur) / (somme des poids), arrondi.
function computeScore(items) {
  const total = items.reduce((sum, item) => sum + WEIGHT[item.importance], 0);
  const obtained = items.reduce((sum, item) => sum + WEIGHT[item.importance] * VALUE[item.match], 0);
  return total === 0 ? 0 : Math.round((100 * obtained) / total);
}

module.exports = async function handler(req, res) {
  if (!checkOrigin(req, res)) return;
  if (!process.env.OPENROUTER_API_KEY) return sendJson(res, 503, { error: 'not_configured' });

  // Lire et vérifier le corps : { job: "texte de l'offre", lang: "fr" }
  let body;
  try {
    body = await readJson(req, 30000);
  } catch (error) {
    return sendJson(res, error.code === 'too_large' ? 413 : 400, { error: 'bad_request' });
  }
  const job = typeof (body && body.job) === 'string' ? body.job.trim() : '';
  const lang = body && body.lang === 'fr' ? 'fr' : 'en';
  if (job.length < MIN_CHARS) return sendJson(res, 400, { error: 'too_short' });
  if (job.length > MAX_CHARS) return sendJson(res, 413, { error: 'too_long', max: MAX_CHARS });

  if (!enforceLimits(req, res, 'match', Number(process.env.MATCH_PER_HOUR || 5))) return;

  try {
    const profile = getProfile();
    const maxTokens = Number(process.env.MATCH_MAX_TOKENS || 2500);
    const deadline = Date.now() + 35000; // les deux appels doivent tenir en 35 secondes

    // ── Étape 1 : extraire les critères (l'IA ne voit pas ton profil ici) ──
    const extracted = await completeJson({
      route: 'match',
      system: extractSystem(lang),
      user: `<job_posting>\n${job}\n</job_posting>`,
      maxTokens,
      deadline,
    });
    if (extracted.is_job_post === false) return sendJson(res, 422, { error: 'not_a_job_post' });

    // Nettoyer : ne jamais faire confiance au JSON de l'IA
    const criteria = (Array.isArray(extracted.criteria) ? extracted.criteria : [])
      .filter(c => c && typeof c.label === 'string' && c.label.trim())
      .slice(0, 12)
      .map((c, index) => ({
        id: index + 1,
        label: c.label.trim().slice(0, 90),
        importance: c.importance === 'nice' ? 'nice' : 'must',
        category: ['skill', 'experience', 'education', 'language', 'other'].includes(c.category) ? c.category : 'other',
      }));
    if (criteria.length < 2) return sendJson(res, 422, { error: 'no_criteria' });

    // ── Étape 2 : comparer chaque critère au profil ──
    const compared = await completeJson({
      route: 'match',
      system: compareSystem(profile, lang),
      user: `<criteria>\n${JSON.stringify(criteria.map(c => ({ id: c.id, label: c.label, category: c.category })))}\n</criteria>`,
      maxTokens,
      deadline,
    });

    const resultById = new Map((Array.isArray(compared.results) ? compared.results : []).map(r => [Number(r && r.id), r]));
    const profileWords = new Set(words(profile));

    const items = criteria.map(criterion => {
      const result = resultById.get(criterion.id) || {};
      let match = ['yes', 'partial', 'no'].includes(result.match) ? result.match : 'no';
      let evidence = typeof result.evidence === 'string' ? result.evidence.trim().slice(0, 200) : '';

      // Anti-invention : une preuve fausse fait baisser le verdict d'un cran et on efface la citation
      if (match !== 'no' && !quoteIsReal(evidence, profileWords)) {
        match = match === 'yes' ? 'partial' : 'no';
        evidence = '';
      }
      if (match === 'no') evidence = '';

      return { ...criterion, match, evidence, note: typeof result.note === 'string' ? result.note.trim().slice(0, 260) : '' };
    });

    // ── Étape 3 : le score est calculé par le code ──
    const must = items.filter(item => item.importance === 'must');
    return sendJson(res, 200, {
      score: computeScore(items),
      title: String(extracted.job_title || '').slice(0, 120),
      company: String(extracted.company || '').slice(0, 120),
      summary: typeof compared.summary === 'string' ? compared.summary.trim().slice(0, 700) : '',
      mustTotal: must.length,
      mustMet: must.filter(item => item.match === 'yes').length,
      items,
    });
  } catch (error) {
    console.error('[match] échec :', error && error.message);
    return sendJson(res, 502, { error: 'llm_unavailable' });
  }
};