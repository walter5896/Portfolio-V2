// Single source of truth for portfolio project listings.
export type ProjectCategory =
  | "Software Engineering"
  | "Systems & Infrastructure"
  | "UI/UX & Web Development"
  | "AI & Product Research";

export type ProjectStatus =
  | "Delivered"
  | "Completed"
  | "Partially developed"
  | "Research & planning";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  tags: string[];
  path: string;
  accent: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "celestial-comics",
    title: "CelestialComics",
    subtitle: "Delivered Freelance Full-Stack Platform",
    description:
      "A delivered commercial platform combining reader voting, comic publishing, digital access, e-commerce, and client-managed administration.",
    category: "Software Engineering",
    status: "Delivered",
    tags: ["JavaScript", "Supabase", "PostgreSQL", "Netlify Functions", "Stripe"],
    path: "/projects/celestial-comics",
    accent: "from-fuchsia-500 to-violet-500",
    featured: true,
  },
  {
    id: "verified-snapshot-recovery",
    title: "Verified Snapshot Recovery",
    subtitle: "Linux Systems Engineering Project",
    description: "An automated Linux backup engine and interactive recovery console with staged synchronization, historical snapshots, file locking, and SHA-256 verification.",
    category: "Systems & Infrastructure",
    status: "Completed",
    tags: ["Linux", "Bash", "SSH", "rsync", "SHA-256", "cron"],
    path: "/projects/verified-snapshot-recovery",
    accent: "from-emerald-500 to-teal-500",
    featured: true,
  },
  {
    id: "club-ability",
    title: "Club Ability",
    subtitle: "Collaborative UI/UX & Front-End Development",
    description:
      "A bilingual, responsive website redesign prototype for a technology education organization, combining collaborative interface design with independently implemented React front-end development.",
    category: "UI/UX & Web Development",
    status: "Completed",
    tags: ["React", "TypeScript", "UI/UX", "Internationalization", "CSS", "React Router"],
    path: "/projects/club-ability",
    accent: "from-cyan-500 to-sky-500",
    featured: true,
  },
  {
    id: "infernal-arena",
    title: "Infernal Arena",
    subtitle: "Python RPG · The Alchemist's Ascension",
    description:
      "A turn-based dark fantasy role-playing game with modular combat, character progression, a merchant economy, status effects and persistent JSON saves.",
    category: "Software Engineering",
    status: "Completed",
    tags: ["Python", "Modular Architecture", "Game Logic", "JSON", "Testing"],
    path: "/projects/infernal-arena",
    accent: "from-red-500 to-amber-500",
    featured: true,
  },
  {
    id: "whitestone-distribution",
    title: "Whitestone Distribution",
    subtitle: "Commercial Consultation & Full-Stack Development",
    description:
      "A partially developed stone distribution platform connecting public slab discovery, fabricator inquiries, and administrative inventory management through a React and Supabase application.",
    category: "Software Engineering",
    status: "Partially developed",
    tags: ["React", "TypeScript", "Supabase", "Inventory", "Authentication", "Netlify"],
    path: "/projects/whitestone-distribution",
    accent: "from-stone-500 to-amber-500",
    featured: true,
  },
  {
    id: "localized-ai-infrastructure",
    title: "Localized AI Infrastructure",
    subtitle: "RAG Governance & Evaluation Research",
    description:
      "A proposed governance, source-curation and evaluation framework for a localized academic AI system, focused on authoritative retrieval, access boundaries and grounded answers.",
    category: "AI & Product Research",
    status: "Research & planning",
    tags: ["RAG", "Data Governance", "LanceDB (proposed)", "Access Control", "Evaluation"],
    path: "/projects/localized-ai-infrastructure",
    accent: "from-indigo-500 to-violet-500",
    featured: true,
  },
  {
    id: "ai-academic-workspace",
    title: "AI Academic Workspace",
    subtitle: "Persistent Context & AI Continuity Research",
    description:
      "An independent research proposal exploring inspectable workspace memory, user-reviewed conversation handoffs, context health and measurable continuity across academic and software development workflows.",
    category: "AI & Product Research",
    status: "Research & planning",
    tags: ["Context Engineering", "React", "FastAPI (planned)", "SQLite (planned)", "Ollama (planned)", "Evaluation"],
    path: "/projects/ai-academic-workspace",
    accent: "from-violet-500 to-sky-500",
    featured: true,
  },
  {
    id: "weather-app",
    title: "Weather App",
    subtitle: "Front-End Development Project",
    description:
      "A responsive weather application that fetches live data through the OpenWeatherMap API, stores ZIP code preferences locally, and updates content dynamically.",
    category: "UI/UX & Web Development",
    status: "Completed",
    tags: ["JavaScript", "API Integration", "Responsive Design", "Netlify"],
    path: "/projects/weather-app",
    accent: "from-sky-500 to-cyan-500",
    featured: true,
  },
  {
    id: "earthmark",
    title: "Earthmark Studios",
    subtitle: "Web Design & Development Project",
    description:
      "A responsive architecture portfolio website focused on multimedia storytelling, art direction, accessibility, and polished front-end presentation.",
    category: "UI/UX & Web Development",
    status: "Completed",
    tags: ["SCSS", "Accessibility", "Responsive Design", "Multimedia"],
    path: "/projects/earthmark",
    accent: "from-emerald-500 to-teal-500",
    featured: true,
  },
  {
    id: "pivot-point-ai",
    title: "PivotPoint AI",
    subtitle: "Feasibility Analysis Case Study",
    description:
      "A business and product feasibility case study exploring AI coaching for small businesses through research, validation, strategy, and technical planning.",
    category: "AI & Product Research",
    status: "Completed",
    tags: ["Research", "Validation", "Business Model", "Strategy"],
    path: "/projects/pivot-point-ai",
    accent: "from-amber-500 to-orange-500",
    featured: false,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
