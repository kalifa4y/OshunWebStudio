# Oshun Web Studio

Site web officiel et vitrine commerciale de **Oshun Web Studio**, agence digitale internationale basée à Bamako (Mali).

Conception de sites internet sur mesure, applications mobiles natives et multiplateformes, architectures SaaS, et intégration de solutions de paiement en ligne (Mobile Money et cartes bancaires).

Lien de production : https://oshunwebstudio.netlify.app

---

## 1. Présentation & Architecture

Le projet est conçu avec une architecture web légère, performante et sans étape de build complexe, garantissant un temps de chargement rapide et une compatibilité maximale :

- **Frontend** : HTML5 sémantique, TailwindCSS, JavaScript Vanilla (ES6+).
- **SEO & Référencement** :
  - Balisage Schema.org (JSON-LD) structuré pour Organization, LocalBusiness, WebSite et FAQPage.
  - Métadonnées Open Graph et Twitter Cards pour le partage social.
  - Fichiers `robots.txt` et `sitemap.xml` configurés pour l'indexation par les moteurs de recherche.
- **Identité Visuelle & Thème** :
  - Dark mode premium (Noir absolu `#000000`, surfaces foncées `#0d120f` et `#101712`, vert électrique `#08EB08`).
  - Typographies modernes : Plus Jakarta Sans (corps) et Space Grotesk (titres).
  - Icônes vectorielles SVG (aucune utilisation d'émojis).
- **Moteur de Demande de Devis** :
  - Transmission directe et structurée vers WhatsApp (+223 73 38 67 43).
  - Transmission directe et structurée par Email vers oshunweb@gmail.com.

---

## 2. Structure du Dépôt

```
oshunwebstudio/
├── assets/
│   ├── icons/            # Icônes vectorielles et logos (Android, Apple, Wave, Orange Money...)
│   └── projets/          # Captures et maquettes visuelles des réalisations
├── frame 1.svg           # Symbole / Icône de marque
├── frame 4.svg           # Logo officiel Oshun Web Studio
├── Frame 4.png           # Asset rasterisé haute définition
├── ows.jpg               # Favicon et icône applicative
├── index.html            # Landing page principale
├── projets.html          # Portfolio interactif complet (12 projets & SaaS)
├── robots.txt            # Directives d'indexation pour les robots d'exploration
├── sitemap.xml           # Plan de site XML pour le référencement
└── README.md             # Documentation technique du projet
```

---

## 3. Pages & Fonctionnalités

### Landing Page (`index.html`)
- **Hero Section** : Proposition de valeur claire, badges de garanties (sans engagement, réponse sous 24h), CTA direct vers le formulaire de devis.
- **Piliers d'Expertise** :
  1. Sites Web Vitrines & E-commerce (UI/UX sur mesure, SEO, vitesse).
  2. Applications Mobiles & Web Apps (iOS, Android, React / Flutter).
  3. Paiement en Ligne & Mobile Money (Orange Money, Wave, Moov Money, Cartes bancaires).
  4. Mise en Ligne, Audit & Maintenance (1 mois de maintenance corrective offert inclus).
- **Méthodologie en Circuit Imprimé (7 étapes)** :
  - Cadrage & Devis (01) -> Conception UI/UX (02) -> Architecture & Stack (03) -> Validation Prototype (04) -> Développement & 60% d'acompte (05) -> Tests & Recette (06) -> Mise en Ligne, Solde 40% & 1 Mois Offert (07).
- **Vitrine de Projets Sélectionnés** : Mise en avant des réalisations majeures avec lien vers le portfolio complet.
- **Moyens de Paiement Reconnus** : Grille des opérateurs pris en charge en Afrique de l'Ouest et à l'international.
- **FAQ Stratégique** : Réponses rapides en une phrase en gras pour une lisibilité en moins d'une seconde.
- **Formulaire de Devis & Modal** : Saisie rapide (contact seul obligatoire, détails facultatifs), acheminement sans friction vers WhatsApp et Email.

### Portfolio Complet (`projets.html`)
- Présentation détaillée des 12 réalisations et solutions logicielles :
  - **Zap2** : Plateforme SaaS IA de génération et montage vidéo automatique.
  - **FereWari** : Application PWA Offline-First de gestion commerciale et suivi des stocks.
  - **NekaWari** : Fintech de gestion financière personnelle et suivi budgétaire.
  - **ImmoMali** : Plateforme web de gestion et publication de biens immobiliers.
  - **Maison Alice** : E-commerce haut de gamme dédié au prêt-à-porter de luxe.
  - **Stream Pass Manager** : Gestionnaire cloud sécurisé d'abonnements et accès streaming.
  - **AutoPost** : Outil SaaS d'automatisation et de programmation pour réseaux sociaux.
  - **Kansaye Froids** : Site vitrine industriel pour entreprise de froid et climatisation.
  - **Ackermann** : Solution logicielle sur mesure pour cabinets d'avocats et juristes.
  - **NotaApp / Mali Exam Access** : Plateforme EdTech de consultation des résultats d'examens scolaires.
  - **Jami Beauté** : Boutique en ligne de produits cosmétiques et capillaires.
  - **My ChatterBot** : Assistant conversationnel intelligent pour support client.
- Système de filtres interactifs par catégorie (SaaS, Mobile / PWA, E-Commerce, Outils Métier) et recherche textuelle en temps réel.

---

## 4. Démarrage en Développement Local

Le projet ne requiert aucune installation de dépendances lourdes (pas de `node_modules`). Un simple serveur HTTP local suffit.

### Option A : Avec Python
```bash
python -m http.server 3000
```
Puis ouvrir l'adresse dans votre navigateur :
`http://localhost:3000/`

### Option B : Avec Node.js (`npx serve`)
```bash
npx serve .
```

### Option C : Avec l'extension VS Code Live Server
Faire un clic droit sur `index.html` et sélectionner « Open with Live Server ».

---

## 5. Déploiement

Le site est configuré pour un déploiement continu sur **Netlify** :
- Dépôt source : branche `main` sur GitHub.
- Répertoire de publication : racine du projet (`/`).
- Commande de build : aucune (site statique pur).
- Chaque commit poussé sur la branche `main` déclenche automatiquement une mise à jour en production.

---

## 6. Contacts & Coordonnées

- **Agence** : Oshun Web Studio
- **Siège** : Bamako, Mali
- **Téléphone / WhatsApp** : +223 73 38 67 43
- **Email** : oshunweb@gmail.com
- **Site web** : https://oshunwebstudio.netlify.app

---

## 7. Licence

Tous droits réservés © Oshun Web Studio. Les marques et logos tiers (Orange Money, Wave, Apple, Android) restent la propriété de leurs détenteurs respectifs.
