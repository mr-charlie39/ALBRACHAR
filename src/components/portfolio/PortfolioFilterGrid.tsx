"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { ProjectStatus } from "@prisma/client";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export interface PortfolioProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  shortDescription: string;
  technologies: string[];
  coverImage: string;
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
  IN_DEVELOPMENT: "border-[#0A24B5] bg-[#EBF6FF] text-[#0A24B5]",
  PROTOTYPE: "border-[#0A24B5] bg-[#EBF6FF] text-[#0A24B5]",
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
                "relative rounded-full border-2 px-4 py-2 font-mono text-xs font-bold transition-colors cursor-pointer",
                active
                  ? "border-[#0A194E] text-white"
                  : "border-[#0A194E]/20 bg-white text-[#475569] hover:border-[#0A194E] hover:text-[#0A194E]"
              )}
            >
              {active && (
                <motion.span
                  layoutId={prefersReduced ? undefined : "portfolio-filter-pill"}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 -z-10 rounded-full bg-[#0A24B5]"
                />
              )}
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <article
            key={project.slug}
            className="group flex h-full flex-col justify-between rounded-2xl border-2 border-[#0A194E] bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[5px_5px_0px_#0A24B5]"
          >
            <div className="space-y-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border-2 border-[#0A194E] bg-[#EBF6FF]">
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span
                  className={`absolute top-3 right-3 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                    statusBadgeStyles[project.status]
                  }`}
                >
                  {project.status.replace("_", " ")}
                </span>
              </div>

              <div className="space-y-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0A24B5]">
                  {project.category}
                </span>
                <h2 className="font-heading text-xl font-bold text-[#0A194E] group-hover:text-[#0A24B5]">
                  {project.title}
                </h2>
                <p className="line-clamp-3 text-sm leading-relaxed text-[#475569]">
                  {project.shortDescription}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--color-border-strong)] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] font-medium text-[#0A194E]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
              <Link
                href={`/work/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0A24B5] hover:underline"
              >
                <span>View Case Study</span>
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
