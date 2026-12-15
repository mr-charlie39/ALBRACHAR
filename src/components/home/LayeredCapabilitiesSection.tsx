"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Code2, Bot, Cloud, CheckCircle2 } from "lucide-react";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";
import { SharpIcon3D } from "@/components/ui/SharpIcon3D";

gsap.registerPlugin(ScrollTrigger);

const stackedCapabilities = [
  {
    number: "01",
    eyebrow: "CUSTOM ENGINEERING",
    title: "Build intelligent software.",
    description:
      "We architect full-stack web applications, multi-tenant SaaS platforms, and custom ERPs using Next.js, TypeScript, Spring Boot, and PostgreSQL—built for clarity and long-term maintainability.",
    bullets: [
      "Server-rendered Next.js App Router & TypeScript",
      "Clean relational data modeling with PostgreSQL & Prisma",
      "Role-based access control (RBAC) & Zod validation",
    ],
    ctaLabel: "Explore Software & Web",
    ctaHref: "/services/website-and-web-application-development",
    icon: Code2,
    cardStyle:
      "bg-[#101827] text-white border-2 border-[#101827] shadow-[6px_6px_0px_#2563EB]",
    eyebrowColor: "text-[#F59E0B]",
    bodyColor: "text-[#CBD5E1]",
    btnStyle: "bg-[#2563EB] text-white border-white/20 hover:bg-[#1D4ED8]",
    iconTone: "amber" as const,
  },
  {
    number: "02",
    eyebrow: "AI & WORKFLOW AUTOMATION",
    title: "Automate business operations.",
    description:
      "Eliminate manual copy-pasting and ungrounded AI hype. We deploy citation-backed RAG assistants, document extraction pipelines, and durable background jobs with Trigger.dev and Google Gemini.",
    bullets: [
      "Retrieval-Augmented Generation (RAG) with pgvector",
      "Multimodal invoice & PDF structured extraction",
      "Durable background workflows with automatic retries",
    ],
    ctaLabel: "Explore AI & Agents",
    ctaHref: "/services/ai-solutions-and-ai-agent-development",
    icon: Bot,
    cardStyle:
      "bg-[#2563EB] text-white border-2 border-[#101827] shadow-[6px_6px_0px_#101827]",
    eyebrowColor: "text-[#FEF3C7]",
    bodyColor: "text-white/90",
    btnStyle: "bg-[#101827] text-white border-[#101827] hover:bg-[#1E293B]",
    iconTone: "white" as const,
  },
  {
    number: "03",
    eyebrow: "CLOUD & TECHNICAL GROWTH",
    title: "Scale with secure cloud infrastructure.",
    description:
      "From containerized Docker deployments on Azure and Vercel to technical SEO and B2B lead pipelines, we ensure your platform launches cleanly and grows measurably.",
    bullets: [
      "Docker containerization & GitHub Actions CI/CD",
      "Core Web Vitals, dynamic sitemaps & JSON-LD SEO",
      "Structured B2B lead capture & CRM synchronization",
    ],
    ctaLabel: "Explore Cloud & DevOps",
    ctaHref: "/services/cloud-solutions-and-devops",
    icon: Cloud,
    cardStyle:
      "bg-white text-[#101827] border-2 border-[#101827] shadow-[6px_6px_0px_#101827]",
    eyebrowColor: "text-[#2563EB]",
    bodyColor: "text-[#475569]",
    btnStyle:
      "bg-[#2563EB] text-white border-2 border-[#101827] hover:bg-[#1D4ED8]",
    iconTone: "blue" as const,
  },
];

export function LayeredCapabilitiesSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
      () => {
        if (!containerRef.current) return;
        const cards = gsap.utils.toArray<HTMLElement>(
          ".layered-story-card",
          containerRef.current
        );

        const ctx = gsap.context(() => {
          cards.forEach((card, idx) => {
            if (idx === cards.length - 1) return;
            gsap.to(card, {
              scale: 0.96 - idx * 0.015,
              y: -10,
              ease: "none",
              scrollTrigger: {
                trigger: cards[idx + 1],
                start: "top 80%",
                end: "top 25%",
                scrub: true,
              },
            });
          });
        }, containerRef);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <SectionShell variant="default" id="capabilities-story">
      <Reveal className="mb-12 max-w-2xl space-y-3">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#2563EB]">
          OUR ENGINEERING PILLARS
        </span>
        <h2 className="font-heading text-3xl font-bold text-[#101827] sm:text-4xl">
          Three Layers of Modern Digital Execution
        </h2>
        <p className="text-base text-[#475569]">
          Scroll through how we combine custom engineering, practical AI
          automation, and resilient cloud infrastructure.
        </p>
      </Reveal>

      <div ref={containerRef} className="space-y-8">
        {stackedCapabilities.map((item, idx) => (
          <div
            key={item.number}
            style={{ top: `${96 + idx * 20}px` }}
            className={`layered-story-card rounded-2xl p-7 sm:p-10 lg:sticky ${item.cardStyle}`}
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-4 lg:col-span-7">
                <div className="flex items-center gap-3">
                  <SharpIcon3D icon={item.icon} tone={item.iconTone} size="md" />
                  <span
                    className={`font-mono text-xs font-bold uppercase tracking-widest ${item.eyebrowColor}`}
                  >
                    {item.number} / {item.eyebrow}
                  </span>
                </div>

                <h3 className="font-heading text-2xl font-bold sm:text-4xl">
                  {item.title}
                </h3>

                <p className={`max-w-xl text-sm leading-relaxed sm:text-base ${item.bodyColor}`}>
                  {item.description}
                </p>

                <div className="pt-2">
                  <Link
                    href={item.ctaHref}
                    className={`inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition-colors ${item.btnStyle}`}
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="space-y-3 lg:col-span-5">
                {item.bullets.map((bullet) => (
                  <div
                    key={bullet}
                    className="flex items-start gap-3 rounded-xl border border-current/15 bg-black/5 p-4 text-sm font-medium"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
