"use client";

import Link from "next/link";
import { ArrowRight, Code2, Cpu, Database, Cloud, Sparkles, Shield } from "lucide-react";
import { SharpIcon3D, type SharpIconTone } from "@/components/ui/SharpIcon3D";
import type { CatalogHighlight } from "@/data/fallback-catalog";

const defaultTechItems = [
  { name: "Next.js 16", icon: Code2, tone: "navy" as SharpIconTone },
  { name: "React 19", icon: Cpu, tone: "cyan" as SharpIconTone },
  { name: "TypeScript", icon: Code2, tone: "royal" as SharpIconTone },
  { name: "Java & Spring Boot", icon: Shield, tone: "teal" as SharpIconTone },
  { name: "PostgreSQL & pgvector", icon: Database, tone: "navy" as SharpIconTone },
  { name: "Google Gemini & RAG", icon: Sparkles, tone: "amber" as SharpIconTone },
  { name: "Docker & Azure", icon: Cloud, tone: "violet" as SharpIconTone },
];

export function TechAndReviewsStrip({
  technologies,
  highlights,
}: {
  technologies?: string[];
  highlights: CatalogHighlight[];
}) {
  const techList =
    technologies && technologies.length > 0
      ? technologies.map((t, i) => ({
          name: t,
          icon: defaultTechItems[i % defaultTechItems.length].icon,
          tone: defaultTechItems[i % defaultTechItems.length].tone,
        }))
      : defaultTechItems;

  return (
    <div className="space-y-12 overflow-hidden">
      {/* Horizontal Tech Stack Marquee */}
      <div className="space-y-4">
        <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A24B5]">
          TECHNOLOGIES IN MOTION
        </div>
        <div className="marquee-container overflow-hidden py-1">
          <div className="animate-marquee-left gap-4">
            {[...techList, ...techList].map((tech, idx) => (
              <div
                key={`${tech.name}-${idx}`}
                className="flex items-center gap-3 rounded-xl border-2 border-[#0A194E] bg-white px-4 py-2.5 shadow-[3px_3px_0px_#0A194E]"
              >
                <SharpIcon3D icon={tech.icon} tone={tech.tone} size="sm" />
                <span className="font-mono text-xs font-bold text-[#0A194E]">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Horizontal Engineering Reviews & Highlights Marquee */}
      {highlights.length > 0 && (
        <div className="space-y-4">
          <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A24B5]">
            ENGINEERING REVIEWS &amp; DELIVERY PERSPECTIVES
          </div>
          <div className="marquee-container overflow-hidden py-1">
            <div className="animate-marquee-right gap-5">
              {[...highlights, ...highlights].map((hl, idx) => (
                <div
                  key={`${hl.id}-${idx}`}
                  className="flex w-[320px] shrink-0 flex-col justify-between rounded-2xl border-2 border-[#0A194E] bg-[#EBF6FF] p-5 shadow-[4px_4px_0px_#0A24B5] sm:w-[360px]"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#0A24B5]">
                        {hl.projectName}
                      </span>
                      <span className="rounded-full border border-[#0A194E] bg-[#F5B700] px-2 py-0.5 font-mono text-[10px] font-bold text-[#0A194E]">
                        {hl.tag}
                      </span>
                    </div>
                    <h4 className="font-heading text-base font-bold text-[#0A194E]">
                      {hl.focusArea}
                    </h4>
                    <p className="text-xs leading-relaxed text-[#475569]">
                      {hl.summary}
                    </p>
                  </div>
                  <Link
                    href={`/work/${hl.projectSlug}`}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0A24B5] hover:underline"
                  >
                    <span>Inspect Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
