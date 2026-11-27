/**
 * DHARSHAN.SYS — CENTRALIZED VERIFIED LINK MANIFEST
 * Single source of truth for all public profiles and repository links.
 * All URLs are verified against Dharshan S's actual public GitHub account (Dharshan-05).
 */

export const SOCIAL_LINKS = {
  github: 'https://github.com/Dharshan-05',
  githubProfileReadme: 'https://github.com/Dharshan-05/Dharshan-05',
  githubRepositories: 'https://github.com/Dharshan-05?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/dharshan-s-023560-/',
  hackerrank: 'https://www.hackerrank.com/profile/dharshan2356',
  email: 'mailto:dharshansv0007@gmail.com',
  rawEmail: 'dharshansv0007@gmail.com',
} as const;

export interface RepositoryLink {
  id: string;
  name: string;
  url: string;
  description: string;
  category: 'FEATURED' | 'TECHNICAL_ARCHIVE' | 'ARCHIVED';
  isArchived?: boolean;
  technologies: string[];
}

export const REPOSITORY_MANIFEST: RepositoryLink[] = [
  // 01 - 08: FEATURED SHOWCASE
  {
    id: 'paypilot-ai',
    name: 'PayPilot-AI',
    url: 'https://github.com/Dharshan-05/PayPilot-AI',
    description: 'Governed Autonomous Agentic Commerce exploring decoupled AI purchase proposals and server-authoritative payment execution.',
    category: 'FEATURED',
    technologies: ['React 18', 'TypeScript', 'Next.js', 'Prisma', 'SQLite', 'PayPal Orders API', 'APIMatic'],
  },
  {
    id: 'agentpay',
    name: 'AGENTPAY',
    url: 'https://github.com/Dharshan-05/AGENTPAY',
    description: 'AI-Native Autonomous Commerce platform bounded by AgentGuard policy, FraudGuard ML risk detection, and Razorpay payment rails.',
    category: 'FEATURED',
    technologies: ['Next.js 14', 'TypeScript', 'Python 3.11', 'FastAPI', 'SHAP', 'Razorpay SDK'],
  },
  {
    id: 'fraudguard-xai',
    name: 'Explainable-Al-for-Banking-Fraud-Detection-System',
    url: 'https://github.com/Dharshan-05/Explainable-Al-for-Banking-Fraud-Detection-System',
    description: 'Machine learning banking fraud detection platform pairing XGBoost gradient boosting with TreeSHAP local interpretability.',
    category: 'FEATURED',
    technologies: ['Python', 'XGBoost', 'TreeSHAP', 'FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Docker'],
  },
  {
    id: 'trimonarch',
    name: 'TriMonarch',
    url: 'https://github.com/Dharshan-05/TriMonarch',
    description: 'Multi-tenant Enterprise Resource Planning system with Holt-Winters AI demand forecasting and transactional outbox event streams.',
    category: 'FEATURED',
    technologies: ['Node.js', 'TypeScript', 'React', 'Vite', 'Tailwind CSS', 'PostgreSQL', 'Decimal.js'],
  },
  {
    id: 'dealflow360',
    name: 'DealFlow360',
    url: 'https://github.com/Dharshan-05/DealFlow360',
    description: 'Intelligent commercial deal orchestration, discount governance ceiling enforcement, and revenue intelligence platform.',
    category: 'FEATURED',
    technologies: ['Python', 'FastAPI', 'React 19', 'TypeScript', 'PostgreSQL', 'SQLAlchemy', 'Alembic'],
  },
  {
    id: 'jansetu',
    name: 'JANSETU',
    url: 'https://github.com/Dharshan-05/JANSETU',
    description: 'Multilingual Civic Digital Twin and Predictive Infrastructure Intelligence Grid with Silent Need mathematical detection.',
    category: 'FEATURED',
    technologies: ['Gemini 2.5', 'Vertex AI Embeddings', 'Google BigQuery', 'Python', 'Speech-to-Text'],
  },
  {
    id: 'ecosphere',
    name: 'EcoSphere-ESG-Management-Platform',
    url: 'https://github.com/Dharshan-05/EcoSphere-ESG-Management-Platform',
    description: 'Autonomous ESG management engine connecting Scope 1/2/3 carbon tracking, CSR participation, and AI governance scans.',
    category: 'FEATURED',
    technologies: ['React 19', 'TypeScript', 'Vite', 'TanStack Router', 'Supabase', 'PostgreSQL', 'Gemini'],
  },
  {
    id: 'ai-project-submission',
    name: 'AI-Project-Submission-Predictive-Modeling-Platform',
    url: 'https://github.com/Dharshan-05/AI-Project-Submission-Predictive-Modeling-Platform',
    description: 'End-to-end ML platform from raw dataset ingestion and EDA to XGBoost/Scikit-learn model training and serialization.',
    category: 'FEATURED',
    technologies: ['Next.js', 'TypeScript', 'FastAPI', 'Python', 'Scikit-learn', 'XGBoost', 'Docker'],
  },

  // 09 - 22: TECHNICAL ARCHIVE
  {
    id: 'aethereda-studio',
    name: 'AetherEDA-Studio',
    url: 'https://github.com/Dharshan-05/AetherEDA-Studio',
    description: 'Interactive exploratory data analysis and ML studio with correlation heatmaps, statistical profiling, and report exports.',
    category: 'TECHNICAL_ARCHIVE',
    technologies: ['Python', 'Streamlit', 'Pandas', 'Seaborn', 'Scikit-learn'],
  },
  {
    id: 'small-shop-scale-analysis',
    name: 'small-shop-scale-analysis',
    url: 'https://github.com/Dharshan-05/small-shop-scale-analysis',
    description: 'Local-first retail analytics converting raw counter transaction records into revenue insights and product rankings.',
    category: 'TECHNICAL_ARCHIVE',
    technologies: ['Python', 'Pandas', 'Matplotlib', 'CSV Analytics'],
  },
  {
    id: 'ml-predictive-playground',
    name: 'ml-predictive-playground',
    url: 'https://github.com/Dharshan-05/ml-predictive-playground',
    description: 'Browser-based machine learning playground evaluating Linear Regression, Decision Trees, and Random Forests.',
    category: 'TECHNICAL_ARCHIVE',
    technologies: ['Python', 'Scikit-learn', 'Streamlit', 'NumPy'],
  },
  {
    id: 'e-witness',
    name: 'E-WITNESS',
    url: 'https://github.com/Dharshan-05/E-WITNESS',
    description: 'Security-focused digital evidence management and incident reporting system with role isolation and cryptographic hashing.',
    category: 'TECHNICAL_ARCHIVE',
    technologies: ['TypeScript', 'Node.js', 'React', 'Tailwind CSS'],
  },
  {
    id: 'datacleaning-visualization',
    name: 'DataCleaning_Visualization_Project-',
    url: 'https://github.com/Dharshan-05/DataCleaning_Visualization_Project-',
    description: 'Foundational automated data ingestion, validation schema profiling, and visualization pipeline.',
    category: 'TECHNICAL_ARCHIVE',
    technologies: ['Python', 'Pandas', 'Matplotlib', 'Jupyter'],
  },
  {
    id: 'taskflow-pro',
    name: 'taskflow-pro',
    url: 'https://github.com/Dharshan-05/taskflow-pro',
    description: 'Full-stack project management platform with Kanban workspaces, sprint planning, and task tracking.',
    category: 'TECHNICAL_ARCHIVE',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'Tailwind CSS'],
  },
  {
    id: 'social-media',
    name: 'social-media',
    url: 'https://github.com/Dharshan-05/social-media',
    description: 'Social networking application with authentication, interactive content feeds, private messaging, and moderation.',
    category: 'TECHNICAL_ARCHIVE',
    technologies: ['JavaScript', 'React', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    id: 'discipline-committee',
    name: 'Discipline-Committee-Management-System',
    url: 'https://github.com/Dharshan-05/Discipline-Committee-Management-System',
    description: 'Campus institutional discipline committee portal exploring student case workflows and administrative record-keeping.',
    category: 'TECHNICAL_ARCHIVE',
    technologies: ['TypeScript', 'React', 'TanStack Start', 'Tailwind CSS'],
  },
  {
    id: 'e-com',
    name: 'e-com',
    url: 'https://github.com/Dharshan-05/e-com',
    description: 'Animal marketplace platform exploring category browsing, adoption listings, search, and cart interactions.',
    category: 'TECHNICAL_ARCHIVE',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Node.js'],
  },
  {
    id: 'ecocityproject',
    name: 'EcoCityProject',
    url: 'https://github.com/Dharshan-05/EcoCityProject',
    description: 'Unity sustainability-focused educational city-building simulation project.',
    category: 'TECHNICAL_ARCHIVE',
    technologies: ['C#', 'Unity Engine', '3D Simulation'],
  },
  {
    id: 'smartmaterial-forecast',
    name: 'SmartMaterial-Forecast',
    url: 'https://github.com/Dharshan-05/SmartMaterial-Forecast',
    description: 'Predictive forecasting application evaluating smart material stress parameters and longevity estimates.',
    category: 'TECHNICAL_ARCHIVE',
    technologies: ['Python', 'Machine Learning', 'Data Processing'],
  },
  {
    id: 'ludo-eh',
    name: 'Ludo-EH',
    url: 'https://github.com/Dharshan-05/Ludo-EH',
    description: 'Interactive board game implementation featuring event handling and turn mechanics.',
    category: 'TECHNICAL_ARCHIVE',
    technologies: ['Java', 'Object-Oriented Programming', 'Swing/GUI'],
  },
  {
    id: 'gnaazh-studio',
    name: 'gnaazh-studio',
    url: 'https://github.com/Dharshan-05/gnaazh-studio',
    description: 'Creative design and digital agency web application featuring responsive layouts and modern typography.',
    category: 'TECHNICAL_ARCHIVE',
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'Vite'],
  },
  {
    id: 'anime-crew',
    name: 'anime-crew',
    url: 'https://github.com/Dharshan-05/anime-crew',
    description: 'Community enthusiast application exploring media listings, character showcases, and discussion layouts.',
    category: 'TECHNICAL_ARCHIVE',
    technologies: ['JavaScript', 'React', 'CSS3'],
  },

  // 23 - 24: EXPLICITLY ARCHIVED REPOSITORIES
  {
    id: 'ludo-oops',
    name: 'Ludo-oops',
    url: 'https://github.com/Dharshan-05/Ludo-oops',
    description: 'Early foundational object-oriented programming study exploring board state and inheritance patterns.',
    category: 'ARCHIVED',
    isArchived: true,
    technologies: ['Java', 'OOP Foundations'],
  },
  {
    id: 'etc',
    name: 'ETC',
    url: 'https://github.com/Dharshan-05/ETC',
    description: 'Archived scratch repository used for experimental code snippets and algorithm practice.',
    category: 'ARCHIVED',
    isArchived: true,
    technologies: ['Miscellaneous', 'Experimental Scripts'],
  },
];
