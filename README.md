# Portfolio de Cheikh Abdallah Fall (version bleu pétrole)

Site statique, sans étape de compilation : HTML, CSS et JavaScript simples. Le contenu est dynamique : tout vient de `js/data.js`.

## Structure

```
index.html        structure de la page
css/style.css     couleurs, typographie, mise en page (variables en haut du fichier)
js/data.js        tout le contenu : textes, compétences, projets, parcours, contact
js/main.js        construit la page, thème clair/sombre, filtres, fenêtre des projets
assets/           photo.jpg, images des projets
favicon-48.png / favicon-192.png   icône de l'onglet (ta photo illustrée)
```

## Voir le site

- Ouvre `index.html` dans le navigateur, ou lance `npx serve .` dans le dossier.
- Les polices viennent de Google Fonts : il faut une connexion internet pour les voir.

## Modifier

1. Remplace l'adresse e-mail et les liens dans `js/data.js` (section `contact`).
2. Remplace les projets marqués `draft: true` (badge « Exemple ») par tes vrais projets, puis supprime la ligne `draft`.
3. Ajoute ta photo dans `assets/photo.jpg`.
4. Change les couleurs dans les variables en haut de `css/style.css`. Les bleus et le crème sont définis dans `:root` (mode clair) et dans les deux blocs sombres ; l'or est `--gold`.

5. Pour afficher les logos de tes outils, suis `assets/tools/LISEZ-MOI.txt`.

## Mettre en ligne

Glisse le dossier entier sur Netlify (comme ton portfolio actuel), ou publie-le avec GitHub Pages ou Vercel.

## Continuer avec Claude Code ou Antigravity

Ouvre le dossier comme projet. Le fichier `CLAUDE.md` explique les règles du projet à l'assistant.
Exemples de demandes : « ajoute une section témoignages », « remplace le monogramme par mon logo », « change la police des titres ».
