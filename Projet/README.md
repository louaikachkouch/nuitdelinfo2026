# La Nuit de l'Info 2026

Site statique du Musée des Réussites de l'Humanité, publié avec GitHub Pages depuis la racine du dépôt.

## Publication automatique

Le workflow `.github/workflows/pages.yml` publie le site à chaque push sur `main` et peut aussi être lancé manuellement depuis l'onglet **Actions** de GitHub.

Pour l'activer dans un dépôt GitHub, ouvrez **Settings → Pages**, choisissez **GitHub Actions** comme source de publication, puis poussez la branche `main`. Les prochains pushes déclencheront automatiquement le déploiement.

## Lancer localement

Ouvrez `index.html` dans un navigateur, ou servez la racine du dépôt avec un serveur HTTP. Le site et ses ressources (`styles.css`, `app.js`, `vendor/`) sont tous à la racine.

Consultez [PROJECT.md](PROJECT.md) pour les détails, la personnalisation et les notes de publication.
