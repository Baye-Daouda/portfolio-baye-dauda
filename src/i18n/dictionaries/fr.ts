import type { Dictionary } from "../types";

export const fr: Dictionary = {
  locale: "fr",
  ui: {
    skipToContent: "Aller au contenu principal",
    mainContent: "Contenu principal",
    heroGreeting: "Salut —",
    viewProjects: "Voir les projets",
    downloadCv: "Télécharger le PDF",
    otherProjects: "Autres projets",
    showMoreProjects: "Voir plus de projets",
    showLessProjects: "Voir moins",
    inProductionBadge: "En production",
    linkProduction: "En ligne",
    linkDownload: "Télécharger",
    keyHighlights: "En bref",
    close: "Fermer",
    openInNewTab: "Ouvrir le PDF",
    contactMe: "Écrire",
    contactIntro:
      "Data Scientist & Ingénieur Mobile basé au Sénégal, ouvert au remote — pour une mission, un poste, ou une idée à creuser ensemble.",
    contactEm: "Un",
    contactOutline: "PROJET",
    contactSoft: "en tête ?",
    footerRights: "Tous droits réservés.",
    footerRole: "Data & Mobile — modèles, données, apps iOS/Android",
    footerBuilt: "Construit avec Next.js",
    cv: "CV",
    switchLanguage: "Langue",
    expertiseDomains: "Ce que je fais",
    trustedBy: "Où j'ai travaillé",
    caseStudyProblem: "Contexte",
    caseStudyContribution: "Ce que j'ai fait",
    caseStudyOutcome: "Résultat",
    featuredEm: "Du",
    featuredOutline: "VRAI",
    featuredSoft: "en production",
  },
  metadata: {
    title: "Baye Daouda SEYE — Data Scientist & Mobile Engineer",
    description:
      "Data Scientist et ingénieur mobile. Je construis des modèles data/ML et des apps iOS/Android qui sortent en production.",
    keywords: [
      "Data Scientist",
      "Mobile Engineer",
      "React Native",
      "Machine Learning",
      "IA",
      "Sénégal",
    ],
    ogLocale: "fr_FR",
  },
  profile: {
    name: {
      first: "Baye",
      middle: "Daouda",
      last: "SEYE",
      line1: "Baye Daouda",
      line2: "SEYE",
      full: "Baye Daouda SEYE",
    },
    title: "Data Scientist & Ingénieur Mobile",
    subtitle: "Data · Machine Learning · Apps iOS / Android",
    domains: ["Data Science", "Mobile"],
    trustLine:
      "En ce moment chez Nicomatic Sénégal. Avant ça : Art'Beau-Rescence, Baraka Global Art, et du freelance.",
    trustCompanies: [
      { name: "Nicomatic Sénégal", url: "https://nicomaticsenegal.com/fr" },
      { name: "Art'Beau-Rescence", url: "https://artbeaurescence.sn/" },
      { name: "Baraka Global Art" },
      { name: "Freelance" },
    ],
    sidebarBio:
      "Je ne fais pas que des notebooks : je construis le modèle, puis je le mets entre les mains des utilisateurs sur iOS et Android. 6 apps en production, pas des démos.",
    sidebarMeta: "Sénégal · open to remote",
    headline:
      "Je ne fais pas que des notebooks : je construis le modèle, puis je le mets entre les mains des utilisateurs sur iOS et Android. 6 apps en production, pas des démos.",
    heroNote:
      "Je ne fais pas que des notebooks : je construis le modèle, puis je le mets entre les mains des utilisateurs sur iOS et Android. 6 apps en production, pas des démos.",
    cvIntro:
      "Version PDF à jour. Même parcours que sur le site, en format une page — utile pour candidatures ou partages rapides.",
    email: "bayedaoudaseye@gmail.com",
    location: "Sénégal",
    cvUrl: "/cv/baye-daouda-seye-fr.pdf",
    social: {
      github: "https://github.com/Baye-Daouda",
      linkedin: "https://www.linkedin.com/in/baye-daouda-seye",
    },
  },
  navItems: [
    { id: "about", label: "À propos" },
    { id: "experience", label: "Expérience" },
    { id: "projects", label: "Projets" },
    { id: "skills", label: "Compétences" },
    { id: "education", label: "Formation" },
    { id: "cv", label: "CV" },
    { id: "contact", label: "Contact" },
  ],
  aboutParagraphs: [
    [
      {
        text: "La plupart des profils s'arrêtent au notebook ou à l'écran. Moi je fais les deux : je conçois le ",
      },
      { text: "modèle", highlight: true },
      { text: ", puis je livre l'" },
      { text: "app iOS/Android", highlight: true },
      { text: " qui le rend utile — même personne, du premier commit au store." },
    ],
    [
      {
        text: "Chez Nicomatic, mes modèles ML tournent en production avec ",
      },
      { text: "+15 % de précision", highlight: true },
      { text: " sur les cas suivis. Côté mobile, j'ai remis à niveau " },
      { text: "Oasis Care", highlight: true },
      { text: " et construit Enkomu de bout en bout — Flutter, NestJS, AWS." },
    ],
    [
      { text: "Mon terrain de jeu : la " },
      { text: "santé", highlight: true },
      { text: " (Oasis Care, RAG clinique FR/Wolof) et la " },
      { text: "mobilité connectée", highlight: true },
      {
        text: " (AI-Karangué) — des contextes où l'IA doit vraiment marcher, pas juste démontrer.",
      },
    ],
  ],
  impact: [
    {
      value: "6",
      label: "En prod",
      description: "Apps IA / mobile utilisées au quotidien.",
    },
    {
      value: "2",
      label: "Focus",
      description: "IA + mobile — ma ligne nette.",
    },
    {
      value: "iOS+",
      label: "Android",
      description: "React Native / Expo jusqu'au store.",
    },
  ],
  projects: [
    {
      slug: "oasis-care",
      title: "Oasis Care",
      category: "Mobile · Santé",
      description:
        "App santé en production : parcours patient & médecin, glycémie, OCR (ML Kit) et sync temps réel Supabase.",
      longDescription:
        "Projet phare mobile (Expo SDK 55) pour le suivi de santé au Sénégal. Deux parcours patients (général & diabète), espace praticien, auth Supabase, cache TanStack Query, reconnaissance de texte et builds EAS prêts pour le Play Store.",
      highlights: [
        "Parcours patient & médecin (React Navigation)",
        "Supabase : auth, données temps réel",
        "ML Kit + suivi glycémique",
        "Builds EAS Android / iOS",
      ],
      role: "Développeur mobile",
      tags: ["React Native", "Expo", "Supabase", "TypeScript", "TanStack Query"],
      year: "2026",
      featured: true,
      inProduction: true,
      caseStudy: {
        problem:
          "Suivi de santé fragmenté (papier, WhatsApp) — peu de continuité entre patients et praticiens au Sénégal.",
        contribution:
          "Conception et développement mobile de bout en bout : parcours patient & médecin, glycémie, OCR ML Kit, sync Supabase, builds EAS.",
        outcome:
          "Application en production, prête Play Store / App Store, avec données temps réel et deux parcours cliniques distincts.",
      },
      downloadLinks: [
        {
          label: "Télécharger (Android)",
          href: "/downloads/oasis-care.apk",
        },
        {
          label: "App Store",
          href: "https://apps.apple.com/",
          external: true,
        },
      ],
      links: [],
    },
    {
      slug: "enkomu",
      title: "Enkomu",
      category: "Mobile · Communauté",
      description:
        "App mobile communautaire pour organiser actions locales, projets collaboratifs et événements — Flutter et API NestJS sur AWS.",
      longDescription:
        "Développée de bout en bout chez Nicomatic : app mobile Flutter, API NestJS/Prisma déployée sur AWS ECS, temps réel WebSocket pour le fil d'activité, et infra Redis/Elasticsearch. Environnements dev, staging et prod, chacun avec sa propre API.",
      highlights: [
        "Mobile Flutter de bout en bout",
        "API NestJS + Prisma sur AWS ECS",
        "Temps réel (WebSocket)",
        "Infra Redis / Elasticsearch",
      ],
      role: "Développeur Mobile & Backend",
      tags: ["Flutter", "NestJS", "Prisma", "AWS", "Redis"],
      year: "2026",
      featured: true,
      inProduction: true,
      links: [],
      downloadLinks: [
        {
          label: "Play Store",
          href: "https://play.google.com/store/apps/details?id=com.nicomaticsenegal.enkomu.mobile",
          external: true,
        },
      ],
    },
    {
      slug: "karangue-fleet-insights",
      title: "AI-Karangué",
      category: "AIoT · Télématique & flotte",
      description:
        "Plateforme AIoT de télématique vidéo et gestion de flotte (Wialon, Teltonika, Streamax) : dashcams IA, GPS live, géorepérage, comportement de conduite.",
      longDescription:
        "Pilotage IT/produit du déploiement AI-Karangué chez Art'Beau-Rescence : priorisation, intégration des briques Wialon (GPS cloud), Teltonika (boîtiers IoT) et Streamax (dashcams IA / vidéo embarquée), développement d'écrans de suivi flotte sur mesure au-dessus de la plateforme, et déploiement terrain — installation des boîtiers, configuration et formation des chauffeurs et équipes.",
      highlights: [
        "Choix & intégration Wialon / Teltonika / Streamax",
        "Écrans de suivi flotte sur mesure",
        "Dashcams IA : distraction, fatigue, téléphone au volant",
        "Déploiement terrain : boîtiers, config, formation chauffeurs",
      ],
      role: "IT Manager · Dev & déploiement",
      tags: ["Wialon", "Teltonika", "Streamax", "AIoT", "GPS"],
      year: "2026",
      featured: true,
      inProduction: true,
      caseStudy: {
        problem:
          "Flottes multisectorielles (transport, taxi/VTC, bus scolaires, engins, livraison) sans vue unifiée sur la sécurité de conduite ni la localisation en temps réel.",
        contribution:
          "Pilotage IT/produit du déploiement : choix et intégration Wialon / Teltonika / Streamax, écrans de suivi flotte sur mesure, installation des boîtiers et formation des chauffeurs et équipes.",
        outcome:
          "Plateforme en production sur aikarangue.artbeaurescence.sn, utilisée pour la télématique vidéo et la gestion de flotte au quotidien.",
      },
      productionUrl: "https://aikarangue.artbeaurescence.sn/fr",
      links: [],
      images: [
        "/projects/ai-karangue/dashboard.png",
        "/projects/ai-karangue/video-ia.png",
        "/projects/ai-karangue/routes.png",
      ],
    },
    {
      slug: "mlops-watchtower",
      title: "MLOps Watchtower",
      category: "Data · MLOps",
      description:
        "Hub MLOps : suivi des modèles en production, détection de drift et réentraînement orchestré par CI/CD.",
      longDescription:
        "Plateforme de supervision ML : registry MLflow, monitoring de dérive (PSI / KS), tableaux de bord métriques, alertes et pipelines GitHub Actions pour réentraîner et comparer les versions de modèles.",
      highlights: [
        "Registry MLflow & versions",
        "Drift detection (PSI / KS)",
        "Dashboard métriques & alertes",
        "Pipeline réentraînement CI/CD",
      ],
      role: "AI Engineer · MLOps",
      tags: ["Python", "MLflow", "Docker", "FastAPI", "GitHub Actions"],
      year: "2026",
      productionUrl: "https://github.com/Baye-Daouda",
      links: [
        { label: "GitHub", href: "https://github.com/Baye-Daouda", external: true },
      ],
    },
    {
      slug: "bloomshades",
      title: "BloomShades",
      category: "Web · E-commerce",
      description:
        "E-commerce full-stack : vitrine React, API Express, PostgreSQL, paiement, OTP client et back-office admin.",
      longDescription:
        "Monorepo npm livré de bout en bout : catalogue, panier, checkout, compte client (OTP e-mail), API Express + PostgreSQL, panel admin (produits, commandes), JWT, uploads et tests automatisés.",
      highlights: [
        "Checkout & espace client (OTP)",
        "API REST Express + PostgreSQL",
        "Back-office admin complet",
        "Tests Vitest & node:test",
      ],
      role: "Développeur Full-Stack",
      tags: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "TypeScript"],
      year: "2026",
      featured: true,
      inProduction: true,
      caseStudy: {
        problem:
          "Boutique en ligne sans parcours d'achat fluide ni back-office pour gérer catalogue et commandes.",
        contribution:
          "Monorepo full-stack : vitrine React, API Express, PostgreSQL, checkout, OTP client et panel admin produits/commandes.",
        outcome:
          "E-commerce live sur bloomshades.vercel.app avec parcours client complet et administration opérationnelle.",
      },
      productionUrl: "https://bloomshades.vercel.app/boutique",
      links: [
        { label: "GitHub", href: "https://github.com/Sewo04/BloomShades", external: true },
      ],
    },
    {
      slug: "datapulse-analytics",
      title: "DataPulse Analytics",
      category: "Data · Industrie",
      description:
        "Tableau de bord analytique : KPIs production, anomalies ML et exports pour la prise de décision métier.",
      longDescription:
        "Plateforme data pour le suivi industriel : ingestion SQL/CSV, visualisations interactives (Plotly), modèles de détection d'anomalies (Isolation Forest) et rapports PDF automatisés pour les équipes opérationnelles.",
      highlights: [
        "KPIs & graphiques interactifs",
        "Détection d'anomalies (ML)",
        "Pipeline ETL Python",
        "Exports & rapports PDF",
      ],
      role: "Data Scientist",
      tags: ["Python", "Pandas", "Scikit-learn", "Plotly", "SQL", "FastAPI"],
      year: "2026",
      productionUrl: "https://github.com/Baye-Daouda",
      links: [
        { label: "GitHub", href: "https://github.com/Baye-Daouda", external: true },
      ],
    },
    {
      slug: "agriwatch-sn",
      title: "AgriWatch SN",
      category: "IoT · Agriculture",
      description:
        "Monitoring agricole connecté : capteurs sol/humidité, alertes seuils et dashboard temps réel pour exploitations.",
      longDescription:
        "Solution AIoT pour l'agriculture au Sénégal : firmware ESP32, envoi MQTT, API Node.js, stockage PostgreSQL et interface web de suivi des parcelles (humidité, température, alertes irrigation).",
      highlights: [
        "Capteurs sol & environnement",
        "Broker MQTT + API REST",
        "Alertes seuils configurables",
        "Dashboard web temps réel",
      ],
      role: "Développeur IoT · Full-Stack",
      tags: ["ESP32", "MQTT", "Node.js", "PostgreSQL", "React", "IoT"],
      year: "2026",
      productionUrl: "https://github.com/Baye-Daouda",
      links: [
        { label: "GitHub", href: "https://github.com/Baye-Daouda", external: true },
      ],
    },
    {
      slug: "initiative-hub",
      title: "Initiative Hub",
      category: "Web · Entreprise",
      description:
        "Plateforme d'initiatives d'amélioration continue : workflow, temps réel, analytics et audit trail.",
      longDescription:
        "AdviserTrack — React + Vite, API Express, PostgreSQL (Drizzle, Neon), WebSockets pour le fil d'activité, rôles employé/admin et tableaux de bord pour piloter les initiatives en entreprise.",
      highlights: [
        "Initiatives multi-catégories & statuts",
        "Temps réel (WebSockets)",
        "PostgreSQL + Drizzle ORM",
        "Journal d'audit & rôles",
      ],
      role: "Développeur Full-Stack",
      tags: ["React", "TypeScript", "Express", "PostgreSQL", "Drizzle", "WebSockets"],
      year: "Août 2025",
      productionUrl: "https://replit.com/@bayedaoudaseye/AdviserTrack",
      links: [
        { label: "GitHub", href: "https://github.com/Baye-Daouda/Initiative_APP", external: true },
      ],
    },
    {
      slug: "aikarangue-tickets",
      title: "AIKarangue 2025 — Billetterie",
      category: "Web · Événement",
      description:
        "Billetterie summit tech : inscription, QR code, PDF et back-office Supabase pour l'événement AIKarangue (Dakar).",
      longDescription:
        "Site Next.js 14 livré pour le summit AIKarangue 2025 (CICAD) : compte à rebours, formulaire d'inscription, génération QR, export PDF du ticket et persistance Supabase — charte graphique événement.",
      highlights: [
        "Inscription & ticket PDF",
        "QR code unique par place",
        "Compte à rebours live",
        "Next.js 14 + Supabase",
      ],
      role: "Développeur Full-Stack",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
      year: "Sept. 2025",
      inProduction: true,
      productionUrl: "https://artbeaurescence.sn/ai-karangue",
      links: [
        { label: "GitHub", href: "https://github.com/Baye-Daouda/ticket-evenement-", external: true },
      ],
    },
    {
      slug: "baraka-iot",
      title: "Costumes intelligents — Baraka",
      category: "IoT · Embarqué",
      description:
        "7 œuvres interactives pour Baraka Global Art : firmware ESP32/Arduino, capteurs et HMI embarquées.",
      longDescription:
        "Mission IoT artistique : programmation de costumes et masques connectés en C++, gestion des capteurs, effets lumineux/sonores et interfaces HMI sur microcontrôleurs — dépôt open source public.",
      highlights: [
        "7 créations déployées sur scène",
        "Firmware ESP32 / Arduino",
        "Capteurs & effets temps réel",
        "Code open source publié",
      ],
      role: "Développeur IoT",
      tags: ["ESP32", "Arduino", "C++", "HMI", "IoT"],
      year: "Mars — Août 2024",
      productionUrl: "https://github.com/Baye-Daouda/Costume-inteligente",
      links: [
        { label: "GitHub", href: "https://github.com/Baye-Daouda/Costume-inteligente", external: true },
      ],
    },
    {
      slug: "collabflow",
      title: "CollabFlow",
      category: "Web · Collaboration",
      description:
        "Plateforme d'équipes : initiatives, likes, commentaires, notifications et dashboards statistiques.",
      longDescription:
        "CollabFlow (team-ignite-flow) : application React + Vite + shadcn/ui, API Node.js, Prisma/SQLite, authentification JWT, fil social sur les initiatives et tableaux de bord pour suivre l'engagement des équipes.",
      highlights: [
        "Auth JWT & rôles",
        "Initiatives, likes & commentaires",
        "API REST Prisma",
        "UI Tailwind + shadcn/ui",
      ],
      role: "Développeur Full-Stack",
      tags: ["React", "TypeScript", "Node.js", "Prisma", "JWT", "Tailwind CSS"],
      year: "Août — Sept. 2025",
      productionUrl: "https://github.com/Baye-Daouda/team-ignite-flow",
      links: [
        { label: "GitHub", href: "https://github.com/Baye-Daouda/team-ignite-flow", external: true },
      ],
    },
    {
      slug: "paps-dispatch",
      title: "Paps Dispatch",
      category: "Web · Logistique",
      description:
        "Console de dispatch livraison : tournées, suivi livreurs, statuts colis et carte des livraisons du jour.",
      longDescription:
        "Outil logistique inspiré du secteur livraison : planification de tournées, suivi temps réel des agents, gestion des statuts (en cours, livré, incident) et vue carte pour optimiser les opérations du jour.",
      highlights: [
        "Planification de tournées",
        "Suivi livreurs temps réel",
        "Statuts colis & incidents",
        "Vue carte des livraisons",
      ],
      role: "Développeur Full-Stack",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Maps API", "WebSockets"],
      year: "2026",
      inProduction: true,
      productionUrl: "https://papslogistics.com/",
      links: [
        { label: "GitHub", href: "https://github.com/Baye-Daouda", external: true },
      ],
    },
  ],
  experience: [
    {
      id: "nicomatic",
      title: "Data Scientist & Ingénieur Mobile",
      company: "Nicomatic Sénégal",
      companyUrl: "https://nicomaticsenegal.com/fr",
      period: "Janv. 2026 — Présent",
      description: [
        "Je nettoie et analyse les données métier pour que l'équipe décide sur des faits, pas sur des intuitions.",
        "Modèles ML (classif / régression) : environ +15 % de précision sur les cas qu'on suit.",
        "Oasis Care (Expo / React Native) : repris le code existant, refactor et nouvelles fonctionnalités — en ligne sur Android / Play Store.",
        "Enkomu, appli communautaire (actions locales, projets collaboratifs, événements) : développée de bout en bout — mobile Flutter + API NestJS sur AWS.",
      ],
      tags: [
        "Python",
        "Pandas",
        "Scikit-learn",
        "Machine Learning",
        "SQL",
        "React Native",
        "Flutter",
      ],
    },
    {
      id: "artbeau",
      title: "IT Manager",
      company: "Art'Beau-Rescence SAS",
      companyUrl: "https://artbeaurescence.sn/",
      period: "Sept. 2024 — Janv. 2026",
      description: [
        "Responsable IT et produit sur Karangué (AIoT / telematics) : quoi construire, dans quel ordre, avec quelles contraintes.",
        "Je faisais le lien entre les choix tech, l'infra et les besoins métier.",
        "Formation des collègues sur les outils du quotidien — moins de friction, moins de tickets.",
      ],
      tags: [
        "AIoT",
        "Telematics",
        "Produit",
        "IT",
      ],
    },
    {
      id: "baraka",
      title: "Développeur IoT",
      company: "Baraka Global Art",
      period: "Mars 2024 — Août 2024",
      description: [
        "Sept créations interactives (costumes, masques) programmées sur ESP32 / Arduino.",
        "Firmware + HMI pour capteurs et effets live — du code qui tournait vraiment sur scène.",
      ],
      tags: ["ESP32", "Arduino", "C++", "IoT", "HMI"],
    },
  ],
  education: [
    {
      degree: "Master en IA et Data Science",
      school: "Swiss Umef University",
      schoolUrl: "https://www.swiss-umef.ch",
      period: "Oct. 2025 — Juil. 2027",
      note: "AI & Data Science Engineer",
    },
    {
      degree: "Full Stack Ingénieur",
      school: "EDACY Talent4Startup, Digital Africa",
      schoolUrl: "https://edacy.com",
      period: "Juin 2025 — Oct. 2025",
      note: "Software Engineer",
    },
    {
      degree: "Licence Génie Informatique L3",
      school: "Université Professionnelle (UNI-PRO)",
      schoolUrl: "https://unipro.sn",
      period: "Oct. 2024 — Juil. 2025",
      note: "Développement Web/Mobile",
    },
    {
      degree: "BTS Informatique Industrielle et Réseaux",
      school: "CFPT Sénégal Japon",
      schoolUrl: "https://cfptsj.sn",
      period: "Nov. 2022 — Août 2024",
      note: "Réseaux, automatismes industriels & maintenance IT",
    },
    {
      degree: "Baccalauréat Technique (série T2)",
      school: "Lycée Seydina Limamou Laye, Guédiawaye",
      period: "Oct. 2019 — Juin 2022",
      note: "Électrotechnique, Électronique",
    },
  ],
  skillGroups: [
    {
      title: "Data & Machine Learning",
      skills: [
        "Python",
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "Machine Learning",
        "Classification & régression",
        "Analyse de données",
        "Visualisation de données",
        "SQL",
        "Jupyter",
        "MLOps",
      ],
    },
    {
      title: "IA générative & LLM",
      skills: [
        "OpenAI API",
        "LangChain",
        "RAG",
        "Vector DB",
        "NLP",
        "Prompt Engineering",
        "Extraction documentaire",
      ],
    },
    {
      title: "Full-Stack",
      skills: [
        "TypeScript",
        "JavaScript",
        "Python",
        "PHP",
        "React",
        "Angular",
        "Next.js",
        "Node.js",
        "Express",
        "NestJS",
        "FastAPI",
        "REST API",
        "WebSockets",
        "HTML / CSS",
        "Tailwind CSS",
      ],
    },
    {
      title: "Bases de données",
      skills: [
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Redis",
        "Elasticsearch",
        "SQLite",
        "SQL",
        "pgvector",
        "Vector DB",
        "Supabase",
        "Modélisation de données",
        "Optimisation de requêtes",
      ],
    },
    {
      title: "Mobile",
      skills: [
        "React Native",
        "Expo",
        "Flutter",
        "iOS",
        "Android",
        "TypeScript",
        "REST API",
        "Paiement mobile",
        "Stripe",
        "SDK natifs",
        "Push Notifications",
        "ML Kit",
        "EAS Build",
        "Deep Linking",
        "Bluetooth LE (BLE)",
      ],
    },
    {
      title: "IoT & Embarqué",
      skills: [
        "Raspberry Pi",
        "ESP32",
        "Arduino",
        "C++",
        "IoT",
        "MQTT",
        "HMI",
        "Firmware embarqué",
        "Capteurs",
        "AIoT",
        "Wialon",
        "Teltonika",
        "Streamax",
        "GPS Tracking",
      ],
    },
    {
      title: "Cloud, DevOps & Management",
      skills: [
        "Git / GitHub",
        "Docker",
        "AWS",
        "Agile / Scrum",
        "Gestion IT",
        "Transformation digitale",
        "Telematics",
        "Leadership d'équipe",
      ],
    },
    {
      title: "Sécurité, Auth & Qualité",
      skills: [
        "JWT / OAuth",
        "RBAC",
        "HTTPS / OWASP",
        "pytest",
        "Jest",
        "Tests E2E",
        "CI/CD",
        "Monitoring",
      ],
    },
  ],
};
