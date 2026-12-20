export type Language = "en" | "fr";

export interface UiCopy {
  meta: {
    title: string;
    description: string;
  };
  languageToggle: {
    ariaLabel: string;
    switchToEnglish: string;
    switchToFrench: string;
  };
  header: {
    brandSubtitle: string;
    primaryNavAria: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  hero: {
    availabilityBadge: string;
    stackLine: string;
    imA: string;
    introBeforeFirst: string;
    introFirstHighlight: string;
    introMiddle: string;
    introSecondHighlight: string;
    introAfter: string;
    metrics: {
      yearsLabel: string;
      responsivenessLabel: string;
      engagementLabel: string;
    };
    ctaContact: string;
    ctaWork: string;
    ctaCv: string;
  };
  about: {
    title: string;
    subtitle: string;
    coreStackTitle: string;
    architecturePillarsTitle: string;
    technicalMatrixTitle: string;
    technicalMatrixSubtitle: string;
    aiTitle: string;
    aiBadge: string;
    experienceTitle: string;
    lessLabel: string;
    detailsLabel: string;
    educationTitle: string;
    certificationsTitle: string;
    globalReadinessTitle: string;
  };
  portfolio: {
    title: string;
    subtitle: string;
    blueprintCta: string;
    challengeTitle: string;
    solutionTitle: string;
    layersTitle: string;
    impactTitle: string;
    technologiesTitle: string;
  };
  services: {
    title: string;
    subtitle: string;
    readMoreCta: string;
    capabilityPrefix: string;
    deliverablesTitle: string;
    technologiesTitle: string;
  };
  news: {
    title: string;
    subtitle: string;
    readNoteCta: string;
    takeawaysTitle: string;
  };
  contact: {
    title: string;
    subtitle: string;
    locationLabel: string;
    emailLabel: string;
    phoneLabel: string;
    validationError: string;
    submittedTitle: string;
    submittedThankYou: string;
    submittedBodyAfterName: string;
    openEmailClient: string;
    sendAnother: string;
    nameLabel: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendButton: string;
    mailSubjectPrefix: string;
    mailVisitorFallback: string;
    mailBodyNameLabel: string;
    mailBodyEmailLabel: string;
    mobilityBadge: string;
    mobilityTitle: string;
    mobilityDescriptionBeforeVisa: string;
    baseHubsLabel: string;
    baseHubsValue: string;
    languagesLabel: string;
    languagesValue: string;
    certificationsLabel: string;
    certificationsValue: string;
  };
  footer: {
    copyrightPrefix: string;
    roleSuffix: string;
    sendEmailAria: string;
    callPhoneAria: string;
    globalContactAria: string;
  };
  modal: {
    defaultAriaLabel: string;
    closeAriaLabel: string;
  };
}

export const UI_COPY: Record<Language, UiCopy> = {
  en: {
    meta: {
      title:
        "Maekeshnathan Shunmugam Kuppan | Senior Android Engineer & Mobile Architect",
      description:
        "Portfolio of Maekeshnathan Shunmugam Kuppan — Senior Android Engineer, Mobile Architect, and Android Full-Stack leader with 9+ years of experience in Kotlin, Jetpack Compose, Clean/MVI/Modular Architecture, BLE/C++, Node.js, AWS, and AI/LLM developer workflows.",
    },
    languageToggle: {
      ariaLabel: "Select language",
      switchToEnglish: "Switch to English",
      switchToFrench: "Switch to French",
    },
    header: {
      brandSubtitle: "Mobile Architect",
      primaryNavAria: "Primary navigation",
      openMenuAria: "Open navigation menu",
      closeMenuAria: "Close navigation menu",
    },
    hero: {
      availabilityBadge: "Available for Architecture Leadership",
      stackLine:
        "Kotlin · Jetpack Compose · Clean/MVI · Node.js · AWS · Agentic AI",
      imA: "I'm a",
      introBeforeFirst: "Architecting enterprise-grade Android ecosystems with ",
      introFirstHighlight:
        "Kotlin, Jetpack Compose, Clean/MVI & Modular Architecture",
      introMiddle: ", backed by ",
      introSecondHighlight: "Node.js, MongoDB, AWS & Agentic AI workflows",
      introAfter: ".",
      metrics: {
        yearsLabel: "Years Engineering",
        responsivenessLabel: "UI Responsiveness Lift",
        engagementLabel: "Engagement via A/B",
      },
      ctaContact: "Get in Touch",
      ctaWork: "Architecture Work",
      ctaCv: "Full CV & Timeline",
    },
    about: {
      title: "About Me",
      subtitle: "Senior Android Engineer · Mobile Architect · Android Full-Stack",
      coreStackTitle: "Core Stack",
      architecturePillarsTitle: "Architecture Pillars",
      technicalMatrixTitle: "Technical Matrix",
      technicalMatrixSubtitle:
        "Complete toolkit across mobile platforms, architecture, cloud backends, testing, and AI workflows",
      aiTitle: "AI / LLM & Modern Engineering",
      aiBadge: "Agentic Dev Workflows",
      experienceTitle: "Experience",
      lessLabel: "− Less",
      detailsLabel: "+ Details",
      educationTitle: "Education",
      certificationsTitle: "Certifications",
      globalReadinessTitle: "Global Readiness",
    },
    portfolio: {
      title: "Architecture & Work",
      subtitle:
        "Selected mobile systems, modular migrations, BLE/C++ bridges, and cloud-backed engineering case studies",
      blueprintCta: "Blueprint",
      challengeTitle: "Challenge",
      solutionTitle: "Architectural Solution",
      layersTitle: "System Layer Breakdown",
      impactTitle: "Measurable Impact",
      technologiesTitle: "Technologies Applied",
    },
    services: {
      title: "Services",
      subtitle:
        "Mobile architecture leadership, native Android engineering, cloud integration, and AI-accelerated delivery",
      readMoreCta: "Read More",
      capabilityPrefix: "Capability",
      deliverablesTitle: "Key Deliverables",
      technologiesTitle: "Core Technologies & Standards",
    },
    news: {
      title: "Architecture Notes",
      subtitle:
        "Engineering insights on modular Android scaling, Jetpack Security, experimentation, and agentic AI workflows",
      readNoteCta: "Read Note",
      takeawaysTitle: "Architectural Takeaways",
    },
    contact: {
      title: "Get in Touch",
      subtitle:
        "Available for Senior Mobile Architect, Principal Android, and Cross-Functional Leadership engagements",
      locationLabel: "Location",
      emailLabel: "Email",
      phoneLabel: "Phone",
      validationError:
        "Please fill in your name, email, and project or role details.",
      submittedTitle: "Message Ready to Send",
      submittedThankYou: "Thank you,",
      submittedBodyAfterName:
        ". Since this is a static portfolio, click below to dispatch your message directly via your email client, or reach out anytime at ",
      openEmailClient: "Open in Email Client",
      sendAnother: "Send Another",
      nameLabel: "Name",
      namePlaceholder: "Your Name",
      emailPlaceholder: "Your Email",
      messageLabel: "Message",
      messagePlaceholder:
        "Tell me about your mobile architecture initiative, engineering team, or role...",
      sendButton: "Send Message",
      mailSubjectPrefix: "Portfolio Inquiry from",
      mailVisitorFallback: "Visitor",
      mailBodyNameLabel: "Name",
      mailBodyEmailLabel: "Email",
      mobilityBadge: "International Mobility",
      mobilityTitle: "India, France & EU Ready",
      mobilityDescriptionBeforeVisa:
        "M.Sc. graduate from ISEP Paris with prior engineering experience in France and international client delivery. Holding an active ",
      baseHubsLabel: "Base Hubs",
      baseHubsValue: "Chennai & Bangalore, IN",
      languagesLabel: "Languages",
      languagesValue: "English, French (DELF A2)",
      certificationsLabel: "Certifications",
      certificationsValue: "TOGAF, AWS & GCP (In Progress)",
    },
    footer: {
      copyrightPrefix: "Copyright © 2026",
      roleSuffix: " · Mobile Architecture & Android Engineering",
      sendEmailAria: "Send email",
      callPhoneAria: "Call phone",
      globalContactAria: "Global availability and contact",
    },
    modal: {
      defaultAriaLabel: "Detail modal",
      closeAriaLabel: "Close modal",
    },
  },
  fr: {
    meta: {
      title:
        "Maekeshnathan Shunmugam Kuppan | Ingénieur Android Senior & Architecte Mobile",
      description:
        "Portfolio de Maekeshnathan Shunmugam Kuppan — Ingénieur Android Senior, Architecte Mobile et Lead Full-Stack Android avec plus de 9 ans d'expérience en Kotlin, Jetpack Compose, Architecture Clean/MVI/Modulaire, BLE/C++, Node.js, AWS et workflows IA/LLM.",
    },
    languageToggle: {
      ariaLabel: "Choisir la langue",
      switchToEnglish: "Passer en anglais",
      switchToFrench: "Passer en français",
    },
    header: {
      brandSubtitle: "Architecte Mobile",
      primaryNavAria: "Navigation principale",
      openMenuAria: "Ouvrir le menu de navigation",
      closeMenuAria: "Fermer le menu de navigation",
    },
    hero: {
      availabilityBadge: "Disponible pour du leadership architectural",
      stackLine:
        "Kotlin · Jetpack Compose · Clean/MVI · Node.js · AWS · IA Agentique",
      imA: "Je suis",
      introBeforeFirst:
        "Conception d'écosystèmes Android d'entreprise avec ",
      introFirstHighlight:
        "Kotlin, Jetpack Compose, Architecture Clean/MVI & Modulaire",
      introMiddle: ", appuyés par ",
      introSecondHighlight: "Node.js, MongoDB, AWS & workflows IA agentiques",
      introAfter: ".",
      metrics: {
        yearsLabel: "Ans d'expérience",
        responsivenessLabel: "Réactivité UI gagnée",
        engagementLabel: "Engagement via A/B",
      },
      ctaContact: "Me contacter",
      ctaWork: "Travaux d'architecture",
      ctaCv: "CV complet & parcours",
    },
    about: {
      title: "À propos",
      subtitle:
        "Ingénieur Android Senior · Architecte Mobile · Full-Stack Android",
      coreStackTitle: "Stack principale",
      architecturePillarsTitle: "Piliers d'architecture",
      technicalMatrixTitle: "Matrice technique",
      technicalMatrixSubtitle:
        "Boîte à outils complète : plateformes mobiles, architecture, backends cloud, tests et workflows IA",
      aiTitle: "IA / LLM & ingénierie moderne",
      aiBadge: "Workflows Dev Agentiques",
      experienceTitle: "Expérience",
      lessLabel: "− Réduire",
      detailsLabel: "+ Détails",
      educationTitle: "Formation",
      certificationsTitle: "Certifications",
      globalReadinessTitle: "Mobilité internationale",
    },
    portfolio: {
      title: "Architecture & Réalisations",
      subtitle:
        "Sélection de systèmes mobiles, migrations modulaires, ponts BLE/C++ et études de cas cloud",
      blueprintCta: "Architecture",
      challengeTitle: "Défi",
      solutionTitle: "Solution architecturale",
      layersTitle: "Découpage des couches système",
      impactTitle: "Impact mesurable",
      technologiesTitle: "Technologies utilisées",
    },
    services: {
      title: "Services",
      subtitle:
        "Leadership en architecture mobile, ingénierie Android native, intégration cloud et livraison accélérée par l'IA",
      readMoreCta: "En savoir plus",
      capabilityPrefix: "Expertise",
      deliverablesTitle: "Livrables clés",
      technologiesTitle: "Technologies & standards clés",
    },
    news: {
      title: "Notes d'architecture",
      subtitle:
        "Retours d'expérience sur la modularisation Android, Jetpack Security, l'expérimentation et les workflows IA agentiques",
      readNoteCta: "Lire la note",
      takeawaysTitle: "Points clés d'architecture",
    },
    contact: {
      title: "Me contacter",
      subtitle:
        "Disponible pour des missions d'Architecte Mobile Senior, Principal Android et leadership transverse",
      locationLabel: "Localisation",
      emailLabel: "E-mail",
      phoneLabel: "Téléphone",
      validationError:
        "Veuillez renseigner votre nom, votre e-mail et les détails du projet ou du poste.",
      submittedTitle: "Message prêt à envoyer",
      submittedThankYou: "Merci,",
      submittedBodyAfterName:
        ". Comme il s'agit d'un portfolio statique, cliquez ci-dessous pour envoyer votre message depuis votre messagerie, ou écrivez-moi à ",
      openEmailClient: "Ouvrir la messagerie",
      sendAnother: "Envoyer un autre message",
      nameLabel: "Nom",
      namePlaceholder: "Votre nom",
      emailPlaceholder: "Votre e-mail",
      messageLabel: "Message",
      messagePlaceholder:
        "Parlez-moi de votre projet d'architecture mobile, de votre équipe ou du poste envisagé...",
      sendButton: "Envoyer le message",
      mailSubjectPrefix: "Demande via le portfolio de",
      mailVisitorFallback: "Visiteur",
      mailBodyNameLabel: "Nom",
      mailBodyEmailLabel: "E-mail",
      mobilityBadge: "Mobilité internationale",
      mobilityTitle: "Prêt pour l'Inde, la France & l'UE",
      mobilityDescriptionBeforeVisa:
        "Diplômé M.Sc. de l'ISEP Paris avec une première expérience d'ingénierie en France et auprès de clients internationaux. Titulaire d'un ",
      baseHubsLabel: "Basé à",
      baseHubsValue: "Chennai & Bangalore, Inde",
      languagesLabel: "Langues",
      languagesValue: "Anglais, Français (DELF A2)",
      certificationsLabel: "Certifications",
      certificationsValue: "TOGAF, AWS & GCP (En cours)",
    },
    footer: {
      copyrightPrefix: "Copyright © 2026",
      roleSuffix: " · Architecture Mobile & Ingénierie Android",
      sendEmailAria: "Envoyer un e-mail",
      callPhoneAria: "Appeler",
      globalContactAria: "Disponibilité internationale et contact",
    },
    modal: {
      defaultAriaLabel: "Fenêtre de détail",
      closeAriaLabel: "Fermer la fenêtre",
    },
  },
};
