"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { ProjectStatus } from "@prisma/client";
import { cn } from "@/lib/utils";

export interface PortfolioProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  shortDescription: string;
  technologies: string[];
  demoUrl: string | null;
}

const categories = [
  "All Projects",
  "Artificial Intelligence",
  "Web Applications",
  "Enterprise Solutions",
  "Mobile Applications",
  "Automation",
  "Productivity Tools",
  "Experimental Projects",
];

const statusBadgeStyles: Record<ProjectStatus, string> = {
  LIVE: "border-[#059669] bg-[#ECFDF5] text-[#059669]",
  COMPLETED: "border-[#059669] bg-[#ECFDF5] text-[#059669]",
  IN_DEVELOPMENT: "border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]",
  PROTOTYPE: "border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]",
  CONCEPT: "border-[#D97706] bg-[#FFFBEB] text-[#B45309]",
  EXPERIMENTAL: "border-[#D97706] bg-[#FFFBEB] text-[#B45309]",
};

export function PortfolioFilterGrid({
  projects,
}: {
  projects: PortfolioProjectItem[];
}) {
  const [selectedCategory, setSelectedCategory] = useState("All Projects");
  const prefersReduced = useReducedMotion();

  const filtered =
    selectedCategory === "All Projects"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-10">
      {/* Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "relative rounded-lg border px-3.5 py-2 font-mono text-xs transition-colors cursor-pointer",
                active
                  ? "border-[var(--color-primary-bright)] text-white"
                  : "border-[var(--color-border)] bg-[var(--color-bg-soft)] text-[var(--color-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)]"
              )}
            >
              {active && (
                <motion.span
                  layoutId={prefersReduced ? undefined : "portfolio-filter-pill"}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 -z-10 rounded-lg bg-[var(--color-primary)]"
                />
              )}
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <article
            key={project.slug}
            className="group flex h-full flex-col justify-between rounded-2xl border-2 border-[#101827] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[5px_5px_0px_#2563EB]"
          >
            <div className="space-y-4">
              {/* Branded Midnight Navy Technical Blueprint Cover */}
              <div className="flex h-36 flex-col justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] bg-tech-grid p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-muted)]">
                    {project.category}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                      statusBadgeStyles[project.status]
                    }`}
                  >
                    {project.status.replace("_", " ")}
                  </span>
                </div>
                <div className="font-heading text-xl font-bold text-[var(--color-text)]">
                  {project.title}
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                {project.shortDescription}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--color-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
              <Link
                href={`/work/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary-bright)] hover:underline"
              >
                <span>Explore Project</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live demo for ${project.title}`}
                  className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#059669] hover:underline"
                >
                  <span>Live</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
