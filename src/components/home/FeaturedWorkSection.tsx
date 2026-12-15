import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { ProjectStatus } from "@prisma/client";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";

export interface FeaturedProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  shortDescription: string;
  technologies: string[];
  demoUrl: string | null;
}

const statusBadgeStyles: Record<ProjectStatus, string> = {
  LIVE: "border-[#059669] bg-[#ECFDF5] text-[#059669]",
  COMPLETED: "border-[#059669] bg-[#ECFDF5] text-[#059669]",
  IN_DEVELOPMENT: "border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]",
  PROTOTYPE: "border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]",
  CONCEPT: "border-[#D97706] bg-[#FFFBEB] text-[#B45309]",
  EXPERIMENTAL: "border-[#D97706] bg-[#FFFBEB] text-[#B45309]",
};

export function FeaturedWorkSection({
  projects,
}: {
  projects: FeaturedProjectItem[];
}) {
  const leadProject = projects.find((p) => p.slug === "ghost-ai") ?? projects[0];
  const secondaryProjects = projects
    .filter((p) => p.slug !== leadProject?.slug)
    .slice(0, 3);

  return (
    <SectionShell id="work" variant="soft">
      <Reveal>
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#2563EB]">
              SELECTED WORK &amp; CONCEPTS
            </span>
            <h2 className="font-heading text-3xl font-bold text-[#101827] sm:text-4xl">
              Real Engineering. Transparent Stages.
            </h2>
            <p className="text-base text-[#475569]">
              Explore live platforms in production alongside internal AI,
              enterprise ERP, and civic-tech concepts—each clearly labeled by
              its current stage.
            </p>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline"
          >
            <span>View All 11 Projects</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>

      {/* Lead Featured Project (Ghost AI) */}
      {leadProject && (
        <Reveal className="mb-6">
          <div className="grid gap-8 rounded-2xl border-2 border-[#101827] bg-white p-6 shadow-[6px_6px_0px_#101827] sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${
                    statusBadgeStyles[leadProject.status]
                  }`}
                >
                  {leadProject.status.replace("_", " ")}
                </span>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  {leadProject.category}
                </span>
              </div>

              <h3 className="font-heading text-2xl font-bold text-[#101827] sm:text-3xl">
                {leadProject.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
                {leadProject.shortDescription}
              </p>

              <div className="flex flex-wrap gap-2">
                {leadProject.technologies.slice(0, 7).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--color-border-strong)] bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs font-medium text-[#101827]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={`/work/${leadProject.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-[#101827] bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-[3px_3px_0px_#101827] transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {leadProject.demoUrl && (
                  <a
                    href={leadProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border-2 border-[#101827] bg-white px-5 py-2.5 text-sm font-semibold text-[#101827] transition-colors hover:bg-[#F8FAFC]"
                  >
                    <span>Live Preview</span>
                    <ExternalLink className="h-4 w-4 text-[#2563EB]" />
                  </a>
                )}
              </div>
            </div>

            {/* Solid Midnight Navy Technical Blueprint Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border-2 border-[#101827] bg-[#101827] bg-tech-grid-dark p-6 text-white">
                <div className="mb-4 flex items-center justify-between font-mono text-[11px] text-[#CBD5E1]">
                  <span>SYSTEM SNAPSHOT</span>
                  <span className="font-bold text-[#10B981]">● DEPLOYED</span>
                </div>
                <div className="space-y-3">
                  <div className="rounded-lg border border-white/15 bg-[#1E293B] p-3.5">
                    <div className="font-mono text-[11px] font-bold text-[#60A5FA]">
                      CANVAS ENGINE
                    </div>
                    <div className="mt-1 text-sm font-medium text-white">
                      React Flow + Liveblocks Multiplayer
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/15 bg-[#1E293B] p-3.5">
                    <div className="font-mono text-[11px] font-bold text-[#F59E0B]">
                      AI &amp; JOBS
                    </div>
                    <div className="mt-1 text-sm font-medium text-white">
                      Google Gemini + Trigger.dev + Vercel AI SDK
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/15 bg-[#1E293B] p-3.5">
                    <div className="font-mono text-[11px] font-bold text-[#CBD5E1]">
                      DATA &amp; AUTH
                    </div>
                    <div className="mt-1 text-sm font-medium text-white">
                      PostgreSQL + Prisma ORM + Clerk
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      )}

      {/* Secondary 3 Featured Projects */}
      <div className="grid gap-6 md:grid-cols-3">
        {secondaryProjects.map((project, idx) => (
          <Reveal key={project.slug} delay={idx * 0.08}>
            <Link
              href={`/work/${project.slug}`}
              className="group flex h-full flex-col justify-between rounded-2xl border-2 border-[var(--color-border)] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#101827] hover:shadow-[4px_4px_0px_#2563EB]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                    {project.category}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                      statusBadgeStyles[project.status]
                    }`}
                  >
                    {project.status.replace("_", " ")}
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-[#101827] group-hover:text-[#2563EB]">
                  {project.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#475569]">
                  {project.shortDescription}
                </p>
              </div>

              <div className="mt-6 space-y-4 border-t border-[var(--color-border)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--color-border)] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] font-medium text-[#101827]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#2563EB]">
                  <span>Explore Project</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
