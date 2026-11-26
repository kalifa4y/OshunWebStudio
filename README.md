# Oshun Web Studio

Site officiel multi-pages d'**Oshun Web Studio**, agence digitale et studio logiciel dirigé par **Kalifa Kansaye** (`@kalifa4y`) à Bamako, Mali.

## Architecture

Site statique zero-build (HTML5, CSS3, Vanilla JS) optimisé pour chargement rapide sur réseau 3G/4G et déploiement direct sur **Netlify** ou **Cloudflare Pages** :

- `index.html` — Accueil haute conversion (aperçu des 3 offres, 4 projets phares, règles 50/50, paiements).
- `offres.html` — Détail des 3 offres (toggle FCFA/EUR), méthode en 4 étapes, règles commerciales fermes, FAQ.
- `projets.html` — Catalogue vérifié des 6 applications en ligne (`Donkai`, `FereWari`, `Maison Alice`, `Kansaye Froids`, `NekaWari`, `PostBoy`).
- `a-propos.html` — Présentation de Kalifa Kansaye, double ADN Agence + Studio SaaS, standards d'ingénierie.
- `contact.html` — Demande de devis directe WhatsApp & Email avec présélection d'offre (`?offre=`).
- `mentions-legales.html` — Informations réglementaires et hébergement.
- `cgv.html` — Conditions Générales de Vente (devis écrit, 50 % acompte / 50 % solde avant livraison, 1 mois de garantie).
- `confidentialite.html` — Politique de confidentialité (APDP Mali / RGPD).
- `assets/css/styles.css` — Feuille de style unique (zéro CDN Tailwind en production).
- `assets/js/config.js` — Configuration centrale (domaine, email, WhatsApp, RCCM/NIF, réseaux).
- `assets/js/projects.js` — Catalogue unique des 6 projets en ligne.
- `assets/js/main.js` — Navigation mobile, sélecteur FCFA/EUR, filtres projets, formulaire de devis.
- `_headers` — En-têtes de sécurité HTTP et cache statique (Cloudflare Pages & Netlify).

## Checklist de mise à jour (Kalifa)

### 1. Ajouter ta photo de fondateur
Dépose une photo propre (format portrait 4:5 ou carré, en chemise ou polo) dans :
`assets/images/founder.jpg`
Puis renseigne `founderPhoto: "assets/images/founder.jpg"` dans `assets/js/config.js` pour l'afficher sur `a-propos.html` à la place du monogramme `KK`.

### 2. Ajouter ton RCCM et ton NIF (après API-Mali)
Mets à jour `rccm` et `nif` dans `assets/js/config.js` ainsi que l'Article 1 de `mentions-legales.html`.

### 3. Basculer vers Cloudflare Pages + domaine .com + Zoho Mail
Quand `oshunwebstudio.com` et `contact@oshunwebstudio.com` sont actifs :
1. Mettre à jour `siteUrl`, `email` et `formSubmitEndpoint` dans `assets/js/config.js`.
2. Remplacer `oshunwebstudio.netlify.app` par `oshunwebstudio.com` dans les balises `<link rel="canonical">`, Open Graph, `robots.txt` et `sitemap.xml`.
3. Remplacer `oshunweb@gmail.com` par `contact@oshunwebstudio.com` dans `contact.html`, `mentions-legales.html`, `confidentialite.html` et les footers.
4. Déployer le dépôt sur Cloudflare Pages (aucune commande de build requise, dossier racine `.`).
