import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Bot, Database, Globe, Layers, CheckCircle2 } from "lucide-react";
import { getAllProjects, getAllHighlights } from "@/lib/catalog";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";
import { SharpIcon3D } from "@/components/ui/SharpIcon3D";
import { TechAndReviewsStrip } from "@/components/shared/TechAndReviewsStrip";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Solutions | ALBRACHAR",
  description:
    "Explore ALBRACHAR's engineered solutions across Custom SaaS, RAG & AI Agents, Enterprise ERP, and Workflow Automation.",
  alternates: { canonical: "/solutions" },
  openGraph: { url: "/solutions" },
};

const solutionBlocks = [
  {
    id: "saas-web",
    title: "Custom SaaS & Web Platforms",
    eyebrow: "WEB & PRODUCT ENGINEERING",
    description:
      "Multi-tenant SaaS products, collaborative workspaces, and interactive web applications engineered with Next.js, React, TypeScript, and PostgreSQL.",
    bullets: [
      "Multi-role RBAC authentication (Clerk / Supabase Auth)",
      "Real-time collaboration & visual graph editors",
      "SEO-optimized SSR & App Router performance",
    ],
    icon: Globe,
    tone: "royal" as const,
    href: "/services/website-and-web-application-development",
    image: "/images/service-ai-engineering.jpg",
  },
  {
    id: "ai-rag",
    title: "RAG & AI Agent Systems",
    eyebrow: "ARTIFICIAL INTELLIGENCE",
    description:
      "Citation-backed Retrieval-Augmented Generation (RAG) assistants, document intelligence pipelines, and durable AI workflows using Google Gemini and pgvector.",
    bullets: [
      "Document chunking, embeddings & pgvector retrieval",
      "Schema-enforced outputs with Zod validation",
      "Durable background jobs via Trigger.dev",
    ],
    icon: Bot,
    tone: "amber" as const,
    href: "/services/ai-solutions-and-ai-agent-development",
    image: "/images/engineering-collaboration.jpg",
  },
  {
    id: "enterprise-erp",
    title: "Custom ERP, Hostel & Inventory Systems",
    eyebrow: "ENTERPRISE SYSTEMS",
    description:
      "Multi-branch administration, room/bed reservations, tailoring & pharmacy inventory, and relational ledger reporting built around your exact operations.",
    bullets: [
      "Branch-scoped permissions & Super Admin dashboards",
      "Bulk CSV data imports & automated PDF reports",
      "ACID-compliant MySQL / PostgreSQL ledgers",
    ],
    icon: Database,
    tone: "teal" as const,
    href: "/services/erp-and-crm-development",
    image: "/images/service-enterprise-cloud.jpg",
  },
  {
    id: "automation",
    title: "Workflow & B2B Sales Automation",
    eyebrow: "OPERATIONAL EFFICIENCY",
    description:
      "Replace manual spreadsheets and copy-paste workflows with automated lead enrichment, CRM routing, and reactive API pipelines.",
    bullets: [
      "Reactive Spring WebFlux & Node.js integrations",
      "Automated prospect qualification & CRM sync",
      "Containerized Docker & CI/CD cloud delivery",
    ],
    icon: Layers,
    tone: "violet" as const,
    href: "/services/business-process-automation",
    image: "/images/service-enterprise-cloud.jpg",
  },
];

export default async function SolutionsPage() {
  const [projects, highlights] = await Promise.all([
    getAllProjects(),
    getAllHighlights(),
  ]);

  const showcaseProjects = projects.slice(0, 3);

  return (
    <>
      <section className="border-b-2 border-[#0A194E] bg-[#0A24B5] bg-tech-grid-dark pt-[132px] pb-16 text-white sm:pt-[152px] sm:pb-20">
        <div className="mx-auto grid max-w-[1340px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
          <div className="space-y-4 lg:col-span-7">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#00D4C8]">
              SOLUTIONS ARCHITECTURE
            </span>
            <h1 className="font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Practical Software Solutions Built for Real Operations.
            </h1>
            <p className="text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
              Every solution combines clean relational data modeling, modern
              UI/UX, and reliable cloud deployment—proven across our live and
              enterprise projects.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border-2 border-[#0A194E] bg-white shadow-[6px_6px_0px_#00D4C8]">
              <Image
                src="/images/service-enterprise-cloud.jpg"
                alt="ALBRACHAR enterprise solutions"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <SectionShell variant="soft">
        <div className="space-y-8">
          {solutionBlocks.map((sol) => (
            <Reveal key={sol.id}>
              <div
                id={sol.id}
                className="scroll-mt-24 grid items-center gap-8 rounded-2xl border-2 border-[#0A194E] bg-white p-6 shadow-[5px_5px_0px_#0A194E] sm:p-8 lg:grid-cols-12"
              >
                <div className="space-y-4 lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <SharpIcon3D icon={sol.icon} tone={sol.tone} size="md" />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A24B5]">
                      {sol.eyebrow}
                    </span>
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-[#0A194E] sm:text-3xl">
                    {sol.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
                    {sol.description}
                  </p>
                  <ul className="space-y-2 pt-1">
                    {sol.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm font-medium text-[#0A194E]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <Link
                      href={sol.href}
                      className="inline-flex items-center gap-2 rounded-lg border-2 border-[#0A194E] bg-[#0A24B5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0A194E]"
                    >
                      <span>Explore Capability</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl border-2 border-[#0A194E]">
                    <Image
                      src={sol.image}
                      alt={sol.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      <SectionShell variant="default">
        <TechAndReviewsStrip highlights={highlights} />
      </SectionShell>

      <SectionShell variant="soft">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-heading text-2xl font-bold text-[#0A194E] sm:text-3xl">
            Projects Demonstrating These Solutions
          </h2>
          <Link href="/work" className="text-sm font-bold text-[#0A24B5] hover:underline">
            View All Projects →
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {showcaseProjects.map((proj) => (
            <Link
              key={proj.slug}
              href={`/work/${proj.slug}`}
              className="group rounded-2xl border-2 border-[#0A194E] bg-white p-5 shadow-[4px_4px_0px_#0A194E]"
            >
              <span className="font-mono text-[10px] font-bold uppercase text-[#0A24B5]">
                {proj.category} · {proj.status}
              </span>
              <h3 className="mt-2 font-heading text-lg font-bold text-[#0A194E] group-hover:text-[#0A24B5]">
                {proj.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-xs text-[#475569]">
                {proj.shortDescription}
              </p>
            </Link>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
