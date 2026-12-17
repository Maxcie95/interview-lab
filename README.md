# Interview Lab — V1.2

Application mobile de préparation aux entretiens : cahier de cours, QCM, corrections, révision des erreurs et mémorisation espacée.

## Installation / déploiement

Cette application web statique ne nécessite ni serveur, ni base de données, ni clé API, ni crédits Lovable.

1. Le dépôt doit être **public** pour profiter de GitHub Pages avec un compte GitHub Free personnel. Vérifier le contenu avant de changer sa visibilité.
2. Dans **Settings > General > Danger Zone > Change repository visibility**, sélectionner **Public**.
3. Dans **Settings > Pages**, sous **Build and deployment**, sélectionner **Deploy from a branch**, puis **main** et **/(root)** et enregistrer.
4. L'adresse attendue est `https://maxcie95.github.io/interview-lab/`. Elle ne fonctionne qu'une fois Pages effectivement activé et le déploiement terminé.
5. Ouvrir cette URL dans **Safari sur iPhone**, puis **Partager > Sur l'écran d'accueil > Ajouter**.

## Fonctionnement
- Le contenu des questions est inclus dans `index.html`.
- Les données de progression et sessions sont stockées dans le navigateur (localStorage). Elles ne se synchronisent pas automatiquement entre appareils.
- Le service worker `sw.js` permet un fonctionnement hors connexion après un premier chargement réussi sur HTTPS.
- Exporter une sauvegarde JSON depuis l'application avant tout changement de navigateur, appareil ou migration de stockage.

## Recette
L'installation iOS, le hors-ligne en mode avion, les mises à jour et l'accessibilité requièrent une recette sur téléphone réel. La présence des fichiers dans le dépôt ne vaut pas validation de ces scénarios.

## Confidentialité
Un dépôt public et GitHub Pages exposent **tout le code et tout le contenu des questions** au public. Éviter les CV avec coordonnées, briefs confidentiels, notes privées et données personnelles dans les sources publiées. Les réponses et la progression restent locales au navigateur.
