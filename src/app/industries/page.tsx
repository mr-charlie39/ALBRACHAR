import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Rocket,
  ShoppingBag,
  HeartPulse,
  Factory,
  GraduationCap,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { getAllProjects, getAllHighlights } from "@/lib/catalog";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";
import { SharpIcon3D } from "@/components/ui/SharpIcon3D";
import { TechAndReviewsStrip } from "@/components/shared/TechAndReviewsStrip";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Industries We Serve | ALBRACHAR",
  description:
    "How ALBRACHAR engineers software, AI, and ERP systems for Startups, Retail, Healthcare, Manufacturing, Education, and Professional Services.",
  alternates: { canonical: "/industries" },
  openGraph: { url: "/industries" },
};

const sectors = [
  {
    name: "Startups & SaaS",
    icon: Rocket,
    tone: "royal" as const,
    challenge: "Slow MVP cycles, disconnected tools, and fragile prototypes.",
    role: "ALBRACHAR architects clean Next.js + PostgreSQL foundations, multiplayer workspaces, and AI integrations built to scale from day one.",
    projectSlug: "ghost-ai",
    projectName: "Ghost AI",
  },
  {
    name: "Retail, Tailoring & Wholesale",
    icon: ShoppingBag,
    tone: "amber" as const,
    challenge: "Paper registers, manual order tracking, and inventory mismatches.",
    role: "We deliver tailored desktop & web ERP systems with order tracking, administrative CRUD, and ledger clarity.",
    projectSlug: "alhak-clothing-erp",
    projectName: "ALHAK Clothing ERP",
  },
  {
    name: "Healthcare & Pharmacies",
    icon: HeartPulse,
    tone: "emerald" as const,
    challenge: "Fragmented patient records, doctor scheduling, and batch expiry risks.",
    role: "We build relational patient/doctor portals and batch-aware pharmacy stock workflows.",
    projectSlug: "hospital-management-system",
    projectName: "Hospital Management System",
  },
  {
    name: "Education & Student Hostels",
    icon: GraduationCap,
    tone: "cyan" as const,
    challenge: "Multi-branch hostel bed tracking, fees, and campus wayfinding.",
    role: "From multi-tenant Super Admin / Warden hostel ERPs to RAG study assistants and campus navigation.",
    projectSlug: "mubarak-hostels",
    projectName: "Mubarak Group of Hostels",
  },
  {
    name: "Manufacturing & Industrial",
    icon: Factory,
    tone: "navy" as const,
    challenge: "Siloed operations, manual reporting, and slow B2B workflows.",
    role: "We unify procurement, inventory, and B2B growth automation under secure RBAC platforms.",
    projectSlug: "leadhunt-ai",
    projectName: "LeadHunt AI",
  },
  {
    name: "Creators & Professional Services",
    icon: Briefcase,
    tone: "violet" as const,
    challenge: "Manual document research, SEO tag extraction, and repetitive triage.",
    role: "We build reactive SEO toolkits, RAG document assistants, and automated workflows.",
    projectSlug: "reelcraft",
    projectName: "Reelcraft",
  },
];

export default async function IndustriesPage() {
  const [projects, highlights] = await Promise.all([
    getAllProjects(),
    getAllHighlights(),
  ]);

  return (
    <>
      <section className="border-b-2 border-[#0A194E] bg-[#0B4646] bg-tech-grid-dark pt-[132px] pb-16 text-white sm:pt-[152px] sm:pb-20">
        <div className="mx-auto grid max-w-[1340px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
          <div className="space-y-4 lg:col-span-7">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#00D4C8]">
              INDUSTRIES WE SERVE
            </span>
            <h1 className="font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Technology Adapted to Your Sector.
            </h1>
            <p className="text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
              Every industry has distinct operational bottlenecks. We tailor our
              architecture, security, and UI/UX to fit how your teams actually
              work.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border-2 border-[#0A194E] bg-white shadow-[6px_6px_0px_#F5B700]">
              <Image
                src="/images/engineering-collaboration.jpg"
                alt="ALBRACHAR team engineering industry solutions"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <SectionShell variant="soft">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sectors.map((sec, idx) => (
            <Reveal key={sec.name} delay={idx * 0.05}>
              <div className="flex h-full flex-col justify-between rounded-2xl border-2 border-[#0A194E] bg-white p-6 shadow-[4px_4px_0px_#0A194E]">
                <div className="space-y-3.5">
                  <SharpIcon3D icon={sec.icon} tone={sec.tone} size="md" />
                  <h2 className="font-heading text-xl font-bold text-[#0A194E]">
                    {sec.name}
                  </h2>
                  <p className="text-xs text-[#475569]">
                    <span className="font-mono font-bold uppercase text-[#D97706]">
                      Challenge:{" "}
                    </span>
                    {sec.challenge}
                  </p>
                  <p className="text-sm leading-relaxed text-[#0A194E]">
                    {sec.role}
                  </p>
                </div>
                <div className="mt-5 border-t border-[var(--color-border)] pt-4">
                  <Link
                    href={`/work/${sec.projectSlug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A24B5] hover:underline"
                  >
                    <span>Example: {sec.projectName}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      <SectionShell variant="default">
        <TechAndReviewsStrip highlights={highlights} />
      </SectionShell>

      <SectionShell variant="soft" compact>
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border-2 border-[#0A194E] bg-[#0A24B5] p-8 text-white shadow-[6px_6px_0px_#0A194E] sm:p-12 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">
              Building for one of these industries?
            </h2>
            <p className="text-sm text-[#E2E8F0] sm:text-base">
              We have {projects.length}+ projects and prototypes ready to
              demonstrate our engineering approach.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-[#0A194E] bg-[#F5B700] px-6 py-3.5 text-sm font-bold text-[#0A194E] hover:bg-white"
          >
            <span>Discuss Your Sector</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </SectionShell>
    </>
  );
}
