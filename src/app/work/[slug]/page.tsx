import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, CheckCircle2 } from "lucide-react";
import { ProjectStatus } from "@prisma/client";
import {
  getProjectBySlug,
  getAllProjects,
  getAllHighlights,
} from "@/lib/catalog";
import { SectionShell } from "@/components/ui/section-shell";
import { ProjectGallery } from "@/components/portfolio/ProjectGallery";
import { TechAndReviewsStrip } from "@/components/shared/TechAndReviewsStrip";

export const dynamic = "force-dynamic";

const statusBadgeStyles: Record<ProjectStatus, string> = {
  LIVE: "border-[#059669] bg-[#ECFDF5] text-[#059669]",
  COMPLETED: "border-[#059669] bg-[#ECFDF5] text-[#059669]",
  IN_DEVELOPMENT: "border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]",
  PROTOTYPE: "border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]",
  CONCEPT: "border-[#D97706] bg-[#FFFBEB] text-[#B45309]",
  EXPERIMENTAL: "border-[#D97706] bg-[#FFFBEB] text-[#B45309]",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found | ALBRACHAR" };
  }

  return {
    title: project.seoTitle,
    description: project.seoDescription,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      url: `/work/${slug}`,
      title: project.seoTitle,
      description: project.seoDescription,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, allProjects, highlights] = await Promise.all([
    getProjectBySlug(slug),
    getAllProjects(),
    getAllHighlights(),
  ]);

  if (!project) {
    notFound();
  }

  const relatedProjects = allProjects
    .filter((p) => project.relatedSlugs.includes(p.slug))
    .slice(0, 3);

  const isLive =
    project.status === ProjectStatus.LIVE ||
    project.status === ProjectStatus.COMPLETED;

  return (
    <>
      {/* 01 · Hero Section */}
      <section className="border-b-2 border-[#0A194E] bg-[#0A24B5] bg-tech-grid-dark pt-[132px] pb-16 text-white sm:pt-[152px] sm:pb-20">
        <div className="mx-auto grid max-w-[1340px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
          <div className="space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/work"
                className="font-mono text-xs text-[#CBD5E1] hover:text-white"
              >
                Work
              </Link>
              <span className="font-mono text-xs text-[#CBD5E1]">/</span>
              <span className="font-mono text-xs uppercase tracking-wider text-[#00D4C8]">
                {project.category}
              </span>
              <span
                className={`rounded-full border px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider ${
                  statusBadgeStyles[project.status]
                }`}
              >
                {project.status.replace("_", " ")}
              </span>
            </div>

            <h1 className="font-heading text-4xl font-bold leading-tight sm:text-5xl">
              {project.title}
            </h1>

            <p className="text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
              {project.shortDescription}
            </p>

            {project.demoUrl && (
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#0A194E] bg-[#F5B700] px-6 py-3 text-sm font-bold text-[#0A194E] shadow-[4px_4px_0px_#0A194E] hover:bg-white"
                >
                  <span>Open Live Deployment</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border-2 border-[#0A194E] bg-white shadow-[6px_6px_0px_#00D4C8]">
              <Image
                src={project.coverImage}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 02 & 03 · Challenge & Solution */}
      <SectionShell variant="soft">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A24B5]">
              PROJECT OVERVIEW
            </span>
            <p className="max-w-4xl text-base leading-relaxed text-[#0A194E] sm:text-lg">
              {project.fullDescription}
            </p>
          </div>

          <div className="rounded-2xl border-2 border-[#0A194E] bg-white p-6 shadow-[4px_4px_0px_#0A194E] sm:p-8 lg:col-span-6">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#D97706]">
              02 · THE CHALLENGE
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
              {project.problem}
            </p>
          </div>

          <div className="rounded-2xl border-2 border-[#0A194E] bg-[#0B4646] p-6 text-white shadow-[4px_4px_0px_#0A24B5] sm:p-8 lg:col-span-6">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#00D4C8]">
              03 · OUR SOLUTION
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#E2E8F0] sm:text-base">
              {project.solution}
            </p>
          </div>
        </div>
      </SectionShell>

      {/* 04, 05 & 06 · Key Features & Architecture */}
      <SectionShell variant="default">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <h2 className="font-heading text-2xl font-bold text-[#0A194E]">
              04 · Key Features &amp; Capabilities
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {project.features.map((feat) => (
                <div
                  key={feat}
                  className="flex items-start gap-2.5 rounded-xl border-2 border-[#0A194E]/15 bg-[#F8FAFC] p-4 text-sm font-medium text-[#0A194E]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <h2 className="font-heading text-2xl font-bold text-[#0A194E]">
              {isLive ? "05 · Verified Technology Stack" : "05 · Proposed / Target Stack"}
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border-2 border-[#0A194E] bg-white px-3 py-1.5 font-mono text-xs font-bold text-[#0A194E]"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="rounded-xl border-2 border-[#0A194E] bg-[#EBF6FF] p-5">
              <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0A24B5]">
                ARCHITECTURE &amp; ENGINEERING NOTES
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#0A194E]">
                {project.developmentApproach}
              </p>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* 07 · Horizontal Tech & Reviews Strip */}
      <SectionShell variant="soft">
        <TechAndReviewsStrip
          technologies={project.technologies}
          highlights={highlights}
        />
      </SectionShell>

      {/* 08 · Project Gallery */}
      {project.gallery.length > 0 && (
        <SectionShell variant="default">
          <ProjectGallery title={project.title} images={project.gallery} />
        </SectionShell>
      )}

      {/* 09 · Related Projects */}
      {relatedProjects.length > 0 && (
        <SectionShell variant="soft">
          <h2 className="mb-8 font-heading text-2xl font-bold text-[#0A194E]">
            Related Case Studies
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.slug}
                href={`/work/${rel.slug}`}
                className="group rounded-2xl border-2 border-[#0A194E] bg-white p-6 shadow-[4px_4px_0px_#0A194E] transition-transform hover:-translate-y-1"
              >
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0A24B5]">
                  {rel.category} · {rel.status}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#0A194E] group-hover:text-[#0A24B5]">
                  {rel.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-[#475569]">
                  {rel.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </SectionShell>
      )}

      {/* 10 · Conversion CTA */}
      <SectionShell variant="default" compact>
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border-2 border-[#0A194E] bg-[#0A194E] p-8 text-white shadow-[6px_6px_0px_#00D4C8] sm:p-12 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">
              Interested in building something similar?
            </h2>
            <p className="text-sm text-[#CBD5E1] sm:text-base">
              Let&apos;s discuss your project architecture and delivery scope.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-[#0A194E] bg-[#F5B700] px-6 py-3.5 text-sm font-bold text-[#0A194E] hover:bg-white"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </SectionShell>
    </>
  );
}
