# Portfolio : consignes pour Claude

Site vitrine personnel, en français et en anglais (`en/`, une traduction par page : modifier les deux). Les consignes détaillées sont dans `CLAUDE.local.md` (non versionné).

## Carte Labo IFC (projets.html)

- Les puces des matières (`li[data-subject]` dans `ul.features[data-live="labo-ifc"]`) sont remplacées en direct par `assets/labo-ifc.js`, qui lit `https://labo-ifc.github.io/project.json` (généré dans le dépôt `labo-ifc/labo-ifc.github.io` par `scripts/project-summary.js`). Les puces écrites dans le HTML ne servent que de secours si la lecture échoue : les garder à peu près à jour, sans urgence. La dernière puce (sans `data-subject`) reste fixe.

Sur la page anglaise `en/projects.html`, la carte Labo IFC est une liste fixe (pas de lecture en direct).
