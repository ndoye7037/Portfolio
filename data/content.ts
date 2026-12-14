/**
 * TOUT le contenu texte du site vient de ce fichier.
 * Pour modifier un texte : modifier ce fichier uniquement, puis relancer le build.
 *
 * Règle : aucune information inventée. Un champ optionnel laissé vide (undefined)
 * n'est PAS affiché sur le site. Les "TODO Rokhaya" signalent ce qu'il reste à fournir.
 */

/* ------------------------------------------------------------------ */
/* Types                                                              */
/* ------------------------------------------------------------------ */

export type Link = {
  label: string;
  href: string;
};

/** Image optionnelle : chemin dans /public + texte alternatif obligatoire. */
export type ImageInfo = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type NavItem = {
  label: string;
  /** Ancre de section, ex. "#about" */
  href: `#${SectionId}`;
};

export type SectionId = "home" | "about" | "skills" | "projects" | "contact";

export type TimelineItem = {
  period: string;
  title: string;
  organization: string;
  /** Lieu affiché seulement s'il est connu. */
  place?: string;
  kind: "education" | "work";
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type ProjectStatus = "personal" | "in-progress" | "professional";

export type Project = {
  name: string;
  status: ProjectStatus;
  period?: string;
  summary: string;
  highlights: string[];
  /** Technologies citées dans la description du projet. */
  stack: string[];
  /** Lien affiché seulement s'il est renseigné. */
  github?: string;
  /** Capture d'écran affichée seulement si elle est renseignée. */
  image?: ImageInfo;
};

export type SiteContent = {
  site: {
    name: string;
    title: string;
    description: string;
    email: string;
    /** Liens affichés seulement s'ils sont renseignés. */
    linkedin?: string;
    /** Profil GitHub (différent du dépôt d'un projet). */
    github?: string;
  };
  nav: NavItem[];
  hero: {
    badge: string;
    title: string;
    role: string;
    pitch: string;
    primaryCta: Link;
    secondaryCta: Link;
  };
  about: {
    heading: string;
    paragraphs: string[];
    timelineHeading: string;
    timelineKindLabels: Record<TimelineItem["kind"], string>;
    timeline: TimelineItem[];
    /** Photo affichée seulement si elle est renseignée. */
    photo?: ImageInfo;
  };
  skills: {
    heading: string;
    groups: SkillGroup[];
  };
  projects: {
    heading: string;
    statusLabels: Record<ProjectStatus, string>;
    stackLabel: string;
    githubLabel: string;
    items: Project[];
  };
  contact: {
    heading: string;
    text: string;
    emailLabel: string;
    email: string;
    /** Téléphone affiché seulement s'il est renseigné. */
    phone?: {
      label: string;
      /** Texte visible, ex. "07 12 34 56 78". */
      display: string;
      /** Lien d'appel, format international, ex. "tel:+33712345678". */
      href: string;
    };
    location: string;
    mobility: string;
  };
  footer: {
    note: string;
  };
  /** Textes d'interface (accessibilité, navigation). */
  ui: {
    skipLink: string;
    mainNavLabel: string;
    menuOpen: string;
    menuClose: string;
    monogram: string;
    homeLinkLabel: string;
    linkedinLabel: string;
    githubLabel: string;
    socialLinksLabel: string;
    copyEmailLabel: string;
    copyEmailDone: string;
    /** Suivi de l'email, pour le copier à la main si la copie automatique échoue. */
    copyEmailError: string;
    newTabHint: string;
  };
  notFound: {
    title: string;
    text: string;
    back: Link;
  };
};

/* ------------------------------------------------------------------ */
/* Contenu                                                            */
/* ------------------------------------------------------------------ */

const EMAIL = "ndoye7037@gmail.com";

export const content: SiteContent = {
  site: {
    name: "Ndeye Rokhaya Ndoye",
    title: "Ndeye Rokhaya Ndoye · Développeuse Full Stack en alternance",
    description:
      "Développeuse Full Stack en recherche d'alternance, disponible immédiatement (3 semaines en entreprise / 1 en cours). API Symfony sécurisée, CI/CD et DevSecOps.",
    email: EMAIL,
    linkedin: "https://www.linkedin.com/in/ndeye-rokhaya-ndoye-857582312",
    github: "https://github.com/ndoye7037",
  },

  nav: [
    { label: "Accueil", href: "#home" },
    { label: "À propos", href: "#about" },
    { label: "Compétences", href: "#skills" },
    { label: "Projets", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    badge:
      "En recherche d'alternance · disponible immédiatement · 3 semaines en entreprise / 1 en cours",
    title: "Ndeye Rokhaya Ndoye",
    role: "Développeuse Full Stack, attentive à la sécurité de ce qu'elle construit.",
    pitch:
      "Étudiante en Mastère Lead Developer IA NoCode à l'EEMI, je conçois des applications web de l'API à l'interface.",
    primaryCta: { label: "Voir mes projets", href: "#projects" },
    secondaryCta: { label: "Me contacter", href: "#contact" },
  },

  about: {
    heading: "À propos",
    paragraphs: [
      "Après une Licence Pro en Génie Logiciel, je poursuis un Mastère Lead Developer IA NoCode à l'EEMI, à Lyon.",
      "Ce que j'aime dans le développement, c'est créer des choses utiles, bien pensées et qui tiennent la route.",
      "J'aime particulièrement les projets où la rigueur technique rencontre une vraie réflexion produit, comprendre pourquoi on construit quelque chose, pas seulement comment.",
      "Je suis basée à Caluire-et-Cuire, mobile sur Lyon et Paris.",
    ],
    timelineHeading: "Parcours",
    timelineKindLabels: {
      education: "Formation",
      work: "Expérience",
    },
    timeline: [
      {
        period: "2025 – 2027",
        title: "Mastère Lead Developer IA NoCode",
        organization: "EEMI (École Européenne des Métiers de l'Internet)",
        place: "Lyon",
        kind: "education",
      },
      {
        period: "Janvier – juin 2025",
        title: "Développeuse Web",
        organization: "IEA – Institut Européen des Affaires",
        kind: "work",
      },
      {
        period: "Octobre 2023 – avril 2024",
        title: "Assistante Chef de Projets",
        organization: "Soluetude",
        kind: "work",
      },
      {
        period: "2021 – 2024",
        title: "Licence Pro en Génie Logiciel",
        organization: "ISI",
        place: "Keur Massar (Sénégal)",
        kind: "education",
      },
    ],
    // Photo dans /public. width/height = dimensions réelles du fichier
    // (le recadrage 4/5 est fait en CSS). Retirer ce champ = plus de photo.
    photo: {
      src: "/photo-profil.jpeg",
      alt: "Portrait de Ndeye Rokhaya Ndoye",
      width: 720,
      height: 1280,
    },
  },

  skills: {
    heading: "Compétences",
    groups: [
      {
        title: "Développement Full Stack",
        items: [
          "Python",
          "Flask",
          "FastAPI",
          "JavaScript",
          "SQL",
          "PostgreSQL",
          "MySQL",
          "Symfony",
          "Postman",
        ],
      },
      {
        title: "DevOps et CI/CD",
        items: [
          "Jenkins",
          "GitHub Actions",
          "Docker",
          "Docker Compose",
          "Git",
          "GitHub",
          "GitLab",
        ],
      },
      {
        title: "Sécurité (DevSecOps)",
        items: [
          "Bandit",
          "Semgrep",
          "OWASP ZAP",
          "Gitleaks",
          "Quality Gates",
          "OWASP Top 10",
        ],
      },
      {
        title: "Automatisation",
        items: ["n8n", "Workflows API", "Scripts Python"],
      },
      {
        title: "Méthodes et outils",
        items: ["Agile", "Jira", "Trello", "VS Code", "Linux (Bash)"],
      },
      {
        title: "Autres",
        items: ["Modern Design", "SEO et SEA", "Gestion de projet Agile"],
      },
    ],
  },

  projects: {
    heading: "Projets",
    statusLabels: {
      personal: "Projet personnel",
      "in-progress": "En cours",
      professional: "Expérience professionnelle",
    },
    stackLabel: "Technologies",
    githubLabel: "Voir le code sur GitHub",
    items: [
      {
        name: "CampusManager",
        status: "personal",
        summary:
          "Application web sécurisée de gestion des étudiants et des cours.",
        highlights: [
          "API Symfony sécurisée : JWT, rôles étudiant et admin, CRUD complet, avec interface web.",
          "6 vulnérabilités OWASP intégrées puis corrigées (IDOR, injection SQL, XSS, authentification faible, mass assignment, mauvaise configuration), documentées dans un rapport d'audit.",
          "Pipeline CI/CD GitHub Actions : analyse statique (Semgrep), audit des dépendances, détection de secrets (Gitleaks), scan dynamique (ZAP).",
        ],
        stack: ["Symfony", "JWT", "GitHub Actions", "Semgrep", "Gitleaks", "OWASP ZAP"],
        // TODO Rokhaya : ajouter l'URL du dépôt GitHub de CampusManager.
        // Tant que ce champ est absent, aucun lien GitHub n'est affiché.
        github: undefined,
        // TODO Rokhaya : capture d'écran optionnelle (dans /public).
        image: undefined,
      },
      {
        name: "RunTrack",
        // TODO Rokhaya : confirmer le statut réel. Reste "En cours" tant que
        // le projet n'est pas confirmé terminé.
        status: "in-progress",
        summary: "Suivi d'activités sportives, sur le web et sur mobile.",
        highlights: [
          "Site Next.js : connexion par cookie HTTP-only, tableau de bord, historique, plans et défis.",
          "Application mobile React Native / Expo : course avec GPS, inscription à un défi par QR code.",
          "Les deux clients s'appuient sur une API Symfony.",
        ],
        stack: ["Next.js", "React Native", "Expo", "Symfony"],
        // TODO Rokhaya : capture d'écran optionnelle (dans /public).
        image: undefined,
      },
      {
        name: "Plateforme web scolaire",
        status: "professional",
        period: "IEA · janvier – juin 2025",
        summary: "Plateforme web pour les étudiants et les enseignants.",
        highlights: ["Conception et intégration front-end et back-end."],
        stack: [],
      },
    ],
  },

  contact: {
    heading: "Contact",
    text: "Je cherche une alternance de développeuse Full Stack et je suis disponible immédiatement. Écrivez-moi, je réponds rapidement.",
    emailLabel: "M'écrire par email",
    email: EMAIL,
    // Ajouté à la demande de Rokhaya, uniquement dans la section Contact.
    phone: {
      label: "M'appeler",
      display: "07 52 91 76 73",
      href: "tel:+33752917673",
    },
    location: "Caluire-et-Cuire",
    mobility: "Mobilité : Lyon et Paris",
  },

  footer: {
    note: "Site conçu avec Next.js.",
  },

  ui: {
    skipLink: "Aller au contenu",
    mainNavLabel: "Navigation principale",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
    monogram: "Portfolio",
    homeLinkLabel: "Ndeye Rokhaya Ndoye, retour en haut de page",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    socialLinksLabel: "Mes profils",
    copyEmailLabel: "Copier l'email",
    copyEmailDone: "Email copié !",
    copyEmailError: "Copie impossible, voici l'email :",
    newTabHint: "(s'ouvre dans un nouvel onglet)",
  },

  notFound: {
    title: "Page introuvable",
    text: "Cette page n'existe pas. Le portfolio tient sur une seule page.",
    back: { label: "Retour à l'accueil", href: "/" },
  },
};
