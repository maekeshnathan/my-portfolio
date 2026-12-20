import type { PortfolioContent } from "./portfolioData";

export const FRENCH_PORTFOLIO_CONTENT: PortfolioContent = {
  navItems: [
    { id: "home", label: "Accueil" },
    { id: "about", label: "À propos" },
    { id: "portfolio", label: "Portfolio" },
    { id: "service", label: "Services" },
    { id: "news", label: "Notes" },
    { id: "contact", label: "Contact" },
  ],
  profile: {
    brandShort: "MAEKESH.",
    firstName: "MAEKESHNATHAN",
    lastName: "SHUNMUGAM KUPPAN",
    fullName: "Maekeshnathan Shunmugam Kuppan",
    headlineRoles: [
      "Ingénieur Android Senior",
      "Architecte Solutions Mobiles",
      "Lead Full-Stack Android & IA",
    ],
    tagline:
      "Ingénieur Android Senior | Architecte Mobile | Full-Stack Android",
    location: "Chennai, Bangalore, Inde",
    phone: "+91-9790177839",
    email: "maekesh3011@yahoo.com",
    experienceYears: "9+ ans",
    architectureYears: "2+ ans en leadership architectural",
    visaStatus: "Visa Schengen (Valide jusqu'en 2028)",
    languagesSpoken: "Anglais, Français (DELF A2), Tamoul",
    bioParagraphs: [
      "Ingénieur Android Senior et Architecte Mobile avec plus de 9 ans d'expérience en développement logiciel, développement d'applications Android, architecture mobile, intégration d'API, services backend, tests, optimisation des performances et applications intégrées au cloud.",
      "Plus de 2 ans de leadership sur des initiatives d'architecture mobile d'entreprise — définition d'architectures évolutives, mise en place de standards d'ingénierie, pilotage de la stratégie technique et mentorat d'équipes. Solide expertise pratique en Kotlin, Java, Android SDK, Jetpack Compose, MVVM/MVI/Clean Architecture, Node.js, MongoDB, AWS, Firebase, CI/CD, JUnit, Espresso et méthodes Agiles.",
    ],
    quickInfo: [
      { label: "Nom", value: "Maekeshnathan S. K." },
      { label: "Rôle", value: "Architecte Mobile & Lead" },
      { label: "Localisation", value: "Chennai, Bangalore, Inde" },
      { label: "Téléphone", value: "+91-9790177839" },
      { label: "E-mail", value: "maekesh3011@yahoo.com" },
      { label: "Expérience", value: "9+ ans (2+ ans Archi.)" },
      { label: "Mobilité", value: "Visa Schengen (2028)" },
      { label: "Langues", value: "Anglais, Français (A2)" },
    ],
    aiModernEngineering: [
      "Développement logiciel assisté par LLM et workflows de code IA pour accélérer la génération de code, la refactorisation, la documentation, la création de tests et la productivité des développeurs.",
      "Maîtrise des concepts d'IA agentique, des flux de travail de développement assistés par IA et de l'intégration de capacités LLM dans les pratiques modernes d'ingénierie logicielle.",
      "Forte motivation pour l'adoption de frameworks de code IA agentiques et de workflows développeurs automatisés afin d'améliorer la vélocité, la qualité du code et l'efficacité de livraison.",
    ],
    certifications: [
      "Certification CCNA",
      "Certification Android, Java, C++ – NIIT",
      "DELF A2 (Langue française)",
      "TOGAF (En cours)",
      "AWS & GCP Architect Associate (En cours)",
    ],
    additionalInfo: [
      "Visa Schengen (Valide jusqu'en 2028)",
      "Expérience de travail avec des clients et équipes internationaux",
      "Solides compétences analytiques et de résolution de problèmes",
    ],
  },
  skillBars: [
    {
      name: "Kotlin, Java & Jetpack Compose",
      level: 95,
      detail: "Coroutines, Flow, ViewModel, LiveData, Room, WorkManager",
    },
    {
      name: "Architecture Mobile (MVVM / MVI / Clean / Modulaire)",
      level: 94,
      detail:
        "Applications modulaires multi-niveaux, Redux, MVP, architecture événementielle",
    },
    {
      name: "DI, Sécurité & Tests (Hilt / Jetpack Security / JUnit)",
      level: 90,
      detail:
        "Dagger2, Koin, chiffrement/déchiffrement, Espresso, A/B testing Optimizely",
    },
    {
      name: "Backend, Cloud & Full-Stack (Node.js / AWS / Firebase)",
      level: 85,
      detail: "API REST, Retrofit, MongoDB, MySQL, SQLite, CI/CD",
    },
    {
      name: "Cross-Platform & Natif (React Native / Flutter / C++)",
      level: 82,
      detail: "Workflows compagnons BLE, ponts Kotlin/Java vers C++ natif (JNI)",
    },
  ],
  competencyRings: [
    {
      name: "Architecture d'entreprise",
      percentage: 95,
      subtitle: "Standards, gouvernance & frameworks",
    },
    {
      name: "Modularisation & Scale",
      percentage: 92,
      subtitle: "~30 % de réactivité UI gagnée",
    },
    {
      name: "IoT / BLE & C++ natif",
      percentage: 86,
      subtitle: "Découverte, appairage & ponts JNI",
    },
    {
      name: "Workflows Dev IA / LLM",
      percentage: 88,
      subtitle: "Concepts agentiques & vélocité",
    },
  ],
  skillCategories: [
    {
      category: "Langages",
      items: ["Kotlin", "Java", "JavaScript", "C", "C++"],
    },
    {
      category: "Frameworks & Android",
      items: [
        "Android SDK",
        "Jetpack Compose",
        "ViewModel",
        "LiveData",
        "Room",
        "WorkManager",
        "Coroutines",
        "Flow",
      ],
    },
    {
      category: "Architecture",
      items: [
        "MVVM",
        "MVI",
        "Clean Architecture",
        "Architecture Redux",
        "MVP",
        "Modulaire multi-niveaux",
        "Architecture événementielle",
      ],
    },
    {
      category: "Cross-Platform",
      items: ["React Native", "Flutter"],
    },
    {
      category: "Injection de dépendances",
      items: ["Hilt", "Dagger2", "Koin"],
    },
    {
      category: "Bases de données",
      items: ["SQLite", "MySQL", "MongoDB"],
    },
    {
      category: "Cloud & Backend",
      items: [
        "Firebase",
        "AWS (Architect Assoc. en cours)",
        "API REST",
        "Node.js",
        "Retrofit",
      ],
    },
    {
      category: "Tests & Expérimentation",
      items: [
        "JUnit",
        "Espresso",
        "Tests unitaires",
        "Tests UI",
        "Tests A/B",
        "Optimizely SDK",
      ],
    },
    {
      category: "DevOps, Sécurité & IA",
      items: [
        "GIT",
        "SVN",
        "JIRA",
        "CI/CD",
        "Agile / Scrum",
        "Jetpack Security",
        "Dev assisté par LLM",
        "Workflows IA agentiques",
      ],
    },
  ],
  experienceTimeline: [
    {
      period: "Oct. 2026 – Présent",
      company: "Tata Consultant Services Pvt. Ltd.",
      role: "Assistant Consultant",
      highlights: [
        "Conception et mise en œuvre d'une architecture mobile à l'échelle de l'entreprise supportant plusieurs applications métier, garantissant évolutivité, maintenabilité, fiabilité, performance et extensibilité à long terme.",
        "Définition et instauration de standards d'architecture mobile, de conventions de code, de frameworks d'ingénierie réutilisables et de bonnes pratiques de développement sur plusieurs initiatives mobiles.",
      ],
      tags: [
        "Architecture d'entreprise",
        "Standards & Gouvernance",
        "Frameworks réutilisables",
      ],
    },
    {
      period: "Avril 2022 – Juillet 2026",
      company: "Capgemini India Pvt. Ltd.",
      role: "Senior Consultant",
      highlights: [
        "Conception d'une architecture mobile d'entreprise supportant plusieurs applications métier axées sur l'évolutivité, la maintenabilité, la fiabilité et la performance.",
        "Pilotage de la migration d'applications monolithiques vers une architecture modulaire, améliorant la maintenabilité et permettant un développement fonctionnel évolutif.",
        "Conception et développement d'applications Android évolutives avec Kotlin, Jetpack Compose et Redux, améliorant la réactivité applicative d'environ 30 %.",
        "Mise en place de stratégies de tests A/B avec Optimizely SDK, augmentant l'adoption des fonctionnalités et l'engagement utilisateur d'environ 20 %.",
        "Conception de modules Android sécurisés pour le chiffrement/déchiffrement des données via Jetpack Security et mise en place de tests unitaires et UI avec JUnit & Espresso.",
        "Collaboration étroite avec les Product Managers, équipes UX, Architectes Backend et équipes Sécurité tout en garantissant une haute disponibilité grâce à des mécanismes de repli robustes.",
      ],
      tags: [
        "Kotlin",
        "Jetpack Compose",
        "Modulaire / Redux",
        "Optimizely SDK",
        "Jetpack Security",
      ],
    },
    {
      period: "Avril 2021 – Mars 2022",
      company: "Ivy Mobility Pvt. Ltd.",
      role: "Ingénieur Logiciel Senior",
      highlights: [
        "Conception et implémentation d'applications Android selon l'architecture MVVM.",
        "Direction des décisions architecturales et contribution à la conception produit et à la scalabilité.",
        "Amélioration des performances de base de données grâce à l'optimisation des requêtes SQLite et collaboration étroite avec les équipes QA et produit.",
      ],
      tags: ["MVVM", "Optimisation SQLite", "Architecture produit"],
    },
    {
      period: "Oct. 2018 – Mars 2021",
      company: "Twilight IT Solutions Pvt. Ltd.",
      role: "Ingénieur Logiciel Senior",
      highlights: [
        "Conception de l'architecture d'applications compagnon Android pour objets connectés utilisant le BLE.",
        "Implémentation des flux de découverte, d'appairage, de gestion de connexion et de communication avec les appareils.",
        "Développement de composants Kotlin réutilisables pour la gestion des états de connexion et interfaçage Kotlin/Java avec des couches natives C++.",
      ],
      tags: ["BLE", "Kotlin", "C++ natif / JNI", "Compagnon IoT"],
    },
    {
      period: "Juillet 2016 – Sept. 2018",
      company: "Manureva Digital Solutions",
      role: "Ingénieur Junior",
      highlights: [
        "Conception et déploiement d'applications Android basées sur l'architecture MVP.",
        "Développement d'API RESTful avec Node.js et MongoDB et renforcement de la sécurité et des performances.",
        "Travail au sein d'équipes Agiles avec intégration CI/CD et flux collaboratifs.",
      ],
      tags: ["MVP", "Node.js", "MongoDB", "API REST"],
    },
    {
      period: "Juillet 2014 – Juin 2016",
      company: "E-Cruitment Solutions",
      role: "Ingénieur Réseau",
      highlights: [
        "Développement de protocoles réseau et d'algorithmes de routage (TCP/IP, couches OSI).",
        "Utilisation du simulateur NS2 avec TCL et C++ et implémentation de concepts de communication sécurisée et de réseaux mobiles.",
      ],
      tags: ["TCP/IP", "C++", "NS2 / TCL", "Réseaux sécurisés"],
    },
    {
      period: "Déc. 2012 – Sept. 2013",
      company: "R|E|D Technologies France",
      role: "Ingénieur Télécom",
      highlights: [
        "Développement de solutions télécom LSA en C/C++.",
        "Travaux sur le partage de spectre et la radio cognitive, et réalisation de systèmes de communication par sockets.",
      ],
      tags: ["C / C++", "Télécom LSA", "Systèmes Socket", "France"],
    },
  ],
  educationTimeline: [
    {
      period: "Sept. 2011 – Oct. 2013",
      degree: "Master of Science – Électronique & Télécommunications",
      institution: "Institut Supérieur d'Électronique de Paris (ISEP), France",
    },
    {
      period: "Août 2006 – Nov. 2010",
      degree: "Bachelor of Engineering – Électronique & Communication",
      institution:
        "Krishnaswamy College of Engineering and Technologies, ANNA University",
    },
  ],
  portfolioCategories: [
    { id: "all", label: "Tout" },
    { id: "architecture", label: "Architecture" },
    { id: "android", label: "Android & Compose" },
    { id: "iot", label: "IoT / BLE & C++" },
    { id: "fullstack", label: "Full-Stack & IA" },
  ],
  portfolioProjects: [
    {
      id: "modular-enterprise-platform",
      title: "Plateforme mobile modulaire multi-applications d'entreprise",
      categoryId: "architecture",
      category: "Architecture",
      clientContext: "Conseil Entreprise (TCS / Capgemini)",
      year: "2022 – Présent",
      image: "/images/project-modular.jpg",
      summary:
        "Transformation Android du monolithe vers le modulaire avec frameworks réutilisables, Jetpack Compose et flux d'état unidirectionnel Redux/MVI.",
      problem:
        "Plusieurs applications métier partageaient du code dupliqué, un fort couplage, des builds Gradle lents et une réactivité UI/UX inégale.",
      architectureSolution:
        "Conception d'une plateforme multi-modules Clean + Redux/MVI isolant le cœur réseau, le design system, l'analytique et les modules fonctionnels sous une gouvernance architecturale stricte.",
      layers: [
        {
          layer: "Couche présentation",
          details:
            "UI Jetpack Compose, réducteurs d'état unidirectionnels, ViewModel + StateFlow",
        },
        {
          layer: "Couche domaine & événements",
          details:
            "Use cases Kotlin purs, architecture événementielle, graphe de dépendances Hilt",
        },
        {
          layer: "Couche cœur & données",
          details:
            "Cœur partagé Retrofit/OkHttp, persistance Room, politiques de repli résilientes",
        },
      ],
      outcomes: [
        "Amélioration d'environ 30 % de la réactivité UI sur les parcours critiques",
        "Livraison parallèle des squads fonctionnelles sur plusieurs apps métier",
        "Standardisation des règles de code et des frameworks d'ingénierie réutilisables",
      ],
      stack: [
        "Kotlin",
        "Jetpack Compose",
        "Redux / MVI",
        "Clean Architecture",
        "Hilt",
        "Coroutines",
      ],
    },
    {
      id: "zero-trust-mobile-security",
      title: "Module Jetpack Security & persistance chiffrée",
      categoryId: "android",
      category: "Android & Compose",
      clientContext: "Initiative Sécurité Mobile d'Entreprise",
      year: "2023 – 2025",
      image: "/images/project-modular.jpg",
      summary:
        "Module réutilisable de stockage chiffré et de cryptographie conçu avec Jetpack Security et vérifié par des suites automatisées JUnit & Espresso.",
      problem:
        "Les applications d'entreprise nécessitaient une protection uniforme des jetons sensibles, données utilisateur et caches hors ligne pour valider des audits de sécurité exigeants.",
      architectureSolution:
        "Conception d'un module bibliothèque autonome encapsulant la gestion de MasterKey matérielle, EncryptedSharedPreferences et des flux de fichiers chiffrés couverts par des tests automatisés.",
      layers: [
        {
          layer: "Gestion des clés",
          details:
            "Politiques MasterKey adossées à Android Keystore avec garanties de rotation",
        },
        {
          layer: "Abstraction crypto",
          details:
            "Wrapper de chiffrement/déchiffrement AES-GCM Jetpack Security exposé via des interfaces propres",
        },
        {
          layer: "Porte de vérification",
          details:
            "Tests unitaires JUnit, vérification UI Espresso et contrôles de sécurité CI/CD",
        },
      ],
      outcomes: [
        "Unification des standards de chiffrement/déchiffrement sur l'ensemble des apps",
        "Confiance accrue lors des mises en production grâce aux pipelines JUnit & Espresso",
        "Alignement de la posture de stockage avec les architectes Sécurité & Backend",
      ],
      stack: [
        "Kotlin",
        "Jetpack Security",
        "JUnit",
        "Espresso",
        "CI/CD",
        "Hilt",
      ],
    },
    {
      id: "optimizely-experimentation-engine",
      title: "Moteur d'expérimentation A/B Optimizely & résilience",
      categoryId: "architecture",
      category: "Architecture",
      clientContext: "Android grand public & entreprise à grande échelle",
      year: "2023 – 2026",
      image: "/images/project-ai.jpg",
      summary:
        "Feature flagging, moteur d'expérimentation A/B temps réel et architecture de repli déterministe augmentant l'engagement d'environ 20 %.",
      problem:
        "Les équipes produit avaient besoin de déploiements maîtrisés et d'expériences mesurables sans risquer de crashs ni de parcours dégradés lors de pannes réseau.",
      architectureSolution:
        "Intégration d'Optimizely SDK derrière une passerelle d'expérimentation abstraite avec valeurs par défaut locales en cache, télémétrie et dégradation gracieuse.",
      layers: [
        {
          layer: "Passerelle d'expérimentation",
          details:
            "Wrapper Optimizely SDK découplant les feature flags des composants UI",
        },
        {
          layer: "Résilience & repli",
          details:
            "Configurations par défaut sûres hors ligne, backoff de relance et initialisation non bloquante",
        },
        {
          layer: "Télémétrie & analytique",
          details:
            "Suivi des événements de conversion aligné avec les équipes Produit et UX",
        },
      ],
      outcomes: [
        "Amélioration d'environ 20 % de l'adoption fonctionnelle et de l'engagement",
        "Élimination des points de défaillance uniques lors d'indisponibilités remote config",
        "Validation rapide et sûre des hypothèses pour les Product Managers",
      ],
      stack: [
        "Optimizely SDK",
        "Kotlin",
        "Flow",
        "WorkManager",
        "CI/CD",
        "Analytics",
      ],
    },
    {
      id: "ble-companion-native-cpp",
      title: "Application compagnon BLE & pont natif C++",
      categoryId: "iot",
      category: "IoT / BLE & C++",
      clientContext: "Plateforme matérielle connectée (Twilight IT)",
      year: "2018 – 2021",
      image: "/images/project-ble.jpg",
      summary:
        "Architecture compagnon BLE robuste gérant la découverte, l'appairage, les machines à états de connexion et le traitement natif C++ via JNI.",
      problem:
        "Les équipements matériels exigeaient des échanges Bluetooth Low Energy déterministes, une reconnexion en arrière-plan et un cadrage de protocole à faible latence en C++.",
      architectureSolution:
        "Développement d'un moteur BLE à machine à états finis en composants Kotlin réutilisables associé à une frontière JNI propre dialoguant avec les couches de protocole C/C++ natives.",
      layers: [
        {
          layer: "Machine à états Kotlin",
          details:
            "Composants réutilisables de découverte BLE, appairage, file GATT et reprise de cycle de vie",
        },
        {
          layer: "Pont JNI",
          details:
            "Sérialisation thread-safe de paquets entre Kotlin/Java et C++ natif",
        },
        {
          layer: "Cœur natif C++",
          details:
            "Encodage bas niveau des trames, vérification de checksum et diagnostics socket/radio",
        },
      ],
      outcomes: [
        "Appairage multi-appareils fiable et gestion d'état de connexion déterministe",
        "Création de modules BLE Kotlin réutilisables sur les parcours compagnons",
        "Interfaçage fluide entre UI Android moderne et performances natives C++",
      ],
      stack: [
        "Kotlin",
        "Java",
        "Android BLE",
        "C++",
        "JNI",
        "Machines à états",
      ],
    },
    {
      id: "offline-first-mvvm-sqlite",
      title: "Application terrain MVVM haute performance & SQLite",
      categoryId: "android",
      category: "Android & Compose",
      clientContext: "Mobilité terrain d'entreprise (Ivy Mobility)",
      year: "2021 – 2022",
      image: "/images/project-modular.jpg",
      summary:
        "Plateforme Android MVVM fonctionnant hors ligne, optimisée avec des plans de requêtes SQLite calibrés pour des opérations terrain rapides.",
      problem:
        "De vastes catalogues produits et des synchronisations transactionnelles provoquaient des ralentissements UI et des recherches locales lentes sur le terrain.",
      architectureSolution:
        "Structuration d'une architecture MVVM propre avec bindings réactifs LiveData/ViewModel, indexation SQLite optimisée et synchronisation par lots en arrière-plan.",
      layers: [
        {
          layer: "Présentation MVVM",
          details:
            "ViewModels sensibles au cycle de vie, flux d'état réactifs, bindings propres",
        },
        {
          layer: "Repository & synchronisation",
          details:
            "File hors ligne avec gestion de conflits et orchestration REST API",
        },
        {
          layer: "Stockage SQLite",
          details:
            "Indexation composite, profilage de requêtes et transactions par lots",
        },
      ],
      outcomes: [
        "Amélioration nette du débit de lecture/écriture en base locale",
        "Base de code maintenable et testable co-construite avec la QA",
        "Fiabilité renforcée pour les utilisateurs en zones à faible connectivité",
      ],
      stack: ["Kotlin", "Java", "MVVM", "SQLite", "LiveData", "ViewModel"],
    },
    {
      id: "fullstack-node-ai-workflows",
      title: "Services Full-Stack Android & workflows IA agentiques",
      categoryId: "fullstack",
      category: "Full-Stack & IA",
      clientContext: "Mobile + Cloud de bout en bout & ingénierie IA moderne",
      year: "2016 – Présent",
      image: "/images/project-ai.jpg",
      summary:
        "Clients Android propulsés par des backends Node.js, MongoDB, AWS & Firebase, accélérés par des workflows assistés par LLM et IA agentique.",
      problem:
        "La livraison mobile moderne demande une conception d'API cohérente de la base à l'UI ainsi qu'une génération, refactorisation et couverture de tests plus rapides.",
      architectureSolution:
        "Combinaison de services cloud REST Node.js + MongoDB/Firebase avec des clients Retrofit/Compose, augmentés par des prompts LLM structurés et des workflows développeurs agentiques.",
      layers: [
        {
          layer: "Client mobile",
          details:
            "Kotlin / Cross-platform (React Native / Flutter) consommant des contrats REST typés",
        },
        {
          layer: "Couche cloud & API",
          details:
            "Services Node.js, schémas MongoDB, sync temps réel Firebase, infrastructure AWS",
        },
        {
          layer: "Pipeline d'ingénierie IA",
          details:
            "Scaffolding assisté par LLM, génération automatisée de tests unitaires & refactorisation",
        },
      ],
      outcomes: [
        "Maîtrise de bout en bout de l'API REST/MongoDB jusqu'à l'UI Android prête pour le Store",
        "Accélération de la documentation, des tests et de la refactorisation via les LLM",
        "Passerelle directe entre ingénierie mobile et scalabilité cloud-native",
      ],
      stack: [
        "Node.js",
        "MongoDB",
        "AWS",
        "Firebase",
        "Retrofit",
        "React Native",
        "IA Agentique",
      ],
    },
  ],
  servicesList: [
    {
      number: "01",
      title: "Architecture Mobile d'Entreprise",
      shortDescription:
        "Plans multi-modules évolutifs, standards d'architecture et migrations du monolithe vers le modulaire pour écosystèmes multi-apps.",
      fullDescription:
        "Définition de la stratégie technique long terme, de frontières modulaires claires, des patterns MVVM/MVI/Clean/Redux et de frameworks réutilisables permettant à plusieurs équipes mobiles de livrer de manière fiable à l'échelle de l'entreprise.",
      deliverables: [
        "Plans d'architecture multi-modules & gouvernance des dépendances",
        "Feuilles de route de migration du monolithe vers le modulaire",
        "Standards d'ingénierie, checklists de revue de code & SDK core réutilisables",
        "Mentorat technique et alignement transverse avec Backend & Sécurité",
      ],
      technologies: [
        "Clean Architecture",
        "MVI / MVVM / Redux",
        "Gradle multi-modules",
        "Principes TOGAF",
      ],
      icon: "architecture",
    },
    {
      number: "02",
      title: "Android Natif & Jetpack Compose",
      shortDescription:
        "Applications Kotlin haute performance conçues avec Jetpack Compose, Coroutines, Flow et Hilt/Dagger2.",
      fullDescription:
        "Ingénierie Android native de bout en bout axée sur une fluidité UI à 60/120 fps, une gestion d'état réactive, la persistance hors ligne Room/SQLite et l'exécution fiable en arrière-plan avec WorkManager.",
      deliverables: [
        "Systèmes UI déclaratifs Jetpack Compose & gestion d'état",
        "Pipelines de données réactifs via Coroutines & Kotlin Flow",
        "Graphes d'injection de dépendances avec Hilt, Dagger2 ou Koin",
        "Profilage de performance et gains d'environ 30 % en réactivité",
      ],
      technologies: [
        "Kotlin",
        "Jetpack Compose",
        "Coroutines & Flow",
        "Hilt / Dagger2 / Koin",
        "Room",
      ],
      icon: "android",
    },
    {
      number: "03",
      title: "Cross-Platform & IoT / BLE Connecté",
      shortDescription:
        "Applications React Native & Flutter ainsi que plateformes compagnon Bluetooth Low Energy (BLE) et couches natives C++ JNI.",
      fullDescription:
        "Des expériences multiplateformes partagées avec React Native et Flutter aux applications compagnon matérielles spécialisées gérant découverte BLE, appairage, machines à états GATT et intégration native C/C++.",
      deliverables: [
        "Développement cross-platform avec React Native & Flutter",
        "Découverte d'appareils BLE, appairage et moteurs de connexion résilients",
        "Ponts de performance natifs Kotlin/Java vers C++ JNI",
        "Diagnostics de sockets et protocoles bas niveau",
      ],
      technologies: ["React Native", "Flutter", "Android BLE", "C / C++", "JNI"],
      icon: "cross",
    },
    {
      number: "04",
      title: "Cloud, Backend & API Full-Stack",
      shortDescription:
        "Architectures mobile-to-cloud cohérentes propulsées par Node.js, MongoDB, Firebase, AWS et API Retrofit typées.",
      fullDescription:
        "Conception d'API REST contract-first, de schémas de bases de données et d'intégrations cloud gardant les clients mobiles légers, prévisibles, résilients hors ligne et faciles à faire évoluer.",
      deliverables: [
        "Conception et développement d'API RESTful avec Node.js et MongoDB",
        "Intégration cloud avec les services Firebase et AWS",
        "Synchronisation offline-first & modélisation SQLite/MySQL",
        "Gestion des erreurs de bout en bout et politiques de repli gracieuses",
      ],
      technologies: [
        "Node.js",
        "MongoDB",
        "AWS",
        "Firebase",
        "Retrofit",
        "MySQL / SQLite",
      ],
      icon: "cloud",
    },
    {
      number: "05",
      title: "Sécurité, Tests & Expérimentation",
      shortDescription:
        "Chiffrement mobile zero-trust via Jetpack Security, suites JUnit/Espresso automatisées, CI/CD et tests A/B Optimizely.",
      fullDescription:
        "Intégration de la qualité et de la conformité à chaque commit via le chiffrement matériel des données, des suites unitaires/UI déterministes, l'automatisation CI/CD et l'expérimentation pilotée par la donnée avec Optimizely.",
      deliverables: [
        "Modules de chiffrement/déchiffrement Jetpack Security",
        "Tests unitaires JUnit & pipelines UI Espresso automatisés",
        "Stratégies de tests A/B & déploiement progressif Optimizely SDK",
        "Automatisation build & release CI/CD avec GIT & JIRA",
      ],
      technologies: [
        "Jetpack Security",
        "JUnit",
        "Espresso",
        "Optimizely SDK",
        "CI/CD",
      ],
      icon: "security",
    },
    {
      number: "06",
      title: "Workflows d'Ingénierie IA / LLM",
      shortDescription:
        "Intégration du développement assisté par LLM, des concepts d'IA agentique et de workflows automatisés pour booster la vélocité.",
      fullDescription:
        "Modernisation des équipes mobiles grâce à la génération de code assistée par LLM, l'écriture automatisée de tests, les pipelines de documentation et les workflows agentiques élevant la qualité sans compromettre la rigueur architecturale.",
      deliverables: [
        "Workflows de refactorisation, boilerplate & tests unitaires assistés par LLM",
        "Application des concepts d'IA agentique à la productivité développeur",
        "Assistants automatisés de revue de code & documentation",
        "Adoption encadrée de l'IA alignée sur les standards d'entreprise",
      ],
      technologies: [
        "Workflows LLM",
        "Concepts IA agentique",
        "Tests automatisés",
        "Vélocité dev",
      ],
      icon: "ai",
    },
  ],
  insightsArticles: [
    {
      id: "monolith-to-modular",
      title:
        "Migrer des applications Android monolithiques vers une architecture modulaire évolutive",
      date: "Novembre 2026",
      category: "Architecture",
      readTime: "5 min de lecture",
      image: "/images/project-modular.jpg",
      excerpt:
        "Patrons pratiques pour casser le fort couplage des bases Android d'entreprise avec Clean Architecture, Compose et Redux/MVI.",
      content: [
        "Lorsque les équipes mobiles d'entreprise dépassent quelques ingénieurs, les modules monolithiques deviennent vite des goulots d'étranglement : temps de compilation en hausse, conflits de fusion répétés et surface de régression élargie à chaque sprint.",
        "Sur la base de migrations d'entreprise supportant plusieurs applications métier, l'approche la plus propre reste la modularisation progressive (strangler fig) : isoler d'abord le réseau, la sécurité (Jetpack Security) et les briques du design system avant d'extraire les modules fonctionnels verticaux.",
        "Associer des frontières modulaires strictes à Kotlin, Jetpack Compose et un état unidirectionnel prévisible (Redux / MVI) a amélioré la réactivité UI d'environ 30 % tout en donnant aux squads une autonomie complète sur le cycle de vie de leurs fonctionnalités.",
      ],
      keyTakeaways: [
        "Découpler les modules fonctionnels via de fines interfaces de navigation et de domaine",
        "Centraliser les aspects transverses : auth, crypto, logs et politiques de repli",
        "Vérifier le sens des dépendances en CI pour empêcher tout cycle de revenir",
      ],
    },
    {
      id: "jetpack-security-resilience",
      title:
        "Concevoir des modules mobiles Zero-Trust avec Jetpack Security & mécanismes de repli",
      date: "Septembre 2026",
      category: "Sécurité & Qualité",
      readTime: "4 min de lecture",
      image: "/images/project-ble.jpg",
      excerpt:
        "Comment bâtir des abstractions réutilisables de chiffrement/déchiffrement associées à des filets de sécurité JUnit, Espresso et fallback.",
      content: [
        "Les applications mobiles d'entreprise manipulent des jetons sensibles, données clients et caches hors ligne. Des utilitaires de chiffrement dispersés au cas par cas créent des risques d'audit et des cas limites subtils autour du Keystore.",
        "En encapsulant la gestion de MasterKey et le chiffrement AES-GCM dans un module Jetpack Security dédié, chaque application bénéficie d'une cryptographie validée sans dupliquer de code bas niveau.",
        "La résilience opérationnelle est tout aussi cruciale : associer la persistance chiffrée à des mécanismes de repli déterministes et à des vérifications automatisées JUnit + Espresso garantit une haute disponibilité même lorsque les API en aval sont dégradées.",
      ],
      keyTakeaways: [
        "Regrouper les primitives cryptographiques derrière une interface de module unique auditée",
        "Gérer proprement l'invalidation du Keystore via des flux de reprise maîtrisés",
        "Automatiser les tests de non-régression JUnit et Espresso à chaque exécution CI",
      ],
    },
    {
      id: "agentic-ai-mobile-workflows",
      title:
        "Accélérer la livraison mobile grâce aux workflows IA agentiques & LLM",
      date: "Août 2026",
      category: "Ingénierie IA / LLM",
      readTime: "4 min de lecture",
      image: "/images/project-ai.jpg",
      excerpt:
        "Appliquer la génération de code assistée par LLM, le scaffolding de tests et les concepts agentiques dans des garde-fous d'architecture stricts.",
      content: [
        "Le développement assisté par IA offre son meilleur retour sur investissement lorsqu'il s'appuie sur des standards architecturaux solides. Des contrats de modules clairs, des états MVI explicites et des interfaces Clean offrent aux LLM un contexte sans ambiguïté pour produire un Kotlin fiable.",
        "Au sein des équipes mobiles modernes, les workflows LLM excellent sur les tâches répétitives : génération de tests unitaires JUnit couvrant les cas limites, rédaction de comptes rendus de décisions d'architecture (ADR), migration d'écrans Java/MVP vers Kotlin/Compose et mise à jour continue de la documentation.",
        "Associer les concepts d'IA agentique à des portes qualité CI/CD automatisées transforme l'IA en multiplicateur durable de vélocité et de confiance à la livraison.",
      ],
      keyTakeaways: [
        "Des frontières Clean/Modulaires strictes améliorent fortement la précision du code généré par LLM",
        "Exploiter l'IA pour enrichir les tests JUnit/Espresso et accélérer les refactorisations",
        "Toujours coupler les sorties IA à l'analyse statique, aux règles d'architecture et à la revue humaine",
      ],
    },
    {
      id: "optimizely-ab-testing-mobile",
      title:
        "Déploiements fonctionnels pilotés par la donnée avec Optimizely SDK sur Android",
      date: "Juin 2026",
      category: "Ingénierie Produit",
      readTime: "4 min de lecture",
      image: "/images/project-modular.jpg",
      excerpt:
        "Comment une expérimentation A/B mobile structurée a généré +20 % d'adoption et d'engagement sans compromettre la stabilité.",
      content: [
        "Livrer des fonctionnalités à l'aveugle gaspille du temps d'ingénierie. Intégrer une culture d'expérimentation au cœur de l'architecture mobile permet aux équipes Produit, UX et Ingénierie de valider leurs hypothèses sur la télémétrie réelle.",
        "En encapsulant Optimizely SDK derrière une abstraction interne de feature flagging dotée de valeurs par défaut hors ligne, les équipes activent ou ajustent des variantes dynamiquement sans exiger de correctifs urgents sur le Play Store.",
        "Sur des applications d'entreprise en production, cette discipline A/B a contribué à environ 20 % d'adoption et d'engagement supplémentaires tout en maintenant une stabilité exemplaire.",
      ],
      keyTakeaways: [
        "Abstraire les SDK tiers derrière des interfaces internes d'expérimentation",
        "Toujours livrer des valeurs locales déterministes pour les démarrages à froid hors ligne",
        "Aligner dès le départ les métriques de variantes avec les équipes Produit et UX",
      ],
    },
  ],
};
