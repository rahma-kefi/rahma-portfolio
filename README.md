# Portfolio — Rahma Kefi

Portfolio moderne d'ingénieure logicielle avec **assistant IA interactif** et **comparateur d'offres (Job Match)** propulsés par des modèles OpenRouter.

---

## 🚀 Guide de Déploiement

### Option 1 : Déploiement 100% sur Vercel (Recommandé)

Cette option est la plus simple et la plus rapide : le frontend et l'API serverless tournent sur le même domaine, sans aucune configuration de CORS.

1. **Créer un dépôt Git & pousser le projet :**
   ```bash
   git init
   git add .
   git commit -m "feat: portfolio rahma kefi with ai assistant"
   git remote add origin https://github.com/rahma-kefi/rahma-portfolio.git
   git push -u origin main
   ```

2. **Importer sur Vercel :**
   - Rendez-vous sur [vercel.com](https://vercel.com) et connectez-vous avec votre compte GitHub.
   - Cliquez sur **« Add New » → « Project »** et sélectionnez votre dépôt `rahma-portfolio`.
   - Laissez les paramètres de build par défaut (Framework Preset: Other / None).

3. **Ajouter les variables d'environnement dans Vercel :**
   - Dans la section **Environment Variables**, ajoutez :
     - `OPENROUTER_API_KEY` : votre clé OpenRouter (`sk-or-v1-...`)
     - *(Optionnel)* `LLM_MODELS` : liste des modèles gratuits si vous souhaitez surcharger les modèles par défaut.

4. **Cliquer sur « Deploy » :**
   - Vercel déploie le site et les fonctions serverless (`/api/chat`, `/api/match`) en moins d'une minute.
   - Votre portfolio sera accessible sur `https://votre-projet.vercel.app`.

---

### Option 2 : Frontend sur GitHub Pages + Backend API sur Vercel

Si vous souhaitez héberger le frontend sur `https://rahma-kefi.github.io` :

1. Déployez l'API sur Vercel (comme décrit ci-dessus) pour obtenir l'URL de votre backend (ex: `https://rahma-api.vercel.app`).
2. Sur Vercel, ajoutez la variable d'environnement :
   - `ALLOWED_ORIGINS` = `https://rahma-kefi.github.io`
3. Dans `index.html`, renseignez l'adresse Vercel dans la balise meta (ligne 33) :
   ```html
   <meta name="agent-api-base" content="https://rahma-api.vercel.app" />
   ```
4. Activez GitHub Pages dans les paramètres de votre dépôt GitHub (Source: `Deploy from a branch` → `main` / `root`).

---

## 🛠️ Développement Local

Pour tester le portfolio et les endpoints IA en local :

```bash
# Lancer le serveur de développement
node dev-server.js
```

Puis ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.
Les variables du fichier `.env` sont automatiquement chargées en local.

---

## 📁 Structure du Projet

```text
├── index.html              # Structure sémantique & contenu
├── style.css               # Système de design Dark Slate Midnight & Corail
├── script.js               # Navigation & animations
├── agent.js                # Assistant IA (chat streaming & match d'offres)
├── vercel.json             # Configuration des serverless functions Vercel
├── dev-server.js           # Serveur Node.js local de développement
├── assets/
│   ├── rahma.jpeg          # Photo de profil
│   └── Rahma_Kefi_CV.pdf   # CV téléchargeable
└── api/
    ├── chat.js             # Endpoint streaming /api/chat
    ├── match.js            # Endpoint déterministe /api/match
    ├── _lib/               # Logique LLM, guard, profil
    └── _data/
        └── profile.md      # Base de connaissances de l'agent IA
```
