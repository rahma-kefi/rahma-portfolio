<!--
Emplacement : api/_data/profile.md (pas à la racine du projet).
Les commentaires comme celui-ci sont supprimés avant l'envoi au modèle : tout ce qui est visible dans ce fichier sera lu par l'agent.

À COMPLÉTER PAR TOI (cherche les commentaires "À compléter") :
1. Mon rôle exact dans chaque projet (parties codées moi-même).
2. Une difficulté et sa résolution, par projet.
3. Un résultat, seulement si tu as un chiffre ou un fait vérifiable. Sinon laisse la ligne de côté.
4. Section "Qui je suis" : faiblesses, motivations, échec, pourquoi la France.
5. Niveau d'espagnol : choisis le vrai niveau et aligne index.html, cv.json et ce fichier.
-->

## Identité

- Nom : Rahma Kefi
- Statut : étudiante ingénieure en dernière année, Génie Informatique
- École : ENICarthage (École Nationale d'Ingénieurs de Carthage), Tunisie
- Ville : Hammam Lif, Tunisie
- Email : kefi.rahma01@gmail.com
- LinkedIn : https://www.linkedin.com/in/rahma-kefi
- GitHub : https://github.com/rahma-kefi
- Langue maternelle : arabe
- Français : courant
- Anglais : professionnel (B2)
- Espagnol : débutant (A1–A2) 

## Ce que je cherche

- Type de stage : PFE (projet de fin d'études)
- Durée : 5 à 6 mois
- Début : début 2027
- Domaines visés : applications LLM, IA générative, IA agentique
- Mobilité : Tunisie, et disponible pour une mobilité en France
- Cadre : convention de stage délivrée par l'ENICarthage
- Sujets proches de mon expérience : pipelines LLM sur des documents (extraction structurée, validation humaine)
- Sujets proches de mon expérience : agents LLM avec accès à des outils (logs, métriques) et approbation humaine
- Sujets proches de mon expérience : diagnostic d'incidents et observabilité assistés par LLM

## Stack principale

- Langages : Python, Java, TypeScript
- Backend : FastAPI, Spring Boot
- Frontend : Angular
- IA / LLM : LangChain, OpenRouter
- Données : PostgreSQL
- Infra et sécurité : Docker, Microsoft Azure, Keycloak

## Compétences détaillées

- Langages de programmation : Python, Java, C++, C, TypeScript, JavaScript, SQL, MATLAB
- LLM et IA agentique : LangChain, intégration de LLM (OpenRouter), prompt engineering, sorties JSON structurées, validation humaine (human-in-the-loop)
- LLM et IA agentique, en cours d'apprentissage : agents LLM avec outils, évaluation d'agents LLM
- Backend et architecture : Spring Boot, Spring Cloud (Gateway, Eureka), Spring Data JPA/Hibernate, Spring AOP, FastAPI, API REST, microservices
- Frontend et mobile : Angular, PrimeNG, HTML, CSS, Android (Java)
- Bases de données : PostgreSQL, MySQL, Oracle SQL, Flyway
- Sécurité et authentification : Keycloak, authentification JWT, contrôle d'accès par rôles (RBAC), piste d'audit
- Cloud et infrastructure : Microsoft Azure, VMware, HAProxy, Keepalived, Nginx, Docker, Linux

## Expériences

### Stagiaire ingénieur logiciel full-stack, SIMAC Tunisie (groupe SCET Tunisie), juillet 2026 – août 2026

- Rôle : stagiaire ingénieur logiciel full-stack.
- J'ai conçu et développé TenderAI, une plateforme d'appels d'offres assistée par IA (détails dans Projets).
- J'ai itéré sur les prompts d'extraction structurée : lots subdivisés en catégories, jalons à dates relatives.
- J'ai construit une architecture microservices de 8 services avec Spring Boot, FastAPI, Angular 18, Spring Cloud Gateway, Eureka et Docker.
- J'ai sécurisé l'architecture avec Keycloak et JWT, avec un contrôle d'accès par rôles appliqué au niveau de la passerelle et du backend.
- J'ai conçu le schéma PostgreSQL avec des migrations Flyway.
- J'ai travaillé en sprints, avec des Conventional Commits et un monorepo Git.
- Technologies : Java 21, Spring Boot, Spring Cloud, Python, FastAPI, LangChain, Angular, TypeScript, PostgreSQL, Flyway, Keycloak, Docker, Git.

### Stagiaire Cloud Computing, Excellia Solutions, août 2025

- Rôle : stagiaire Cloud Computing.
- J'ai configuré et déployé des services Microsoft Azure : machines virtuelles, stockage, sécurité.
- J'ai appuyé la gestion des ressources cloud.
- J'ai pratiqué le monitoring et l'automatisation.
- Technologies : Microsoft Azure.

## Projets

### TenderAI (projet de stage, SIMAC Tunisie, juillet – août 2026)

- Ce que c'est : plateforme d'appels d'offres assistée par IA.
- Elle utilise un LLM pour extraire les lots, les exigences et les jalons des documents d'appel d'offres.
- Elle produit une matrice de conformité notée par rapport aux ressources de l'entreprise : employés, compétences, certificats, projets passés.
- Mon rôle : j'ai conçu et développé la plateforme pendant mon stage. <!-- À compléter : parties codées moi-même, taille de l'équipe, qui encadrait -->
- Stack : Java 21, Spring Boot, Spring Cloud, Python, FastAPI, LangChain, OpenRouter, Angular 18, TypeScript, PostgreSQL, Flyway, Keycloak, Docker.
- Architecture : 8 services, sécurisés avec Keycloak et JWT.
- Décision clé : le score est calculé par du Python déterministe, pas par le LLM, pour obtenir des résultats reproductibles.
- Décision clé : les données extraites par l'IA sont signalées et relues par un humain avant validation.
- Décision clé : un admin approuve les changements de statut, avec une piste d'audit générique (Spring AOP).
- Fiabilité : bascule entre plusieurs modèles en cas de limite de débit, nouvelles tentatives et circuit breaker.
<!-- À compléter : Difficulté : par exemple ce qui causait les limites de débit et comment la bascule entre modèles les a réglées -->
<!-- À compléter : Résultat : seulement un chiffre ou un fait que tu peux prouver. Sinon ne mets rien. -->
- Dépôt : https://github.com/rahma-kefi/TenderAI

### AIOps Copilot (projet académique, en cours)

- Ce que c'est : agent LLM de diagnostic d'incidents.
- L'agent a accès à des outils : logs et métriques.
- Il propose des actions, qui ne sont jamais exécutées sans approbation humaine.
- Prévu : un benchmark de pannes injectées pour mesurer la précision du diagnostic de cause racine, le nombre d'étapes et le coût. Ce benchmark n'est pas encore réalisé.
- Stack : Python, FastAPI, Docker, Prometheus, Grafana.
<!-- À compléter : Mon rôle (projet individuel ou en équipe, ce que j'ai codé) -->
<!-- À compléter : Décision clé et difficulté rencontrée jusqu'ici -->

### Plateforme de gestion et de suivi des stages, ENICarthage (projet académique, équipe de 3)

- Ce que c'est : plateforme web pour numériser le processus de stage.
- Rôles gérés : étudiant, bureau des stages, chef de département, encadrant, admin.
- Fonctionnalités : formulaires PDF en ligne, workflow de signature électronique, alertes d'échéance, tableaux de bord.
- Stack : Spring Boot, Spring Security, JWT, MySQL.
<!-- À compléter : Mon rôle (quelles parties j'ai codées moi-même) -->
<!-- À compléter : Décision clé, difficulté, résultat (seulement si vérifiable) -->

### BursaTn, infrastructure haute disponibilité (projet académique, équipe de 2)

- Ce que c'est : architecture haute disponibilité de 6 machines virtuelles.
- 2 répartiteurs de charge HAProxy partagent une IP virtuelle Keepalived.
- 2 serveurs Odoo 17.
- Réplication PostgreSQL primaire/réplica.
- Résultat : basculement automatique validé en moins de 2 secondes.
- Stack : VMware, HAProxy, Keepalived, Odoo 17, PostgreSQL.
<!-- À compléter : Mon rôle (quelles parties j'ai configurées moi-même) -->
<!-- À compléter : Difficulté rencontrée et comment je l'ai résolue -->

### Autres projets académiques

- Application Android de livraison (Java).
- Système de réservation d'hôtel (C++).
- Méthodes numériques (MATLAB).

## Formation

- Diplôme d'ingénieur, Génie Informatique, ENICarthage (Tunisie), 2024 – aujourd'hui.
- Matières pertinentes : systèmes embarqués (STM32), réseaux, cybersécurité, Android, Linux, IA et machine learning.
- Cycle préparatoire, Mathématiques et Physique, Institut Préparatoire aux Études d'Ingénieurs de Tunis, 2022 – 2024.
- Baccalauréat, Mathématiques, 2022.
- Certification : Fundamentals of Deep Learning (NVIDIA Deep Learning Institute).
- Certification : Generative AI with Diffusion Models (NVIDIA Deep Learning Institute).

## Qui je suis

- Je suis étudiante ingénieure en dernière année à l'ENICarthage, en Génie Informatique.
- Sur TenderAI, j'ai fait calculer le score par du Python déterministe plutôt que par le LLM, pour que les résultats soient reproductibles.
- Dans TenderAI, les données extraites par l'IA sont relues par un humain avant validation.
- Dans AIOps Copilot, aucune action n'est exécutée sans approbation humaine.
- Je travaille en sprints, avec des Conventional Commits et un monorepo Git.
<!-- À compléter : une faiblesse honnête et ce que je fais pour la corriger -->
<!-- À compléter : pourquoi l'IA générative (une ou deux phrases à moi) -->
<!-- À compléter : comment je travaille en équipe, avec un exemple vrai (équipe de 3 ou de 2) -->
<!-- À compléter : un échec dont j'ai appris quelque chose -->
<!-- À compléter : pourquoi la France, et pourquoi ce type de stage -->

## Ce qui n'est pas dans ce profil

Sur les sujets suivants, l'agent doit répondre qu'il ne sait pas ou que ce n'est pas dans le profil.

- Expérience professionnelle longue : deux stages courts seulement (SIMAC Tunisie, Excellia Solutions), aucun poste salarié listé.
- Résultats d'AIOps Copilot : projet en cours, ni résultats de benchmark, ni déploiement.
- Mise en production de TenderAI, utilisateurs réels, gains mesurés : non mentionnés.
- RAG, bases de données vectorielles, fine-tuning, MLOps, LLMOps : non listés.
- Kubernetes, CI/CD, infrastructure as code : non listés.
- Certifications cloud (Azure, AWS) : aucune listée.
- Score à un test de langue : aucun listé.
- Publications, recherche, contributions open source : aucune listée.
- Ville précise visée en France, prétentions de rémunération : non précisées.
- Détails des projets Android, hôtel (C++) et MATLAB : une ligne seulement.
