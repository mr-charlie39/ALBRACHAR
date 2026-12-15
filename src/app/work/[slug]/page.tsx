import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, CheckCircle2 } from "lucide-react";
import { ProjectStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { SectionShell } from "@/components/ui/section-shell";
import { ProjectGallery } from "@/components/portfolio/ProjectGallery";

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
  const project = await prisma.project
    .findUnique({ where: { slug } })
    .catch(() => null);

  if (!project) {
    return { title: "Project Not Found | ALBRACHAR.DEV" };
  }

  return {
    title: project.seoTitle,
    description: project.seoDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await prisma.project
    .findUnique({ where: { slug } })
    .catch(() => null);

  if (!project) {
    notFound();
  }

  const relatedProjects =
    project.relatedSlugs.length > 0
      ? await prisma.project
          .findMany({
            where: { slug: { in: project.relatedSlugs } },
            take: 3,
          })
          .catch(() => [])
      : [];

  const isLive =
    project.status === ProjectStatus.LIVE ||
    project.status === ProjectStatus.COMPLETED;

  return (
    <>
      {/* 1. Hero */}
      <section className="bg-[var(--color-bg)] bg-tech-grid pt-[132px] pb-16 sm:pt-[152px] sm:pb-20">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-14">
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/work"
                className="font-mono text-xs text-[var(--color-muted)] hover:text-[var(--color-text)]"
              >
                Work
              </Link>
              <span className="font-mono text-xs text-[var(--color-muted)]">/</span>
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-muted)]">
                {project.category}
              </span>
              <span
                className={`rounded-full border px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${
                  statusBadgeStyles[project.status]
                }`}
              >
                {project.status.replace("_", " ")}
              </span>
            </div>

            <h1 className="font-heading text-4xl font-bold leading-tight text-[var(--color-text)] sm:text-5xl">
              {project.title}
            </h1>

            <p className="text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
              {project.shortDescription}
            </p>

            {project.demoUrl && (
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-bright)]"
                >
                  <span>Open Live Deployment</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2, 3, 4. Overview, Challenge, Approach */}
      <SectionShell variant="navy">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-12">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
              PROJECT OVERVIEW
            </span>
            <p className="max-w-4xl text-base leading-relaxed text-[var(--color-text)] sm:text-lg">
              {project.fullDescription}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 lg:col-span-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
              THE CHALLENGE
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
              {project.problem}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 lg:col-span-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--color-primary-bright)]">
              OUR SOLUTION &amp; APPROACH
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
              {project.solution}
            </p>
          </div>
        </div>
      </SectionShell>

      {/* 5 & 6. Key Capabilities & Technology Stack */}
      <SectionShell variant="default">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <h2 className="font-heading text-2xl font-bold text-[var(--color-text)]">
              Key Capabilities
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {project.features.map((feat) => (
                <div
                  key={feat}
                  className="flex items-start gap-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-4 text-sm text-[var(--color-text)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-success)]" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <h2 className="font-heading text-2xl font-bold text-[var(--color-text)]">
              {isLive ? "Verified Technology Stack" : "Proposed / Target Stack"}
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 font-mono text-xs text-[var(--color-text)]"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-accent)]">
                ENGINEERING NOTES
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                {project.developmentApproach}
              </p>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* 7. Product Gallery */}
      {project.gallery.length > 0 && (
        <SectionShell variant="navy">
          <ProjectGallery title={project.title} images={project.gallery} />
        </SectionShell>
      )}

      {/* 10. Related Projects */}
      {relatedProjects.length > 0 && (
        <SectionShell variant="default">
          <h2 className="mb-8 font-heading text-2xl font-bold text-[var(--color-text)]">
            Related Projects
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.slug}
                href={`/work/${rel.slug}`}
                className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6 transition-colors hover:border-[var(--color-primary-bright)]"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-muted)]">
                  {rel.category} · {rel.status}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary-bright)]">
                  {rel.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-[var(--color-muted)]">
                  {rel.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </SectionShell>
      )}

      {/* 11. Conversion CTA */}
      <SectionShell variant="navy" compact>
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <h2 className="font-heading text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
              Interested in building something similar?
            </h2>
            <p className="text-sm text-[var(--color-muted)] sm:text-base">
              Let&apos;s discuss your project architecture and delivery scope.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--color-primary)] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-bright)]"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </SectionShell>
    </>
  );
}
