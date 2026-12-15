import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck, Layers, Cpu, Target } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";
import { FounderProfileCard } from "@/components/about/FounderProfileCard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About ALBRACHAR.DEV | Leadership, Mission & Engineering",
  description:
    "Meet the founders of ALBRACHAR.DEV—Muhammad Ali Abid, Affan Tahir, and Muhammad Abdullah—headquartered in Gujrat, Punjab, Pakistan.",
};

const operatingPrinciples = [
  {
    icon: Layers,
    title: "Engineering Discipline",
    description:
      "We model data, security boundaries, and failure modes before writing UI polish.",
  },
  {
    icon: Target,
    title: "Radical Transparency",
    description:
      "Every project in our portfolio is labeled honestly—Live, Prototype, Concept, or Experimental.",
  },
  {
    icon: ShieldCheck,
    title: "Security-First Design",
    description:
      "Type-safe schemas, RBAC permissions, and clean secret management are baseline standards.",
  },
  {
    icon: Cpu,
    title: "Measurable Business Utility",
    description:
      "Technology only matters when it removes operational friction or creates real capability.",
  },
];

const techMatrix = [
  { group: "Languages", items: ["Java", "JavaScript", "TypeScript", "C++", "SQL"] },
  {
    group: "Backend",
    items: ["Spring Boot", "Spring Security", "Spring WebFlux", "Node.js", "Express.js"],
  },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  {
    group: "Databases",
    items: ["PostgreSQL", "MySQL", "SQLite", "Supabase", "Prisma", "pgvector"],
  },
  { group: "AI", items: ["Generative AI", "RAG", "Google Gemini", "Vercel AI SDK"] },
  { group: "Cloud", items: ["Azure", "Docker", "Vercel", "Railway", "CI/CD"] },
];

export default async function AboutPage() {
  const members = await prisma.teamMember
    .findMany({ orderBy: { sortOrder: "asc" } })
    .catch(() => []);

  return (
    <>
      {/* 1. About Hero */}
      <section className="bg-[var(--color-bg)] bg-tech-grid pt-[132px] pb-20 sm:pt-[152px] sm:pb-24">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-14">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-3.5 py-1.5 font-mono text-xs text-[var(--color-accent)]">
              <MapPin className="h-3.5 w-3.5" />
              <span>GUJRAT, PUNJAB, PAKISTAN</span>
            </div>
            <h1 className="font-heading text-4xl font-bold leading-tight text-[var(--color-text)] sm:text-5xl lg:text-6xl">
              Bridging Traditional Operations and Modern Software Engineering.
            </h1>
            <p className="text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
              ALBRACHAR.DEV is a software engineering, AI systems, and digital
              solutions company founded to help ambitious organizations replace
              fragmented workflows with reliable, custom-engineered software.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Company Story & Mission */}
      <SectionShell variant="navy">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="space-y-4 lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
              OUR STORY &amp; MISSION
            </span>
            <h2 className="font-heading text-3xl font-bold text-[var(--color-text)]">
              Building Technology. Empowering Businesses.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-4 text-base leading-relaxed text-[var(--color-muted)] lg:col-span-7">
            <p>
              Founded by <strong className="text-[var(--color-text)]">Muhammad Ali Abid</strong>,{" "}
              <strong className="text-[var(--color-text)]">Affan Tahir</strong>, and{" "}
              <strong className="text-[var(--color-text)]">Muhammad Abdullah</strong> in
              Gujrat, Punjab, Pakistan, ALBRACHAR.DEV grew out of a shared
              observation: many businesses are forced to choose between brittle
              spreadsheets or rigid off-the-shelf software that never quite fits
              how they actually work.
            </p>
            <p>
              We combine full-stack software engineering, practical AI/RAG
              systems, and industrial ERP experience to build software that is
              clear, maintainable, and grounded in real operational utility.
            </p>
          </Reveal>
        </div>
      </SectionShell>

      {/* 3. Vision & Operating Principles */}
      <SectionShell variant="default">
        <Reveal className="mb-10 max-w-2xl space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
            OPERATING PRINCIPLES
          </span>
          <h2 className="font-heading text-3xl font-bold text-[var(--color-text)]">
            How We Think About Engineering
          </h2>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {operatingPrinciples.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-primary-bright)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-[var(--color-text)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </SectionShell>

      {/* 4. Leadership & Founders Deep-Dive */}
      <SectionShell variant="navy">
        <Reveal className="mb-12 max-w-2xl space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
            LEADERSHIP TEAM
          </span>
          <h2 className="font-heading text-3xl font-bold text-[var(--color-text)]">
            Founders &amp; Core Leadership
          </h2>
          <p className="text-base text-[var(--color-muted)]">
            Every engagement is guided directly by our founding team.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {members.map((member, idx) => (
            <Reveal key={member.slug} delay={idx * 0.08}>
              <FounderProfileCard member={member} />
            </Reveal>
          ))}
        </div>

        {/* 5. CEO Engineering & Academic Spotlight */}
        <Reveal delay={0.15} className="mt-10">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]/80 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
                  FOUNDER ACADEMIC &amp; INDUSTRY SPOTLIGHT
                </span>
                <h3 className="font-heading text-xl font-bold text-[var(--color-text)] sm:text-2xl">
                  Muhammad Ali Abid — Verified Academic &amp; Technical Record
                </h3>
                <p className="text-sm text-[var(--color-muted)]">
                  University of Gujrat (BSSE 2029), Head of Tech Club,
                  Information Secretary of the SE Society, 100% Merit
                  Scholarship &amp; CM Laptop Scheme awardee, with industry
                  exposure across Zyphora Sattar Tech Solutions, VisionBird,
                  CodeAlpha, Arch Technologies, and Apexcify.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5 text-center">
                  <div className="font-heading text-lg font-bold text-[var(--color-primary-bright)]">
                    4.00 / 4.00
                  </div>
                  <div className="font-mono text-[10px] uppercase text-[var(--color-muted)]">
                    CGPA
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5 text-center">
                  <div className="font-heading text-lg font-bold text-[var(--color-text)]">
                    91.38%
                  </div>
                  <div className="font-mono text-[10px] uppercase text-[var(--color-muted)]">
                    Aggregate
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5 text-center">
                  <div className="font-heading text-lg font-bold text-[var(--color-accent)]">
                    1st
                  </div>
                  <div className="font-mono text-[10px] uppercase text-[var(--color-muted)]">
                    Batch Position
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5 text-center">
                  <div className="font-heading text-lg font-bold text-[var(--color-success)]">
                    16 / 16
                  </div>
                  <div className="font-mono text-[10px] uppercase text-[var(--color-muted)]">
                    Grade-A Courses
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </SectionShell>

      {/* 5. Technical Competencies Matrix */}
      <SectionShell variant="default">
        <Reveal className="mb-10 max-w-2xl space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
            TECHNICAL COMPETENCIES
          </span>
          <h2 className="font-heading text-3xl font-bold text-[var(--color-text)]">
            Verified Engineering Stack
          </h2>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {techMatrix.map((row, idx) => (
            <Reveal key={row.group} delay={idx * 0.05}>
              <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6">
                <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--color-primary-bright)]">
                  {row.group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {row.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 font-mono text-xs text-[var(--color-text)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      {/* 6. Conversion CTA */}
      <SectionShell variant="navy" compact>
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <h2 className="font-heading text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
              Ready to build with ALBRACHAR.DEV?
            </h2>
            <p className="text-sm text-[var(--color-muted)] sm:text-base">
              Share your project goals and let&apos;s plan a practical path forward.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-bright)]"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </SectionShell>
    </>
  );
}
