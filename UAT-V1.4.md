# Interview Lab — UAT V1.4 : navigation latérale

Date : 17 décembre 2026.

## Changement UX
- **Mobile (< 920px)** : en-tête fixe en haut avec bouton menu 44 × 44 px ; drawer glissant depuis la gauche ; fond assombri ; fermeture par bouton, clic sur fond ou Échap.
- **Écrans larges (≥ 920px)** : barre latérale persistante à gauche ; contenu principal élargi et lisible.
- 5 rubriques : Accueil, Cahier de cours, Mes QCM, Ma progression, Mes entretiens.
- Rubrique active identifiée par un fond bleu clair et `aria-current="page"`.
- Conservation des sessions QCM lors du passage dans le menu.
- Respect des marges iOS, contrastes et `prefers-reduced-motion`.
- Numéro de version et service worker mis à jour en V1.4.

## Résultats de recette simulée
15/15 contrôles ciblés validés :
1. Chargement accueil
2. Présence d'une navigation sémantique
3. Présence des cinq liens
4. Suppression de l'ancienne barre du bas
5. Menu fermé au démarrage
6. Drawer inerte tant qu'il est fermé
7. Ouverture avec `aria-expanded`
8. Navigation vers le cahier
9. Navigation vers les QCM
10. Fermeture par Échap
11. Navigation vers la progression
12. Navigation vers la gestion des entretiens
13. Retour à l'accueil
14. QCM toujours utilisable
15. Session conservée en quittant le QCM

Compilation syntaxique JavaScript : PASS.

## À valider physiquement sur iPhone
- [ ] Safari : bouton du menu visible, clic et glissement corrects.
- [ ] Aucun élément de navigation masqué sous l'encoche ou la barre système.
- [ ] Fond assombri, fermeture par touche et clic hors menu.
- [ ] Parcours Accueil → QCM → Cours → retour QCM avec session préservée.
- [ ] Portrait, paysage et navigation clavier/VoiceOver.
- [ ] Chargement de la mise à jour V1.4 via la PWA installée.
- [ ] Maintien du mode hors ligne et de la progression.

## Gouvernance
Pull Request en brouillon. Aucune fusion en production avant GO explicite du propriétaire.
