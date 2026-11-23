'use strict';
/**
 * agent.js — Assistant IA interactif & Comparateur d'offres
 * Portfolio de Rahma Kefi
 */

(function () {
  // ── 1. Configuration & Détection de l'API Base ──
  const metaApiBase = document.querySelector('meta[name="agent-api-base"]');
  const API_BASE = (metaApiBase && metaApiBase.content ? metaApiBase.content.trim() : '').replace(/\/$/, '');
  const CHAT_ENDPOINT = `${API_BASE}/api/chat`;
  const MATCH_ENDPOINT = `${API_BASE}/api/match`;

  // ── 2. Dictionnaire i18n (FR / EN) ──
  const I18N = {
    en: {
      hero_ask: 'Ask my AI ✦',
      ask_label: 'Ask my AI',
      ask_title: 'Ask about my profile.',
      ask_intro: 'An AI assistant that answers only from my profile. Ask a question, or paste a job post to see how my experience matches it, with evidence and gaps included.',
      tab_chat: 'Ask a question',
      tab_match: 'Match a job post',
      chat_label: 'Your question',
      chat_ph: 'Ask about my projects, skills, availability…',
      send: 'Send',
      match_label: 'Paste the job or internship description',
      match_ph: 'Title, missions, required profile, stack…',
      example: 'Use an example',
      analyse: 'Analyse the match',
      note: 'AI-generated from my portfolio and may be imperfect, so please verify anything important with me directly. Messages and job posts are processed by an LLM provider; job posts are not stored by this site.',
      typing_label: 'Thinking…',
      greeting: "Hi, I answer questions about Rahma's profile. Try one of these:",
      analyzing: 'Analyzing job post against profile…',
      err_conn: 'Unable to reach the assistant. Please verify your connection or try again later.',
      err_rate: 'Hourly request limit reached. Please try again later or contact me directly by email.',
      err_generic: 'An error occurred. Please try again.',
      err_short_job: 'The job description is too short (minimum 80 characters).',
      must_have: 'Must-have requirements',
      nice_to_have: 'Nice-to-have requirements',
      must_met: 'must-have criteria met',
      methodology: 'Deterministic score: Must-have criteria are weighted ×3, Nice-to-have ×1. Evidence quotes are strictly verified against the portfolio.',
      suggestions: [
        'What is your main tech stack?',
        'Tell me about the TenderAI project.',
        'Are you available for a PFE internship in France?',
        'What is your experience with LLMs and AI?'
      ],
      example_job: `We are looking for a Software Engineering Intern - AI & Backend for a 6-month graduation internship (PFE).
Missions:
- Build and optimize LLM pipelines and autonomous agents using Python, FastAPI, and LangChain.
- Develop robust microservices with Spring Boot and REST APIs.
- Secure services with Keycloak and JWT authentication.
- Work with relational databases (PostgreSQL) and containerization with Docker.
Profile:
- Final-year software engineering student.
- Strong fundamentals in Java and Python.
- Hands-on experience with LLMs and prompt engineering.
- Good understanding of microservices architecture.
- Fluent in French and proficient in English (B2+).`
    },
    fr: {
      hero_ask: 'Poser une question à mon IA ✦',
      ask_label: 'Poser une question à mon IA',
      ask_title: 'Questions sur mon profil.',
      ask_intro: 'Un assistant IA qui répond uniquement à partir de mon profil. Posez une question, ou collez une offre pour voir comment mon expérience correspond, avec preuves et manques à l\'appui.',
      tab_chat: 'Poser une question',
      tab_match: 'Comparer une offre',
      chat_label: 'Votre question',
      chat_ph: 'Interrogez l\'IA sur mes projets, compétences, disponibilité…',
      send: 'Envoyer',
      match_label: 'Collez la description du poste ou du stage',
      match_ph: 'Intitulé, missions, profil recherché, stack technique…',
      example: 'Utiliser un exemple',
      analyse: 'Analyser l\'adéquation',
      note: 'Réponses générées par IA à partir de mon profil. En cas de doute, écrivez-moi directement. Les messages et offres sont traités par un fournisseur de LLM et ne sont pas stockés.',
      typing_label: 'Réflexion en cours…',
      greeting: "Bonjour, je réponds aux questions sur le profil de Rahma. Essayez l'un de ces sujets :",
      analyzing: 'Analyse de l\'offre et comparaison au profil…',
      err_conn: 'Impossible de joindre l\'assistant. Vérifiez votre connexion ou réessayez plus tard.',
      err_rate: 'Limite horaire de requêtes atteinte. Réessayez un peu plus tard ou écrivez-moi par email.',
      err_generic: 'Une erreur est survenue. Veuillez réessayer.',
      err_short_job: 'La description de l\'offre est trop courte (minimum 80 caractères).',
      must_have: 'Critères indispensables',
      nice_to_have: 'Critères secondaires (atouts)',
      must_met: 'critères indispensables validés',
      methodology: 'Score déterministe : critères indispensables comptés ×3, secondaires ×1. Les citations de preuves sont strictement vérifiées sur le profil.',
      suggestions: [
        'Quelle est ta stack technique principale ?',
        'Parle-moi du projet TenderAI.',
        'Es-tu disponible pour un stage PFE en France ?',
        'Quelles sont tes compétences en LLM et IA ?'
      ],
      example_job: `Nous recherchons un(e) Stagiaire Ingénieur(e) IA & Backend pour un stage PFE de 5 à 6 mois.
Missions :
- Participer à la conception et au développement de pipelines LLM (FastAPI, LangChain, intégration de modèles).
- Développer des microservices backend performants en Java / Spring Boot.
- Mettre en place des mécanismes d'authentification sécurisés (Keycloak, JWT, RBAC).
- Travailler avec PostgreSQL, Flyway et Docker.
Profil recherché :
- Étudiant(e) en dernière année d'école d'ingénieur en informatique.
- Solides compétences en Java et Python.
- Expérience pratique avec les modèles de langage (LLM, prompt engineering).
- Bonne compréhension des architectures microservices.
- Français courant et bon niveau d'anglais technique (B2).`
    }
  };

  // ── 3. Éléments du DOM ──
  const tabChat = document.getElementById('tab-chat');
  const tabMatch = document.getElementById('tab-match');
  const panelChat = document.getElementById('panel-chat');
  const panelMatch = document.getElementById('panel-match');
  const langButtons = document.querySelectorAll('.ask-lang button');

  const chatLog = document.getElementById('chat-log');
  const chatSuggest = document.getElementById('chat-suggest');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const chatSubmitBtn = chatForm ? chatForm.querySelector('button[type="submit"]') : null;

  const matchForm = document.getElementById('match-form');
  const matchInput = document.getElementById('match-input');
  const matchCount = document.getElementById('match-count');
  const matchExampleBtn = document.getElementById('match-example');
  const matchSubmitBtn = document.getElementById('match-submit');
  const matchResult = document.getElementById('match-result');

  let currentLang = 'en';
  const activeLangBtn = document.querySelector('.ask-lang button[aria-pressed="true"]');
  if (activeLangBtn && activeLangBtn.dataset.lang) {
    currentLang = activeLangBtn.dataset.lang;
  }

  const conversationHistory = [];
  const MAX_HISTORY = 8;

  // ── 4. Gestion de la langue (i18n) ──
  function setLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;

    // Boutons de langue
    langButtons.forEach(btn => {
      const isActive = btn.dataset.lang === lang;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    // Éléments textuels simples
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (I18N[lang][key]) {
        el.textContent = I18N[lang][key];
      }
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      if (I18N[lang][key]) {
        el.setAttribute('placeholder', I18N[lang][key]);
      }
    });

    renderSuggestions();
    // Refresh greeting on language switch (only if still in initial state)
    if (chatLog && chatLog.querySelector('.msg--greeting')) {
      renderGreeting();
    }
  }

  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (lang && lang !== currentLang) {
        setLanguage(lang);
      }
    });
  });

  // ── 5. Gestion des onglets ──
  function switchTab(target) {
    const isChat = target === 'chat';
    if (tabChat && tabMatch && panelChat && panelMatch) {
      tabChat.setAttribute('aria-selected', isChat ? 'true' : 'false');
      tabChat.setAttribute('tabindex', isChat ? '0' : '-1');
      tabMatch.setAttribute('aria-selected', isChat ? 'false' : 'true');
      tabMatch.setAttribute('tabindex', isChat ? '-1' : '0');

      if (isChat) {
        panelChat.removeAttribute('hidden');
        panelMatch.setAttribute('hidden', '');
        chatInput && chatInput.focus();
      } else {
        panelMatch.removeAttribute('hidden');
        panelChat.setAttribute('hidden', '');
        matchInput && matchInput.focus();
      }
    }
  }

  if (tabChat && tabMatch) {
    tabChat.addEventListener('click', () => switchTab('chat'));
    tabMatch.addEventListener('click', () => switchTab('match'));

    tabChat.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { tabMatch.focus(); switchTab('match'); }
    });
    tabMatch.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { tabChat.focus(); switchTab('chat'); }
    });
  }

  // ── 6. Suggestions de questions ──

  // Show a greeting bot message only if the log is empty or has the greeting
  function renderGreeting() {
    if (!chatLog) return;
    // Remove existing greeting if present (for language switch)
    const existing = chatLog.querySelector('.msg--greeting');
    if (existing) existing.remove();
    const greeting = document.createElement('div');
    greeting.className = 'msg msg--bot msg--greeting';
    greeting.textContent = I18N[currentLang].greeting;
    chatLog.prepend(greeting);
  }

  function renderSuggestions() {
    if (!chatSuggest) return;
    chatSuggest.innerHTML = '';
    const list = I18N[currentLang].suggestions || [];
    list.forEach(text => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = text;
      btn.addEventListener('click', () => {
        if (chatInput) {
          chatInput.value = text;
          sendChatMessage(text);
        }
      });
      chatSuggest.appendChild(btn);
    });
  }

  // ── 7. Formatage de texte / Markdown léger ──
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function formatMarkdown(text) {
    const raw = String(text || '').trim();
    if (!raw) return '';

    const paragraphs = raw.split(/\n\s*\n/);
    const htmlParas = paragraphs.map(p => {
      const lines = p.split('\n');
      const isBulletList = lines.every(l => /^\s*[-*•]\s+/.test(l));

      if (isBulletList) {
        const items = lines.map(l => {
          let itemText = l.replace(/^\s*[-*•]\s+/, '');
          itemText = inlineFormat(itemText);
          return `<li>${itemText}</li>`;
        }).join('');
        return `<ul>${items}</ul>`;
      }

      const pContent = lines.map(l => inlineFormat(l)).join('<br>');
      return `<p>${pContent}</p>`;
    });

    return htmlParas.join('');
  }

  function inlineFormat(str) {
    let s = escapeHtml(str);
    // **Gras**
    s = s.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // `Code`
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    // Liens markdown [texte](url)
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    // Liens bruts
    s = s.replace(/(^|[\s(])(https?:\/\/[^\s)]+)/g, '$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>');
    return s;
  }

  // ── 8. Chat : Envoi de message & Streaming ──
  function appendMessage(role, content, isHtml) {
    if (!chatLog) return null;
    const msgDiv = document.createElement('div');
    msgDiv.className = `msg msg--${role}`;
    if (isHtml) {
      msgDiv.innerHTML = content;
    } else {
      msgDiv.innerHTML = formatMarkdown(content);
    }
    chatLog.appendChild(msgDiv);
    chatLog.scrollTop = chatLog.scrollHeight;
    return msgDiv;
  }

  async function sendChatMessage(userText) {
    const text = (userText || '').trim();
    if (!text) return;

    if (chatInput) chatInput.value = '';
    if (chatSubmitBtn) chatSubmitBtn.disabled = true;
    if (chatInput) chatInput.disabled = true;

    // Masquer les suggestions après le premier envoi pour libérer de l'espace
    if (chatSuggest) chatSuggest.style.display = 'none';

    // 1. Bulle utilisateur
    appendMessage('user', text);
    conversationHistory.push({ role: 'user', content: text });
    if (conversationHistory.length > MAX_HISTORY) conversationHistory.shift();

    // 2. Bulle avec indicateur de frappe
    const botMsg = appendMessage('bot', `
      <div class="typing" aria-label="Loading">
        <span></span><span></span><span></span>
      </div>
      <span class="typing-label"></span>
    `, true);

    const typingLabel = botMsg.querySelector('.typing-label');
    const slowTimer = setTimeout(() => {
      if (typingLabel) typingLabel.textContent = I18N[currentLang].typing_label;
    }, 3200);

    let fullResponse = '';

    try {
      const response = await fetch(CHAT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversationHistory })
      });

      clearTimeout(slowTimer);

      if (!response.ok) {
        let errData = {};
        try { errData = await response.json(); } catch (_) {}
        if (errData.error === 'not_configured') {
          throw new Error(currentLang === 'fr' 
            ? "Clé API non configurée. Ajoutez OPENROUTER_API_KEY dans votre fichier .env (en local) ou dans vos variables Vercel."
            : "API key not configured. Please set OPENROUTER_API_KEY in your .env file or Vercel dashboard.");
        }
        if (response.status === 404) {
          throw new Error(currentLang === 'fr'
            ? "Route /api/chat introuvable. Lancez le serveur local avec 'node dev-server.js' et ouvrez http://localhost:3000."
            : "Endpoint /api/chat not found. Make sure to run 'node dev-server.js' and visit http://localhost:3000.");
        }
        if (response.status === 429) {
          throw new Error(I18N[currentLang].err_rate);
        } else if (response.status === 502 || response.status === 503) {
          throw new Error(I18N[currentLang].err_conn);
        } else {
          throw new Error(errData && errData.error ? `Error: ${errData.error}` : I18N[currentLang].err_generic);
        }
      }

      if (!response.body) {
        throw new Error(I18N[currentLang].err_conn);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        fullResponse += chunk;
        botMsg.innerHTML = formatMarkdown(fullResponse);
        chatLog.scrollTop = chatLog.scrollHeight;
      }

      if (!fullResponse.trim()) {
        botMsg.innerHTML = formatMarkdown(I18N[currentLang].err_generic);
      } else {
        conversationHistory.push({ role: 'assistant', content: fullResponse });
        if (conversationHistory.length > MAX_HISTORY) conversationHistory.shift();
      }
    } catch (err) {
      clearTimeout(slowTimer);
      botMsg.className = 'msg msg--error';
      let msg = err.message || I18N[currentLang].err_conn;
      if (window.location.protocol === 'file:' || err.name === 'TypeError') {
        msg = currentLang === 'fr'
          ? "Impossible d'appeler l'API : le serveur local n'est pas lancé. Exécutez 'node dev-server.js' dans le terminal et ouvrez http://localhost:3000."
          : "Cannot connect to the API: local server is not running. Run 'node dev-server.js' in your terminal and open http://localhost:3000.";
      }
      botMsg.innerHTML = `<p>${escapeHtml(msg)}</p>`;
    } finally {
      if (chatSubmitBtn) chatSubmitBtn.disabled = false;
      if (chatInput) {
        chatInput.disabled = false;
        chatInput.focus();
      }
    }
  }

  if (chatForm) {
    chatForm.addEventListener('submit', e => {
      e.preventDefault();
      if (chatInput) {
        sendChatMessage(chatInput.value);
      }
    });
  }

  // ── 9. Comparateur d'offres (Job Match) ──
  function updateMatchCount() {
    if (!matchInput || !matchCount) return;
    const len = matchInput.value.length;
    matchCount.textContent = `${len} / 6000`;
  }

  if (matchInput) {
    matchInput.addEventListener('input', updateMatchCount);
  }

  if (matchExampleBtn) {
    matchExampleBtn.addEventListener('click', () => {
      if (matchInput) {
        matchInput.value = I18N[currentLang].example_job;
        updateMatchCount();
        matchInput.focus();
      }
    });
  }

  function renderMatchResult(data) {
    if (!matchResult) return;
    const score = Math.max(0, Math.min(100, Math.round(data.score || 0)));
    const title = escapeHtml(data.title || (currentLang === 'fr' ? 'Offre analysée' : 'Analyzed Job Post'));
    const company = escapeHtml(data.company || '');
    const summary = formatMarkdown(data.summary || '');
    const mustTotal = data.mustTotal || 0;
    const mustMet = data.mustMet || 0;

    const circumference = 2 * Math.PI * 42; // r=42 -> ~263.89
    const offset = circumference * (1 - score / 100);

    const mustItems = (data.items || []).filter(item => item.importance === 'must');
    const niceItems = (data.items || []).filter(item => item.importance === 'nice');

    function renderItem(item) {
      const icon = item.match === 'yes' ? '✓' : item.match === 'partial' ? '≈' : '✕';
      const label = escapeHtml(item.label || '');
      const badge = escapeHtml(item.category || '');
      const note = item.note ? `<p class="crit-note">${escapeHtml(item.note)}</p>` : '';
      const proof = item.evidence ? `<p class="crit-proof">« ${escapeHtml(item.evidence)} »</p>` : '';

      return `
        <li class="crit" data-match="${item.match}">
          <div class="crit-top">
            <span class="crit-icon" aria-hidden="true">${icon}</span>
            <span class="crit-label">${label}</span>
            ${badge ? `<span class="crit-badge">${badge}</span>` : ''}
          </div>
          ${note}
          ${proof}
        </li>
      `;
    }

    let groupsHtml = '';
    if (mustItems.length > 0) {
      groupsHtml += `
        <div class="match-group">
          <h3>${I18N[currentLang].must_have} <span>(${mustMet}/${mustTotal})</span></h3>
          <ul class="crit-list">
            ${mustItems.map(renderItem).join('')}
          </ul>
        </div>
      `;
    }

    if (niceItems.length > 0) {
      groupsHtml += `
        <div class="match-group">
          <h3>${I18N[currentLang].nice_to_have}</h3>
          <ul class="crit-list">
            ${niceItems.map(renderItem).join('')}
          </ul>
        </div>
      `;
    }

    matchResult.innerHTML = `
      <div class="match-head">
        <div class="score-ring" aria-label="Match score: ${score}%">
          <svg viewBox="0 0 100 100" width="116" height="116">
            <defs>
              <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#FFA07A" />
                <stop offset="50%" stop-color="#FF7A59" />
                <stop offset="100%" stop-color="#FF5E62" />
              </linearGradient>
            </defs>
            <circle class="track" cx="50" cy="50" r="42"></circle>
            <circle class="bar" cx="50" cy="50" r="42"
                    stroke="url(#scoreGrad)"
                    stroke-dasharray="${circumference.toFixed(2)}"
                    stroke-dashoffset="${circumference.toFixed(2)}"></circle>
          </svg>
          <div class="num">${score}<small>%</small></div>
        </div>
        <div>
          <h3 class="match-title">${title}</h3>
          <p class="mono match-meta">
            ${company ? `${company} · ` : ''}${mustMet}/${mustTotal} ${I18N[currentLang].must_met}
          </p>
        </div>
        ${summary ? `<div class="match-summary">${summary}</div>` : ''}
      </div>

      ${groupsHtml}

      <div class="match-foot">
        <p class="mono match-method">${I18N[currentLang].methodology}</p>
      </div>
    `;

    // Animation du cercle de score
    requestAnimationFrame(() => {
      const bar = matchResult.querySelector('.score-ring .bar');
      if (bar) {
        bar.style.strokeDashoffset = offset.toFixed(2);
      }
    });
  }

  if (matchForm) {
    matchForm.addEventListener('submit', async e => {
      e.preventDefault();
      const text = (matchInput ? matchInput.value : '').trim();

      if (text.length < 80) {
        alert(I18N[currentLang].err_short_job);
        return;
      }

      if (matchSubmitBtn) matchSubmitBtn.disabled = true;
      if (matchResult) {
        matchResult.innerHTML = `
          <div class="match-loading">
            <div class="typing" aria-label="Loading"><span></span><span></span><span></span></div>
            <span>${I18N[currentLang].analyzing}</span>
          </div>
        `;
      }

      try {
        const response = await fetch(MATCH_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ job: text, lang: currentLang })
        });

        if (!response.ok) {
          if (response.status === 429) {
            throw new Error(I18N[currentLang].err_rate);
          }
          let errData;
          try { errData = await response.json(); } catch (_) {}
          throw new Error(errData && errData.error ? `Error: ${errData.error}` : I18N[currentLang].err_generic);
        }

        const data = await response.json();
        renderMatchResult(data);
      } catch (err) {
        if (matchResult) {
          let msg = err.message || I18N[currentLang].err_conn;
          if (window.location.protocol === 'file:' || err.name === 'TypeError') {
            msg = currentLang === 'fr'
              ? "Impossible d'appeler l'API : le serveur local n'est pas lancé. Exécutez 'node dev-server.js' dans le terminal et ouvrez http://localhost:3000."
              : "Cannot connect to the API: local server is not running. Run 'node dev-server.js' in your terminal and open http://localhost:3000.";
          }
          matchResult.innerHTML = `
            <div class="msg msg--error">
              <p>${escapeHtml(msg)}</p>
            </div>
          `;
        }
      } finally {
        if (matchSubmitBtn) matchSubmitBtn.disabled = false;
      }
    });
  }

  // ── 10. Initialisation ──
  setLanguage(currentLang);
  updateMatchCount();
  renderGreeting();
})();
