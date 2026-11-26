/**
 * Oshun Web Studio — Catalogue unique des projets en ligne (verifies HTTP 200)
 * Partage entre index.html (4 projets phares) et projets.html (tous les 6 projets).
 */
window.OWS_PROJECTS = [
  {
    id: "donkai",
    name: "Donkai",
    kind: "studio",
    kindLabel: "Produit du Studio",
    domain: "Fintech & Mobile Money",
    tagline: "Collecte communautaire et micro-dons via Mobile Money en FCFA",
    summary:
      "Plateforme mobile-first permettant aux createurs, associations et porteurs de projets en Afrique de l'Ouest de recevoir des contributions directes par Orange Money, Wave et Moov Money, sans carte bancaire.",
    highlights: [
      "Encaissement direct FCFA (XOF) via Mobile Money",
      "Interface rapide optimisee pour mobile 3G/4G",
      "Suivi transparent des campagnes et contributions"
    ],
    url: "https://donkai.vercel.app/",
    image: "assets/images/projects/donkai.webp",
    featured: true,
    offerSlug: "app-metier"
  },
  {
    id: "ferewari",
    name: "FereWari",
    kind: "studio",
    kindLabel: "Produit du Studio",
    domain: "PWA Offline-First PME",
    tagline: "Gestion de production, couts de revient et ventes hors connexion",
    summary:
      "Progressive Web App concue pour les artisans, ateliers et petites unites de production afin de calculer la rentabilite reelle de chaque produit fabrique et gerer stocks et ventes meme sans internet.",
    highlights: [
      "Fonctionne 100 % hors ligne (Service Worker & stockage local)",
      "Calcul automatique des couts de production et marges",
      "Tableau de bord clair pour piloter la tresorerie"
    ],
    url: "https://ferewari.netlify.app/",
    image: "assets/images/projects/ferewari.webp",
    featured: true,
    offerSlug: "app-metier"
  },
  {
    id: "maison-alice",
    name: "Maison Alice",
    kind: "client",
    kindLabel: "Realisation",
    domain: "E-Commerce Premium",
    tagline: "Boutique en ligne de haute confiserie et coffrets cadeaux a Bamako",
    summary:
      "Vitrine e-commerce sur mesure alliant direction artistique haut de gamme, catalogue de coffrets personnalisables et tunnel de commande fluide adapte au marche local.",
    highlights: [
      "Design immersif oriente image de marque et conversion",
      "Catalogue interactif et commande simplifiee",
      "Experience mobile soignee sans friction"
    ],
    url: "https://maisonalice.netlify.app/",
    image: "assets/images/projects/maison-alice.webp",
    featured: true,
    offerSlug: "presence"
  },
  {
    id: "kansaye-froids",
    name: "Kansaye Froids",
    kind: "client",
    kindLabel: "Realisation",
    domain: "Site Vitrine B2B",
    tagline: "Presence digitale pour entreprise de climatisation et froid industriel",
    summary:
      "Site institutionnel et commercial concu pour presenter les services techniques (froid, climatisation, machines a glace), rassurer les entreprises et generer des demandes de devis directes.",
    highlights: [
      "Architecture claire orientee prise de contact B2B",
      "Chargement ultra-rapide sur mobile et reseau local",
      "Mise en valeur des equipements et prestations"
    ],
    url: "https://kansayefroids.netlify.app/",
    image: "assets/images/projects/kansaye-froids.webp",
    featured: true,
    offerSlug: "presence"
  },
  {
    id: "nekawari",
    name: "NekaWari",
    kind: "studio",
    kindLabel: "Produit du Studio",
    domain: "Gestion Financiere",
    tagline: "Suivi de budget, revenus et depenses personnelles ou professionnelles",
    summary:
      "Application web rapide permettant de categoriser ses flux financiers, suivre ses entrees et sorties en temps reel et garder une vision claire de sa sante financiere.",
    highlights: [
      "Suivi instantane des revenus, depenses et soldes",
      "Interface epuree et prise en main immediate",
      "Base solide pour le pilotage financier quotidien"
    ],
    url: "https://nekawari.netlify.app/",
    image: "assets/images/projects/nekawari.webp",
    featured: false,
    offerSlug: "app-metier"
  },
  {
    id: "postboy",
    name: "PostBoy",
    kind: "studio",
    kindLabel: "Produit du Studio",
    domain: "SaaS Createurs",
    tagline: "Outil de planification et publication pour videos courtes",
    summary:
      "Application SaaS de productivite concue pour organiser la planification, le suivi et la diffusion de contenus courts (TikTok, Reels, Shorts) depuis un poste de travail centralise.",
    highlights: [
      "Workflow structure de planification multi-format",
      "Interface SaaS moderne TypeScript / React",
      "Concu pour automatiser les taches repetitives"
    ],
    url: "https://pbplan.vercel.app/",
    image: "assets/images/projects/postboy.webp",
    featured: false,
    offerSlug: "app-metier"
  }
];
