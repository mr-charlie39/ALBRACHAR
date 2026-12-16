import { ProjectStatus } from "@prisma/client";

export interface CatalogService {
  id: string;
  slug: string;
  title: string;
  shortOutcome: string;
  description: string;
  categoryGroup: string;
  featured: boolean;
  sortOrder: number;
  iconName: string;
  image: string;
  capabilities: string[];
  deliverables: string[];
  useCases: string[];
  technologies: string[];
  relatedProject: string | null;
  seoTitle: string;
  seoDescription: string;
}

export interface CatalogProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  isInternal: boolean;
  featured: boolean;
  sortOrder: number;
  shortDescription: string;
  fullDescription: string;
  problem: string;
  solution: string;
  developmentApproach: string;
  features: string[];
  technologies: string[];
  coverImage: string;
  gallery: string[];
  demoUrl: string | null;
  repositoryUrl: string | null;
  relatedSlugs: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface CatalogTeamMember {
  id: string;
  slug: string;
  name: string;
  role: string;
  tagline: string;
  bio: string;
  avatarUrl: string;
  isFounder: boolean;
  sortOrder: number;
  specialties: string[];
  education: string | null;
  experience: string[];
  linkedinUrl: string | null;
  githubUrl: string | null;
}

export interface CatalogHighlight {
  id: string;
  projectName: string;
  focusArea: string;
  summary: string;
  tag: string;
  projectSlug: string;
  sortOrder: number;
}

export interface CatalogBlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  authorName: string;
  readingTime: string;
  coverImage: string;
  content: string;
  tags: string[];
  relatedSlugs: string[];
  seoTitle: string;
  seoDescription: string;
  published: boolean;
}

export const fallbackServices: CatalogService[] = [
  {
    id: "svc-1",
    slug: "website-and-web-application-development",
    title: "Website & Web Application Development",
    shortOutcome:
      "High-performance web platforms, SaaS applications, and responsive corporate websites engineered with Next.js, TypeScript, and PostgreSQL.",
    description:
      "We architect and build fast, accessible, SEO-ready websites and full-stack web applications tailored to your business logic—from marketing flagships to multi-tenant SaaS products.",
    categoryGroup: "Software & Web Development",
    featured: true,
    sortOrder: 1,
    iconName: "Globe",
    image: "/images/service-ai-engineering.jpg",
    capabilities: [
      "Server-rendered Next.js App Router applications",
      "Multi-tenant SaaS dashboards and RBAC portals",
      "REST & reactive APIs with Spring Boot or Node.js",
      "PostgreSQL schema design and Prisma ORM integration",
    ],
    deliverables: [
      "Production-ready TypeScript codebase",
      "Responsive UI across mobile, tablet, and desktop",
      "Technical SEO, Open Graph, and sitemap setup",
      "CI/CD deployment pipeline on Vercel or Railway",
    ],
    useCases: [
      "B2B SaaS platforms and collaborative workspaces",
      "Corporate flagship websites with database backing",
      "Interactive web tools and creator toolkits",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Spring Boot"],
    relatedProject: "ghost-ai",
    seoTitle: "Website & Web Application Development | ALBRACHAR",
    seoDescription:
      "Custom Next.js, React, TypeScript, and PostgreSQL web applications built for speed, security, and maintainability.",
  },
  {
    id: "svc-2",
    slug: "ai-solutions-and-ai-agent-development",
    title: "AI Solutions & AI Agent Development",
    shortOutcome:
      "Practical AI agents, RAG knowledge assistants, and document intelligence pipelines integrated directly into your workflows.",
    description:
      "We move beyond generic chat wrappers to build grounded AI systems—Retrieval-Augmented Generation (RAG), structured tool-calling agents, and automated document extraction powered by Google Gemini and pgvector.",
    categoryGroup: "AI Solutions & Automation",
    featured: true,
    sortOrder: 2,
    iconName: "Bot",
    image: "/images/service-ai-engineering.jpg",
    capabilities: [
      "Retrieval-Augmented Generation (RAG) over internal docs",
      "Autonomous multi-step AI agents with tool calling",
      "Semantic search and vector indexing with pgvector",
      "Prompt evaluation, guardrails, and streaming UX",
    ],
    deliverables: [
      "Custom AI agent or assistant integrated into your app",
      "Document ingestion and vector embedding pipeline",
      "Structured output validation with Zod",
      "Usage monitoring and fallback handling",
    ],
    useCases: [
      "Internal company knowledge bases and study/research Q&A",
      "AI-assisted architecture & diagram generation",
      "Contract, invoice, and PDF intelligence extraction",
    ],
    technologies: ["Google Gemini", "Vercel AI SDK", "RAG", "pgvector", "PostgreSQL", "Trigger.dev"],
    relatedProject: "quillum-ai",
    seoTitle: "AI Solutions & AI Agent Development | ALBRACHAR",
    seoDescription:
      "Custom AI agents, RAG pipelines, and document intelligence engineered for real business workflows.",
  },
  {
    id: "svc-3",
    slug: "erp-and-crm-development",
    title: "ERP & CRM Development",
    shortOutcome:
      "Custom inventory, multi-branch hostel/retail management, billing, and customer relationship platforms built around your exact operations.",
    description:
      "Off-the-shelf ERPs force your business to adapt to rigid templates. We engineer modular multi-tenant ERP and CRM systems tailored to hostels, retail, healthcare, and manufacturing workflows.",
    categoryGroup: "Enterprise Business Solutions",
    featured: true,
    sortOrder: 3,
    iconName: "Database",
    image: "/images/service-enterprise-cloud.jpg",
    capabilities: [
      "Multi-tenant branch isolation and RBAC permissions",
      "Inventory, SKU, batch, and reservation tracking",
      "Invoicing, fee ledgers, and supplier management",
      "Bulk CSV imports and PDF operational reporting",
    ],
    deliverables: [
      "Custom relational database schema and API layer",
      "Role-scoped Super Admin, Warden, and Staff views",
      "Exportable financial and operational PDF reports",
      "Data migration and staff onboarding documentation",
    ],
    useCases: [
      "Multi-branch hostel & property management platforms",
      "Clothing, tailoring, and textile ERP systems",
      "Hospital & pharmacy patient/batch inventory portals",
    ],
    technologies: ["Next.js", "React", "Node.js", "Java", "PostgreSQL", "Supabase", "Prisma"],
    relatedProject: "mubarak-hostels",
    seoTitle: "Custom ERP & CRM Development | ALBRACHAR",
    seoDescription:
      "Tailored ERP and CRM systems for inventory, billing, multi-branch operations, and customer management.",
  },
  {
    id: "svc-4",
    slug: "digital-marketing-and-social-media-management",
    title: "Digital Marketing & Social Media Management",
    shortOutcome:
      "Consistent brand positioning, content systems, and measurable digital growth campaigns across key channels.",
    description:
      "Great engineering deserves clear market visibility. We align your product positioning, social presence, and content cadence to build sustained trust with B2B and consumer audiences.",
    categoryGroup: "Digital Marketing & Growth",
    featured: true,
    sortOrder: 4,
    iconName: "Megaphone",
    image: "/images/engineering-collaboration.jpg",
    capabilities: [
      "Brand messaging and channel positioning strategy",
      "Structured social media calendars and creative direction",
      "Campaign analytics and conversion funnel alignment",
      "Landing page copy and conversion optimization",
    ],
    deliverables: [
      "Channel strategy and monthly content roadmap",
      "Branded visual templates and copywriting",
      "Audience engagement and funnel reporting",
      "Coordinated launch campaigns",
    ],
    useCases: [
      "B2B technology and SaaS brand building",
      "Product launch campaigns and LinkedIn authority",
      "Local-to-global digital presence transformation",
    ],
    technologies: ["Analytics", "Content Systems", "SEO Alignment", "Conversion Funnels"],
    relatedProject: "reelcraft",
    seoTitle: "Digital Marketing & Social Media Management | ALBRACHAR",
    seoDescription:
      "Strategic digital marketing and social media management aligned with measurable business growth.",
  },
  {
    id: "svc-5",
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortOutcome:
      "Cross-platform iOS and Android applications built with Flutter for smooth native performance and unified codebases.",
    description:
      "We design and ship reliable mobile applications for field operations, emergency response, campus utilities, and real-time service delivery using Flutter and robust cloud backends.",
    categoryGroup: "Software & Web Development",
    featured: false,
    sortOrder: 5,
    iconName: "Smartphone",
    image: "/images/service-ai-engineering.jpg",
    capabilities: [
      "Cross-platform iOS and Android apps with Flutter",
      "Offline-first sync and SMS fallback architecture",
      "Push notifications and real-time location/status",
      "Secure token authentication and REST integration",
    ],
    deliverables: [
      "Unified Flutter codebase for Android & iOS",
      "Backend API integration and push setup",
      "Store-ready build artifacts and icons",
      "Performance and responsive screen testing",
    ],
    useCases: [
      "Campus navigation and institutional mobile companions",
      "Emergency response and civic coordination apps",
      "Customer-facing loyalty and booking applications",
    ],
    technologies: ["Flutter", "Dart", "PostgreSQL", "Spring Boot", "Supabase"],
    relatedProject: "campus-navigator",
    seoTitle: "Mobile App Development (Flutter) | ALBRACHAR",
    seoDescription:
      "Cross-platform Android and iOS mobile app development built with Flutter and scalable cloud APIs.",
  },
  {
    id: "svc-6",
    slug: "business-process-automation",
    title: "Business Process Automation",
    shortOutcome:
      "Eliminate repetitive manual work by connecting forms, CRMs, spreadsheets, and durable background job pipelines.",
    description:
      "We audit manual bottlenecks across your operations and build durable background workflows, scheduled jobs, and API integrations that run reliably without human copy-pasting.",
    categoryGroup: "AI Solutions & Automation",
    featured: false,
    sortOrder: 6,
    iconName: "Workflow",
    image: "/images/service-enterprise-cloud.jpg",
    capabilities: [
      "Event-driven background jobs with retries and logging",
      "Webhook integrations across CRM, email, and databases",
      "Automated report generation and scheduled alerts",
      "Data validation, deduplication, and enrichment",
    ],
    deliverables: [
      "Automated workflow pipelines with error recovery",
      "Admin visibility into job status and logs",
      "API connectors for existing business tools",
      "Operational runbook and handover",
    ],
    useCases: [
      "Automated lead capture, enrichment, and CRM routing",
      "Scheduled inventory alerts and financial summaries",
      "Document processing and approval workflows",
    ],
    technologies: ["Trigger.dev", "Node.js", "TypeScript", "PostgreSQL", "Zod"],
    relatedProject: "leadhunt-ai",
    seoTitle: "Business Process Automation | ALBRACHAR",
    seoDescription:
      "Automate repetitive workflows, background jobs, and cross-system integrations with durable engineering.",
  },
  {
    id: "svc-7",
    slug: "ui-ux-and-product-design",
    title: "UI/UX & Product Design",
    shortOutcome:
      "Clarity-first interfaces, design systems, and interactive prototypes built for complex software products.",
    description:
      "We design structured user flows, component libraries, and high-contrast interfaces that make complex enterprise, automotive, and AI tools effortless to navigate.",
    categoryGroup: "Software & Web Development",
    featured: false,
    sortOrder: 7,
    iconName: "Layers",
    image: "/images/engineering-collaboration.jpg",
    capabilities: [
      "Information architecture and user journey mapping",
      "Tokenized design systems (color, type, spacing)",
      "Accessible WCAG AA component specifications",
      "Interactive motion prototypes and usability validation",
    ],
    deliverables: [
      "Component design system and style tokens",
      "Responsive desktop and mobile screen flows",
      "Developer-ready Tailwind/CSS specifications",
      "Accessibility and contrast audit",
    ],
    useCases: [
      "SaaS dashboards and node-based visual editors",
      "Interactive automotive & product showcases",
      "High-converting corporate and agency websites",
    ],
    technologies: ["Tailwind CSS", "shadcn/ui", "Motion", "Design Systems", "WCAG AA"],
    relatedProject: "charlie-motors",
    seoTitle: "UI/UX & Product Design | ALBRACHAR",
    seoDescription:
      "Accessible, high-contrast UI/UX design systems and product interfaces for modern web and mobile apps.",
  },
  {
    id: "svc-8",
    slug: "cloud-solutions-and-devops",
    title: "Cloud Solutions & DevOps",
    shortOutcome:
      "Containerized deployments, CI/CD pipelines, and resilient cloud infrastructure on Azure, Vercel, Railway, and Docker.",
    description:
      "We set up reproducible environments, automated testing and deployment pipelines, and secure database hosting so your engineering team ships confidently.",
    categoryGroup: "Enterprise Business Solutions",
    featured: false,
    sortOrder: 8,
    iconName: "Cloud",
    image: "/images/service-enterprise-cloud.jpg",
    capabilities: [
      "Docker containerization and multi-service compose",
      "CI/CD pipelines via GitHub Actions",
      "Cloud hosting on Microsoft Azure, Vercel, and Railway",
      "Environment security, SSL, and backup strategies",
    ],
    deliverables: [
      "Dockerfiles and deployment manifests",
      "Automated build, lint, and type-check pipelines",
      "Environment variable and secret management",
      "Monitoring and uptime health checks",
    ],
    useCases: [
      "Zero-downtime Next.js and Spring Boot deployments",
      "Managed PostgreSQL and storage provisioning",
      "Migrating legacy manual servers to CI/CD",
    ],
    technologies: ["Docker", "Microsoft Azure", "Vercel", "Railway", "GitHub CI/CD"],
    relatedProject: "reelcraft",
    seoTitle: "Cloud Solutions & DevOps | ALBRACHAR",
    seoDescription:
      "Docker, CI/CD, Azure, and Vercel cloud architecture for reliable, secure software delivery.",
  },
  {
    id: "svc-9",
    slug: "search-engine-optimization",
    title: "Search Engine Optimization (SEO)",
    shortOutcome:
      "Technical SEO architecture, semantic HTML, structured JSON-LD data, and Core Web Vitals optimization.",
    description:
      "SEO starts in the codebase. We engineer fast-loading, crawlable web architectures with clean metadata, sitemaps, and structured schemas that earn organic visibility.",
    categoryGroup: "Digital Marketing & Growth",
    featured: false,
    sortOrder: 9,
    iconName: "Search",
    image: "/images/service-ai-engineering.jpg",
    capabilities: [
      "Core Web Vitals & Lighthouse performance tuning",
      "Dynamic XML sitemaps, robots.txt, and canonical URLs",
      "JSON-LD structured data (Organization, Article, Service)",
      "YouTube & content metadata SEO tooling",
    ],
    deliverables: [
      "Technical SEO audit and remediation",
      "Structured metadata and Open Graph implementation",
      "Search-intent content architecture",
      "Performance benchmark verification",
    ],
    useCases: [
      "Corporate and SaaS websites seeking organic B2B traffic",
      "Creator SEO & metadata research toolkits",
      "Fixing slow or poorly indexed JavaScript sites",
    ],
    technologies: ["Next.js Metadata", "JSON-LD", "Core Web Vitals", "YouTube Data API"],
    relatedProject: "reelcraft",
    seoTitle: "Technical SEO & Performance | ALBRACHAR",
    seoDescription:
      "Engineering-led technical SEO, structured data, and Core Web Vitals optimization.",
  },
  {
    id: "svc-10",
    slug: "b2b-lead-generation-and-sales-automation",
    title: "B2B Lead Generation & Sales Automation",
    shortOutcome:
      "Structured prospect pipelines, automated outreach workflows, and CRM synchronization for B2B teams.",
    description:
      "We combine data engineering and outreach strategy to build repeatable B2B lead pipelines—reducing manual prospecting while keeping messaging relevant and compliant.",
    categoryGroup: "Digital Marketing & Growth",
    featured: false,
    sortOrder: 10,
    iconName: "Target",
    image: "/images/engineering-collaboration.jpg",
    capabilities: [
      "ICP definition and prospect data structuring",
      "Automated CRM lead routing and follow-up sequences",
      "AI-assisted personalization and research briefs",
      "Pipeline conversion tracking",
    ],
    deliverables: [
      "Structured lead workflow and CRM integration",
      "Outreach templates and qualification criteria",
      "Automated notification and handoff triggers",
      "Pipeline reporting dashboard",
    ],
    useCases: [
      "B2B software and agency outbound pipelines",
      "Industrial and wholesale distributor outreach",
      "Replacing scattered spreadsheets with CRM workflows",
    ],
    technologies: ["CRM Workflows", "AI Enrichment", "Automation", "Next.js"],
    relatedProject: "leadhunt-ai",
    seoTitle: "B2B Lead Generation & Sales Automation | ALBRACHAR",
    seoDescription:
      "Systematic B2B lead generation and automated CRM sales workflows.",
  },
  {
    id: "svc-11",
    slug: "branding-and-graphic-design",
    title: "Branding & Graphic Design",
    shortOutcome:
      "Cohesive visual identities, vector logo systems, brand guidelines, and digital collateral.",
    description:
      "We craft sharp, scalable brand identities—from geometric monograms and dark/light logo lockups to corporate brochures, pitch decks, and social media visual systems.",
    categoryGroup: "Digital Marketing & Growth",
    featured: false,
    sortOrder: 11,
    iconName: "Palette",
    image: "/images/engineering-collaboration.jpg",
    capabilities: [
      "Vector logo suites (horizontal, monogram, dark/light)",
      "Color token systems and typography pairing",
      "Social media banners, avatars, and brand sheets",
      "Corporate brochures and documentation styling",
    ],
    deliverables: [
      "4K PNG and crisp SVG vector asset library",
      "Brand color and typography specification",
      "Social and web-ready favicons and OG banners",
      "Reusable visual templates",
    ],
    useCases: [
      "Tech startups launching a cohesive product identity",
      "Established businesses modernizing legacy visuals",
      "Consistent digital branding across web and LinkedIn",
    ],
    technologies: ["SVG Vector Systems", "Brand Guidelines", "Design Tokens"],
    relatedProject: "interactive-360-portfolio",
    seoTitle: "Branding & Graphic Design | ALBRACHAR",
    seoDescription:
      "Modern vector brand identities, logo systems, and digital collateral.",
  },
  {
    id: "svc-12",
    slug: "video-editing-and-motion-graphics",
    title: "Video Editing & Motion Graphics",
    shortOutcome:
      "Product explainers, UI motion reels, and concise visual storytelling for launches and social channels.",
    description:
      "We produce clean product walkthroughs, animated UI explainers, and motion graphics that communicate complex software value in seconds.",
    categoryGroup: "Digital Marketing & Growth",
    featured: false,
    sortOrder: 12,
    iconName: "Film",
    image: "/images/service-enterprise-cloud.jpg",
    capabilities: [
      "SaaS and software product demo reels",
      "UI motion graphics and kinetic typography",
      "Short-form social edits for LinkedIn and YouTube",
      "Clean pacing, sound polish, and brand-matched overlays",
    ],
    deliverables: [
      "1080p/4K master video exports",
      "Aspect-ratio variants for web and social",
      "Branded intro/outro motion templates",
      "Captioned cuts for silent-autoplay feeds",
    ],
    useCases: [
      "Product launches and agency hero background reels",
      "Explaining complex AI or ERP workflows visually",
      "Founder announcements and company showreels",
    ],
    technologies: ["Motion Graphics", "UI Reels", "Product Storytelling"],
    relatedProject: "charlie-motors",
    seoTitle: "Video Editing & Motion Graphics | ALBRACHAR",
    seoDescription:
      "Product demo reels, UI explainers, and branded motion graphics for tech companies.",
  },
];

export const fallbackProjects: CatalogProject[] = [
  {
    id: "prj-1",
    slug: "ghost-ai",
    title: "Ghost AI – AI-Powered Architecture Workspace",
    category: "Artificial Intelligence",
    status: ProjectStatus.LIVE,
    isInternal: true,
    featured: true,
    sortOrder: 1,
    shortDescription:
      "An AI-powered collaborative workspace that transforms ideas, templates, Mermaid diagrams, JSON, and Docker Compose configs into editable software architecture diagrams.",
    fullDescription:
      "Ghost AI is a live collaborative SaaS workspace engineered to unify visual software architecture design, markdown documentation, STRIDE security reviews, and multi-format infrastructure exports in real time.",
    problem:
      "Designing software architecture manually takes time, technical documentation and diagrams often drift apart, and engineering teams lack a shared multiplayer environment for reviewing and exporting system designs.",
    solution:
      "Built an interactive React Flow / XYFlow visual architecture editor with AI-assisted generation via Google Gemini & Vercel AI SDK, real-time Liveblocks collaboration, STRIDE security review & failure simulation, and exports to PNG, SVG, Mermaid, Docker Compose, and Terraform.",
    developmentApproach:
      "Architected with Next.js 16, React 19, TypeScript, Tailwind CSS 4, PostgreSQL + Prisma, Clerk multi-role access (OWNER, EDITOR, VIEWER), Dagre auto-layout, Trigger.dev background jobs, and Vercel Blob Storage.",
    features: [
      "Interactive React Flow / XYFlow architecture graph editor with Dagre layout",
      "AI-assisted diagram generation from ideas, Mermaid, JSON & Docker Compose",
      "Real-time multiplayer collaboration via Liveblocks & Clerk RBAC",
      "STRIDE security review & failure simulation pipelines",
      "Export to PNG, SVG, Mermaid, Docker Compose, and Terraform",
    ],
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "React Flow",
      "Google Gemini",
      "Vercel AI SDK",
      "PostgreSQL",
      "Prisma",
      "Clerk",
      "Liveblocks",
      "Trigger.dev",
      "Vercel Blob",
    ],
    coverImage: "/images/service-ai-engineering.jpg",
    gallery: [
      "/images/service-ai-engineering.jpg",
      "/images/engineering-collaboration.jpg",
      "/brand/albrachar-brand-sheet-4k.png",
    ],
    demoUrl: "https://ghost-ai-design.vercel.app/",
    repositoryUrl: null,
    relatedSlugs: ["quillum-ai", "reelcraft", "mubarak-hostels"],
    seoTitle: "Ghost AI Case Study | ALBRACHAR",
    seoDescription:
      "Live AI-powered collaborative architecture workspace built with Next.js, React Flow, Liveblocks, Prisma, Trigger.dev, and Google Gemini.",
  },
  {
    id: "prj-2",
    slug: "reelcraft",
    title: "Reelcraft – YouTube Metadata & SEO Toolkit",
    category: "Web Applications",
    status: ProjectStatus.LIVE,
    isInternal: true,
    featured: true,
    sortOrder: 2,
    shortDescription:
      "A reactive full-stack web application helping content creators research competitor videos, extract SEO tags, inspect metadata, and download 1280×720 thumbnails.",
    fullDescription:
      "Reelcraft streamlines video SEO research into one fast workspace—allowing creators to query top-ranking YouTube videos, resolve URLs/video IDs, copy SEO tags in one click, and download high-resolution thumbnails.",
    problem:
      "Creators juggle multiple disconnected tools to research competitor video SEO, extract tags manually, and locate high-resolution thumbnails.",
    solution:
      "Engineered a reactive Spring Boot + Spring WebFlux backend integrated with YouTube Data API v3, containerized with Docker and deployed on Railway.",
    developmentApproach:
      "Built with Java, Spring Boot, Spring WebFlux reactive processing, Thymeleaf, Project Lombok, YouTube Data API v3, Docker, and Railway.",
    features: [
      "Search top-ranking YouTube videos by title queries",
      "Extract primary and related SEO tags with one-click copy",
      "Resolve YouTube URLs and video IDs with full metadata",
      "Download high-resolution 1280×720 thumbnails",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Spring WebFlux",
      "Thymeleaf",
      "YouTube Data API v3",
      "Docker",
      "Railway",
    ],
    coverImage: "/images/service-enterprise-cloud.jpg",
    gallery: ["/images/service-enterprise-cloud.jpg"],
    demoUrl: null,
    repositoryUrl: null,
    relatedSlugs: ["ghost-ai", "quillum-ai", "charlie-motors"],
    seoTitle: "Reelcraft – YouTube Metadata & SEO Toolkit | ALBRACHAR",
    seoDescription:
      "Reactive Java Spring Boot & WebFlux YouTube SEO and metadata toolkit deployed with Docker on Railway.",
  },
  {
    id: "prj-3",
    slug: "mubarak-hostels",
    title: "Mubarak Group of Hostels – Management System",
    category: "Enterprise Solutions",
    status: ProjectStatus.COMPLETED,
    isInternal: false,
    featured: true,
    sortOrder: 3,
    shortDescription:
      "A multi-tenant hostel management SaaS platform for managing multiple hostel branches through centralized Super Admin and branch-scoped Warden dashboards.",
    fullDescription:
      "Built for multi-branch hostel operations, centralizing student registrations, multi-step room & bed reservations, real-time vacancy tracking, fee ledgers, attendance, visitor logs, CSV bulk imports, and PDF reporting.",
    problem:
      "Managing multiple hostel branches manually makes room/bed availability tracking, fee collection, attendance, and branch-specific reporting error-prone.",
    solution:
      "Engineered a multi-tenant React + TypeScript + Node.js/Express platform backed by Supabase PostgreSQL & Auth with strict RBAC isolation between Global Super Admins and Branch Wardens.",
    developmentApproach:
      "Designed with multi-tenant branch isolation, role-based access control, bulk CSV import pipelines, and automated PDF report generation deployed on Vercel.",
    features: [
      "Global Super Admin & branch-specific Warden RBAC dashboards",
      "Multi-step room and bed reservation with real-time vacancy tracking",
      "Fee management, attendance tracking, and visitor logs",
      "Bulk CSV data imports and downloadable PDF operational reports",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Supabase",
      "RBAC",
      "Vercel",
    ],
    coverImage: "/images/service-enterprise-cloud.jpg",
    gallery: ["/images/service-enterprise-cloud.jpg"],
    demoUrl: null,
    repositoryUrl: null,
    relatedSlugs: ["alhak-clothing-erp", "hospital-management-system", "ghost-ai"],
    seoTitle: "Mubarak Group of Hostels Management System | ALBRACHAR",
    seoDescription:
      "Multi-tenant SaaS hostel ERP with Super Admin and Warden RBAC dashboards, vacancy tracking, and PDF reporting.",
  },
  {
    id: "prj-4",
    slug: "quillum-ai",
    title: "Quillum – AI Document Intelligence & Study Assistant",
    category: "Artificial Intelligence",
    status: ProjectStatus.COMPLETED,
    isInternal: true,
    featured: true,
    sortOrder: 4,
    shortDescription:
      "An AI-powered RAG document intelligence platform allowing users to upload documents and ask questions grounded in verifiable citations from their own libraries.",
    fullDescription:
      "Quillum turns large PDFs and study/research libraries into a citation-backed conversational workspace using semantic chunking, vector embeddings, and PostgreSQL pgvector similarity search.",
    problem:
      "Searching large documents manually is slow, while general-purpose AI chats often hallucinate without reliable evidence from the user's own files.",
    solution:
      "Built a full document ingestion, automated chunking, vector embedding, and Retrieval-Augmented Generation (RAG) pipeline using Java Spring Boot, PostgreSQL + pgvector, and React + TypeScript.",
    developmentApproach:
      "Focused on deterministic chunking, pgvector semantic retrieval, citation-grounded prompting, and persistent chat history.",
    features: [
      "Automated document upload, parsing, and semantic chunking",
      "Vector embedding generation and pgvector similarity search",
      "Citation-grounded AI conversations with exact source references",
      "Persistent chat management and secure authentication",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "pgvector",
      "RAG",
    ],
    coverImage: "/images/service-ai-engineering.jpg",
    gallery: ["/images/service-ai-engineering.jpg"],
    demoUrl: null,
    repositoryUrl: null,
    relatedSlugs: ["ghost-ai", "ai-document-intelligence", "reelcraft"],
    seoTitle: "Quillum – AI Document Intelligence & RAG | ALBRACHAR",
    seoDescription:
      "Citation-backed RAG document intelligence platform built with React, Java Spring Boot, PostgreSQL, and pgvector.",
  },
  {
    id: "prj-5",
    slug: "charlie-motors",
    title: "Charlie Motors – Interactive BMW Web Showcase",
    category: "Web Applications",
    status: ProjectStatus.COMPLETED,
    isInternal: true,
    featured: false,
    sortOrder: 5,
    shortDescription:
      "A cinematic automotive web showcase presenting 12 BMW models with smooth animations, performance specs, vehicle detail pages, and inquiry workflows.",
    fullDescription:
      "Charlie Motors delivers an immersive digital showroom experience with animated model discovery, individual performance specification pages, simulated admin portal views, and client inquiry submission.",
    problem:
      "Traditional automotive catalog websites feel static and fail to engage visitors during model discovery.",
    solution:
      "Built a responsive React + TypeScript catalog with React Router, React Spring, Motion/Framer Motion parallax transitions, and email inquiry integration.",
    developmentApproach:
      "Combined typed vehicle data models with orchestrated page transitions and ambient 3D-style visual effects.",
    features: [
      "Interactive 12-vehicle BMW catalog with individual detail pages",
      "Performance specification comparisons and inquiry forms",
      "Parallax scroll effects and Motion / React Spring animations",
      "Simulated admin access portal and responsive mobile/desktop UI",
    ],
    technologies: ["React", "TypeScript", "React Router", "React Spring", "Motion"],
    coverImage: "/images/engineering-collaboration.jpg",
    gallery: ["/images/engineering-collaboration.jpg"],
    demoUrl: null,
    repositoryUrl: null,
    relatedSlugs: ["interactive-360-portfolio", "ghost-ai", "reelcraft"],
    seoTitle: "Charlie Motors – Interactive Automotive Showcase | ALBRACHAR",
    seoDescription:
      "Cinematic interactive BMW showcase built with React, TypeScript, React Spring, and Motion.",
  },
  {
    id: "prj-6",
    slug: "interactive-360-portfolio",
    title: "Interactive 360° Dynamic Portfolio Web Application",
    category: "Web Applications",
    status: ProjectStatus.LIVE,
    isInternal: true,
    featured: false,
    sortOrder: 6,
    shortDescription:
      "A developer portfolio built around scroll-controlled 360-degree visual transitions, multi-layer parallax scrolling, and responsive project showcases.",
    fullDescription:
      "An interactive frontend engineering showcase pairing scroll-synchronized 360-degree frame transitions with layered parallax storytelling and direct contact workflows.",
    problem:
      "Static portfolio grids rarely demonstrate interactive frontend engineering and scroll-choreographed storytelling.",
    solution:
      "Built a React-based web application featuring scroll-synchronized visual transitions, skills matrices, and Vercel production deployment.",
    developmentApproach:
      "Engineered modular frontend sections deployed via GitHub and Vercel CI/CD.",
    features: [
      "Scroll-synchronized 360-degree frame transitions",
      "Multi-layer parallax scrolling and interactive showcases",
      "Technical skills grid and development workflow sections",
    ],
    technologies: ["React", "Frontend Engineering", "GitHub", "Vercel"],
    coverImage: "/images/engineering-collaboration.jpg",
    gallery: ["/images/engineering-collaboration.jpg"],
    demoUrl: null,
    repositoryUrl: null,
    relatedSlugs: ["charlie-motors", "ghost-ai"],
    seoTitle: "Interactive 360° Portfolio Web Application | ALBRACHAR",
    seoDescription:
      "Scroll-synchronized 360-degree interactive portfolio deployed on Vercel.",
  },
  {
    id: "prj-7",
    slug: "alhak-clothing-erp",
    title: "ALHAK Clothing & Stitching – Desktop Management System",
    category: "Enterprise Solutions",
    status: ProjectStatus.COMPLETED,
    isInternal: false,
    featured: false,
    sortOrder: 7,
    shortDescription:
      "A full-stack Java desktop ERP application developed for a tailoring and clothing business with administrative CRUD operations and secure login.",
    fullDescription:
      "Engineered to replace disconnected paper registers in a tailoring and clothing operation with structured administrative CRUD workflows and MySQL persistence.",
    problem:
      "Tailoring and clothing operations struggle to track orders, customer records, and administrative workflows using disconnected manual notebooks.",
    solution:
      "Developed a full-stack desktop management application using Java, Java Swing, MySQL, and JDBC with secure login authentication.",
    developmentApproach:
      "Built with clean JDBC database connectivity, transactional CRUD operations, and role-authenticated desktop UI.",
    features: [
      "Secure administrative login authentication",
      "Structured MySQL database persistence via JDBC",
      "Full administrative CRUD workflows for business operations",
    ],
    technologies: ["Java", "Java Swing", "MySQL", "JDBC"],
    coverImage: "/images/service-enterprise-cloud.jpg",
    gallery: ["/images/service-enterprise-cloud.jpg"],
    demoUrl: null,
    repositoryUrl: null,
    relatedSlugs: ["mubarak-hostels", "hospital-management-system", "jdbc-control-center"],
    seoTitle: "ALHAK Clothing & Stitching Desktop ERP | ALBRACHAR",
    seoDescription:
      "Java Swing & MySQL desktop ERP application for tailoring and clothing management.",
  },
  {
    id: "prj-8",
    slug: "hospital-management-system",
    title: "Hospital Management System",
    category: "Enterprise Solutions",
    status: ProjectStatus.COMPLETED,
    isInternal: true,
    featured: false,
    sortOrder: 8,
    shortDescription:
      "A Java & MySQL healthcare management application centralizing patient registration, doctor directories, department assignments, and appointment scheduling.",
    fullDescription:
      "Desktop healthcare administration system enabling clinics to manage patient records, search doctors by ID, assign departments, and verify appointments cleanly.",
    problem:
      "Paper-based patient records and manual appointment logs cause scheduling conflicts and slow lookups.",
    solution:
      "Built a structured Java Swing + MySQL + JDBC + Maven application with patient registration, doctor directory search, and appointment verification.",
    developmentApproach:
      "Implemented relational MySQL tables, prepared JDBC statements, and Maven build management.",
    features: [
      "Patient registration and searchable records management",
      "Doctor directory with ID lookup and department assignments",
      "Appointment scheduling and verification by patient ID",
    ],
    technologies: ["Java", "Java Swing", "MySQL", "JDBC", "Maven"],
    coverImage: "/images/service-enterprise-cloud.jpg",
    gallery: ["/images/service-enterprise-cloud.jpg"],
    demoUrl: null,
    repositoryUrl: null,
    relatedSlugs: ["pharmacy-management-system", "alhak-clothing-erp"],
    seoTitle: "Hospital Management System | ALBRACHAR",
    seoDescription:
      "Java Swing, MySQL, and JDBC healthcare management system for patients, doctors, and appointments.",
  },
  {
    id: "prj-9",
    slug: "pharmacy-management-system",
    title: "Pharmacy Management System",
    category: "Enterprise Solutions",
    status: ProjectStatus.CONCEPT,
    isInternal: true,
    featured: false,
    sortOrder: 9,
    shortDescription:
      "A healthcare retail and inventory concept for centralized medicine stock monitoring, batch expiry alerts, and prescription sales records.",
    fullDescription:
      "Architectural concept tailored for pharmacies to prevent expired-stock losses, streamline counter billing, and maintain supplier traceability.",
    problem:
      "Manual stock tracking in pharmacies leads to unnoticed batch expirations, stockouts, and slow billing queues.",
    solution:
      "Designed a batch-aware inventory engine with automated expiry alerts, generic-name search, and POS checkout.",
    developmentApproach:
      "Structured around ACID-compliant stock deductions and clear audit trails.",
    features: [
      "Batch number and expiry date tracking per SKU",
      "Automated low-stock and near-expiry alerts",
      "Fast counter billing with generic/brand search",
    ],
    technologies: ["Java", "Spring Boot", "PostgreSQL", "React", "TypeScript"],
    coverImage: "/images/service-enterprise-cloud.jpg",
    gallery: ["/images/service-enterprise-cloud.jpg"],
    demoUrl: null,
    repositoryUrl: null,
    relatedSlugs: ["hospital-management-system", "alhak-clothing-erp"],
    seoTitle: "Pharmacy Management System Concept | ALBRACHAR",
    seoDescription:
      "Enterprise pharmacy software concept for batch inventory, expiry alerts, and billing.",
  },
  {
    id: "prj-10",
    slug: "jdbc-control-center",
    title: "Java JDBC Database Controller",
    category: "Productivity Tools",
    status: ProjectStatus.COMPLETED,
    isInternal: true,
    featured: false,
    sortOrder: 10,
    shortDescription:
      "A graphical MySQL database administration tool in Java JDK 25 & Swing supporting dynamic table creation, CRUD operations, and live data previews.",
    fullDescription:
      "Practice JDBC Control Center empowers developers and learners to connect to MySQL via JDBC, define columns and data types visually, and run background-threaded CRUD operations.",
    problem:
      "Developers and students need a lightweight graphical interface for MySQL administration without typing repetitive SQL boilerplate.",
    solution:
      "Built a Java Swing desktop controller with dynamic table creation, live data preview, confirmation dialogs, and SwingWorker background execution.",
    developmentApproach:
      "Engineered on Java JDK 25, Swing, JDBC, MySQL, and Maven.",
    features: [
      "Visual dynamic table creation with custom column data types",
      "Insert, update, delete, and read operations with live preview",
      "Non-blocking SwingWorker background database execution",
    ],
    technologies: ["Java JDK 25", "Java Swing", "JDBC", "MySQL", "Maven"],
    coverImage: "/images/service-ai-engineering.jpg",
    gallery: ["/images/service-ai-engineering.jpg"],
    demoUrl: null,
    repositoryUrl: null,
    relatedSlugs: ["hospital-management-system", "alhak-clothing-erp"],
    seoTitle: "Java JDBC Database Controller | ALBRACHAR",
    seoDescription:
      "Graphical Java JDK 25 & Swing MySQL administration tool built with JDBC and Maven.",
  },
  {
    id: "prj-11",
    slug: "relieflink",
    title: "ReliefLink – Emergency Response Platform",
    category: "Mobile Applications",
    status: ProjectStatus.CONCEPT,
    isInternal: true,
    featured: false,
    sortOrder: 11,
    shortDescription:
      "An emergency response & disaster-coordination platform concept featuring relief tracking, SMS fallback for offline zones, and preparedness Drill Mode.",
    fullDescription:
      "ReliefLink is a civic-tech platform concept designed to coordinate emergency aid during floods and heatwaves, supporting SMS fallback when internet access is unavailable.",
    problem:
      "During regional emergencies, relief efforts suffer from fragmented communication, unverified requests, and internet outages.",
    solution:
      "Planned a Flutter Android/Web frontend backed by Java Spring Boot with emergency reporting, SMS fallback, and Drill Mode.",
    developmentApproach:
      "Prioritized offline resilience, clear triage workflows, and modular relational tracking.",
    features: [
      "Emergency reporting and disaster-response coordination",
      "SMS fallback when internet access is unavailable",
      "Drill Mode for emergency preparedness training",
    ],
    technologies: ["Flutter", "Java", "Spring Boot", "SMS Integration"],
    coverImage: "/images/engineering-collaboration.jpg",
    gallery: ["/images/engineering-collaboration.jpg"],
    demoUrl: null,
    repositoryUrl: null,
    relatedSlugs: ["campus-navigator", "mubarak-hostels"],
    seoTitle: "ReliefLink Concept | ALBRACHAR",
    seoDescription:
      "Emergency response platform concept with Flutter, Spring Boot, and SMS fallback.",
  },
  {
    id: "prj-12",
    slug: "campus-navigator",
    title: "Campus Navigator – University Navigation Platform",
    category: "Mobile Applications",
    status: ProjectStatus.PROTOTYPE,
    isInternal: true,
    featured: false,
    sortOrder: 12,
    shortDescription:
      "A geospatial campus wayfinding prototype helping students and visitors locate academic buildings, departments, and campus facilities.",
    fullDescription:
      "Campus Navigator is a wayfinding prototype designed to help new students and campus visitors navigate university buildings, departments, and services with structured location data.",
    problem:
      "Large university campuses are difficult for new students and visitors to navigate without searchable building directories.",
    solution:
      "Designed an interactive campus map and categorized facility directory with coordinate-based location discovery.",
    developmentApproach:
      "Scoped around clean geospatial categorization and fast mobile search.",
    features: [
      "Searchable building, department, and facility categories",
      "Interactive campus map and coordinate-based navigation",
      "Structured institutional location directory",
    ],
    technologies: ["Flutter", "Geospatial Data", "Mobile UI"],
    coverImage: "/images/engineering-collaboration.jpg",
    gallery: ["/images/engineering-collaboration.jpg"],
    demoUrl: null,
    repositoryUrl: null,
    relatedSlugs: ["relieflink", "task-manager"],
    seoTitle: "Campus Navigator Prototype | ALBRACHAR",
    seoDescription:
      "Geospatial campus wayfinding prototype for university buildings and facilities.",
  },
  {
    id: "prj-13",
    slug: "leadhunt-ai",
    title: "LeadHunt AI – B2B Prospecting & Lead Intelligence",
    category: "Automation",
    status: ProjectStatus.CONCEPT,
    isInternal: true,
    featured: false,
    sortOrder: 13,
    shortDescription:
      "An AI-assisted B2B lead discovery concept for identifying businesses lacking digital services and automating CRM enrichment.",
    fullDescription:
      "LeadHunt AI is a B2B prospecting concept combining structured company discovery, digital-presence scoring, and human-in-the-loop outreach preparation.",
    problem:
      "B2B teams spend hours manually researching businesses that need websites, SEO, or automation.",
    solution:
      "Designed an automated prospecting and qualification pipeline using Next.js, Trigger.dev, and Google Gemini.",
    developmentApproach:
      "Modeled around Zod-validated lead schemas and human approval gates.",
    features: [
      "Automated digital-presence gap scoring",
      "Structured prospect research brief generation",
      "CRM pipeline export with human-in-the-loop review",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Trigger.dev", "Google Gemini"],
    coverImage: "/images/service-ai-engineering.jpg",
    gallery: ["/images/service-ai-engineering.jpg"],
    demoUrl: null,
    repositoryUrl: null,
    relatedSlugs: ["ghost-ai", "quillum-ai"],
    seoTitle: "LeadHunt AI Concept | ALBRACHAR",
    seoDescription:
      "Concept architecture for AI-assisted B2B lead discovery and CRM enrichment.",
  },
  {
    id: "prj-14",
    slug: "ai-document-intelligence",
    title: "AI Document Intelligence",
    category: "Artificial Intelligence",
    status: ProjectStatus.CONCEPT,
    isInternal: true,
    featured: false,
    sortOrder: 14,
    shortDescription:
      "An automated multimodal parsing concept for turning invoices, PDFs, and operational forms into validated JSON records.",
    fullDescription:
      "Transforms unstructured PDFs and scanned invoices into schema-validated records ready for ERP or accounting systems.",
    problem:
      "Operations teams waste hours manually re-keying data from vendor invoices and PDF forms.",
    solution:
      "Architected a multimodal extraction pipeline using Google Gemini and Zod schema validation.",
    developmentApproach:
      "Emphasizes deterministic schema enforcement and human review queues.",
    features: [
      "PDF and image invoice/form extraction",
      "Strict Zod schema validation on extracted fields",
      "Direct webhook or ERP export",
    ],
    technologies: ["Next.js", "TypeScript", "Google Gemini", "Zod", "PostgreSQL"],
    coverImage: "/images/service-ai-engineering.jpg",
    gallery: ["/images/service-ai-engineering.jpg"],
    demoUrl: null,
    repositoryUrl: null,
    relatedSlugs: ["quillum-ai", "ghost-ai"],
    seoTitle: "AI Document Intelligence Concept | ALBRACHAR",
    seoDescription:
      "Concept for multimodal PDF and invoice data extraction with schema validation.",
  },
  {
    id: "prj-15",
    slug: "task-manager",
    title: "TaskMaster – Personal Task Manager",
    category: "Productivity Tools",
    status: ProjectStatus.LIVE,
    isInternal: true,
    featured: false,
    sortOrder: 15,
    shortDescription:
      "A live, lightweight web productivity application for organizing daily tasks, priorities, and completion states cleanly in the browser.",
    fullDescription:
      "TaskMaster is a live browser-based productivity tool focused on fast task capture, clear status filtering, and distraction-free daily execution.",
    problem:
      "Many task tools bury simple daily execution behind heavy onboarding and slow page loads.",
    solution:
      "Built a fast, zero-friction web interface deployed on GitHub Pages for instant task creation and filtering.",
    developmentApproach:
      "Focused on clean DOM state management and responsive layout behavior.",
    features: [
      "Instant task creation, completion toggle, and removal",
      "Clean status filtering for active and completed items",
      "Responsive layout usable on mobile and desktop",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    coverImage: "/images/engineering-collaboration.jpg",
    gallery: ["/images/engineering-collaboration.jpg"],
    demoUrl: "https://mr-charlie39.github.io/Task-Manager",
    repositoryUrl: "https://github.com/mr-charlie39/Task-Manager",
    relatedSlugs: ["charlie-pause", "quiz-engine"],
    seoTitle: "TaskMaster – Personal Task Manager | ALBRACHAR",
    seoDescription: "Live browser-based task management application.",
  },
  {
    id: "prj-16",
    slug: "charlie-pause",
    title: "Charlie.pause – Interactive Music Player",
    category: "Experimental Projects",
    status: ProjectStatus.LIVE,
    isInternal: true,
    featured: false,
    sortOrder: 16,
    shortDescription:
      "A live interactive web music player showcasing smooth playback controls, responsive UI, and clean hover micro-interactions.",
    fullDescription:
      "Experimental creative web project exploring audio playback controls, responsive layout design, and tactile UI transitions.",
    problem:
      "Demonstrating smooth media controls and micro-interactions in lightweight vanilla web technologies.",
    solution:
      "Built a responsive browser-based music player deployed live on GitHub Pages.",
    developmentApproach:
      "Focused on clean HTML5/CSS3/JS audio state management and responsive UX.",
    features: [
      "Interactive audio playback and track controls",
      "Responsive layout with smooth hover transitions",
      "Live GitHub Pages deployment",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Web Audio"],
    coverImage: "/images/engineering-collaboration.jpg",
    gallery: ["/images/engineering-collaboration.jpg"],
    demoUrl: "https://mr-charlie39.github.io/Charlie-pause/",
    repositoryUrl: null,
    relatedSlugs: ["quiz-engine", "age-calculator"],
    seoTitle: "Charlie.pause – Music Player | ALBRACHAR",
    seoDescription: "Live interactive web music player built with modern frontend UI.",
  },
  {
    id: "prj-17",
    slug: "quiz-engine",
    title: "Interactive Quiz Engine & Dynamic UI Framework",
    category: "Experimental Projects",
    status: ProjectStatus.LIVE,
    isInternal: true,
    featured: false,
    sortOrder: 17,
    shortDescription:
      "A live modular quiz application featuring Fisher-Yates question shuffling, dynamic rendering, and performance-reactive themes.",
    fullDescription:
      "Educational technology web app built in vanilla ES6+ JavaScript with randomized question ordering and reactive UI feedback.",
    problem:
      "Static quiz pages feel repetitive and lack modular question-set management.",
    solution:
      "Implemented a modular JavaScript quiz engine with randomized shuffling and mobile-friendly reactive themes.",
    developmentApproach:
      "Clean vanilla ES6+ architecture deployed on GitHub Pages.",
    features: [
      "Fisher-Yates-inspired randomized question shuffling",
      "Reactive UI themes based on quiz performance",
      "Modular question-set management",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript ES6+"],
    coverImage: "/images/service-ai-engineering.jpg",
    gallery: ["/images/service-ai-engineering.jpg"],
    demoUrl: "https://mr-charlie39.github.io/Quiz-Application-Web-/",
    repositoryUrl: null,
    relatedSlugs: ["charlie-pause", "age-calculator"],
    seoTitle: "Interactive Quiz Engine | ALBRACHAR",
    seoDescription: "Live modular JavaScript quiz engine with dynamic UI.",
  },
  {
    id: "prj-18",
    slug: "age-calculator",
    title: "Precision Age Calculator",
    category: "Experimental Projects",
    status: ProjectStatus.LIVE,
    isInternal: true,
    featured: false,
    sortOrder: 18,
    shortDescription:
      "A live CodeAlpha frontend utility calculating exact age in years, months, and days with leap-year and variable month-length handling.",
    fullDescription:
      "Lightweight precision date calculation tool built during CodeAlpha internship.",
    problem:
      "Naive date subtraction fails across leap years and varying month lengths.",
    solution:
      "Built an exact JavaScript Date API calculator with clean validation and responsive UI.",
    developmentApproach:
      "Zero-dependency HTML5, CSS3, and JavaScript Date API.",
    features: [
      "Exact years, months, and days calculation",
      "Handles leap years and variable month lengths",
      "Live GitHub Pages deployment",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript Date API"],
    coverImage: "/images/service-enterprise-cloud.jpg",
    gallery: ["/images/service-enterprise-cloud.jpg"],
    demoUrl: "https://mr-charlie39.github.io/CodeAlpha_AgeCalculator/",
    repositoryUrl: null,
    relatedSlugs: ["quiz-engine", "task-manager"],
    seoTitle: "Age Calculator | ALBRACHAR",
    seoDescription: "Precision date and age calculator deployed on GitHub Pages.",
  },
];

export const fallbackTeamMembers: CatalogTeamMember[] = [
  {
    id: "tm-1",
    slug: "muhammad-ali-abid",
    name: "Muhammad Ali Abid",
    role: "Founder & Chief Executive Officer (CEO)",
    tagline: "Full-Stack Software Engineer · AI Systems Architect · Technical Leadership",
    bio: "Founder & CEO of ALBRACHAR, leading software architecture, full-stack engineering, and AI systems delivery. Pursuing BS Software Engineering at the University of Gujrat (Class of 2029) with a 4.00/4.00 CGPA (91.38% aggregate, 1st Batch Position across 37 credit hours and 16 Grade-A courses), 100% Merit Scholarship recipient, and Chief Minister's Laptop Scheme awardee. Serves as Head of the Tech Club and Information Secretary of the Software Engineering Society, with industry experience across Zyphora Sattar Tech Solutions, VisionBird, CodeAlpha, Arch Technologies, and Apexcify.",
    avatarUrl: "/team/muhammad-ali-abid.png",
    isFounder: true,
    sortOrder: 1,
    specialties: ["Next.js & TypeScript", "Spring Boot & Java", "AI & RAG Systems", "PostgreSQL & Prisma"],
    education:
      "BS Software Engineering, University of Gujrat (2025–2029) · 4.00/4.00 CGPA · 1st Batch Position · 100% Merit Scholarship",
    experience: [
      "Founder & CEO — ALBRACHAR (Gujrat, Punjab, Pakistan)",
      "Head of Tech Club & Information Secretary — Software Engineering Society, UOG",
      "Software Engineering & AI Internships — Zyphora Sattar Tech Solutions, VisionBird, CodeAlpha, Arch Technologies, Apexcify",
    ],
    linkedinUrl: null,
    githubUrl: null,
  },
  {
    id: "tm-2",
    slug: "affan-tahir",
    name: "Affan Tahir",
    role: "Co-Founder · AI Strategy, Agile Delivery & Operations",
    tagline: "AI Strategy · Agile Delivery · Operational Systems",
    bio: "Co-Founder of ALBRACHAR overseeing AI strategy, agile delivery pipelines, and operational execution. Brings cross-disciplinary systems experience from Starlynx Aero and Universal Aerospace Systems to bridge complex technical requirements with reliable, milestone-driven software delivery.",
    avatarUrl: "/team/affan-tahir.jpg",
    isFounder: true,
    sortOrder: 2,
    specialties: ["AI Strategy", "Agile Delivery", "Operations Architecture", "Product Execution"],
    education: "Software & Systems Engineering",
    experience: [
      "Co-Founder — ALBRACHAR",
      "Operations & Systems Experience — Starlynx Aero",
      "Technical Delivery — Universal Aerospace Systems",
    ],
    linkedinUrl: null,
    githubUrl: null,
  },
  {
    id: "tm-3",
    slug: "muhammad-abdullah",
    name: "Muhammad Abdullah",
    role: "Co-Founder · Industrial ERP, B2B Growth & IT Solutions",
    tagline: "Industrial ERP · B2B Growth · Enterprise IT Solutions",
    bio: "Co-Founder of ALBRACHAR leading industrial ERP architecture, B2B client growth, and enterprise IT transformation. Draws on hands-on industrial and manufacturing operations experience at SGS Electrical Company and Khurshid Fans to design practical software systems for real-world businesses.",
    avatarUrl: "/team/muhammad-abdullah.jpg",
    isFounder: true,
    sortOrder: 3,
    specialties: ["Industrial ERP", "B2B Growth Systems", "Enterprise IT", "Workflow Modernization"],
    education: "Software Engineering & Industrial IT",
    experience: [
      "Co-Founder — ALBRACHAR",
      "Industrial Operations & IT — SGS Electrical Company",
      "Enterprise Systems Exposure — Khurshid Fans",
    ],
    linkedinUrl: null,
    githubUrl: null,
  },
];

export const fallbackHighlights: CatalogHighlight[] = [
  {
    id: "hl-1",
    projectName: "Ghost AI",
    focusArea: "Real-Time Multiplayer & AI Orchestration",
    summary:
      "Combined React Flow node graphs, Liveblocks multiplayer presence, STRIDE security reviews, and Trigger.dev background execution to keep collaborative AI architecture workflows responsive.",
    tag: "LIVE PLATFORM",
    projectSlug: "ghost-ai",
    sortOrder: 1,
  },
  {
    id: "hl-2",
    projectName: "Mubarak Group of Hostels",
    focusArea: "Multi-Tenant Branch Isolation & RBAC",
    summary:
      "Architected strict Super Admin vs. Branch Warden permission boundaries, multi-step bed reservations, bulk CSV imports, and automated PDF operational reporting.",
    tag: "ENTERPRISE SaaS",
    projectSlug: "mubarak-hostels",
    sortOrder: 2,
  },
  {
    id: "hl-3",
    projectName: "Quillum AI",
    focusArea: "Citation-Backed RAG Architecture",
    summary:
      "Structured around PostgreSQL pgvector indexing and Java Spring Boot ingestion pipelines so every AI answer traces back to verifiable source passages.",
    tag: "AI ARCHITECTURE",
    projectSlug: "quillum-ai",
    sortOrder: 3,
  },
  {
    id: "hl-4",
    projectName: "Reelcraft",
    focusArea: "Reactive Java WebFlux & Docker Deployment",
    summary:
      "Built on Spring WebFlux reactive streams and YouTube Data API v3, containerized cleanly with Docker and deployed on Railway.",
    tag: "LIVE TOOLKIT",
    projectSlug: "reelcraft",
    sortOrder: 4,
  },
];

export const fallbackBlogPosts: CatalogBlogPost[] = [
  {
    id: "bp-1",
    slug: "ai-transforming-modern-businesses",
    title: "How AI Systems Are Transforming Modern Business Operations",
    excerpt:
      "Moving past hype: where practical AI agents, document intelligence, and workflow automation actually create measurable operational leverage.",
    category: "Artificial Intelligence",
    authorName: "ALBRACHAR Editorial",
    readingTime: "7 min read",
    coverImage: "/images/service-ai-engineering.jpg",
    tags: ["Artificial Intelligence", "Automation", "Enterprise"],
    relatedSlugs: ["understanding-rag", "business-process-automation"],
    seoTitle: "How AI Systems Are Transforming Modern Business Operations | ALBRACHAR",
    seoDescription:
      "A practical engineering perspective on how AI agents, RAG, and automation improve modern business operations.",
    published: true,
    content: `## Beyond the Chatbot Hype

For many organizations, the first wave of AI adoption meant embedding a generic chat widget on a website. While conversational interfaces are useful, real operational leverage comes from integrating AI directly into structured workflows—where data is validated, routed, and acted upon.

### Where Practical AI Delivers Real Value

1. **Document Intelligence:** Extracting structured line items from invoices, purchase orders, and PDF forms into relational databases.
2. **Grounded Knowledge Assistants:** Answering staff or customer questions from verified internal SOPs using Retrieval-Augmented Generation (RAG).
3. **Architecture & Workflow Acceleration:** Turning ideas and configs into editable visual diagrams like we built in [Ghost AI](/work/ghost-ai).

## Architecture Matters More Than the Model

Production reliability depends on schema enforcement with Zod, human-in-the-loop review gates, and durable background execution.`,
  },
  {
    id: "bp-2",
    slug: "custom-software-vs-off-the-shelf",
    title: "Custom Software vs. Off-the-Shelf SaaS: Making the Right Call",
    excerpt:
      "An honest engineering framework for deciding when to buy existing SaaS tools and when to invest in custom ERP, CRM, or web software.",
    category: "Software Engineering",
    authorName: "ALBRACHAR Editorial",
    readingTime: "6 min read",
    coverImage: "/images/service-enterprise-cloud.jpg",
    tags: ["Software Engineering", "ERP", "Architecture"],
    relatedSlugs: ["from-idea-to-mvp", "business-process-automation"],
    seoTitle: "Custom Software vs. Off-the-Shelf SaaS | ALBRACHAR",
    seoDescription:
      "How growing businesses decide between off-the-shelf SaaS subscriptions and custom-engineered software.",
    published: true,
    content: `## Start With Operational Fit, Not Ego

Building custom software for commodity tools is rarely smart—but forcing multi-branch hostels, tailoring operations, or clinics into rigid SaaS templates creates endless spreadsheet workarounds.

### When Custom Software Wins

- **Multi-Branch RBAC & Operations:** Systems like [Mubarak Group of Hostels](/work/mubarak-hostels) or [ALHAK Clothing ERP](/work/alhak-clothing-erp) require exact domain workflows.
- **Core Product Differentiation:** When the software itself is your competitive advantage.
- **Cross-System Unification:** Replacing four disconnected subscriptions with one clean PostgreSQL-backed platform.`,
  },
  {
    id: "bp-3",
    slug: "importance-of-digital-presence",
    title: "Why High-Performance Digital Presence Matters for B2B Growth",
    excerpt:
      "Your website is your primary technical proof point. Learn how speed, clarity, and structured SEO shape enterprise buyer trust.",
    category: "Digital Growth",
    authorName: "ALBRACHAR Editorial",
    readingTime: "5 min read",
    coverImage: "/images/engineering-collaboration.jpg",
    tags: ["Digital Growth", "SEO", "Web Performance"],
    relatedSlugs: ["custom-software-vs-off-the-shelf", "from-idea-to-mvp"],
    seoTitle: "Why High-Performance Digital Presence Matters for B2B Growth | ALBRACHAR",
    seoDescription:
      "How fast, accessible, and technically sound websites build trust and drive B2B inquiries.",
    published: true,
    content: `## First Impressions Are Technical

Before a prospective client books a discovery call, they evaluate your website. Fast server-rendered pages, crisp typography, and WCAG AA contrast demonstrate engineering discipline before you write a line of code for the client.

### Three Pillars of a Credible Digital Presence

1. **Clarity Over Buzzwords**
2. **Performance & Accessibility**
3. **Technical SEO Foundation (Sitemaps, JSON-LD, Semantic HTML)**`,
  },
  {
    id: "bp-4",
    slug: "understanding-rag",
    title: "Understanding Retrieval-Augmented Generation (RAG) in Production",
    excerpt:
      "A clear architectural breakdown of how RAG grounds Large Language Models in your private company data without constant retraining.",
    category: "AI Engineering",
    authorName: "ALBRACHAR Editorial",
    readingTime: "8 min read",
    coverImage: "/images/service-ai-engineering.jpg",
    tags: ["RAG", "pgvector", "AI Engineering"],
    relatedSlugs: ["ai-transforming-modern-businesses", "business-process-automation"],
    seoTitle: "Understanding Retrieval-Augmented Generation (RAG) | ALBRACHAR",
    seoDescription:
      "How RAG pipelines combine vector search and LLMs to deliver citation-backed answers from private data.",
    published: true,
    content: `## Why Standard LLMs Aren't Enough

Foundation models don't know your private SOPs or internal documents. RAG solves this in two clean stages: Ingestion & pgvector Indexing, followed by Retrieval & Citation-Grounded Generation—the exact architecture behind [Quillum AI](/work/quillum-ai).`,
  },
  {
    id: "bp-5",
    slug: "from-idea-to-mvp",
    title: "From Idea to MVP: Scoping Software Without Over-Engineering",
    excerpt:
      "How to define a focused v1 architecture, avoid premature complexity, and ship a working product users can actually test.",
    category: "Product Engineering",
    authorName: "ALBRACHAR Editorial",
    readingTime: "6 min read",
    coverImage: "/images/engineering-collaboration.jpg",
    tags: ["MVP", "Product Engineering", "Next.js"],
    relatedSlugs: ["custom-software-vs-off-the-shelf", "understanding-rag"],
    seoTitle: "From Idea to MVP: Scoping Software Without Over-Engineering | ALBRACHAR",
    seoDescription:
      "A practical guide to scoping and engineering an MVP with clean data models and fast iteration.",
    published: true,
    content: `## The Trap of Premature Complexity

A production-credible MVP focuses on one core user loop, clean relational data modeling in PostgreSQL, and automated CI/CD deployment from day one.`,
  },
  {
    id: "bp-6",
    slug: "business-process-automation",
    title: "Business Process Automation: Where Manual Workflows Break Down",
    excerpt:
      "Identifying high-friction manual handoffs across leads, invoicing, and reporting—and replacing them with durable background pipelines.",
    category: "Business Automation",
    authorName: "ALBRACHAR Editorial",
    readingTime: "6 min read",
    coverImage: "/images/service-enterprise-cloud.jpg",
    tags: ["Automation", "Workflows", "Trigger.dev"],
    relatedSlugs: ["ai-transforming-modern-businesses", "custom-software-vs-off-the-shelf"],
    seoTitle: "Business Process Automation: Fixing Manual Workflows | ALBRACHAR",
    seoDescription:
      "How to spot brittle manual processes and automate them with durable background jobs and APIs.",
    published: true,
    content: `## The Hidden Cost of "Just Copy-Paste It"

Manual CSV exports, lead re-typing, and spreadsheet reconciliations quietly consume hours every week. Durable background jobs and structured APIs eliminate those bottlenecks.`,
  },
];
