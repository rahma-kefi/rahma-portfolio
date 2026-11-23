<!--
Emplacement : api/_data/profile.md (pas à la racine du projet).
Les commentaires comme celui-ci sont supprimés avant l'envoi au modèle : tout ce qui est visible dans ce fichier sera lu par l'agent.

Mis à jour le 20 novembre 2026 d'après le CV : 3e certification NVIDIA, RAG, module Qualité et Validation de Logiciel, PFE de 6 mois à partir de février 2027, AIOps Copilot en projet personnel.
Complété le même jour d'après le rapport global de validation du module Qualité et Validation de Logiciel : rôle, 9 cas de test, résultats, outils.

À COMPLÉTER PAR TOI (cherche les commentaires "À compléter") :
1. Mon rôle exact dans chaque projet (parties codées moi-même).
2. Une difficulté et sa résolution, par projet.
3. Un résultat, seulement si tu as un chiffre ou un fait vérifiable. Sinon laisse la ligne de côté.
4. Section "Qui je suis" : faiblesses, motivations, échec, pourquoi la France.
5. Niveau d'espagnol : ce fichier, le CV et index.html disent A1–A2. Il reste data/cv.json à corriger (il dit encore A2–B1).
6. RAG dans TenderAI : le CV le mentionne, mais ce fichier ne dit pas comment il fonctionne. Sans ces détails, l'agent ne peut pas répondre aux questions techniques sur le RAG.
7. Module Qualité et Validation : la plateforme testée (EniCareer) est-elle celle de ton projet d'équipe de 3 ? Réponds dans les deux commentaires « À compléter » concernés. Tant que ce n'est pas dit, l'agent ne fera pas le lien.
8. SoapUI : ton CV le cite, mais le rapport montre Postman/Newman pour tes tests d'API. Précise où tu l'as utilisé, sinon retire-le du CV et de ce fichier.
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
- Durée : 6 mois
- Début : février 2027
- Domaines visés : produits IA, développement logiciel, cloud
- Domaines visés en IA : applications LLM, IA générative, IA agentique
- Mobilité : Tunisie, et disponible pour une mobilité en France
- Cadre : convention de stage délivrée par l'ENICarthage
- Sujets proches de mon expérience : pipelines LLM sur des documents (extraction structurée, validation humaine)
- Sujets proches de mon expérience : agents LLM avec accès à des outils (logs, métriques) et approbation humaine
- Sujets proches de mon expérience : diagnostic d'incidents et observabilité assistés par LLM

## Stack principale

- Langages : Python, Java, TypeScript
- Backend : FastAPI, Spring Boot
- Frontend : Angular
- IA / LLM : RAG, LangChain, OpenRouter
- Données : PostgreSQL
- Infra et sécurité : Docker, Microsoft Azure, Keycloak
- Monitoring : Prometheus, Grafana

## Compétences détaillées

- Langages de programmation : Python, Java, C++, C, TypeScript, JavaScript, SQL, MATLAB
- LLM et IA agentique : RAG, LangChain, intégration de LLM (OpenRouter), prompt engineering, sorties JSON structurées, validation humaine (human-in-the-loop)
- LLM et IA agentique, en cours d'apprentissage : agents LLM avec outils, évaluation d'agents LLM
- Backend et architecture : Spring Boot, Spring Cloud (Gateway, Eureka), Spring Data JPA/Hibernate, Spring AOP, FastAPI, API REST, microservices
- Frontend et mobile : Angular, PrimeNG, HTML, CSS, Android (Java)
- Bases de données : PostgreSQL, MySQL, Oracle SQL, Flyway
- Sécurité et authentification : Keycloak, authentification JWT, contrôle d'accès par rôles (RBAC), piste d'audit
- Cloud, infrastructure et monitoring : Microsoft Azure, Docker, Linux, Prometheus, Grafana, VMware, HAProxy, Keepalived, Nginx
- Tests et qualité : plans de test, fiches d'exigences et cas de test, campagnes de test et rapports d'exécution, tests unitaires (JUnit 5, Mockito, tests paramétrés), tests d'API REST (Postman/Newman), documentation d'API (Swagger UI, SpringDoc OpenAPI), tests manuels et recette utilisateur (TestLink), SoapUI (test de services web), Git
<!-- À compléter : où as-tu utilisé SoapUI ? Le rapport du module Qualité et Validation montre Postman/Newman pour tes tests d'API. -->

## Expériences

### Stagiaire ingénieur logiciel full-stack, SIMAC Tunisie (groupe SCET Tunisie), juillet 2026 – août 2026

- Rôle : stagiaire ingénieur logiciel full-stack.
- J'ai conçu et développé TenderAI, une plateforme d'appels d'offres assistée par IA (détails dans Projets).
- J'ai développé le pipeline d'extraction LLM (FastAPI, LangChain, OpenRouter) : les lots et exigences extraits gardent leurs plages de pages source, pour la traçabilité.
- J'ai itéré sur les prompts d'extraction structurée : lots subdivisés en catégories, jalons à dates relatives.
- J'ai construit une architecture microservices de 8 services avec Spring Boot, FastAPI, Angular 18, Spring Cloud Gateway, Eureka et Docker.
- J'ai sécurisé l'architecture avec Keycloak et JWT, avec un contrôle d'accès par rôles (commercial, chef de projet, admin) appliqué au niveau de la passerelle, du backend et de la logique métier.
- J'ai conçu le schéma PostgreSQL avec des migrations Flyway versionnées.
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

- Ce que c'est : plateforme d'appels d'offres assistée par IA, basée sur un LLM et du RAG.
- Elle utilise un LLM pour extraire les lots, les exigences et les jalons des documents d'appel d'offres.
- Les lots et exigences extraits gardent leurs plages de pages source pour la traçabilité.
- Elle produit une matrice de conformité fondée sur du RAG, notée par rapport aux ressources de l'entreprise : employés, compétences, certificats, projets passés.
- Mon rôle : j'ai conçu et développé la plateforme pendant mon stage. <!-- À compléter : parties codées moi-même, taille de l'équipe, qui encadrait -->
- Stack : Java 21, Spring Boot, Spring Cloud, Python, FastAPI, LangChain, OpenRouter, Angular 18, TypeScript, PostgreSQL, Flyway, Keycloak, Docker.
- Architecture : 8 services, sécurisés avec Keycloak et JWT.
- Décision clé : le score est calculé par du Python déterministe, pas par le LLM, pour obtenir des résultats reproductibles.
- Décision clé : les données extraites par l'IA sont signalées et relues par un humain avant validation.
- Décision clé : un admin approuve les changements de statut, avec une piste d'audit générique (Spring AOP).
- Fiabilité : bascule entre plusieurs modèles en cas de limite de débit, nouvelles tentatives et circuit breaker.
<!-- À compléter : Comment le RAG fonctionne dans TenderAI : ce qui est récupéré (ressources de l'entreprise ? passages du document ?), comment, et ce que tu as codé toi-même. Écris seulement ce qui est vrai. -->
<!-- À compléter : Difficulté : par exemple ce qui causait les limites de débit et comment la bascule entre modèles les a réglées -->
<!-- À compléter : Résultat : seulement un chiffre ou un fait que tu peux prouver. Sinon ne mets rien. -->
- Dépôt : https://github.com/rahma-kefi/TenderAI

### AIOps Copilot (projet personnel, en cours)

- Ce que c'est : agent LLM de diagnostic d'incidents dans un système de microservices.
- L'agent a accès à des outils : logs et métriques (Prometheus, Grafana).
- Il propose des actions, qui ne sont jamais exécutées sans approbation humaine.
- Prévu : un benchmark de pannes injectées (service arrêté, base de données lente, saturation mémoire) pour mesurer la précision du diagnostic de cause racine, le nombre d'étapes et le coût. Aucun résultat de ce benchmark n'est disponible pour l'instant.
- Stack : Python, FastAPI, Docker, Prometheus, Grafana.
<!-- À compléter : Où en est le benchmark ? Le CV dit « Evaluating it on a benchmark ». Si tu as déjà lancé des mesures, écris ce qui est fait (sans chiffres inventés). Sinon laisse « prévu ». -->
<!-- À compléter : Mon rôle (ce que j'ai codé) -->
<!-- À compléter : Décision clé et difficulté rencontrée jusqu'ici -->

### Plateforme de gestion et de suivi des stages, ENICarthage (projet académique, équipe de 3)

- Ce que c'est : plateforme web pour numériser le processus de stage.
- Rôles gérés : étudiant, bureau des stages, chef de département, encadrant, admin.
- Fonctionnalités : formulaires PDF en ligne, workflow de signature électronique, alertes d'échéance, tableaux de bord.
- Stack : Spring Boot, Spring Security, JWT, MySQL.
<!-- À compléter : Le rapport du module Qualité et Validation teste une plateforme de gestion et de suivi des stages (EniCareer). Est-ce la plateforme de ton équipe de 3 ? Si oui, écris-le ici. Sinon, précise qui l'a développée. -->
<!-- À compléter : Mon rôle (quelles parties j'ai codées moi-même) -->
<!-- À compléter : Décision clé, difficulté, résultat (seulement si vérifiable) -->

### Module Qualité et Validation de Logiciel, ENICarthage (projet académique, équipe de 4)

- Ce que c'est : campagne de validation du Build 1 de la plateforme de gestion et de suivi des stages d'ENICarthage (EniCareer), de septembre à octobre 2026.
- L'équipe de 4 a réparti 40 cas de test sur quatre niveaux : unitaire, intégration, système, acceptation.
- Mon rôle : auteure initiale du plan de test (structuration des fiches d'exigences et des cas de test du référentiel) et testeuse de 9 cas.
- Mes 9 cas : unitaires (GS-1, GS-2, GS-33 : JUnit 5 et Mockito), intégration (GS-6 et GS-7 : Postman/Newman ; GS-9 : documentation Swagger UI avec SpringDoc OpenAPI), système et acceptation (GS-13, GS-14, GS-15 : tests manuels dans TestLink).
- Mes résultats : 9 cas exécutés, 7 conformes, 2 non conformes (GS-1 et GS-2, au niveau unitaire).
- Défauts trouvés par mes tests : une date de début égale à la date de fin est acceptée à la création d'un stage (gravité mineure) ; un utilisateur du rôle SERVICE, sans emplacement de signature, ne déclenche aucune erreur (gravité majeure) ; le directeur de stage peut signer avant le chef de département (gravité majeure).
- Ce qui fonctionnait : authentification REST avec jeton JWT (7 assertions), création de stage par l'API (14 assertions), refus des e-mails non institutionnels (6 tests paramétrés), documentation Swagger des 13 contrôleurs REST, inscription étudiante, soumission de stage, auto-remplissage des entreprises partenaires.
- Revue formelle : le plan de test, dont j'étais l'auteure, a été inspecté par les pairs (un modérateur, un scribe, des réviseurs). 4 défauts méthodologiques ont été relevés et corrigés avant l'exécution : deux contextes de sécurité regroupés dans une seule assertion, plusieurs aspects fonctionnels évalués sous une seule condition, un critère « pipeline vert » irréalisable à cause d'un défaut connu de la plateforme, une analyse statique classée « unitaire » sans précision.
- Outils de l'équipe : TestLink (traçabilité des exigences, des cas et des exécutions), Trello (kanban), diagramme de Gantt.
- Livrables de l'équipe : plan de test revu formellement, rapport d'exécution, rapport global de validation avec registre des anomalies et feuille de route priorisée pour le Build 2.
<!-- À compléter : La plateforme testée (EniCareer) est-elle la même que celle de ton projet d'équipe de 3 (« Plateforme de gestion et de suivi des stages ») ? Si oui, écris-le ici. Sinon, laisse tel quel. -->
<!-- À compléter : Qui a fait les ajustements de configuration de GS-9 (dépendance springdoc-openapi, routes Swagger autorisées dans la classe de sécurité) ? Le rapport ne le dit qu'à la voix passive. -->
<!-- À compléter : Ce que tu as retenu de la revue formelle ou des cas échoués (une leçon vraie, dans tes mots). L'agent ne l'écrira pas à ta place. -->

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
- Certification : Building Agentic AI Applications with Large Language Models (NVIDIA Deep Learning Institute).

## Qui je suis

- Je suis étudiante ingénieure en dernière année à l'ENICarthage, en Génie Informatique.
- Je suis certifiée NVIDIA Deep Learning Institute en deep learning, en IA générative et en IA agentique.
- Sur TenderAI, j'ai fait calculer le score par du Python déterministe plutôt que par le LLM, pour que les résultats soient reproductibles.
- Dans TenderAI, les données extraites par l'IA sont relues par un humain avant validation.
- Dans AIOps Copilot, aucune action n'est exécutée sans approbation humaine.
- Je travaille en sprints, avec des Conventional Commits et un monorepo Git.
<!-- À compléter : une faiblesse honnête et ce que je fais pour la corriger -->
<!-- À compléter : pourquoi l'IA générative (une ou deux phrases à moi) -->
<!-- À compléter : comment je travaille en équipe, avec un exemple vrai (équipe de 3, 4 ou 2). Exemple documenté : la revue formelle de ton plan de test en équipe de 4 (module Qualité et Validation de Logiciel). -->
<!-- À compléter : un échec dont j'ai appris quelque chose -->
<!-- À compléter : pourquoi la France, et pourquoi ce type de stage -->

## Ce qui n'est pas dans ce profil

Sur les sujets suivants, l'agent doit répondre qu'il ne sait pas ou que ce n'est pas dans le profil.

- Expérience professionnelle longue : deux stages courts seulement (SIMAC Tunisie, Excellia Solutions), aucun poste salarié listé.
- Résultats d'AIOps Copilot : projet en cours, ni résultats de benchmark, ni déploiement.
- Mise en production de TenderAI, utilisateurs réels, gains mesurés : non mentionnés.
- Détails techniques du RAG de TenderAI (découpage des documents, embeddings, stockage, évaluation de la qualité) : non précisés.
- Bases de données vectorielles, fine-tuning, MLOps, LLMOps : non listés.
- Kubernetes, CI/CD, infrastructure as code : non listés.
- Certifications cloud (Azure, AWS) : aucune listée.
- Score à un test de langue : aucun listé.
- Publications, recherche, contributions open source : aucune listée.
- Ville précise visée en France, prétentions de rémunération : non précisées.
- Résultats d'ensemble de la campagne de test de l'équipe (totaux sur les 40 cas) et détail des cas des autres membres : non précisés. Seuls mes 9 cas sont détaillés.
- SonarQube, Gatling, OWASP ZAP, Selenium/JBehave, Lighthouse, GitHub Actions : outils utilisés par d'autres membres de l'équipe de test, pas dans mes cas.
- Lien entre la plateforme testée dans le module Qualité et Validation et mon projet d'équipe de 3 : non précisé.
- Détails des projets Android, hôtel (C++) et MATLAB : une ligne seulement.
