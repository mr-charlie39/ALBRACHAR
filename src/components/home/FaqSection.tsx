"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";

const faqs = [
  {
    q: "What services does ALBRACHAR.DEV provide?",
    a: "We deliver 12 core capabilities across four pillars: Software & Web Development (Next.js, React, Spring Boot, Flutter), AI Solutions & Automation (AI agents, RAG, document intelligence, workflow automation), Enterprise Business Solutions (custom ERP, CRM, Cloud & DevOps), and Digital Marketing & Growth (technical SEO, B2B lead systems, branding, and motion).",
  },
  {
    q: "What types of businesses do you work with?",
    a: "We work with ambitious startups, SaaS founders, retail and textile wholesalers, healthcare pharmacies, manufacturing businesses, educational institutions, and professional service teams looking to modernize operations or launch new digital products.",
  },
  {
    q: "Can you build a complete product from idea to deployment?",
    a: "Yes. Our 6-step engineering loop (Discover, Plan, Design, Build, Launch, Evolve) covers everything from relational database modeling and UI/UX systems to full-stack implementation, CI/CD cloud deployment, and post-launch iteration.",
  },
  {
    q: "How does your project process work?",
    a: "Every engagement starts with a focused Discovery & Planning phase where we define exact scope, data schemas, and milestones. You get transparent progress throughout design, build, and deployment with zero hidden complexity.",
  },
  {
    q: "Can you work with an existing development team?",
    a: "Yes. We regularly collaborate alongside existing internal teams—whether to architect a new AI/RAG module, modernize a legacy frontend into Next.js/TypeScript, or build custom integrations and automation pipelines.",
  },
  {
    q: "How can a business request a consultation?",
    a: "Use our Contact page to share your goals, preferred service area, and timeline, or email us directly at contact@albrachar.dev. Our founding team reviews every inquiry and responds promptly.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <SectionShell variant="default" id="faq">
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="space-y-3 lg:col-span-4">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#2563EB]">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="font-heading text-3xl font-bold text-[#101827] sm:text-4xl">
            Clear Answers Before We Start
          </h2>
          <p className="text-base text-[#475569]">
            Everything you need to know about how ALBRACHAR.DEV scopes, builds,
            and collaborates.
          </p>
        </Reveal>

        <div className="space-y-3 lg:col-span-8">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-xl border-2 border-[#101827] bg-white transition-shadow"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  id={`faq-trigger-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                >
                  <span className="font-heading text-base font-bold text-[#101827] sm:text-lg">
                    {item.q}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#101827] bg-[#F8FAFC] text-[#101827]">
                    {isOpen ? (
                      <Minus className="h-4 w-4 text-[#2563EB]" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${idx}`}
                    className="border-t border-[var(--color-border)] bg-[#F8FAFC] px-6 py-4 text-sm leading-relaxed text-[#475569] sm:text-base"
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
