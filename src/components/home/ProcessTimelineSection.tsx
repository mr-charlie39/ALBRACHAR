"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand business goals, user workflows, and technical constraints.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Define scope, relational data models, architecture, and milestones.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Create user flows, tokenized design systems, and interactive prototypes.",
  },
  {
    number: "04",
    title: "Build",
    description:
      "Engineer frontend, backend, AI pipelines, and automated verification.",
  },
  {
    number: "05",
    title: "Launch",
    description:
      "Deploy to cloud infrastructure, monitor health, and hand over cleanly.",
  },
  {
    number: "06",
    title: "Evolve",
    description:
      "Iterate based on real usage, operational feedback, and scaling needs.",
  },
];

export function ProcessTimelineSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
      () => {
        if (!sectionRef.current || !lineRef.current) return;

        const ctx = gsap.context(() => {
          gsap.fromTo(
            lineRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 72%",
                end: "bottom 65%",
                scrub: 0.6,
              },
            }
          );
        }, sectionRef);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <SectionShell variant="soft" id="process">
      <Reveal>
        <div className="mb-14 max-w-2xl space-y-3">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#2563EB]">
            DELIVERY METHODOLOGY
          </span>
          <h2 className="font-heading text-3xl font-bold text-[#101827] sm:text-4xl">
            From First Question to Production Evolution
          </h2>
          <p className="text-base text-[#475569]">
            A structured 6-step engineering loop that keeps scope transparent
            and quality verifiable at every milestone.
          </p>
        </div>
      </Reveal>

      <div ref={sectionRef} className="relative">
        {/* Desktop Horizontal Progress Line */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-6 left-0 right-0 h-[3px] bg-[var(--color-border)]"
        >
          <div
            ref={lineRef}
            className="h-full w-full origin-left bg-[#2563EB]"
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {steps.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 0.05}>
              <div className="relative flex flex-col rounded-xl border-2 border-[var(--color-border)] bg-white p-5 lg:border-0 lg:bg-transparent lg:p-0">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#101827] bg-white font-mono text-sm font-bold text-[#2563EB] shadow-[3px_3px_0px_#101827]">
                  {step.number}
                </div>
                <h3 className="font-heading text-lg font-bold text-[#101827]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
