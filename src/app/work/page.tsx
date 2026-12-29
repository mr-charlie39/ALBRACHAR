import type { Metadata } from "next";
import { getAllProjects, getAllHighlights } from "@/lib/catalog";
import { SectionShell } from "@/components/ui/section-shell";
import { PortfolioFilterGrid } from "@/components/portfolio/PortfolioFilterGrid";
import { TechAndReviewsStrip } from "@/components/shared/TechAndReviewsStrip";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies | ALBRACHAR",
  description:
    "Explore ALBRACHAR's prioritized software, AI, enterprise ERP, mobile, and experimental engineering projects.",
  alternates: { canonical: "/work" },
  openGraph: { url: "/work" },
};

export default async function WorkPage() {
  const [projects, highlights] = await Promise.all([
    getAllProjects(),
    getAllHighlights(),
  ]);

  return (
    <>
      <section className="border-b-2 border-[#0A194E] bg-[#0A24B5] bg-tech-grid-dark pt-[132px] pb-16 text-white sm:pt-[152px] sm:pb-20">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-14">
          <div className="max-w-3xl space-y-4">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#00D4C8]">
              PORTFOLIO &amp; R&amp;D
            </span>
            <h1 className="font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Selected Work. Real Engineering. New Possibilities.
            </h1>
            <p className="text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
              Every project is tagged by its exact stage—Live production
              deployments, Completed systems, Prototypes, Architectural concepts,
              and Experimental builds.
            </p>
          </div>
        </div>
      </section>

      <SectionShell variant="soft">
        <PortfolioFilterGrid projects={projects} />
      </SectionShell>

      <SectionShell variant="default">
        <TechAndReviewsStrip highlights={highlights} />
      </SectionShell>
    </>
  );
}
