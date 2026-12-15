"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Globe, Bot, Cloud, ShieldCheck, BarChart3 } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SharpIcon3D } from "@/components/ui/SharpIcon3D";
import { cn } from "@/lib/utils";

const cards = [
  {
    id: "software",
    tag: "01 · SOFTWARE",
    label: "Enterprise intelligence on core systems",
    icon: Globe,
    tone: "cyan" as const,
    cardBg: "bg-[#0B4646]",
    summary:
      "Next.js App Router, React, TypeScript & Spring Boot platforms engineered for speed, security, and multi-tenant scale.",
    tags: ["Next.js", "TypeScript", "Spring Boot", "PostgreSQL"],
    metricLeft: { label: "SOFTWARE & AI", value: "Built to scale" },
    metricRight: { label: "CLOUD & SECURITY", value: "Secure by design" },
  },
  {
    id: "ai",
    tag: "02 · AI AGENTS",
    label: "An agentic coworker anywhere you work",
    icon: Bot,
    tone: "amber" as const,
    cardBg: "bg-[#0A194E]",
    summary:
      "Citation-backed RAG assistants, document extraction & autonomous workflows powered by Google Gemini and pgvector.",
    tags: ["Google Gemini", "RAG", "pgvector", "Trigger.dev"],
    metricLeft: { label: "RAG ENGINE", value: "Source-grounded" },
    metricRight: { label: "AUTOMATION", value: "Durable jobs" },
  },
  {
    id: "cloud",
    tag: "03 · CLOUD & ERP",
    label: "Deploy trusted solutions that act with purpose",
    icon: Cloud,
    tone: "white" as const,
    cardBg: "bg-[#5B4FE9]",
    summary:
      "Containerized Docker deployments, CI/CD pipelines, technical SEO & custom ERP systems built for operational clarity.",
    tags: ["Docker", "Azure", "Vercel", "Prisma ORM"],
    metricLeft: { label: "INFRASTRUCTURE", value: "CI/CD ready" },
    metricRight: { label: "ENTERPRISE", value: "RBAC & Audit" },
  },
];

export function EngineeringCanvas() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % cards.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [prefersReduced, paused]);

  const activeCard = cards[activeIndex];
  const nextCard = cards[(activeIndex + 1) % cards.length];
  const thirdCard = cards[(activeIndex + 2) % cards.length];

  return (
    <div
      className="relative pt-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Back Card 3 (Stacked Deck Depth) */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute top-0 left-6 right-6 h-16 rounded-t-2xl border-2 border-[#0A194E] opacity-85 transition-colors duration-300",
          thirdCard.cardBg
        )}
      />

      {/* Back Card 2 (Stacked Deck Depth) */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute top-4 left-3 right-3 h-16 rounded-t-2xl border-2 border-[#0A194E] opacity-95 transition-colors duration-300",
          nextCard.cardBg
        )}
      />

      {/* Active Front Card (Auto-swaps every 2s) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCard.id}
          initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -14, scale: 0.98 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "relative z-10 rounded-2xl border-2 border-[#0A194E] p-5 text-white shadow-[6px_6px_0px_#0A194E] sm:p-6",
            activeCard.cardBg
          )}
        >
          {/* Card Header + 2s Progress Dots */}
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="rounded-full border border-[#0A194E] bg-[#00D4C8] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0A194E]">
              {activeCard.tag}
            </span>
            <div className="flex items-center gap-1.5">
              {cards.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show ${c.tag} card`}
                  className={cn(
                    "h-2 rounded-full transition-all cursor-pointer",
                    idx === activeIndex
                      ? "w-6 bg-[#F5B700]"
                      : "w-2 bg-white/35 hover:bg-white/60"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Neural Mesh Visual */}
          <div className="mb-4 overflow-hidden rounded-xl border border-white/15 bg-[#0A194E]/65 p-3.5">
            <svg aria-hidden="true" viewBox="0 0 420 110" className="h-24 w-full">
              <g stroke="rgba(0, 212, 200, 0.3)" strokeWidth="1.2">
                <line x1="40" y1="20" x2="150" y2="20" />
                <line x1="40" y1="20" x2="150" y2="55" />
                <line x1="40" y1="55" x2="150" y2="20" />
                <line x1="40" y1="55" x2="150" y2="90" />
                <line x1="40" y1="90" x2="150" y2="55" />
                <line x1="40" y1="90" x2="150" y2="90" />
                <line x1="150" y1="20" x2="270" y2="38" />
                <line x1="150" y1="55" x2="270" y2="38" />
                <line x1="150" y1="55" x2="270" y2="72" />
                <line x1="150" y1="90" x2="270" y2="72" />
                <line x1="270" y1="38" x2="380" y2="20" />
                <line x1="270" y1="38" x2="380" y2="55" />
                <line x1="270" y1="72" x2="380" y2="55" />
                <line x1="270" y1="72" x2="380" y2="90" />
              </g>
              <circle cx="40" cy="20" r="4.5" fill="#00D4C8" />
              <circle cx="40" cy="55" r="4.5" fill="#00D4C8" />
              <circle cx="40" cy="90" r="4.5" fill="#00D4C8" />
              <circle cx="380" cy="20" r="4.5" fill="#00D4C8" />
              <circle cx="380" cy="55" r="4.5" fill="#00D4C8" />
              <circle cx="380" cy="90" r="4.5" fill="#00D4C8" />
              <circle cx="150" cy="20" r="4.5" fill="#F5B700" />
              <circle cx="150" cy="55" r="4.5" fill="#F5B700" />
              <circle cx="150" cy="90" r="4.5" fill="#F5B700" />
              <circle cx="270" cy="38" r="4.5" fill="#5B4FE9" />
              <circle cx="270" cy="72" r="4.5" fill="#5B4FE9" />
            </svg>
          </div>

          {/* Card Content */}
          <div className="mb-5 space-y-2.5">
            <div className="flex items-center gap-3">
              <SharpIcon3D icon={activeCard.icon} tone={activeCard.tone} size="sm" />
              <h2 className="font-heading text-lg font-bold text-white">
                {activeCard.label}
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-[#E2E8F0] sm:text-sm">
              {activeCard.summary}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {activeCard.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-white/20 bg-[#0A194E]/80 px-2 py-0.5 font-mono text-[10px] text-[#00D4C8]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Dual Metric Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border-2 border-[#0A194E] bg-white p-3.5 text-[#0A194E]">
              <div className="font-mono text-[10px] font-bold uppercase text-[#0A24B5]">
                {activeCard.metricLeft.label}
              </div>
              <div className="mt-1 flex items-center justify-between">
                <span className="font-heading text-sm font-bold">
                  {activeCard.metricLeft.value}
                </span>
                <BarChart3 className="h-4 w-4 text-[#0A24B5]" />
              </div>
            </div>
            <div className="rounded-xl border-2 border-[#0A194E] bg-[#F5B700] p-3.5 text-[#0A194E]">
              <div className="font-mono text-[10px] font-bold uppercase text-[#0A194E]">
                {activeCard.metricRight.label}
              </div>
              <div className="mt-1 flex items-center justify-between">
                <span className="font-heading text-sm font-bold">
                  {activeCard.metricRight.value}
                </span>
                <ShieldCheck className="h-4 w-4 text-[#0A194E]" />
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
