# Portfolio — Alexia Ferriz (BTS SIO SISR)

Site statique (HTML / CSS / JavaScript, aucune installation nécessaire).

## Structure
```
index.html          page principale
rgpd.html, cgu.html pages légales
sitemap.xml         plan du site (remplacer VOTRE-COMPTE)
css/style.css       apparence (couleurs en haut du fichier, variables --violet...)
js/data.js          TOUT LE CONTENU (textes, projets, certifications, veille, liens)
js/config.js        réglage du formulaire de contact
js/main.js          construit la page à partir de data.js
assets/             images, certifications et CV
```

## 1. Récupérer les images et le CV
Le site d'origine tourne encore sur 10.0.232.99:4000 : lancez **telecharger-images.ps1** (Windows)
ou **telecharger-images.sh** (Linux/Mac) depuis ce dossier. Les fichiers se rangent dans `assets/`.
Sinon, enregistrez-les à la main aux noms indiqués dans `js/data.js`.

## 2. Tester en local
Double-cliquez sur `index.html`, ou : `python -m http.server 8000` puis http://localhost:8000
(le CV PDF intégré s'affiche mieux via ce serveur local).

## 3. Modifier le portfolio
- **Textes, projets, stages, certifications, veille, compétences, lien GitHub** : `js/data.js`.
  Pour ajouter un projet, copiez un bloc `{ ... }` dans `projects` et changez les valeurs.
  Les boutons de filtre se créent automatiquement d'après `category`.
- **Remplacer le CV** : écrasez `assets/cv/cv.pdf`.
- **Couleurs** : variables `:root` en haut de `css/style.css`.

## 4. Héberger sur GitHub Pages
1. Créez un dépôt public sur github.com (ex. `portfolio`).
2. Envoyez tous les fichiers (y compris le dossier `assets` et le fichier `.nojekyll`) :
   « Add file > Upload files », ou en ligne de commande :
   ```
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/VOTRE-COMPTE/portfolio.git
   git push -u origin main
   ```
3. Dépôt > **Settings > Pages** > Source : « Deploy from a branch », branche `main`, dossier `/ (root)` > Save.
4. Le site est en ligne après ~1 minute : `https://VOTRE-COMPTE.github.io/portfolio/`
5. Mettez à jour `links.github` dans `js/data.js` et l'adresse dans `sitemap.xml`.

Chaque modification poussée sur GitHub met le site à jour automatiquement.

## Formulaire de contact
GitHub Pages n'a pas de serveur : par défaut le formulaire ouvre la messagerie du visiteur (mailto).
Pour un vrai envoi, créez un formulaire gratuit sur formspree.io et collez son URL dans `js/config.js`.
