import type { Dictionary } from "../types";

export const en: Dictionary = {
  locale: "en",
  ui: {
    skipToContent: "Skip to main content",
    mainContent: "Main content",
    heroGreeting: "Hey —",
    viewProjects: "See projects",
    downloadCv: "Download PDF",
    otherProjects: "Other projects",
    showMoreProjects: "Show more",
    showLessProjects: "Show less",
    inProductionBadge: "In production",
    linkProduction: "Live",
    linkDownload: "Download",
    keyHighlights: "Quick notes",
    close: "Close",
    openInNewTab: "Open PDF",
    contactMe: "Say hello",
    contactIntro:
      "Data Scientist & Mobile Engineer based in Senegal, open to remote — for a gig, a role, or an idea worth exploring.",
    contactEm: "A",
    contactOutline: "PROJECT",
    contactSoft: "in mind?",
    footerRights: "All rights reserved.",
    footerRole: "Data & Mobile — models, data, iOS/Android apps",
    footerBuilt: "Built with Next.js",
    cv: "Resume",
    switchLanguage: "Language",
    expertiseDomains: "What I do",
    trustedBy: "Where I've worked",
    caseStudyProblem: "Context",
    caseStudyContribution: "What I did",
    caseStudyOutcome: "Outcome",
    featuredEm: "Real",
    featuredOutline: "WORK",
    featuredSoft: "in production",
  },
  metadata: {
    title: "Baye Daouda SEYE — Data Scientist & Mobile Engineer",
    description:
      "Data Scientist and mobile engineer. I build data/ML models and iOS/Android apps that ship to production.",
    keywords: [
      "Data Scientist",
      "Mobile Engineer",
      "React Native",
      "Machine Learning",
      "AI",
      "Senegal",
    ],
    ogLocale: "en_US",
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
    title: "Data Scientist & Mobile Engineer",
    subtitle: "Data · Machine Learning · iOS / Android apps",
    domains: ["Data Science", "Mobile"],
    trustLine:
      "Right now at Nicomatic Senegal. Before that: Art'Beau-Rescence, Baraka Global Art, and freelance work.",
    trustCompanies: [
      { name: "Nicomatic Senegal", url: "https://nicomaticsenegal.com/fr" },
      { name: "Art'Beau-Rescence", url: "https://artbeaurescence.sn/" },
      { name: "Baraka Global Art" },
      { name: "Freelance" },
    ],
    sidebarBio:
      "I don't stop at notebooks: I build the model, then put it in users' hands on iOS and Android. 6 apps in production, not demos.",
    sidebarMeta: "Senegal · open to remote",
    headline:
      "I don't stop at notebooks: I build the model, then put it in users' hands on iOS and Android. 6 apps in production, not demos.",
    heroNote:
      "I don't stop at notebooks: I build the model, then put it in users' hands on iOS and Android. 6 apps in production, not demos.",
    cvIntro:
      "Up-to-date PDF. Same story as the site, one-pager format — handy for applications or quick shares.",
    email: "bayedaoudaseye@gmail.com",
    location: "Senegal",
    cvUrl: "/cv/baye-daouda-seye-en.pdf",
    social: {
      github: "https://github.com/Baye-Daouda",
      linkedin: "https://www.linkedin.com/in/baye-daouda-seye",
    },
  },
  navItems: [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "cv", label: "Resume" },
    { id: "contact", label: "Contact" },
  ],
  aboutParagraphs: [
    [
      {
        text: "Most profiles stop at the notebook or the screen. I do both: I design the ",
      },
      { text: "model", highlight: true },
      { text: ", then ship the " },
      { text: "iOS/Android app", highlight: true },
      { text: " that makes it useful — same person, first commit to store." },
    ],
    [
      {
        text: "At Nicomatic, my ML models run in production with ",
      },
      { text: "+15% accuracy", highlight: true },
      { text: " on the cases we track. On mobile, I overhauled " },
      { text: "Oasis Care", highlight: true },
      { text: " and built Enkomu end-to-end — Flutter, NestJS, AWS." },
    ],
    [
      { text: "My focus: " },
      { text: "healthcare", highlight: true },
      { text: " (Oasis Care, clinical RAG in French/Wolof) and " },
      { text: "connected mobility", highlight: true },
      {
        text: " (AI-Karangué) — places where AI actually has to work, not just demo.",
      },
    ],
  ],
  impact: [
    {
      value: "6",
      label: "Live",
      description: "AI / mobile apps people use daily.",
    },
    {
      value: "2",
      label: "Focus",
      description: "AI + mobile — that's the line.",
    },
    {
      value: "iOS+",
      label: "Android",
      description: "React Native / Expo to the store.",
    },
  ],
  projects: [
    {
      slug: "oasis-care",
      title: "Oasis Care",
      category: "Mobile · Healthcare",
      description:
        "Production health app: patient & doctor flows, glucose tracking, ML Kit OCR, and real-time Supabase sync.",
      longDescription:
        "Flagship mobile project (Expo SDK 55) for health monitoring in Senegal. Dual patient journeys (general & diabetes), practitioner workspace, Supabase auth, TanStack Query caching, text recognition, and EAS builds ready for the Play Store.",
      highlights: [
        "Patient & doctor journeys (React Navigation)",
        "Supabase: auth & live data",
        "ML Kit + glucose tracking",
        "EAS Android / iOS builds",
      ],
      role: "Mobile Developer",
      tags: ["React Native", "Expo", "Supabase", "TypeScript", "TanStack Query"],
      year: "2026",
      featured: true,
      inProduction: true,
      caseStudy: {
        problem:
          "Fragmented health tracking (paper, WhatsApp)—little continuity between patients and practitioners in Senegal.",
        contribution:
          "End-to-end mobile build: patient & doctor journeys, glucose tracking, ML Kit OCR, Supabase sync, EAS builds.",
        outcome:
          "Production app, Play Store / App Store ready, with real-time data and two distinct clinical pathways.",
      },
      downloadLinks: [
        {
          label: "Download (Android)",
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
      category: "Mobile · Community",
      description:
        "Community mobile app for organizing local actions, collaborative projects, and events — Flutter and a NestJS API on AWS.",
      longDescription:
        "Built end-to-end at Nicomatic: Flutter mobile app, NestJS/Prisma API deployed on AWS ECS, real-time WebSocket activity feed, and Redis/Elasticsearch infra. Dev, staging, and prod environments, each with its own API.",
      highlights: [
        "End-to-end Flutter mobile app",
        "NestJS + Prisma API on AWS ECS",
        "Real-time (WebSocket)",
        "Redis / Elasticsearch infra",
      ],
      role: "Mobile & Backend Developer",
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
      category: "AIoT · Fleet & video telematics",
      description:
        "AIoT video telematics & fleet platform (Wialon, Teltonika, Streamax): AI dashcams, live GPS, geofencing, driver behavior.",
      longDescription:
        "IT/product ownership of the AI-Karangué rollout at Art'Beau-Rescence: prioritization, integrating Wialon (GPS cloud), Teltonika (IoT trackers), and Streamax (AI dashcams / onboard video), building custom fleet-tracking screens on top of the platform, and field deployment — installing units, configuration, and training drivers and teams.",
      highlights: [
        "Wialon / Teltonika / Streamax integration",
        "Custom fleet-tracking screens",
        "AI dashcams: distraction, fatigue, phone use",
        "Field rollout: hardware install, config, driver training",
      ],
      role: "IT Manager · Dev & rollout",
      tags: ["Wialon", "Teltonika", "Streamax", "AIoT", "GPS"],
      year: "2026",
      featured: true,
      inProduction: true,
      caseStudy: {
        problem:
          "Multi-sector fleets (transport, taxi/ride-hail, school buses, heavy equipment, delivery) with no unified view of driving safety or real-time location.",
        contribution:
          "IT/product ownership of the rollout: selecting and integrating Wialon / Teltonika / Streamax, custom fleet-tracking screens, hardware installation, and training drivers and teams.",
        outcome:
          "Platform live at aikarangue.artbeaurescence.sn, used day-to-day for video telematics and fleet management.",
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
        "MLOps hub: production model monitoring, drift detection, and CI/CD-orchestrated retraining.",
      longDescription:
        "ML supervision platform: MLflow registry, drift monitoring (PSI / KS), metrics dashboards, alerts, and GitHub Actions pipelines to retrain and compare model versions.",
      highlights: [
        "MLflow registry & versions",
        "Drift detection (PSI / KS)",
        "Metrics dashboard & alerts",
        "CI/CD retraining pipeline",
      ],
      role: "AI Engineer · MLOps",
      tags: ["Python", "MLflow", "Docker", "FastAPI", "GitHub Actions"],
      year: "2026",
      productionUrl: "https://github.com/Baye-Daouda",
      links: [{ label: "GitHub", href: "https://github.com/Baye-Daouda", external: true }],
    },
    {
      slug: "bloomshades",
      title: "BloomShades",
      category: "Web · E-commerce",
      description:
        "Full-stack e-commerce: React storefront, Express API, PostgreSQL, checkout, OTP accounts, and admin panel.",
      longDescription:
        "End-to-end npm monorepo: catalog, cart, checkout, customer account (email OTP), Express API + PostgreSQL, admin panel (products, orders), JWT, uploads, and automated tests.",
      highlights: [
        "Checkout & customer area (OTP)",
        "Express REST API + PostgreSQL",
        "Full admin back-office",
        "Vitest & node:test",
      ],
      role: "Full-Stack Developer",
      tags: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "TypeScript"],
      year: "2026",
      featured: true,
      inProduction: true,
      caseStudy: {
        problem:
          "Online store without a smooth checkout flow or back-office to manage catalog and orders.",
        contribution:
          "Full-stack monorepo: React storefront, Express API, PostgreSQL, checkout, email OTP accounts, and admin panel.",
        outcome:
          "Live e-commerce at bloomshades.vercel.app with full customer journey and operational admin.",
      },
      productionUrl: "https://bloomshades.vercel.app/boutique",
      links: [
        { label: "GitHub", href: "https://github.com/Sewo04/BloomShades", external: true },
      ],
    },
    {
      slug: "datapulse-analytics",
      title: "DataPulse Analytics",
      category: "Data · Industry",
      description:
        "Analytics dashboard: production KPIs, ML anomaly detection, and exports for business decisions.",
      longDescription:
        "Industrial data platform: SQL/CSV ingestion, interactive charts (Plotly), anomaly detection models (Isolation Forest), and automated PDF reports for operations teams.",
      highlights: [
        "KPIs & interactive charts",
        "ML anomaly detection",
        "Python ETL pipeline",
        "Exports & PDF reports",
      ],
      role: "Data Scientist",
      tags: ["Python", "Pandas", "Scikit-learn", "Plotly", "SQL", "FastAPI"],
      year: "2026",
      productionUrl: "https://github.com/Baye-Daouda",
      links: [{ label: "GitHub", href: "https://github.com/Baye-Daouda", external: true }],
    },
    {
      slug: "agriwatch-sn",
      title: "AgriWatch SN",
      category: "IoT · Agriculture",
      description:
        "Connected farm monitoring: soil/moisture sensors, threshold alerts, and real-time dashboard.",
      longDescription:
        "AIoT solution for agriculture in Senegal: ESP32 firmware, MQTT publishing, Node.js API, PostgreSQL storage, and web UI to monitor plots (moisture, temperature, irrigation alerts).",
      highlights: [
        "Soil & environment sensors",
        "MQTT broker + REST API",
        "Configurable threshold alerts",
        "Real-time web dashboard",
      ],
      role: "IoT · Full-Stack Developer",
      tags: ["ESP32", "MQTT", "Node.js", "PostgreSQL", "React", "IoT"],
      year: "2026",
      productionUrl: "https://github.com/Baye-Daouda",
      links: [{ label: "GitHub", href: "https://github.com/Baye-Daouda", external: true }],
    },
    {
      slug: "initiative-hub",
      title: "Initiative Hub",
      category: "Web · Enterprise",
      description:
        "Continuous improvement platform: workflows, real-time collaboration, analytics, and audit trail.",
      longDescription:
        "AdviserTrack — React + Vite, Express API, PostgreSQL (Drizzle, Neon), WebSockets activity feed, employee/admin roles, and dashboards to drive workplace initiatives.",
      highlights: [
        "Multi-category initiatives & statuses",
        "Real-time (WebSockets)",
        "PostgreSQL + Drizzle ORM",
        "Audit log & roles",
      ],
      role: "Full-Stack Developer",
      tags: ["React", "TypeScript", "Express", "PostgreSQL", "Drizzle", "WebSockets"],
      year: "Aug 2025",
      productionUrl: "https://replit.com/@bayedaoudaseye/AdviserTrack",
      links: [
        { label: "GitHub", href: "https://github.com/Baye-Daouda/Initiative_APP", external: true },
      ],
    },
    {
      slug: "aikarangue-tickets",
      title: "AIKarangue 2025 — Ticketing",
      category: "Web · Event",
      description:
        "Tech summit ticketing: registration, QR codes, PDF export, and Supabase back-office for AIKarangue (Dakar).",
      longDescription:
        "Next.js 14 site delivered for AIKarangue 2025 (CICAD): countdown, registration form, QR generation, PDF ticket export, and Supabase persistence — full event branding.",
      highlights: [
        "Registration & PDF ticket",
        "Unique QR per seat",
        "Live countdown",
        "Next.js 14 + Supabase",
      ],
      role: "Full-Stack Developer",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
      year: "Sep 2025",
      inProduction: true,
      productionUrl: "https://artbeaurescence.sn/ai-karangue",
      links: [
        { label: "GitHub", href: "https://github.com/Baye-Daouda/ticket-evenement-", external: true },
      ],
    },
    {
      slug: "baraka-iot",
      title: "Smart costumes — Baraka",
      category: "IoT · Embedded",
      description:
        "7 interactive artworks for Baraka Global Art: ESP32/Arduino firmware, sensors, and embedded HMI.",
      longDescription:
        "Artistic IoT mission: programming connected costumes and masks in C++, sensor handling, light/sound effects, and HMI on microcontrollers — published open-source repo.",
      highlights: [
        "7 creations deployed on stage",
        "ESP32 / Arduino firmware",
        "Sensors & real-time effects",
        "Published open-source code",
      ],
      role: "IoT Developer",
      tags: ["ESP32", "Arduino", "C++", "HMI", "IoT"],
      year: "Mar — Aug 2024",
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
        "Team platform: initiatives, likes, comments, notifications, and stats dashboards.",
      longDescription:
        "CollabFlow (team-ignite-flow): React + Vite + shadcn/ui app, Node.js API, Prisma/SQLite, JWT auth, social feed on initiatives, and dashboards to track team engagement.",
      highlights: [
        "JWT auth & roles",
        "Initiatives, likes & comments",
        "Prisma REST API",
        "Tailwind + shadcn/ui",
      ],
      role: "Full-Stack Developer",
      tags: ["React", "TypeScript", "Node.js", "Prisma", "JWT", "Tailwind CSS"],
      year: "Aug — Sep 2025",
      productionUrl: "https://github.com/Baye-Daouda/team-ignite-flow",
      links: [
        { label: "GitHub", href: "https://github.com/Baye-Daouda/team-ignite-flow", external: true },
      ],
    },
    {
      slug: "paps-dispatch",
      title: "Paps Dispatch",
      category: "Web · Logistics",
      description:
        "Delivery dispatch console: routes, courier tracking, parcel statuses, and daily delivery map.",
      longDescription:
        "Logistics tool inspired by last-mile delivery: route planning, real-time agent tracking, status management (in progress, delivered, incident), and map view to optimize daily operations.",
      highlights: [
        "Route planning",
        "Real-time courier tracking",
        "Parcel status & incidents",
        "Daily delivery map view",
      ],
      role: "Full-Stack Developer",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Maps API", "WebSockets"],
      year: "2026",
      inProduction: true,
      productionUrl: "https://papslogistics.com/",
      links: [{ label: "GitHub", href: "https://github.com/Baye-Daouda", external: true }],
    },
  ],
  experience: [
    {
      id: "nicomatic",
      title: "Data Scientist & Mobile Engineer",
      company: "Nicomatic Senegal",
      companyUrl: "https://nicomaticsenegal.com/fr",
      period: "Jan 2026 — Present",
      description: [
        "I clean and analyze business data so the team decides on facts, not gut feel.",
        "ML models (classification / regression): roughly +15% accuracy on the cases we track.",
        "Oasis Care (Expo / React Native): picked up the existing codebase, refactored it and shipped new features — live on Android / Play Store.",
        "Enkomu, a community app (local actions, collaborative projects, events): built end-to-end — Flutter mobile app + NestJS API on AWS.",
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
      period: "Sep 2024 — Jan 2026",
      description: [
        "Owned IT and product on Karangué (AIoT / telematics): what to build, in what order, under which constraints.",
        "I bridged tech choices, infra, and business needs.",
        "Trained colleagues on day-to-day tools — fewer blocked tickets.",
      ],
      tags: [
        "AIoT",
        "Telematics",
        "Product",
        "IT",
      ],
    },
    {
      id: "baraka",
      title: "IoT Developer",
      company: "Baraka Global Art",
      period: "Mar 2024 — Aug 2024",
      description: [
        "Seven interactive pieces (costumes, masks) programmed on ESP32 / Arduino.",
        "Firmware + HMI for sensors and live effects — code that actually ran on stage.",
      ],
      tags: ["ESP32", "Arduino", "C++", "IoT", "HMI"],
    },
  ],
  education: [
    {
      degree: "Master's in AI and Data Science",
      school: "Swiss Umef University",
      schoolUrl: "https://www.swiss-umef.ch",
      period: "Oct 2025 — Jul 2027",
      note: "AI & Data Science Engineer",
    },
    {
      degree: "Full Stack Engineer",
      school: "EDACY Talent4Startup, Digital Africa",
      schoolUrl: "https://edacy.com",
      period: "Jun 2025 — Oct 2025",
      note: "Software Engineer track",
    },
    {
      degree: "Bachelor's in Computer Engineering L3",
      school: "Professional University (UNI-PRO)",
      schoolUrl: "https://unipro.sn",
      period: "Oct 2024 — Jul 2025",
      note: "Web/Mobile Development track",
    },
    {
      degree: "BTS Industrial IT and Networks",
      school: "CFPT Senegal Japan",
      schoolUrl: "https://cfptsj.sn",
      period: "Nov 2022 — Aug 2024",
      note: "Networks, industrial automation & IT maintenance",
    },
    {
      degree: "Technical Baccalaureate (T2 series)",
      school: "Lycée Seydina Limamou Laye, Guédiawaye",
      period: "Oct 2019 — Jun 2022",
      note: "Electrotechnics, Electronics",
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
        "Classification & Regression",
        "Data Analysis",
        "Data Visualization",
        "SQL",
        "Jupyter",
        "MLOps",
      ],
    },
    {
      title: "Generative AI & LLM",
      skills: [
        "OpenAI API",
        "LangChain",
        "RAG",
        "Vector DB",
        "NLP",
        "Prompt Engineering",
        "Document Extraction",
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
      title: "Databases",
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
        "Data Modeling",
        "Query Optimization",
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
        "Mobile Payments",
        "Stripe",
        "Native SDKs",
        "Push Notifications",
        "ML Kit",
        "EAS Build",
        "Deep Linking",
        "Bluetooth LE (BLE)",
      ],
    },
    {
      title: "IoT & Embedded",
      skills: [
        "Raspberry Pi",
        "ESP32",
        "Arduino",
        "C++",
        "IoT",
        "MQTT",
        "HMI",
        "Embedded Firmware",
        "Sensors",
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
        "IT Management",
        "Digital Transformation",
        "Telematics",
        "Team Leadership",
      ],
    },
    {
      title: "Security, Auth & Quality",
      skills: [
        "JWT / OAuth",
        "RBAC",
        "HTTPS / OWASP",
        "pytest",
        "Jest",
        "E2E Testing",
        "CI/CD",
        "Monitoring",
      ],
    },
  ],
};
