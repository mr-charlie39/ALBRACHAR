"use client";

import {
  Code2,
  Cpu,
  Database,
  Cloud,
  Smartphone,
  Layers,
  Terminal,
  Box,
  GitBranch,
  Zap,
  Globe,
  Shield,
} from "lucide-react";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";
import { SharpIcon3D, type SharpIconTone } from "@/components/ui/SharpIcon3D";

const rowOne = [
  { name: "Next.js", category: "Frontend", icon: Globe, tone: "navy" as SharpIconTone },
  { name: "React", category: "UI Library", icon: Layers, tone: "cyan" as SharpIconTone },
  { name: "TypeScript", category: "Language", icon: Code2, tone: "royal" as SharpIconTone },
  { name: "Tailwind CSS", category: "Styling", icon: Zap, tone: "cyan" as SharpIconTone },
  { name: "Java & Spring Boot", category: "Backend", icon: Terminal, tone: "teal" as SharpIconTone },
  { name: "Node.js", category: "Runtime", icon: Cpu, tone: "emerald" as SharpIconTone },
  { name: "Flutter", category: "Mobile", icon: Smartphone, tone: "royal" as SharpIconTone },
  { name: "PostgreSQL", category: "Database", icon: Database, tone: "navy" as SharpIconTone },
];

const rowTwo = [
  { name: "Prisma ORM", category: "Data Layer", icon: Database, tone: "teal" as SharpIconTone },
  { name: "Google Gemini", category: "AI Models", icon: Cpu, tone: "amber" as SharpIconTone },
  { name: "RAG & pgvector", category: "Vector Search", icon: Zap, tone: "violet" as SharpIconTone },
  { name: "Vercel AI SDK", category: "Streaming AI", icon: Code2, tone: "navy" as SharpIconTone },
  { name: "Docker", category: "Containers", icon: Box, tone: "royal" as SharpIconTone },
  { name: "Microsoft Azure", category: "Cloud", icon: Cloud, tone: "cyan" as SharpIconTone },
  { name: "GitHub CI/CD", category: "Automation", icon: GitBranch, tone: "amber" as SharpIconTone },
  { name: "Zod & RBAC", category: "Security", icon: Shield, tone: "emerald" as SharpIconTone },
];

export function TechEcosystemSection() {
  return (
    <SectionShell variant="grid" className="overflow-hidden">
      <Reveal>
        <div className="mb-12 max-w-2xl space-y-3">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A24B5]">
            TECHNOLOGY ECOSYSTEM
          </span>
          <h2 className="font-heading text-3xl font-bold text-[#0A194E] sm:text-4xl">
            Production Stack in Continuous Motion
          </h2>
          <p className="text-base text-[#475569]">
            Type-safe, maintainable technologies across frontend, backend,
            mobile, AI, databases, and cloud DevOps (hover to pause).
          </p>
        </div>
      </Reveal>

      <div className="space-y-5">
        {/* Row 1: Leftward Marquee */}
        <div className="marquee-container overflow-hidden py-1">
          <div className="animate-marquee-left gap-4">
            {[...rowOne, ...rowOne].map((tech, idx) => (
              <div
                key={`${tech.name}-${idx}`}
                className="flex items-center gap-3.5 rounded-2xl border-2 border-[#0A194E] bg-white px-5 py-3.5 shadow-[4px_4px_0px_#0A194E]"
              >
                <SharpIcon3D icon={tech.icon} tone={tech.tone} size="sm" />
                <div>
                  <div className="font-heading text-sm font-bold text-[#0A194E]">
                    {tech.name}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#475569]">
                    {tech.category}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Rightward Marquee */}
        <div className="marquee-container overflow-hidden py-1">
          <div className="animate-marquee-right gap-4">
            {[...rowTwo, ...rowTwo].map((tech, idx) => (
              <div
                key={`${tech.name}-${idx}`}
                className="flex items-center gap-3.5 rounded-2xl border-2 border-[#0A194E] bg-white px-5 py-3.5 shadow-[4px_4px_0px_#0A24B5]"
              >
                <SharpIcon3D icon={tech.icon} tone={tech.tone} size="sm" />
                <div>
                  <div className="font-heading text-sm font-bold text-[#0A194E]">
                    {tech.name}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#475569]">
                    {tech.category}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
