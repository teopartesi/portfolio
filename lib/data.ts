export const siteMetadata = {
  url: "https://teopartesi.fr",
  name: "Portfolio de Téo Partesi",
  title: "Téo Partesi | Ingénieur DevOps et développeur full stack",
  description:
    "Parcours de Téo Partesi, ingénieur DevOps et développeur full stack. Projet Kairos chez Aubay Solutec, démonstrateur chez Enedis et portfolio personnel sur OVH et Azure.",
  author: "Téo Partesi",
  locale: "fr_FR",
} as const;

export const profile = {
  name: "Téo PARTESI",
  role: "Ingénieur DevOps et développeur full stack",
  location: "Paris / Lyon · Mobilité possible",
  email: "teopartesi@hotmail.com",
  tagline:
    "Je suis consultant chez Aubay Solutec. Mon parcours va du développement d’API Java aux tests de bout en bout et au déploiement d’applications sur Kubernetes et OpenStack.",
  summary:
    "Chez Enedis, j’ai développé une application de recettes en Angular et Spring Boot pour montrer aux équipes comment tester et déployer un service sur Kubernetes. Chez Aubay Solutec, j’applique cette expérience à Kairos. En parallèle, j’exploite ce portfolio Next.js sur OVH et je teste ses déploiements sur Azure Container Apps.",
};

export const navigation = [
  { label: "À propos", href: "#about" },
  { label: "Compétences", href: "#skills" },
  { label: "Projets", href: "#projects" },
  { label: "Parcours", href: "#experience" },
];

export const skills = [
  {
    category: "DevOps",
    items: [
      "Linux",
      "Docker",
      "GitHub Actions",
      "GitLab CI/CD",
      "Kubernetes",
      "Helm",
      "Semantic Release",
      "Ansible",
      "Vault",
    ],
  },
  {
    category: "Cloud & Infra",
    items: [
      "☁️ OVH",
      "☁️ Azure Container Apps",
      "OpenStack",
      "Terraform — notions",
      "Authentification OIDC",
      "Docker Compose",
      "GHCR",
      "Traefik",
      "Let's Encrypt",
    ],
  },
  {
    category: "Développement Web",
    items: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Java",
      "Spring Boot",
      "Angular",
      "PostgreSQL",
      "Liquibase",
      "API REST",
    ],
  },
  {
    category: "Tests et qualité",
    items: ["JUnit", "Cypress", "SonarQube", "Checkstyle", "JaCoCo"],
  },
  {
    category: "Assistants IA",
    items: ["GitHub Copilot", "ChatGPT", "OpenAI Codex", "Claude"],
  },
];

const portfolioProject = {
  title: "🚀 Portfolio Next.js en production",
  description:
    "J’héberge ce site sur OVH avec Docker et Traefik. Je guide les agents IA avec AGENTS.md pour corriger les pipelines GitHub Actions et les playbooks Ansible, puis je relis et teste leurs modifications.",
  tags: ["Next.js", "TypeScript", "Docker", "Ansible"],
  links: [
    { label: "🌐 Voir le site", href: "https://teopartesi.fr/" },
    { label: "👨‍💻 Code source", href: "https://github.com/teopartesi/portfolio" },
    { label: "Consignes aux agents IA", href: "https://github.com/teopartesi/portfolio/blob/main/AGENTS.md" },
  ],
};

export const projects = [
  portfolioProject,
  {
    title: "🔄 Pipeline de release versionnée",
    release: {
      version: "1.9.3",
      date: "2026-11-17",
      label: "17 novembre 2026",
      steps: ["Validation et smoke test Docker", "Publication de l’image", "Déploiements VPS et Azure"],
      href: "https://github.com/teopartesi/portfolio/actions/runs/44115252828",
    },
    description:
      "Déclenché manuellement depuis main, le workflow valide le code, calcule la version sémantique, crée la GitHub Release, publie l'image sur GHCR puis lance le déploiement.",
    tags: ["GitHub Actions", "Semantic Release", "GHCR"],
    links: [
      {
        label: "⚡ Voir le workflow",
        href: "https://github.com/teopartesi/portfolio/actions/workflows/release.yml",
      },
      {
        label: "🏷️ Voir les releases",
        href: "https://github.com/teopartesi/portfolio/releases",
      },
    ],
  },
  {
    title: "☁️ Infrastructure OVH automatisée",
    description:
      "La VM Ubuntu exécute Docker Compose derrière Traefik et Let's Encrypt. Des playbooks Ansible versionnés rendent sa préparation, son audit et ses déploiements reproductibles.",
    tags: ["OVH", "Ansible", "Docker Compose", "Traefik"],
    links: [
      {
        label: "🤖 Voir les playbooks",
        href: "https://github.com/teopartesi/portfolio/tree/main/infra/ansible",
      },
      {
        label: "📖 Lire le déploiement",
        href: "https://github.com/teopartesi/portfolio/blob/main/docs/DEPLOYMENT.md",
      },
    ],
  },
  {
    title: "☁️ Déploiement Cloud sur Azure Container Apps",
    description:
      "Extension du pipeline du portfolio vers un lab Azure Container Apps. GitHub Actions s’authentifie auprès d’Azure par OIDC et déploie la même image GHCR versionnée que sur le VPS. Ce lab me permet de pratiquer les révisions, le retour à une version précédente et le fonctionnement du scale-to-zero.",
    tags: [
      "Azure Container Apps",
      "GitHub Actions",
      "OIDC",
      "Docker",
      "GHCR",
    ],
    links: [
      {
        label: "⚡ Voir le workflow",
        href: "https://github.com/teopartesi/portfolio/blob/main/.github/workflows/deploy.yml",
      },
      {
        label: "📖 Lire la documentation",
        href: "https://github.com/teopartesi/portfolio/blob/main/docs/DEPLOYMENT.md",
      },
    ],
  },
];

export const experience = [
  {
    period: "Depuis juin 2026",
    type: "💼 CDI · Projet interne",
    organization: "AUBAY SOLUTEC",
    role: "Ingénieur d’études · DevOps et développement full stack",
    summary:
      "Kairos affiche la présence et les disponibilités des équipes commerciales sur un plan des bureaux. Je contribue au front-end et j’automatise les déploiements.",
    highlights: [
      "🔄 Déploiement de la démo OpenStack avec Docker Compose, les images GHCR et un runner GitHub Actions auto-hébergé.",
      "🧪 Écriture de tests de bout en bout avec Cypress sur le plan interactif des bureaux.",
      "🏗️ Création et configuration de la VM Ubuntu de démonstration, accessible depuis une machine de rebond.",
      "🐳 Conteneurisation du front-end et du back-end, automatisation du build et des tests, puis vérification de l’état des services après déploiement.",
      "🔎 Expérimentation de scans de sécurité dans la CI et suivi des évolutions via les issues et les pull requests GitHub.",
    ],
    aiUsage: "Avec ChatGPT et Codex, je confronte les pistes de diagnostic aux logs Docker ou GitHub Actions, puis je teste la correction sur la démo.",
    technologies: [
      "Linux",
      "Docker",
      "Docker Compose",
      "GitHub Actions",
      "GHCR",
      "OpenStack",
      "Cypress",
      "OpenAI Codex",
      "ChatGPT"
    ],
  },
  {
    period: "2025 – 2026",
    type: "💼 Stage",
    organization: "ENEDIS",
    role: "Stagiaire ingénieur Full Stack & DevOps",
    summary:
      "Développement d’un site de recettes en Angular et Spring Boot utilisé par les équipes comme exemple de bonnes pratiques DevOps. Conception des API REST et migrations PostgreSQL avec Liquibase.",
    highlights: [
      "⛵ Automatisation des builds et des déploiements avec GitLab CI/CD, Docker et Helm sur Kubernetes.",
      "🧪 Écriture de tests JUnit et Cypress, analyse des échecs et suivi de la qualité avec SonarQube et JaCoCo.",
      "🗄️ Gestion des bases PostgreSQL via PGaaS et automatisation de la configuration avec Ansible.",
      "🔐 Utilisation de Vault pour la gestion des secrets applicatifs.",
      "🔎 Consultation des ressources et des logs avec kubectl et k9s pour analyser les problèmes de déploiement.",
      "🤝 Travail en environnement Agile, présentation du démonstrateur et accompagnement de collègues dans la prise en main des technologies.",
    ],
    aiUsage: "J’ai utilisé GitHub Copilot dans VS Code pendant le développement du démonstrateur Angular et Spring Boot.",
    technologies: [
      "Angular",
      "Spring Boot",
      "PostgreSQL",
      "Liquibase",
      "Docker",
      "Kubernetes",
      "GitLab CI/CD",
      "Helm",
      "Ansible",
      "Vault",
      "Keycloak",
      "kubectl",
      "k9s",
      "JUnit",
      "Cypress",
      "SonarQube",
      "JaCoCo",
      "Copilot"
    ],
  },
  {
    period: "2024 – 2025",
    type: "🎓 Projet académique",
    includeInCv: false,
    organization: "ESME Sudria",
    role: "Projet de fin d'études d'ingénieur",
    summary:
      "Conception d'une solution de contrôle d'accès combinant un interphone connecté basé sur ESP32 et une application mobile Flutter.",
    highlights: [
      "🔧 Développement du prototype d'interphone connecté.",
      "📱 Création d'une application Flutter pour piloter les accès.",
      "🎥 Intégration des communications vidéo et audio, ainsi que de QR codes temporaires.",
    ],
    aiUsage: "J’ai utilisé ponctuellement l’IA pour comprendre des concepts de programmation embarquée et mobile et trouver des exemples de code à essayer sur le prototype.",
    technologies: ["ESP32", "Flutter", "QR codes", "Audio / vidéo", "OpenAI Codex", "Claude"],
  },
  {
    period: "Juillet – septembre 2024",
    type: "💼 Stage",
    organization: "ENGIE",
    role: "Stagiaire développeur web",
    summary:
      "Évolution d’une application destinée au personnel technique d’ENGIE. J’ai développé des API en JavaScript avec Strapi et contribué aux formulaires sous Nuxt et Vue.js.",
    highlights: [
      "📱 Tests fonctionnels de l’application avec Android Studio et correction d’anomalies.",
      "🤝 Revue des modifications avec le responsable de l’équipe.",
    ],
    aiUsage: "J’ai eu ponctuellement recours à l’IA pour comprendre et corriger des portions de code JavaScript.",
    technologies: ["JavaScript", "Nuxt", "Vue.js", "Strapi", "Android Studio"],
  },
  {
    period: "2023",
    type: "🤝 Job étudiant",
    includeInCv: false,
    organization: "CLAVIM",
    role: "Animateur",
    summary:
      "Animation et accompagnement de jeunes dans leur scolarité et leur quotidien.",
    highlights: [
      "📚 Aide aux devoirs et conseils autour de leurs études.",
      "💬 Échanges sur les situations rencontrées dans leur vie quotidienne.",
    ],
    technologies: [],
  },
];

export const contact = {
  summary:
    "Je suis disponible pour échanger autour du développement web, du DevOps et de l'automatisation des déploiements.",
  links: [
    {
      platform: "github",
      label: "GitHub",
      href: "https://github.com/teopartesi",
    },
    {
      platform: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/téo-partesi/",
    },
    {
      platform: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/teo_partesi/",
    },
    {
      platform: "mail",
      label: "Mail",
      href: `mailto:${profile.email}`,
    },
  ],
} as const;

export const cv = {
  variants: { clair: "Clair · sans photo", pro: "Pro · avec photo" },
  personalProject: portfolioProject,
  education: {
    degree: "Diplôme d’ingénieur · ESME Sudria",
    detail: "Systèmes embarqués, Innovation & Design · Semestre d’échange à Riga",
    project: "Interphone ESP32 piloté sous Flutter. Appui ponctuel de l’IA pour explorer des exemples de code embarqué et mobile.",
    period: "2020 – 2025",
  },
  languages: "Français natif · Anglais B2",
} as const;
