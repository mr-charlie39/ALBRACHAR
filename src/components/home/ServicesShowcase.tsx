"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  Globe,
  Bot,
  Database,
  Megaphone,
  Smartphone,
  Workflow,
  Layers,
  Cloud,
  Search,
  Target,
  Palette,
  Film,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";
import { SharpIcon3D, type SharpIconTone } from "@/components/ui/SharpIcon3D";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortOutcome: string;
  description: string;
  categoryGroup: string;
  featured: boolean;
  sortOrder: number;
  iconName: string;
  capabilities: string[];
  deliverables: string[];
  technologies: string[];
}

const iconMap: Record<string, typeof Globe> = {
  Globe,
  Bot,
  Database,
  Megaphone,
  Smartphone,
  Workflow,
  Layers,
  Cloud,
  Search,
  Target,
  Palette,
  Film,
};

const iconTones: SharpIconTone[] = [
  "royal",
  "cyan",
  "amber",
  "violet",
  "teal",
  "navy",
];

const brochureCards = [
  {
    number: "01",
    eyebrow: "SOFTWARE & WEB DEVELOPMENT",
    title: "Software built around how your business runs.",
    description:
      "Custom Next.js, TypeScript, Spring Boot, and Flutter applications engineered for speed, security, and long-term maintainability.",
    image: "/images/service-ai-engineering.jpg",
    imageAlt: "AI and Software Engineering architecture illustration",
    href: "/services/website-and-web-application-development",
    cardBg: "bg-[#0B4646] text-white border-[#0A194E] shadow-[6px_6px_0px_#0A194E]",
    eyebrowColor: "text-[#00D4C8]",
    textColor: "text-[#E2E8F0]",
    btnClass: "bg-[#00D4C8] text-[#0A194E] hover:bg-white",
    icon: Globe,
    tone: "cyan" as SharpIconTone,
  },
  {
    number: "02",
    eyebrow: "AI SOLUTIONS & AUTOMATION",
    title: "Intelligence that works for your business.",
    description:
      "Practical AI agents, citation-backed RAG pipelines, document intelligence, and durable background workflows with Trigger.dev and Google Gemini.",
    image: "/images/engineering-collaboration.jpg",
    imageAlt: "Engineers collaborating on AI and software systems",
    href: "/services/ai-solutions-and-ai-agent-development",
    cardBg: "bg-[#0A24B5] text-white border-[#0A194E] shadow-[6px_6px_0px_#00D4C8]",
    eyebrowColor: "text-[#F5B700]",
    textColor: "text-[#E2E8F0]",
    btnClass: "bg-[#F5B700] text-[#0A194E] hover:bg-white",
    icon: Bot,
    tone: "amber" as SharpIconTone,
  },
  {
    number: "03",
    eyebrow: "ENTERPRISE, CLOUD & GROWTH",
    title: "Systems that keep operations in sync & scale.",
    description:
      "Custom ERP & CRM platforms, Docker/Azure cloud infrastructure, technical SEO, and B2B growth systems built for measurable impact.",
    image: "/images/service-enterprise-cloud.jpg",
    imageAlt: "Enterprise Cloud and Security architecture illustration",
    href: "/services/erp-and-crm-development",
    cardBg: "bg-[#5B4FE9] text-white border-[#0A194E] shadow-[6px_6px_0px_#0A194E]",
    eyebrowColor: "text-[#FEF3C7]",
    textColor: "text-white/90",
    btnClass: "bg-white text-[#0A194E] hover:bg-[#00D4C8]",
    icon: Cloud,
    tone: "white" as SharpIconTone,
  },
];

export function ServicesShowcase({ services }: { services: ServiceItem[] }) {
  const pillars = services.filter((s) => s.featured);
  const [activeSlug, setActiveSlug] = useState<string>(
    pillars[0]?.slug ?? services[0]?.slug ?? ""
  );
  const [isPaused, setIsPaused] = useState(false);
  const prefersReduced = useReducedMotion();
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced || isPaused || pillars.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlug((prev) => {
        const idx = pillars.findIndex((p) => p.slug === prev);
        return pillars[(idx + 1) % pillars.length].slug;
      });
    }, 2000);
    return () => clearInterval(timer);
  }, [prefersReduced, isPaused, pillars]);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
      () => {
        if (!stackRef.current) return;
        const cards = gsap.utils.toArray<HTMLElement>(
          ".service-overflow-card",
          stackRef.current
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
                start: "top 82%",
                end: "top 25%",
                scrub: true,
              },
            });
          });
        }, stackRef);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  const activePillar =
    pillars.find((p) => p.slug === activeSlug) ?? pillars[0] ?? services[0];

  return (
    <SectionShell id="services" variant="soft">
      <Reveal>
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A24B5]">
              CAPABILITIES &amp; SERVICES
            </span>
            <h2 className="font-heading text-3xl font-bold text-[#0A194E] sm:text-4xl">
              Scroll Through Our Core Engineering Capabilities
            </h2>
            <p className="text-base text-[#475569]">
              Overflow-stacked service chapters inspired by our corporate
              brochure, plus all 12 specialized capabilities below.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0A24B5] hover:underline"
          >
            <span>Explore Services Directory</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>

      {/* Overflow / Stacked Scroll Service Cards (GSAP ScrollTrigger) */}
      <div ref={stackRef} className="mb-16 space-y-8">
        {brochureCards.map((card, idx) => (
          <div
            key={card.number}
            style={{ top: `${92 + idx * 20}px` }}
            className={`service-overflow-card rounded-3xl border-2 p-6 sm:p-10 lg:sticky ${card.cardBg}`}
          >
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <div className="flex items-center gap-3">
                  <SharpIcon3D icon={card.icon} tone={card.tone} size="md" />
                  <span
                    className={`font-mono text-xs font-bold uppercase tracking-widest ${card.eyebrowColor}`}
                  >
                    {card.number} · {card.eyebrow}
                  </span>
                </div>
                <h3 className="font-heading text-2xl font-bold sm:text-4xl">
                  {card.title}
                </h3>
                <p className={`max-w-xl text-sm leading-relaxed sm:text-base ${card.textColor}`}>
                  {card.description}
                </p>
                <div className="pt-2">
                  <Link
                    href={card.href}
                    className={`inline-flex items-center gap-2 rounded-full border-2 border-[#0A194E] px-5 py-2.5 text-sm font-bold transition-colors ${card.btnClass}`}
                  >
                    <span>Explore capability</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-[#0A194E] bg-white">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Horizontal Pill-Shaped Category Selector (Auto-cycles every 2s, pauses on hover) */}
      {activePillar && (
        <div
          className="mb-14 space-y-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            role="tablist"
            aria-label="Flagship Service Pillars"
            className="flex flex-wrap gap-2.5"
          >
            {pillars.map((pillar) => {
              const Icon = iconMap[pillar.iconName] ?? Globe;
              const isSelected = pillar.slug === activePillar.slug;
              return (
                <button
                  key={pillar.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSlug(pillar.slug)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 text-xs font-bold transition-all cursor-pointer sm:text-sm",
                    isSelected
                      ? "border-[#0A194E] bg-[#0A24B5] text-white shadow-[3px_3px_0px_#00D4C8]"
                      : "border-[#0A194E]/20 bg-white text-[#0A194E] hover:border-[#0A24B5]"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{pillar.categoryGroup}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePillar.slug}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-6 rounded-2xl border-2 border-[#0A194E] bg-white p-6 shadow-[5px_5px_0px_#0A194E] sm:p-8 lg:grid-cols-12"
            >
              <div className="space-y-4 lg:col-span-7">
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A24B5]">
                  {activePillar.categoryGroup}
                </div>
                <h3 className="font-heading text-2xl font-bold text-[#0A194E]">
                  {activePillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
                  {activePillar.description}
                </p>
                <Link
                  href={`/services/${activePillar.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-[#0A194E] bg-[#0A24B5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0A194E]"
                >
                  <span>View Service Details</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="rounded-xl border-2 border-[#0A194E] bg-[#EBF6FF] p-5 lg:col-span-5">
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A194E]">
                  KEY DELIVERABLES
                </div>
                <ul className="mt-3 space-y-2.5">
                  {activePillar.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#0A194E]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* Complete 12-Service Directory — Dual-Row Horizontal Flow (Pauses on Hover) */}
      <div className="space-y-5 overflow-hidden">
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#475569]">
            Complete 12-Service Directory (Hover any card to pause)
          </h3>
        </div>

        {/* Row 1: Services 1–6 flowing left */}
        <div className="marquee-container overflow-hidden py-1.5">
          <div className="animate-marquee-left gap-5">
            {[...services.slice(0, 6), ...services.slice(0, 6)].map(
              (service, idx) => {
                const Icon = iconMap[service.iconName] ?? Globe;
                const tone = iconTones[idx % iconTones.length];
                return (
                  <Link
                    key={`row1-${service.slug}-${idx}`}
                    href={`/services/${service.slug}`}
                    className="group flex w-[300px] shrink-0 flex-col justify-between rounded-2xl border-2 border-[#0A194E] bg-white p-5 shadow-[4px_4px_0px_#0A194E] transition-all duration-200 hover:-translate-y-1 hover:shadow-[5px_5px_0px_#0A24B5] sm:w-[340px]"
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <SharpIcon3D icon={Icon} tone={tone} size="sm" />
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#475569]">
                          {service.categoryGroup.split(" ")[0]}
                        </span>
                      </div>
                      <h4 className="font-heading text-base font-bold text-[#0A194E] group-hover:text-[#0A24B5]">
                        {service.title}
                      </h4>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[#475569] sm:text-sm">
                        {service.shortOutcome}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-[#0A24B5]">
                      <span>View capability</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </Link>
                );
              }
            )}
          </div>
        </div>

        {/* Row 2: Services 7–12 flowing right */}
        <div className="marquee-container overflow-hidden py-1.5">
          <div className="animate-marquee-right gap-5">
            {[...services.slice(6), ...services.slice(6)].map(
              (service, idx) => {
                const Icon = iconMap[service.iconName] ?? Globe;
                const tone = iconTones[(idx + 2) % iconTones.length];
                return (
                  <Link
                    key={`row2-${service.slug}-${idx}`}
                    href={`/services/${service.slug}`}
                    className="group flex w-[300px] shrink-0 flex-col justify-between rounded-2xl border-2 border-[#0A194E] bg-white p-5 shadow-[4px_4px_0px_#0A24B5] transition-all duration-200 hover:-translate-y-1 hover:shadow-[5px_5px_0px_#00D4C8] sm:w-[340px]"
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <SharpIcon3D icon={Icon} tone={tone} size="sm" />
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#475569]">
                          {service.categoryGroup.split(" ")[0]}
                        </span>
                      </div>
                      <h4 className="font-heading text-base font-bold text-[#0A194E] group-hover:text-[#0A24B5]">
                        {service.title}
                      </h4>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[#475569] sm:text-sm">
                        {service.shortOutcome}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-[#0A24B5]">
                      <span>View capability</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </Link>
                );
              }
            )}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
