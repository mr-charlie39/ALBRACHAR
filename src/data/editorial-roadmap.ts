export interface EditorialTopic {
  number: number;
  title: string;
  category: string;
  status: "Planned" | "Researching";
}

export const editorialRoadmap: EditorialTopic[] = [
  { number: 1, title: "Designing Multi-Tenant SaaS Schemas in PostgreSQL & Prisma", category: "Software Engineering", status: "Planned" },
  { number: 2, title: "Evaluating Google Gemini vs. Open-Weight Models for Enterprise RAG", category: "AI Engineering", status: "Planned" },
  { number: 3, title: "Why TypeScript + Zod End-to-End Validation Eliminates Entire Classes of Bugs", category: "Software Engineering", status: "Planned" },
  { number: 4, title: "Modernizing Textile & Manufacturing Operations with Custom ERP", category: "Enterprise Solutions", status: "Researching" },
  { number: 5, title: "Building Durable Background AI Workflows with Trigger.dev", category: "AI Engineering", status: "Planned" },
  { number: 6, title: "Real-Time Collaboration Architecture: Lessons from Liveblocks & React Flow", category: "Software Engineering", status: "Planned" },
  { number: 7, title: "WCAG AA Accessibility in Dark-Mode Engineering Interfaces", category: "UI/UX Design", status: "Planned" },
  { number: 8, title: "Role-Based Access Control (RBAC) Patterns in Spring Boot & Next.js", category: "Security", status: "Planned" },
  { number: 9, title: "Offline-First Mobile Architecture with Flutter & Local SQLite", category: "Mobile Engineering", status: "Researching" },
  { number: 10, title: "Technical SEO Checklist for Next.js App Router Launches", category: "Digital Growth", status: "Planned" },
  { number: 11, title: "Structured Data Extraction from Invoices Using Multimodal AI", category: "Artificial Intelligence", status: "Planned" },
  { number: 12, title: "Pharmacy Inventory Engineering: Batch Tracking & Expiry Prevention", category: "Enterprise Solutions", status: "Planned" },
  { number: 13, title: "Designing Respectful Motion: Lenis, GSAP & prefers-reduced-motion", category: "UI/UX Design", status: "Planned" },
  { number: 14, title: "Zero-Downtime Docker Deployments on Cloud Infrastructure", category: "Cloud & DevOps", status: "Researching" },
  { number: 15, title: "Automating B2B Lead Qualification Without Losing Human Context", category: "Business Automation", status: "Planned" },
  { number: 16, title: "Core Web Vitals Optimization for Content-Heavy Corporate Sites", category: "Web Performance", status: "Planned" },
  { number: 17, title: "Civic-Tech System Design: Coordinating Emergency Relief Logistics", category: "System Design", status: "Researching" },
  { number: 18, title: "When to Choose Spring Boot vs. Node.js for Enterprise APIs", category: "Backend Engineering", status: "Planned" },
  { number: 19, title: "Building Honest B2B Tech Brands Without Fabricated Vanity Metrics", category: "Digital Growth", status: "Planned" },
  { number: 20, title: "From University Tech Club to Software Agency: Engineering Culture at ALBRACHAR", category: "Company", status: "Planned" },
];
