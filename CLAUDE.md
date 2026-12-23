# Portfolio : consignes pour Claude

Site vitrine personnel, en français et en anglais (`en/`, une traduction par page : modifier les deux). Les consignes détaillées sont dans `CLAUDE.local.md` (non versionné).

## Direction graphique (décidée le 2026-12-23)

- « Plan isométrique » : référence aux plans de tuyauterie, bleu et orange, polices Barlow. L'élément fort est le tracé du parcours (`assets/route.js`) ; le reste demeure sobre. CSS simple, pas de Tailwind (site sans build).
- Orange : `--second` pour les traits, `--second-text` (plus foncé en thème clair) pour du texte, sinon le contraste est insuffisant.
- Page Projets : sections « En ligne » et « En cours », capture 16/9 en `.webp` et logo dans `projets/` ; nom au-dessus de la capture, technologies et boutons dessous, description à droite ; les projets n'apparaissent pas sur l'accueil (choix du 2026-12-23), seulement un bouton vers la page.
- Accueil : pas de grand titre (le nom est déjà dans l'en-tête, le `<h1>` reste pour les lecteurs d'écran) ; à sa place, une photo carrée. En attendant, silhouette `svg.portrait` à remplacer par `assets/portrait.webp` dans `index.html` et `en/index.html`.

## Carte Labo IFC (projets.html)

- Les puces des matières (`li[data-subject]` dans `ul.features[data-live="labo-ifc"]`) sont remplacées en direct par `assets/labo-ifc.js`, qui lit `https://labo-ifc.github.io/project.json` (généré dans le dépôt `labo-ifc/labo-ifc.github.io` par `scripts/project-summary.js`). Les puces écrites dans le HTML ne servent que de secours si la lecture échoue : les garder à peu près à jour, sans urgence. Seuls les noms des outils sont affichés, sans leur résumé.

Sur la page anglaise `en/projects.html`, la carte Labo IFC est une liste fixe (pas de lecture en direct).
