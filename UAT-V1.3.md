# UAT — Interview Lab V1.3 (branche de recette)

Date : 17 décembre 2026  
Statut : **GO pour recette utilisateur / NO GO production**.

## Périmètre
1. PWA : détection de nouvelle version, confirmation d'installation, cache hors connexion.
2. QCM : intégrité des données, difficulté, corrections, bonnes réponses, résultats.
3. Migration : préserver progression et sessions lors d'un changement du questionnaire.
4. Sécurité : dépôt public, branche de production non modifiée, validation avant fusion.

## Audit de contenu
- 100 questions dans 10 catégories, 4 propositions distinctes par question.
- 92 questions à **réponse unique** et 8 questions à **deux bonnes réponses**.
- 30 questions **Fondamental**, 37 **Intermédiaire**, 33 **Avancé**.
- 24 questions initialement ambiguës ou triviales réécrites en situations produit ou calculs.
- Corrections ciblées supplémentaires : distracteurs expliqués individuellement, doublons KPI supprimés, calibrage de niveaux.
- Les 8 questions multi-réponses demandent explicitement deux réponses ; score strict (pas de crédit partiel).
- Les informations relatives au poste CANAL+ restent des notes de premier entretien, pas des faits internes certifiés.

## Contrôles automatisés / simulés
29/29 PASS :
- 100 questions, 10 catégories, distribution 30/37/33 et 8 questions multiples.
- 4 propositions distinctes, réponses membres des options, justification de chaque distracteur.
- Pas de doublon textuel exact.
- Réponse unique correcte/incorrecte.
- Double réponse correcte, partielle ou mal combinée.
- Écran d'accueil, démarrage du QCM, affichage de la consigne unique/multiple.
- Correction immédiate, explication, sauvegarde locale, progression et fin de session.
- Sélection 2/2, blocage à 1/2, correction et résultat du QCM multiple.
- Persistance de session, migration différée, conservation des statistiques lorsque session active.
- Compilation du JavaScript sans erreur.

**Limites** : simulation d'interactions DOM en environnement JavaScript et contrôles statiques, pas de tests Safari sur appareil réel.

## Test UAT à faire sur iPhone (Safari + application installée)
- [ ] Ouvrir depuis Safari et ajouter à l'écran d'accueil.
- [ ] Vérifier 320 px, iPhone actuel en portrait et paysage, zones de sécurité et navigation.
- [ ] Répondre à une question simple et une question à deux réponses ; vérifier que le bouton Valider bloque à 1/2.
- [ ] Terminer une session et vérifier résultat et correction de chaque distracteur.
- [ ] Interrompre, fermer et reprendre une session ; vérifier la progression.
- [ ] Tester export et import JSON avec confirmation préalable.
- [ ] Passer en mode avion APRÈS un premier chargement HTTPS ; cours et QCM doivent s'ouvrir.
- [ ] Tester mise à jour en présence d'une nouvelle version déployée : notification, refus puis acceptation.
- [ ] Vérifier que la mise à jour conserve les données et que la session active se termine sans altérer les réponses.
- [ ] Vérifier lisibilité, focus clavier et taille des zones tactiles.
- [ ] Contrôler les permissions GitHub et la protection de main.

## Règles de release
La PR reste **draft**. Aucun merge ou déploiement en production sans approbation explicite du propriétaire après UAT iPhone. Les données restent en localStorage : ni synchronisation cloud ni protection contre une suppression volontaire des données du navigateur.
