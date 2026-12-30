# Ōvro — journal des modifications du site

## 30 décembre 2026 — contrôle qualité commun (82 critères)
- Comptage des visites plus juste : une visite compte après un geste (doigt, souris, clavier) ou 5 secondes de page affichée, pour écarter une bonne partie des robots. Un appareil peut être exclu : adresse du site suivie de `#ne-pas-compter-partout` (tous les sites, l'un après l'autre), annulation par `#me-compter`. Les chiffres d'avant cette date ne sont pas comparables.
- Page confidentialité : lien « ne pas compter mes visites », ouvert à tous les visiteurs.
- Mesure des visites sans cookie, la même que sur les autres sites du groupe ; page confidentialité mise à jour. Pourquoi : savoir combien de personnes viennent, d'où, et sur quoi elles cliquent.
- Nouveau dossier `controle/`, identique sur tous les sites du groupe. Les réglages du site sont dans `controle/reglages.json`.
- Nouveaux grands titres (H1) clairs sur 12 pages, le gain passe dans la phrase du dessous ; 2 titres Google raccourcis ; bouton principal lisible en mode sombre ; page 404 créée ; 4 robots de plus autorisés nommément (ChatGPT, Bing, Apple) ; titres remis au bon niveau pour Google.

## 15 décembre 2026 — titre de la page Fonctionnalités
- Nouveau titre Google : « Fonctionnalités du logiciel de maîtrise d'œuvre | Ōvro » (avant : « Application de suivi de chantier : fonctionnalités »). Pourquoi : la page visait presque la même recherche que l'accueil, les deux se gênaient.

## 14 décembre 2026 — mise en ligne sur ovro.fr
- MOEpilote devient Ōvro : 27 pages renommées, adresse ovro.fr, logo horizontal (icône Ō + nom), nouvelle icône d'onglet.
- Vidéo de démo refilmée (Ovro_demo_40s.mp4).
- Menu sur une ligne sur ordinateur portable, barre de défilement visible à droite.
- Mentions légales : éditeur Saïd Chiki, SASU, SIREN 928 700 087, capital 1 000 €, TVA FR22928700087, hébergement GitHub Pages.
- Confidentialité : formulaire par e-mail (messagerie du visiteur), pas de mesure d'audience, aucun cookie.
- Hébergement : GitHub Pages, dépôt saidchiki0602-max/ovro-site, domaine ovro.fr (OVH).

## 14 décembre 2026 — référencement et formulaire
- Formulaire « Réserver mon accès » branché automatiquement sur la table partagée contacts_sites (Supabase UE), source « ovro.fr », comme kaertgroupe.com, Kōv, Claré, Conformité Travaux.
- Confidentialité mise à jour en conséquence.
- Icônes pour Google et téléphones (favicon.ico, 48 px, apple-touch, 192, 512) et image de partage og.png (1200×630) avec balises og:image et twitter:card.
- IndexNow : clé publiée et Bing prévenu automatiquement à chaque mise en ligne (GitHub Actions).

## 15 décembre 2026 — https et mots-clés dans les H1
- https actif sur ovro.fr, redirection http → https forcée ; plan du site lu par Google (27 pages).
- Volumes relevés dans Google Ads (Keyword Planner) : « logiciel maîtrise d'œuvre » 100 à 1 000/mois (« logiciel maître d'œuvre » : rien), « attestation décennale » 100 à 1 000 (« contrôle assurance décennale » : rien), « situation de travaux », « levée des réserves », « pv de réception », « compte rendu de chantier », « suivi de chantier » 100 à 1 000, « dépassement devis travaux » 10 à 100.
- H1 : le mot-clé de la page est maintenant dans le H1 de 10 pages (accueil, démarrage, fonctionnalités, devis, situations, réception, espace client, permis, assurances, guide des délais), le gain reste dans la phrase.
- Page assurances recentrée sur « attestation décennale » (titre, H1, description).
- Page démarrage : « logiciel de maîtrise d'œuvre » au lieu de « logiciel maître d'œuvre ».
- Meta descriptions : toutes à 155 caractères maximum (10 raccourcies). Mentions légales : SASU.
- H2 « Questions fréquentes » précisés par sujet sur 17 pages.
- Contrôle automatique renforcé : mot-clé dans le H1, description ≤ 155, H2 FAQ avec sujet.
- Réassurance : ligne légale en pied de page sur les 27 pages (Kaërt Groupe SASU, SIREN, RCS Rennes, adresse de contact), sans la commune.
- 6 nouveaux guides sur des recherches mesurées dans Google Ads : DGD travaux (1 000 à 10 000 recherches par mois), PV de réception, OPR chantier, ordre de service, compte prorata, contrat de maîtrise d'œuvre (100 à 1 000 chacun). Sources ouvertes et lues le 15 décembre : code civil et CCAG Travaux 2021 (Légifrance), Cour de cassation (6 juillet 2023), ANIL, Service public, FFB pour le compte prorata. Chaque guide renvoie vers la page du logiciel concernée. Le site passe à 33 pages.
- Guides recentrés sur le maître d'œuvre indépendant qui travaille pour des particuliers : le cas de la maison individuelle passe en premier dans chaque guide (DGD, OPR, ordre de service, compte prorata), les règles des marchés publics ne restent qu'en repère. Pourquoi : c'est la cible du site.
- Contrôle automatique : un guide est bloqué s'il ne parle pas du maître d'œuvre ou si les marchés publics passent avant le cas du particulier. Le contrôle a trouvé le guide des délais des garanties, complété avec ce que le maître d'œuvre suit pour son client.
