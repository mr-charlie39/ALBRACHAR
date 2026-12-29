"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EngineeringCanvas } from "./EngineeringCanvas";
import { Logo3D } from "@/components/ui/Logo3D";

const rotatingKeywords = [
  "Empowering Innovation.",
  "Intelligent Software.",
  "Practical AI Agents.",
  "Enterprise Systems.",
];

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [keywordIndex, setKeywordIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setKeywordIndex((prev) => (prev + 1) % rotatingKeywords.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [prefersReduced]);

  const fadeUp = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.55,
            delay,
            ease: [0.16, 1, 0.3, 1] as const,
          },
        };

  return (
    <section className="relative overflow-hidden border-b-2 border-[#0A194E] bg-[#0A24B5] bg-tech-grid-dark pt-[124px] pb-16 text-white sm:pt-[140px] sm:pb-24 lg:pt-[152px] lg:pb-24">
      {/* Auto-playing Company Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/brand/company-reel-poster.jpg"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-75"
      >
        <source src="/brand/company-reel.mp4" type="video/mp4" />
      </video>

      {/* Clean Semi-Transparent Navy/Blue Scrim for Sharp Text Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0A194E]/55"
      />

      <div className="relative mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left: Brochure Hero Headline & CTAs */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <motion.div {...fadeUp(0)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0A194E] px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[#00D4C8]">
                <Sparkles className="h-3.5 w-3.5 text-[#F5B700]" />
                SOFTWARE ENGINEERING • AI • DIGITAL SOLUTIONS
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.08)}
              className="font-heading text-[clamp(2.5rem,5vw,4.45rem)] font-bold leading-[1.06] tracking-tight text-white"
            >
              Engineering Intelligence.
              <br />
              <span className="inline-block text-[#00D4C8]">
                {prefersReduced ? (
                  rotatingKeywords[0]
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={rotatingKeywords[keywordIndex]}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="inline-block"
                    >
                      {rotatingKeywords[keywordIndex]}
                    </motion.span>
                  </AnimatePresence>
                )}
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="max-w-xl text-base leading-relaxed text-[#E2E8F0] sm:text-lg"
            >
              Transforming ideas into intelligent digital solutions. We build
              custom software, AI-powered agents, enterprise ERP platforms, and
              cloud systems for ambitious organizations.
            </motion.p>

            <motion.div
              {...fadeUp(0.24)}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#services"
                className="group inline-flex items-center gap-2 rounded-full border-2 border-[#0A194E] bg-white px-6 py-3.5 text-sm font-bold text-[#0A194E] shadow-[4px_4px_0px_#00D4C8] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5"
              >
                <span>Explore our services</span>
                <ChevronDown className="h-4 w-4 text-[#0A24B5]" />
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 bg-[#0A194E] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:border-[#F5B700] hover:text-[#F5B700]"
              >
                <span>Let&apos;s talk</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              {...fadeUp(0.3)}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/20 pt-5 font-mono text-xs text-[#CBD5E1]"
            >
              <span>● 12 Core Engineering Capabilities</span>
              <span>● Live AI &amp; Web Deployments</span>
              <span>● Gujrat, Punjab, Pakistan</span>
            </motion.div>
          </div>

          {/* Right: Interactive Brochure Engineering Canvas */}
          <motion.div
            {...fadeUp(0.2)}
            className="relative min-w-0 lg:col-span-6"
          >
            <EngineeringCanvas />
            {/* Animated 3D logo badge overlapping the canvas corner */}
            <div className="absolute -bottom-8 -left-4 z-10 hidden sm:block lg:-left-10">
              <Logo3D
                size={128}
                variant="plate"
                scrollLinked
                priority
                decorative
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
