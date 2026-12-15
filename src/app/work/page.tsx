import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { SectionShell } from "@/components/ui/section-shell";
import { PortfolioFilterGrid } from "@/components/portfolio/PortfolioFilterGrid";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies | ALBRACHAR.DEV",
  description:
    "Explore ALBRACHAR.DEV's 11 projects across AI, web applications, enterprise ERP, mobile prototypes, and experimental R&D.",
};

export default async function WorkPage() {
  const projects = await prisma.project
    .findMany({ orderBy: { sortOrder: "asc" } })
    .catch(() => []);

  return (
    <>
      <section className="bg-[var(--color-bg)] bg-tech-grid pt-[132px] pb-16 sm:pt-[152px] sm:pb-20">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-14">
          <div className="max-w-3xl space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
              PORTFOLIO &amp; R&amp;D
            </span>
            <h1 className="font-heading text-4xl font-bold leading-tight text-[var(--color-text)] sm:text-5xl lg:text-6xl">
              Selected Work. Real Engineering. New Possibilities.
            </h1>
            <p className="text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
              Every entry is tagged by its exact current stage—Live production
              deployments, Mobile prototypes, Architectural concepts, and
              Experimental R&amp;D.
            </p>
          </div>
        </div>
      </section>

      <SectionShell variant="navy">
        <PortfolioFilterGrid projects={projects} />
      </SectionShell>
    </>
  );
}
