'use strict';
// 'use strict' active le mode strict de JavaScript : il signale davantage d'erreurs de programmation.

const fs = require('fs');       // outil de Node.js pour lire des fichiers
const path = require('path');   // outil de Node.js pour construire des chemins de fichiers

let cache = null; // on garde le profil en mémoire pour ne lire le disque qu'une seule fois

function getProfile() {
  if (cache) return cache; // déjà lu : on le renvoie directement

  // __dirname = le dossier de CE fichier (api/_lib). '..' remonte d'un cran (api/).
  const file = path.join(__dirname, '..', '_data', 'profile.md');
  const raw = fs.readFileSync(file, 'utf8'); // lit tout le fichier comme du texte

  cache = raw
    .replace(/<!--[\s\S]*?-->/g, '') // supprime tes notes écrites entre <!-- et -->
    .replace(/\n{3,}/g, '\n\n')      // remplace 3 retours à la ligne (ou plus) par 2
    .trim();                         // enlève les espaces au début et à la fin
  return cache;
}

module.exports = { getProfile }; // rend la fonction utilisable par les autres fichiers