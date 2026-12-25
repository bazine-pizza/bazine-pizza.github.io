# Pizzeria Bazine — بيتزا عند بازين مراد
Site statique, en arabe RTL, sans dépendance, sans base de données et prêt pour GitHub Pages.

## Aperçu local
Décompressez l'archive et ouvrez `index.html` dans un navigateur moderne.
Le panier et le mode sombre sont conservés dans le navigateur lorsque le stockage local est disponible.

## Publication sur GitHub Pages
1. Créez un dépôt GitHub public, par exemple `pizzeria-bazine`.
2. Décompressez le ZIP. Envoyez **le contenu** à la racine du dépôt (pas le dossier parent) : index.html, style.css, script.js, assets, README.md, .nojekyll.
3. Dans le dépôt, ouvrez Settings > Pages.
4. Dans Build and deployment, choisissez Deploy from a branch, puis main et / (root). Cliquez sur Save.
5. Une fois le déploiement terminé, GitHub affiche l'URL de votre site, habituellement https://VOTRE-NOM.github.io/pizzeria-bazine/.

## Mise à jour
- Noms et prix : tableau `menu` en haut de script.js (nom arabe, tarif normal, tarif mega).
- Horaires : fonction `isOpen` dans script.js et texte de la section contact dans index.html. Le statut utilise le fuseau Africa/Algiers.
- Téléphone/WhatsApp : numéro `number` dans script.js et liens dans index.html.
- Adresse et lien Google Maps : section contact dans index.html.
- Photos : assets/photos (15 photos distinctes fournies, 3 doublons retirés). Les photos non identifiées sont regroupées dans la galerie, pas attribuées à des pizzas précises.
- Logo : nouvelle identité typographique HTML/CSS (nom arabe, initiale B, nom original), photo de l'enseigne préservée.

## À confirmer avant publication
Les tarifs sont provisoires et sont explicitement signalés sur le site. Vérifiez-les.
Les commandes ouvrent un message prérempli dans WhatsApp ; le client doit l'envoyer lui-même.
Le site n'envoie pas de commande ni de paiement automatiquement. Le lien Maps effectue une recherche par adresse, sans coordonnées GPS vérifiées.
Aucun serveur backend, abonnement ou clé API nécessaire.
