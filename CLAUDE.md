# Portfolio de Cheikh Abdallah Fall

Portfolio personnel d'un référent digital (licence en communication digitale). Site statique, sans build, en français.

## Règles du projet

- Tout le contenu est dans `js/data.js`. `index.html` ne contient que la structure. Ne duplique pas de texte dans le HTML.
- Les couleurs et polices sont des variables en haut de `css/style.css`. Palette bleu pétrole et crème, avec une touche d'or (`--gold`) : toute la page, zone d'accueil (`.stage`) comprise, suit le mode clair (crème) ou sombre (bleu pétrole profond) ; la carte de la section À propos reste bleu pétrole.
- Deux modes, clair et sombre : toute nouvelle couleur est une variable définie dans `:root`, puis redéfinie dans les deux blocs sombres.
- Style : très simple et moderne, typographie lisible (Big Shoulders Display en majuscules pour les titres, Figtree pour le texte).
- Accessibilité : focus visible, `prefers-reduced-motion` respecté, contrastes suffisants, responsive jusqu'à 360 px.
- Pas de framework ni d'étape de compilation, sauf demande explicite.
- Les projets marqués `draft: true` sont des exemples à remplacer.
- Projets : `pages` (aperçus en direct de sites, visionneuse avec onglets) ou `gallery` (images, pages d'un PDF feuilletables) ; convertir un PDF avec `pdftoppm -r 110 -jpeg fichier.pdf assets/projets/nom/page`.
