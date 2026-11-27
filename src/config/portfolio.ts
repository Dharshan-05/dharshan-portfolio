/**
 * DHARSHAN.SYS — CENTRAL PORTFOLIO CONFIGURATION
 * Real owner identity, verified public repositories, and rigorous truth verification.
 * Owner: Dharshan S | GitHub: Dharshan-05
 */

import { SOCIAL_LINKS, REPOSITORY_MANIFEST } from './links';

export interface SkillItem {
  id: string;
  name: string;
  category: 'languages' | 'frontend' | 'backend' | 'database' | 'ai_ml' | 'ecosystem';
  status: 'WORKING WITH' | 'PROJECT EXPERIENCE' | 'CURRENTLY EXPLORING';
  description: string;
  projects?: string[];
  tools?: string[];
}

export interface FeaturedProjectCaseStudy {
  idea: string;
  experience: string;
  architecture: string;
  engineering: string;
  qualityAndSecurity: string;
  status: string;
}

export interface FeaturedProjectItem {
  id: string;
  title: string;
  headline: string;
  category: string;
  shortDescription: string;
  tags: string[];
  status: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string; // Only shown when verified
  metrics?: { label: string; value: string; note?: string }[];
  caseStudy: FeaturedProjectCaseStudy;
  verifiedDetails: string[];
}

export interface CandidateAchievement {
  title: string;
  description: string;
  source: string;
  status: 'PROFILE_STATED' | 'VERIFIED' | 'QUALIFIED';
}

export interface CandidateCertification {
  title: string;
  issuer: string;
  description: string;
  verified: boolean;
}

export const PORTFOLIO_CONFIG = {
  brand: {
    systemName: 'DHARSHAN S',
    ownerName: 'Dharshan S',
    primaryTagline: 'BUILDING INTELLIGENT DIGITAL SYSTEMS.',
    preferredStatement: 'I BUILD. I EXPLORE. I ENGINEER.',
    positioningLine: 'BUILDING SCALABLE FULL-STACK APPLICATIONS. EXPLORING MACHINE LEARNING. ENGINEERING EXPLAINABLE AI SYSTEMS.',
    heroDescription: 'An AI & Data Science student exploring the intersection of full-stack engineering, machine learning and intelligent software systems.',
    websiteTitle: 'Dharshan S — Full-Stack & AI Developer',
  },

  about: {
    sectionId: '01 / PERSONAL IDENTITY',
    mainHeading: 'BEYOND THE CODE.',
    subHeading: 'WHO IS DHARSHAN?',
    exactIntro: `I am Dharshan S, an Artificial Intelligence and Data Science student at KPR College of Arts Science and Research.

My interests span full-stack development, machine learning, explainable AI, data science and software engineering.

I enjoy building practical applications, understanding software architecture and experimenting with intelligent systems.

Through hands-on development, I explore how modern frontend technologies, backend systems, databases and AI techniques can work together to solve real-world problems.

I am continuously expanding my technical skills by developing projects and learning through practical engineering.`,
    education: {
      degree: 'Bachelor of Science in Artificial Intelligence & Data Science',
      institution: 'KPR College of Arts Science and Research',
      period: '2024–2027',
      expectedGraduation: '2027',
      location: 'Coimbatore, Tamil Nadu, India',
      cgpa: null, // Configurable: hidden by default
      academicStatus: 'Active Undergraduate (In Progress)',
    },
  },

  philosophy: [
    {
      number: '01',
      title: 'BUILD WITH PURPOSE',
      summary: 'Technology should solve actual problems.',
      detail: 'Software is meaningful when it bridges real human needs with robust digital architecture. Rather than building tech for tech’s sake, I focus on pragmatic, functional utility.',
    },
    {
      number: '02',
      title: 'LEARN BY CREATING',
      summary: 'Hands-on implementation is an important part of my learning process.',
      detail: 'Concepts truly crystallize when written into running code, tested against failure conditions, and refined through iterative engineering cycles.',
    },
    {
      number: '03',
      title: 'THINK IN SYSTEMS',
      summary: 'Understand the relationship between frontend, backend, databases, APIs and infrastructure.',
      detail: 'Great applications are not isolated components. They are cohesive feedback loops where state flow, network latency, security barriers, and interface elegance work together.',
    },
    {
      number: '04',
      title: 'EXPLORE INTELLIGENT TECHNOLOGY',
      summary: 'Explore machine learning, AI workflows, automation and intelligent applications.',
      detail: 'Moving past simple prompting toward structured agentic reasoning, explainable classifiers, and deterministic tool use to build genuinely intelligent digital products.',
    },
  ],

  capabilities: {
    sectionId: '02 / CAPABILITIES',
    mainHeading: 'TECHNOLOGY IS MY MATERIAL.',
    supportingText: 'The technologies and concepts I work with, build with and continue to explore.',
    skills: [
      // Languages
      {
        id: 'lang-java',
        name: 'Java',
        category: 'languages',
        status: 'WORKING WITH',
        description: 'Object-oriented programming, data structures, event handling, and algorithmic problem solving.',
        projects: ['Ludo-EH', 'HackerRank Challenges'],
      },
      {
        id: 'lang-python',
        name: 'Python',
        category: 'languages',
        status: 'WORKING WITH',
        description: 'Backend services, machine learning pipelines, FastAPI microservices, and statistical computing.',
        projects: ['Explainable AI Banking Fraud Detection', 'DealFlow360', 'AI Project Submission Platform'],
      },
      {
        id: 'lang-javascript',
        name: 'JavaScript (ESNext)',
        category: 'languages',
        status: 'WORKING WITH',
        description: 'Asynchronous event loops, DOM lifecycle, browser runtime APIs, and full-stack integration.',
        projects: ['social-media', 'e-com'],
      },
      {
        id: 'lang-typescript',
        name: 'TypeScript',
        category: 'languages',
        status: 'WORKING WITH',
        description: 'Strict type contracts, static type verification, generic interfaces, and enterprise codebases.',
        projects: ['TriMonarch ERP', 'PayPilot-AI', 'DealFlow360'],
      },
      {
        id: 'lang-html-css',
        name: 'HTML5 & CSS3',
        category: 'languages',
        status: 'WORKING WITH',
        description: 'Semantic markup, accessibility landmarks, flexbox/grid layouts, and responsive CSS token systems.',
      },

      // Frontend
      {
        id: 'fe-react',
        name: 'React',
        category: 'frontend',
        status: 'WORKING WITH',
        description: 'Component-driven interfaces, custom hooks, state coordination, and virtual DOM rendering.',
        projects: ['TriMonarch ERP', 'PayPilot-AI', 'EcoSphere AI'],
      },
      {
        id: 'fe-nextjs',
        name: 'Next.js',
        category: 'frontend',
        status: 'PROJECT EXPERIENCE',
        description: 'Server and client components, API routes, routing architectures, and web application performance.',
        projects: ['PayPilot-AI', 'AGENTPAY', 'AI Project Submission Platform'],
      },
      {
        id: 'fe-tailwind',
        name: 'Tailwind CSS',
        category: 'frontend',
        status: 'WORKING WITH',
        description: 'Utility-first layout modeling, responsive design breakpoints, and strict design token enforcement.',
        projects: ['TriMonarch ERP', 'DealFlow360', 'dharshan-portfolio'],
      },
      {
        id: 'fe-vite',
        name: 'Vite',
        category: 'frontend',
        status: 'WORKING WITH',
        description: 'Lightning-fast ESM bundling, modern dev server tooling, and optimized production chunking.',
        projects: ['TriMonarch ERP', 'DealFlow360', 'EcoSphere AI'],
      },

      // Backend
      {
        id: 'be-fastapi',
        name: 'FastAPI',
        category: 'backend',
        status: 'PROJECT EXPERIENCE',
        description: 'High-performance asynchronous REST microservices with Pydantic schema validation and OpenAPI specs.',
        projects: ['Explainable AI Banking Fraud Detection', 'DealFlow360'],
      },
      {
        id: 'be-nodejs',
        name: 'Node.js',
        category: 'backend',
        status: 'PROJECT EXPERIENCE',
        description: 'Server-side runtime execution, script automation, and event-driven backend service architecture.',
        projects: ['TriMonarch ERP', 'taskflow-pro'],
      },
      {
        id: 'be-express',
        name: 'Express',
        category: 'backend',
        status: 'PROJECT EXPERIENCE',
        description: 'RESTful API routing, middleware chains, authentication guards, and request lifecycle management.',
        projects: ['TriMonarch ERP', 'taskflow-pro', 'social-media'],
      },
      {
        id: 'be-celery',
        name: 'Celery',
        category: 'backend',
        status: 'PROJECT EXPERIENCE',
        description: 'Asynchronous distributed task queues, background workers, and long-running batch job scheduling.',
        projects: ['Explainable AI Banking Fraud Detection'],
      },

      // Databases
      {
        id: 'db-postgres',
        name: 'PostgreSQL',
        category: 'database',
        status: 'PROJECT EXPERIENCE',
        description: 'Relational data modeling, foreign key constraints, indexes, and ACID transaction guarantees.',
        projects: ['TriMonarch ERP', 'DealFlow360', 'EcoSphere AI'],
      },
      {
        id: 'db-sqlite',
        name: 'SQLite',
        category: 'database',
        status: 'PROJECT EXPERIENCE',
        description: 'Embedded relational SQL persistence with Prisma ORM and raw SQLite3 bindings for fast local development.',
        projects: ['PayPilot-AI', 'social-media'],
      },
      {
        id: 'db-redis',
        name: 'Redis',
        category: 'database',
        status: 'PROJECT EXPERIENCE',
        description: 'In-memory caching, message brokerage for Celery workers, and low-latency key-value storage.',
        projects: ['Explainable AI Banking Fraud Detection'],
      },
      {
        id: 'db-orm',
        name: 'Prisma / Drizzle / SQLAlchemy',
        category: 'database',
        status: 'PROJECT EXPERIENCE',
        description: 'Type-safe database schema migrations, relational modeling, and ORM query execution across TypeScript and Python.',
        projects: ['PayPilot-AI', 'Discipline-Committee-Management-System', 'DealFlow360'],
      },
      {
        id: 'db-supabase',
        name: 'Supabase',
        category: 'database',
        status: 'PROJECT EXPERIENCE',
        description: 'Backend-as-a-service with managed PostgreSQL, row-level security policies, and realtime subscriptions.',
        projects: ['EcoSphere AI', 'gnaazh-studio'],
      },

      // AI & ML
      {
        id: 'ai-xgboost',
        name: 'XGBoost',
        category: 'ai_ml',
        status: 'PROJECT EXPERIENCE',
        description: 'Gradient-boosted decision tree ensemble modeling with bounded tree depth and class-imbalance weighting.',
        projects: ['Explainable AI Banking Fraud Detection', 'AI Project Submission Platform'],
      },
      {
        id: 'ai-shap',
        name: 'SHAP / TreeSHAP',
        category: 'ai_ml',
        status: 'PROJECT EXPERIENCE',
        description: 'Model interpretability utilizing TreeExplainer for local feature attribution and auditable decisions.',
        projects: ['Explainable AI Banking Fraud Detection', 'DataCleaning_Visualization_Project-', 'AGENTPAY'],
      },
      {
        id: 'ai-sklearn',
        name: 'Scikit-learn',
        category: 'ai_ml',
        status: 'PROJECT EXPERIENCE',
        description: 'Feature preprocessing (RobustScaler), Random Forest classification, stratified splits, and metric evaluation.',
        projects: ['DataCleaning_Visualization_Project-', 'AI Project Submission Platform', 'Explainable AI Banking Fraud Detection'],
      },
      {
        id: 'ai-pandas-numpy',
        name: 'Pandas & NumPy',
        category: 'ai_ml',
        status: 'WORKING WITH',
        description: 'Vectorized mathematical operations, matrix manipulations, dataframe transformations, and data profiling.',
        projects: ['small-shop-scale-analysis', 'AetherEDA-Studio'],
      },
      {
        id: 'ai-llm-rag',
        name: 'LLM & RAG Concepts',
        category: 'ai_ml',
        status: 'CURRENTLY EXPLORING',
        description: 'Tokenization, prompt boundaries, vector embeddings (Vertex AI 768-dim), semantic clustering, and grounded context.',
        projects: ['JANSETU', 'EcoSphere AI'],
      },
      {
        id: 'ai-agents',
        name: 'AI Agent Architecture',
        category: 'ai_ml',
        status: 'CURRENTLY EXPLORING',
        description: 'Autonomous multi-turn agent loops, tool capability registries, policy guards, and human-in-the-loop governance.',
        projects: ['PayPilot-AI', 'AGENTPAY'],
      },

      // Developer Tools
      {
        id: 'tool-git',
        name: 'Git & GitHub',
        category: 'ecosystem',
        status: 'WORKING WITH',
        description: 'Version control, atomic commit histories, GitHub repository management, and PR reviews.',
      },
      {
        id: 'tool-vscode',
        name: 'VS Code',
        category: 'ecosystem',
        status: 'WORKING WITH',
        description: 'Primary development environment, multi-language debugging, extension tuning, and MCP integration.',
      },
      {
        id: 'tool-docker',
        name: 'Docker',
        category: 'ecosystem',
        status: 'PROJECT EXPERIENCE',
        description: 'Containerization of full-stack services, multi-container Docker Compose architectures, and reproducible envs.',
        projects: ['Explainable AI Banking Fraud Detection', 'AI Project Submission Platform'],
      },
      {
        id: 'tool-playwright',
        name: 'Playwright',
        category: 'ecosystem',
        status: 'PROJECT EXPERIENCE',
        description: 'Automated end-to-end browser testing, headless verification, DOM assertions, and screenshot pipelines.',
      },
      {
        id: 'tool-mcp',
        name: 'Model Context Protocol (MCP)',
        category: 'ecosystem',
        status: 'PROJECT EXPERIENCE',
        description: 'Protocol-based standard connecting AI model contexts directly to local filesystems, databases, and developer tools.',
      },
    ] as SkillItem[],
  },

  featuredProjects: [
    {
      id: 'paypilot-ai',
      title: 'PAYPILOT AI',
      headline: 'GOVERNED AUTONOMOUS AGENTIC COMMERCE.',
      category: 'AGENTIC AI / FINTECH / COMMERCE',
      shortDescription: 'PayPilot AI explores a governed AI-powered commerce experience where an AI agent can assist with product discovery and purchase proposals while financial execution remains protected by server-side validation and human authorization.',
      tags: ['React 18', 'TypeScript', 'Next.js', 'Prisma', 'SQLite', 'PayPal Orders API', 'APIMatic'],
      status: 'VERIFIED REPOSITORY IMPLEMENTATION (SANDBOX CONFIGURED)',
      technologies: ['React 18', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Prisma', 'SQLite', 'PayPal Orders v2 API', 'APIMatic Context Engine'],
      githubUrl: 'https://github.com/Dharshan-05/PayPilot-AI',
      metrics: [
        { label: 'AUTHORITY INVARIANT', value: '100% Server', note: 'AI proposes, server executes' },
        { label: 'APIMATIC CONTEXT', value: '9 Capabilities', note: 'Modeled tool policies' },
        { label: 'PAYMENT ADAPTER', value: 'Mock / Sandbox', note: 'Explicitly discloses sandbox environment' },
        { label: 'SECURITY CEILING', value: '1MB Limit', note: 'Prompt injection defense' },
      ],
      caseStudy: {
        idea: 'In autonomous commerce, allowing AI models to trigger financial transactions directly creates massive vulnerability to prompt injection, hallucinated discounts, and price tampering. The objective was to design a governed commerce engine where the AI only proposes purchases, while an authoritative server policy engine validates prices, inventory, and tokens before requiring explicit human confirmation.',
        experience: 'The user interacts with an enterprise product catalog featuring natural-language search, multi-factor ranking, and comparison trays. An AI Commerce Copilot formulates proposals. Clicking a proposal prompts a 5-stage secure checkout stepper (Review → Authorize → Approval → Capture → Settled) connected to PayPal Sandbox.',
        architecture: 'CLIENT APPLICATION → PRODUCT INTELLIGENCE → AI AGENT → POLICY VALIDATION → SERVER-AUTHORITATIVE PROPOSAL → HUMAN APPROVAL → PAYMENT EXECUTION → AUDIT TRAIL. Client-side requests and table rows are treated as completely non-authoritative.',
        engineering: 'Built with Next.js, React, TypeScript, and Prisma with SQLite. Implemented APIMatic agent context registry with 9 modeled capabilities and idempotent request headers (PayPal-Request-Id) to eliminate duplicate charge hazards.',
        qualityAndSecurity: 'Hardened against prompt injection attacks and price manipulation. Unit prices and totals originate strictly from the server database. Note: Configured with a Mock/Sandbox payment adapter for safe evaluation; no real-money processing is claimed.',
        status: 'Complete repository implementation with architectural specifications and verified sandbox integration.',
      },
      verifiedDetails: [
        'Real GitHub repository: https://github.com/Dharshan-05/PayPilot-AI',
        'Decoupled authority: zero client price authority',
        'APIMatic agent context modeling for tool execution policies',
        'Transparent disclosure: Mock/Sandbox payment adapter active in described local config',
      ],
    },
    {
      id: 'agentpay',
      title: 'AGENTPAY',
      headline: 'AI-NATIVE AUTONOMOUS COMMERCE WITH BOUNDED FINANCIAL AUTHORITY.',
      category: 'AGENTIC AI / FINTECH / COMMERCE',
      shortDescription: 'AGENTPAY explores how autonomous AI agents can participate in commerce while remaining subject to spending policies, risk evaluation, human oversight and server-authoritative payment execution.',
      tags: ['Next.js 14', 'Python 3.11', 'FastAPI', 'SHAP', 'Razorpay Architecture', 'AgentGuard'],
      status: 'VERIFIED REPOSITORY IMPLEMENTATION (RAZORPAY BUILDATHON)',
      technologies: ['Next.js 14', 'TypeScript', 'Python 3.11', 'FastAPI', 'SHAP TreeExplainer', 'Razorpay API Rails', 'AgentGuard Policy Engine'],
      githubUrl: 'https://github.com/Dharshan-05/AGENTPAY',
      metrics: [
        { label: 'GOVERNANCE', value: 'AgentGuard', note: 'Policy spending limit boundary' },
        { label: 'RISK EVALUATION', value: 'FraudGuard', note: 'SHAP explainability scoring' },
        { label: 'SUPERVISION', value: 'Human-in-Loop', note: 'Approval escalation gate' },
        { label: 'PAYMENT RAILS', value: 'Razorpay Sandbox', note: 'Server-validated intent execution' },
      ],
      caseStudy: {
        idea: 'Unlike traditional chatbots that simply hand off users to external checkout links, AGENTPAY establishes a governed payment authority framework where autonomous agents can discover products and evaluate intent while remaining strictly bounded by financial limits.',
        experience: 'Users define spending rules and assign tasks to an AI buyer. When a transaction candidate is detected, the platform evaluates behavioral risk, provides human-readable SHAP risk attributions, and triggers an approval escalation before Razorpay sandbox checkout.',
        architecture: 'AI BUYER → INTENT ENGINE → PRODUCT DISCOVERY → PRICE VALIDATION → AGENTGUARD → FRAUDGUARD → HUMAN APPROVAL → PAYMENT AUTHORITY → RAZORPAY EXECUTION → AUDIT TRAIL.',
        engineering: 'Hybrid architecture combining Next.js frontend with FastAPI backend microservices. Includes sliding-window spend velocity checks, adversarial prompt injection filters, and cryptographic audit records.',
        qualityAndSecurity: 'Zero unapproved financial transactions: AgentGuard enforces spending limits and requires step-up confirmation for abnormal cart sizes. Razorpay test keys and sandbox environment utilized.',
        status: 'Engineered for the Razorpay AI Buildathon with complete repository code and interactive demonstration flows.',
      },
      verifiedDetails: [
        'Real GitHub repository: https://github.com/Dharshan-05/AGENTPAY',
        'AgentGuard policy engine and FraudGuard ML risk detection',
        'SHAP explainability integration for human-readable risk verdicts',
        'Razorpay sandbox integration architecture with audit trail logging',
      ],
    },
    {
      id: 'fraudguard-xai',
      title: 'FRAUDGUARD XAI',
      headline: 'EXPLAINABLE AI BANKING FRAUD DETECTION.',
      category: 'AI / MACHINE LEARNING / DATA SCIENCE',
      shortDescription: 'FraudGuard XAI is a machine-learning-based banking fraud detection and monitoring platform designed to combine predictive intelligence with transparent model explanations.',
      tags: ['Python 3.13', 'XGBoost', 'TreeSHAP', 'FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Docker'],
      status: 'CANDIDATE MODEL STAGED (SYNTHETIC BENCHMARK EVALUATED)',
      technologies: ['Python 3.13', 'XGBoost', 'SHAP / TreeSHAP', 'FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Docker', 'RobustScaler'],
      githubUrl: 'https://github.com/Dharshan-05/Explainable-Al-for-Banking-Fraud-Detection-System',
      metrics: [
        { label: 'MODEL ARCHITECTURE', value: 'XGBClassifier', note: 'Bounded max_depth=4, 100 trees' },
        { label: 'EXPLAINABILITY', value: 'TreeSHAP', note: 'Local feature attribution vectors' },
        { label: 'HELD-OUT SAMPLES', value: '788 Evaluated', note: 'Synthetic banking split' },
        { label: 'CALIBRATION', value: 'Disclosed', note: 'is_calibrated: false uncalibrated margin' },
      ],
      caseStudy: {
        idea: 'Traditional fraud detection systems operate as black boxes, providing probability scores without disclosing which behavioral indicators triggered the alert. FraudGuard XAI was engineered to couple gradient boosting with mathematical interpretability, guaranteeing that every anomaly flag produces an auditable attribution vector for human analysts.',
        experience: 'When a transaction payload is submitted to the inspection endpoint, the system outputs an anomaly score alongside a SHAP attribution bar breakdown. The interface displays which features drove the score upwards (e.g. rapid transaction velocity or extreme z-score deviation) and which features decreased risk (e.g. verified device familiarity).',
        architecture: 'TRANSACTION DATA → PREPROCESSING (RobustScaler fit strictly on train split) → XGBOOST MODEL → RISK SCORE → SHAP EXPLANATION → ANALYST DECISION.',
        engineering: 'Configured with conservative hyperparameters to prevent interaction noise: max_depth=4, n_estimators=100, learning_rate=0.05, and random_state=42. Integrates with FastAPI schemas to deliver structured responses with human-readable feature labels.',
        qualityAndSecurity: 'Strict provenance disclosure: Built and evaluated on synthetic simulated banking data. Transparently reports that raw predict_proba scores are uncalibrated decision margins, with responses returning is_calibrated=false and explicit disclaimers. Independent project not connected to live commercial banking networks.',
        status: 'Staged candidate model artifact with verified automated test suite in Python. Preserves isolation forest baseline while offering inspectable SHAP-driven classification.',
      },
      verifiedDetails: [
        'Real GitHub repository: https://github.com/Dharshan-05/Explainable-Al-for-Banking-Fraud-Detection-System',
        '8 standardized banking features: amount_zscore, velocity_1h, velocity_24h, device_familiarity, etc.',
        'Zero preprocessing leakage invariant: scalers fit strictly on training splits',
        'Transparent synthetic data provenance disclosure and non-calibrated probability flag',
      ],
    },
    {
      id: 'trimonarch',
      title: 'TRIMONARCH ERP',
      headline: 'ENTERPRISE RESOURCE PLANNING AND INTELLIGENCE.',
      category: 'FULL-STACK / ENTERPRISE ARCHITECTURE',
      shortDescription: 'TriMonarch is a full-stack ERP engineering project exploring integrated business operations, transactional workflows, inventory management, analytics and governed AI decision support.',
      tags: ['Node.js', 'TypeScript', 'React', 'Vite', 'PostgreSQL', 'Tailwind CSS', 'Decimal.js'],
      status: 'ENTERPRISE RESILIENCE VERIFIED (RC1 IMPLEMENTATION)',
      technologies: ['Node.js Express', 'TypeScript 5.7+', 'React 19', 'Vite', 'Tailwind CSS', 'PostgreSQL', 'Decimal.js', 'Holt-Winters Forecasting'],
      githubUrl: 'https://github.com/Dharshan-05/TriMonarch',
      metrics: [
        { label: 'FINANCIAL ACCURACY', value: 'Decimal.js', note: 'Zero floating-point inaccuracies' },
        { label: 'OUTBOX PATTERN', value: 'SKIP LOCKED', note: 'Atomic Postgres outbox polling' },
        { label: 'DEMAND AI', value: 'Holt-Winters', note: 'Exponential smoothing replenishment' },
        { label: 'MULTI-TENANCY', value: 'Org Isolation', note: 'Mandatory organization_id scoping' },
      ],
      caseStudy: {
        idea: 'Enterprise resource planning platforms often suffer from tight coupling, floating-point calculation errors, and fragile webhook sync. TriMonarch was built to demonstrate an industrial-grade ERP core uniting strict monetary precision with event-driven resilience.',
        experience: 'Provides interconnected business operations spanning Sales Orders, Purchasing, Multi-warehouse Inventory Control, Stock Ledgers, Bill of Materials (BOM), and Accounts Payable. Features an AI replenishment advisor with Holt-Winters forecasting.',
        architecture: 'Core ERP Domains (Sales/Purchasing/Inventory/AP) ⟷ Decimal.js Financial Engine ⟷ Transactional Outbox (PostgreSQL FOR UPDATE SKIP LOCKED) ⟷ HMAC Webhook Dispatchers ⟷ AI Replenishment Engine.',
        engineering: 'Built with Node.js/TypeScript backend and React/Vite frontend. All monetary rollups execute via Decimal.js. Database operations utilize atomic outbox events to prevent distributed dual-write inconsistencies.',
        qualityAndSecurity: 'Multi-tenant organization isolation, RBAC policy engine, JWT authentication with token revocation, Helmet security headers, and SSRF-protected webhook dispatchers. (Independent engineering project; no commercial customer claims).',
        status: 'Complete repository implementation with comprehensive documentation, database schemas, and verified test suites.',
      },
      verifiedDetails: [
        'Real GitHub repository: https://github.com/Dharshan-05/TriMonarch',
        'Complete ERP domains: Sales, Purchasing, Inventory, BOM, Manufacturing, Accounts Payable',
        'Transactional Outbox Pattern with SKIP LOCKED PostgreSQL worker polling',
        'Decimal.js financial engine eliminating floating-point rounding errors',
      ],
    },
    {
      id: 'dealflow360',
      title: 'DEALFLOW360',
      headline: 'INTELLIGENT DEAL MANAGEMENT AND GOVERNANCE.',
      category: 'FULL-STACK / REVENUE INTELLIGENCE',
      shortDescription: 'DealFlow360 is a deal orchestration and governance platform exploring commercial workflows, approval management, revenue intelligence and controlled business operations.',
      tags: ['FastAPI', 'Python 3.11', 'React 19', 'TypeScript', 'PostgreSQL', 'SQLAlchemy', 'Alembic'],
      status: 'VERIFIED REPOSITORY (452 PASSING AUTOMATED TESTS)',
      technologies: ['FastAPI', 'Python 3.11+', 'React 19', 'Vite', 'TypeScript 5.7+', 'PostgreSQL 15+', 'SQLAlchemy 2.0', 'Alembic', 'Tailwind CSS v4'],
      githubUrl: 'https://github.com/Dharshan-05/DealFlow360',
      metrics: [
        { label: 'TEST SUITE', value: '452 Passing', note: 'Verified automated test suite' },
        { label: 'DATABASE MIGRATIONS', value: '28 Alembic', note: 'Version-controlled DDL evolution' },
        { label: 'GOVERNANCE', value: 'Discount Ceilings', note: 'Multi-tier approval workflows' },
        { label: 'COMMERCIAL FLOW', value: '9-Stage Pipeline', note: 'Discover to Cash lifecycle' },
      ],
      caseStudy: {
        idea: 'In enterprise sales, unmonitored discount concessions and disconnected spreadsheets cause catastrophic margin leakage. DealFlow360 governs the commercial lifecycle from initial quotation to final cash collection with strict approval gates.',
        experience: 'Sales reps create deal proposals with multi-warehouse inventory allocation. If proposed discounts breach governed thresholds, the deal automatically escalates through a multi-tier approval workflow with AI margin risk scoring.',
        architecture: 'DISCOVER → QUALIFY → ANALYZE → COLLABORATE → NEGOTIATE → APPROVE → EXECUTE → TRACK → CLOSE. Supported by FastAPI backend, SQLAlchemy 2.0 async persistence, and React 19 frontend.',
        engineering: 'Features 28 version-controlled Alembic migrations, RBAC security roles, audit trail ledgers, and automated CI pipelines with 452 passing tests.',
        qualityAndSecurity: 'Role-based access controls prevent reps from approving their own discount exceptions. Immutable audit logs capture every proposal revision and manager approval.',
        status: 'Fully implemented, tested, and documented repository with verified local test results.',
      },
      verifiedDetails: [
        'Real GitHub repository: https://github.com/Dharshan-05/DealFlow360',
        '452 verified automated tests passing across backend services',
        '28 Alembic database migration scripts with normalized PostgreSQL models',
        'End-to-end commercial lifecycle: Discover to Close with discount governance ceilings',
      ],
    },
    {
      id: 'jansetu',
      title: 'JANSETU',
      headline: 'AI CIVIC INFRASTRUCTURE INTELLIGENCE GRID.',
      category: 'AI / CIVIC TECH / DATA ENGINEERING',
      shortDescription: 'JANSETU explores a multilingual civic intelligence platform that combines citizen-reported information, data analysis and infrastructure intelligence to identify potentially underserved areas.',
      tags: ['Gemini 2.5', 'Vertex AI Embeddings', 'Google BigQuery', 'Python', 'Civic Digital Twin'],
      status: 'VERIFIED ARCHITECTURAL REPOSITORY (DPG CONCEPT)',
      technologies: ['Google Speech-to-Text (Chirp 2)', 'Google Cloud Translation', 'Gemini 2.5', 'Vertex AI 768-dim Embeddings', 'BigQuery Analytics', 'Python'],
      githubUrl: 'https://github.com/Dharshan-05/JANSETU',
      metrics: [
        { label: 'CORE DIFFERENTIATOR', value: 'Silent Need', note: 'Mathematical underservice detection' },
        { label: 'LANGUAGES', value: '4 Regional', note: 'Tamil, Hindi, Telugu, English normalization' },
        { label: 'VECTOR EMBEDDING', value: '768-dim Vertex', note: 'Semantic demand clustering' },
        { label: 'ANALYTICS ENGINE', value: 'BigQuery', note: 'Demographic and public capital fusion' },
      ],
      caseStudy: {
        idea: 'Traditional grievance portals suffer from Reporting Privilege Bias: digitally-connected urban pockets log 90% of tickets, while rural or marginalized corridors remain silent despite severe deprivation. JANSETU investigates the counter-hypothesis: High Infrastructure Need + Low Citizen Voice = Potential Silent Need.',
        experience: 'Citizens submit voice or text in regional languages (Tamil, Hindi, Telugu, English). The platform normalizes audio via Chirp 2, extracts structured failure modes with Gemini, and maps silent need hotspots on a national administrative hierarchy.',
        architecture: 'HIGH INFRASTRUCTURE NEED + HIGH POPULATION EXPOSURE + LOW CITIZEN VOICE + DIGITAL ACCESS BARRIER ⇒ POTENTIAL SILENT NEED SIGNAL. Fused via BigQuery analytics.',
        engineering: 'Integrates speech-to-text transcription, Gemini structured perception, 768-dimensional Vertex AI vector embeddings for semantic request clustering, and BigQuery spatial joins.',
        qualityAndSecurity: 'Designed as a conceptual Digital Public Good (DPG) architecture exploration. Clearly discloses that it is an independent research project with no official government partnership or live public deployment.',
        status: 'Detailed architectural blueprint and core algorithm repository.',
      },
      verifiedDetails: [
        'Real GitHub repository: https://github.com/Dharshan-05/JANSETU',
        'Signature Silent Need Mathematical Engine formula',
        'Multilingual pipeline: Tamil, Hindi, Telugu, English voice processing',
        'Transparent disclosure: independent architectural project; no government partnership claimed',
      ],
    },
    {
      id: 'ecosphere',
      title: 'ECOSPHERE AI',
      headline: 'AUTONOMOUS ESG ACTION AND INTELLIGENCE.',
      category: 'FULL-STACK / ESG & SUSTAINABILITY',
      shortDescription: 'EcoSphere explores an integrated ESG management platform connecting environmental data, social participation, governance operations and AI-assisted diagnostics.',
      tags: ['React 19', 'TypeScript', 'Vite', 'TanStack Router', 'Supabase', 'PostgreSQL', 'Gemini'],
      status: 'VERIFIED FULL-STACK REPOSITORY (LOCAL DEMO READY)',
      technologies: ['React 19', 'TypeScript', 'Vite', 'TanStack Router', 'Supabase', 'PostgreSQL', 'Google Gemini', 'Tailwind CSS', 'Recharts'],
      githubUrl: 'https://github.com/Dharshan-05/EcoSphere-ESG-Management-Platform',
      metrics: [
        { label: 'ENVIRONMENTAL', value: 'Scope 1/2/3', note: 'Carbon emissions tracking' },
        { label: 'SOCIAL MODULE', value: 'CSR Programs', note: 'Evidence-based employee participation' },
        { label: 'GOVERNANCE', value: 'Audit Logs', note: 'Policy compliance and scoring' },
        { label: 'AI ENGINE', value: 'Health Scans', note: 'Gemini-assisted ESG diagnostics' },
      ],
      caseStudy: {
        idea: 'Corporate ESG reporting is often static, retrospective, and disconnected from daily actions. EcoSphere bridges the gap between organizational reporting and grassroots initiatives through continuous data ingestion and automated ESG scoring.',
        experience: 'Users navigate four core pillars: Environmental (Scope 1/2/3 carbon tracking), Social (CSR activity management with evidence verification), Governance (compliance policy audits), and AI Diagnostics (Gemini-powered health scans).',
        architecture: 'React 19 + TanStack Router SPA ⟷ Supabase Managed PostgreSQL Database ⟷ Gemini Diagnostic API ⟷ Recharts ESG Reporting Dashboard.',
        engineering: 'Engineered with React 19, TypeScript, and Supabase backend with Row Level Security. Features emission factor libraries, employee participation review workflows, and automated sustainability metrics.',
        qualityAndSecurity: 'Configured with simulated enterprise data models. Zero production credentials or user passwords exposed on the portfolio.',
        status: 'Complete frontend application repository with database schema and mock dataset support.',
      },
      verifiedDetails: [
        'Real GitHub repository: https://github.com/Dharshan-05/EcoSphere-ESG-Management-Platform',
        'Full ESG coverage: Environmental (Carbon), Social (CSR), Governance (Audit), AI Diagnostics',
        'React 19, Vite, TanStack Router, Supabase, and Gemini integration',
        'Strict credential hygiene: demo credentials omitted from public portfolio',
      ],
    },
    {
      id: 'ai-project-submission',
      title: 'AI PROJECT SUBMISSION & PREDICTIVE MODELING',
      headline: 'FROM RAW DATA TO TRAINED MACHINE LEARNING MODELS.',
      category: 'AI / ML PLATFORM / FULL-STACK',
      shortDescription: 'An AI/ML project platform exploring the complete journey from dataset ingestion and exploratory analysis to model training, inference and project review.',
      tags: ['Next.js', 'FastAPI', 'Python', 'XGBoost', 'Scikit-learn', 'Docker', 'Redis'],
      status: 'VERIFIED REPOSITORY IMPLEMENTATION',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Python', 'PostgreSQL', 'Redis', 'Docker', 'Scikit-learn', 'XGBoost', 'Pandas'],
      githubUrl: 'https://github.com/Dharshan-05/AI-Project-Submission-Predictive-Modeling-Platform',
      metrics: [
        { label: 'PIPELINE', value: 'Data to Model', note: 'Ingestion, EDA, train, infer' },
        { label: 'ALGORITHMS', value: 'Multi-Model', note: 'XGBoost, Random Forest, Linear' },
        { label: 'CONTAINERIZATION', value: 'Docker Compose', note: 'Multi-service deployment' },
        { label: 'BACKEND', value: 'FastAPI + Celery', note: 'Asynchronous model training' },
      ],
      caseStudy: {
        idea: 'Student and developer machine learning projects frequently stall between isolated Jupyter notebooks and deployable web services. This platform was engineered to standardize the complete journey from CSV dataset upload to trained model inference.',
        experience: 'Users upload tabular datasets, review automated exploratory data analysis profiles (correlations, missing values, skewness), select machine learning algorithms for training, and execute interactive single-row or batch predictions.',
        architecture: 'DATA INGESTION → DATA CLEANING & STATISTICAL PROFILING → TRAIN/TEST SPLIT → MODEL TRAINING (XGBoost/Scikit-learn) → MODEL SERIALIZATION → INFERENCE ENDPOINT → VISUAL EVALUATION.',
        engineering: 'Full-stack application utilizing Next.js frontend, FastAPI REST microservices, Redis task queue, PostgreSQL metadata storage, and Docker containerization.',
        qualityAndSecurity: 'Dataset validation schemas prevent invalid data type injection. Models are serialized deterministically with evaluation metrics (Accuracy, F1, ROC-AUC) saved to the database.',
        status: 'Complete repository implementation with containerized development environment.',
      },
      verifiedDetails: [
        'Real GitHub repository: https://github.com/Dharshan-05/AI-Project-Submission-Predictive-Modeling-Platform',
        'End-to-end ML lifecycle: CSV ingestion, automated EDA, model training, and serialized inference',
        'Multi-model support: XGBoost, Scikit-learn algorithms, and evaluation profiling',
        'Docker containerized architecture with FastAPI and Next.js',
      ],
    },
  ] as FeaturedProjectItem[],

  technicalArchive: REPOSITORY_MANIFEST.filter((r) => r.category === 'TECHNICAL_ARCHIVE' || r.category === 'ARCHIVED'),

  achievements: [
    {
      title: 'First Place — 24-Hour College Hackathon (50+ Teams)',
      description: 'Awarded first place in a competitive 24-hour collegiate hackathon among 50+ participating developer teams for rapid prototyping and software execution.',
      source: 'GitHub Profile README (Dharshan-05)',
      status: 'PROFILE_STATED',
    },
    {
      title: 'Smart India Hackathon Shortlist (Top 100)',
      description: 'Shortlisted among the top 100 candidate teams out of 100+ submissions in the nationwide Smart India Hackathon preliminary evaluation.',
      source: 'GitHub Profile README (Dharshan-05)',
      status: 'PROFILE_STATED',
    },
    {
      title: 'Multi-Hackathon Technical Team Leadership',
      description: 'Served as technical lead across 3+ hackathons, directing 4-member teams through end-to-end system design, full-stack implementation, and presentations.',
      source: 'GitHub Profile README (Dharshan-05)',
      status: 'PROFILE_STATED',
    },
    {
      title: 'Technical Presentation to 100+ Audiences',
      description: 'Delivered technical demonstrations and project pitches to audiences exceeding 100+ students, faculty, and industry evaluators.',
      source: 'GitHub Profile README (Dharshan-05)',
      status: 'PROFILE_STATED',
    },
    {
      title: 'High-Volume Data Processing Benchmark',
      description: 'Documented benchmark: Engineered an optimized data processing routine processing 50,000 records in 8.29 seconds.',
      source: 'GitHub Profile README (Dharshan-05)',
      status: 'PROFILE_STATED',
    },
    {
      title: 'Campus Leadership & Mentorship',
      description: 'Directed 4 major campus technical events and mentored 15+ student junior volunteers in software engineering and event operations.',
      source: 'GitHub Profile README (Dharshan-05)',
      status: 'PROFILE_STATED',
    },
  ] as CandidateAchievement[],

  certifications: [
    {
      title: 'Responsive Web Development',
      issuer: 'freeCodeCamp',
      description: 'HTML5 semantic standards, modern responsive CSS layouts, Flexbox, Grid, and web accessibility principles.',
      verified: true,
    },
    {
      title: 'Java Certificate',
      issuer: 'HackerRank',
      description: 'Core Java, object-oriented architecture, collections framework, exception handling, and algorithmic implementation.',
      verified: true,
    },
    {
      title: 'Problem Solving Certificate',
      issuer: 'HackerRank',
      description: 'Data structures, algorithm complexity, search/sort techniques, dynamic programming concepts, and recursion.',
      verified: true,
    },
  ] as CandidateCertification[],

  aiLab: {
    sectionId: '04 / EXPERIMENTAL LAB',
    mainHeading: 'EXPLORING THE NEXT LAYER OF SOFTWARE.',
    subHeading: 'I am interested in how AI can move beyond isolated prompts and become part of useful engineering workflows, intelligent applications and interconnected systems.',
    explorations: [
      {
        id: 'lab-llm',
        title: 'Large Language Models',
        tagline: 'Input Tokenization & Probabilistic Attention',
        type: 'LLM',
        description: 'Examining how token embeddings, multi-head self-attention mechanisms, and temperature sampling transform natural language strings into deterministic or exploratory structured outputs.',
        interactiveNodes: [
          { id: 'n1', label: 'Raw Prompt', role: 'Input string and system instructions' },
          { id: 'n2', label: 'Tokenizer', role: 'Byte-pair encoding (BPE) into integer IDs' },
          { id: 'n3', label: 'Transformer Attention', role: 'Contextual token weight matrices' },
          { id: 'n4', label: 'Logits & Sampling', role: 'Greedy or top-p token selection' },
          { id: 'n5', label: 'Structured Output', role: 'Validated JSON or text completion' },
        ],
        isConceptual: true,
      },
      {
        id: 'lab-rag',
        title: 'Retrieval-Augmented Generation',
        tagline: 'Grounding Language Models in Authoritative Knowledge',
        type: 'RAG',
        description: 'Connecting external enterprise documents to generation pipelines through semantic chunking, dense vector embeddings, vector similarity search, and synthesized context prompts.',
        interactiveNodes: [
          { id: 'r1', label: 'Source Documents', role: 'Markdown, PDFs, and codebases' },
          { id: 'r2', label: 'Chunking & Metadata', role: 'Sliding window text segmentation' },
          { id: 'r3', label: 'Embedding Model', role: 'High-dimensional vector projection' },
          { id: 'r4', label: 'Vector Index', role: 'Cosine similarity & BM25 hybrid ranking' },
          { id: 'r5', label: 'Context Injection', role: 'Augmented prompt synthesis' },
          { id: 'r6', label: 'Grounded Response', role: 'Factually anchored LLM output' },
        ],
        isConceptual: true,
      },
      {
        id: 'lab-mcp',
        title: 'Model Context Protocol (MCP)',
        tagline: 'Universal Standard for Connecting AI to Data & Tools',
        type: 'MCP',
        description: 'An open protocol standardizing how AI models securely discover and invoke tools, query resources, and access local context without custom brittle integrations.',
        interactiveNodes: [
          { id: 'm1', label: 'MCP Host / IDE', role: 'Orchestrating agent runtime' },
          { id: 'm2', label: 'MCP Client', role: 'JSON-RPC protocol transceiver' },
          { id: 'm3', label: 'Tool Discovery', role: 'Dynamic schema and capability negotiation' },
          { id: 'm4', label: 'Security Boundary', role: 'Permission gating and human-in-the-loop' },
          { id: 'm5', label: 'Target Tools', role: 'Filesystem, Git, PostgreSQL, Playwright' },
        ],
        isConceptual: true,
      },
      {
        id: 'lab-agents',
        title: 'Autonomous Multi-Agent Systems',
        tagline: 'State Machines & Collaborative Specialization',
        type: 'AGENTS',
        description: 'Decomposing complex engineering challenges into discrete responsibilities across specialized agents: Coordinator, Researcher, Architect, Coder, and Verifier.',
        interactiveNodes: [
          { id: 'a1', label: 'Coordinator', role: 'Breaks goal into directed acyclic task graph' },
          { id: 'a2', label: 'Domain Specialists', role: 'Executes focused sub-tasks in isolation' },
          { id: 'a3', label: 'Shared State Bus', role: 'Event message passing and artifact sync' },
          { id: 'a4', label: 'Critic & Verifier', role: 'Runs automated tests and audits invariants' },
          { id: 'a5', label: 'Human Supervisor', role: 'Final authority on state mutations' },
        ],
        isConceptual: true,
      },
      {
        id: 'lab-automation',
        title: 'Developer Automation & Verification',
        tagline: 'Closing the Loop with Continuous Quality Gates',
        type: 'AUTOMATION',
        description: 'Integrating automated headless browsers, static typechecking, linting, and regression suites to turn generated code into resilient, production-ready software.',
        interactiveNodes: [
          { id: 't1', label: 'Specification', role: 'Design contracts and expected behaviors' },
          { id: 't2', label: 'Code Generation', role: 'Implementation according to spec' },
          { id: 't3', label: 'TypeScript / Linter', role: 'Static correctness verification' },
          { id: 't4', label: 'Playwright E2E', role: 'Browser DOM and interaction validation' },
          { id: 't5', label: 'Certified Release', role: 'Zero-regression deployment milestone' },
        ],
        isConceptual: true,
      },
    ],
  },

  futureWork: {
    sectionId: '05 / FUTURE DIRECTIONS',
    projectTitle: 'AI COMPANY OS',
    headline: 'A VISION FOR A MULTI-AGENT ENTERPRISE OPERATING SYSTEM.',
    status: 'FUTURE WORK / LONG-TERM DEVELOPMENT VISION',
    isFutureWorkNotice: 'FUTURE WORK — NOT A COMPLETED PRODUCT.',
    description: `AI Company OS is a future project exploring a supervised multi-agent enterprise operating system where specialized AI agents could collaborate across organizational departments, execute workflows, use reusable skills and operate under enterprise security, governance and human oversight.

The vision is to organize specialized AI agents into departments and teams, allowing them to collaborate on software development, research, data operations and other workflows.

The proposed system explores reusable agent skills, orchestration, centralized governance, access control, security and human supervision.

The long-term goal is to investigate how coordinated AI agents can support complex digital operations while maintaining transparency, accountability and control.`,
    potentialArchitecture: [
      { layer: '01', title: 'FOUNDER CONTROL LAYER', role: 'Sole human executive authority over state mutations and budget' },
      { layer: '02', title: 'AI EXECUTIVE STRUCTURE', role: 'Strategic planning, task decomposition, and cross-team alignment' },
      { layer: '03', title: 'DEPARTMENTS', role: 'Functional organizational departments (Engineering, Security, Data, Operations)' },
      { layer: '04', title: 'SPECIALIZED AI AGENTS', role: 'Domain-specific autonomous agents operating in isolated sandboxes' },
      { layer: '05', title: 'TOOLS AND SKILLS', role: 'Extensible Model Context Protocol and Antigravity skill packs' },
      { layer: '06', title: 'WORKFLOW ORCHESTRATION', role: 'Durable execution, cryptographic audit ledgers, and human-in-the-loop gates' },
    ],
    technicalFoundation: [
      'FastAPI & Async Python 3.11+',
      'Native PostgreSQL Persistence with Alembic Migrations',
      'Multi-Agent Runtime (Gemini, OpenAI, Ollama, Deterministic Mock)',
      'Cryptographic Audit Ledger & Invariant Proof Engine',
      'Strict Human Approval Invariant (Zero auto-approved mutation roles)',
    ],
  },

  journey: {
    sectionId: '06 / THE JOURNEY',
    mainHeading: 'ALWAYS BUILDING. ALWAYS LEARNING.',
    supportingText: 'Chronological timeline of academic milestones, hands-on engineering, and technical development.',
    milestones: [
      {
        year: '2024',
        period: 'August 2024',
        title: 'Commenced B.Sc Artificial Intelligence & Data Science',
        organization: 'KPR College of Arts Science and Research',
        description: 'Began undergraduate education in AI and Data Science. Established strong foundations in Python, mathematical computing, data structures, and statistical modeling.',
        verified: true,
        type: 'ACADEMIC',
      },
      {
        year: '2025',
        period: 'Academic Year 2025',
        title: 'Core Software Engineering & Full-Stack Expansion',
        organization: 'Independent & Academic Exploration',
        description: 'Deepened practical expertise in modern frontend engineering (React, TypeScript), backend microservices, relational databases, and hands-on machine learning.',
        verified: true,
        type: 'EXPLORATION',
      },
      {
        year: '2025',
        period: 'Hands-on Technical Session',
        title: 'KPRCAS VS Code Dev Days — Copilot and MCP',
        organization: 'KPR College of Arts Science and Research',
        description: 'Explored developer tooling, GitHub Copilot integration, and the Model Context Protocol (MCP) for connecting AI tools to IDE workflows.',
        verified: true,
        type: 'WORKSHOP',
      },
      {
        year: '2026',
        period: 'Present Year 2026',
        title: 'Applied Engineering & Governed Autonomous Systems',
        organization: 'Project Engineering',
        description: 'Engineered substantial projects including PayPilot AI, AGENTPAY, TriMonarch ERP, DealFlow360, JANSETU, and Explainable AI Banking Fraud Detection.',
        verified: true,
        type: 'EXPLORATION',
      },
      {
        year: '2027',
        period: 'Target 2027',
        title: 'Expected Degree Completion',
        organization: 'KPR College of Arts Science and Research',
        description: 'Expected graduation period for Bachelor of Science in Artificial Intelligence & Data Science, subject to actual academic schedule.',
        verified: true,
        type: 'ACADEMIC',
      },
    ],
  },

  contact: {
    sectionId: '07 / CONTACT',
    mainHeadline: "LET'S BUILD SOMETHING INTELLIGENT.",
    supportingCopy: 'Interested in software development, AI applications, data-driven projects or creative technology? Let’s connect and explore what we can build.',
    links: {
      github: {
        label: 'GITHUB PROFILE',
        url: SOCIAL_LINKS.github,
        display: 'github.com/Dharshan-05',
        active: true,
      },
      linkedin: {
        label: 'LINKEDIN PROFILE',
        url: SOCIAL_LINKS.linkedin,
        display: 'linkedin.com/in/dharshan-s-023560-/',
        active: true,
      },
      hackerrank: {
        label: 'HACKERRANK PROFILE',
        url: SOCIAL_LINKS.hackerrank,
        display: 'hackerrank.com/profile/dharshan2356',
        active: true,
      },
      email: {
        label: 'SEND EMAIL',
        url: SOCIAL_LINKS.email,
        display: SOCIAL_LINKS.rawEmail,
        active: true,
      },
      allRepositories: {
        label: 'VIEW ALL REPOSITORIES',
        url: SOCIAL_LINKS.githubRepositories,
        display: 'All 26 Public Repositories',
        active: true,
      },
      resume: {
        label: 'TECHNICAL DOSSIER',
        url: '/resume.pdf',
        display: 'Download Verified Resume (PDF)',
        active: true,
      },
    },
    location: 'Coimbatore, Tamil Nadu, India',
    availability: 'Open to AI & Full-Stack Projects, Collaborations, and Engineering Discussions',
  },

  footer: {
    copyright: '© 2026 Dharshan S. All rights reserved.',
    lawNotice: 'Built under the Absolute Three-Colour Law: Black (#000000), Silver (#D8D8D8), and Crimson (#DC143C).',
    systemStatus: 'ALL SYSTEMS NOMINAL • 26 GITHUB PUBLIC REPOSITORIES',
  },
} as const;
