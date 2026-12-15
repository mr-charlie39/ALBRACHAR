import {
  Rocket,
  ShoppingBag,
  HeartPulse,
  Factory,
  GraduationCap,
  Briefcase,
} from "lucide-react";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";
import { SharpIcon3D } from "@/components/ui/SharpIcon3D";

const industries = [
  {
    icon: Rocket,
    tone: "blue" as const,
    name: "Startups & SaaS",
    bottleneck: "Slow MVP cycles and fragmented tech stacks.",
    solution:
      "Focused Next.js + PostgreSQL architectures built to ship fast and iterate cleanly.",
  },
  {
    icon: ShoppingBag,
    tone: "amber" as const,
    name: "Retail & E-Commerce",
    bottleneck: "Disconnected stock records, manual billing, and ledger errors.",
    solution:
      "Custom inventory, SKU/lot tracking, and POS invoicing tailored to your store.",
  },
  {
    icon: HeartPulse,
    tone: "emerald" as const,
    name: "Healthcare & Pharmacies",
    bottleneck: "Unmonitored batch expirations and slow counter workflows.",
    solution:
      "Batch-aware stock systems with automated expiry alerts and audit trails.",
  },
  {
    icon: Factory,
    tone: "navy" as const,
    name: "Manufacturing & Industrial",
    bottleneck: "Paper-heavy B2B order tracking and siloed operations.",
    solution:
      "Industrial ERP portals unifying procurement, production, and B2B growth.",
  },
  {
    icon: GraduationCap,
    tone: "blue" as const,
    name: "Education & Institutions",
    bottleneck: "Hard-to-navigate campuses and scattered student directories.",
    solution:
      "Cross-platform Flutter mobile tools and accessible institutional portals.",
  },
  {
    icon: Briefcase,
    tone: "amber" as const,
    name: "Professional Services",
    bottleneck: "Manual document review and repetitive lead qualification.",
    solution:
      "AI document intelligence, RAG assistants, and automated CRM pipelines.",
  },
];

export function IndustriesSection() {
  return (
    <SectionShell variant="default" id="industries">
      <Reveal>
        <div className="mb-12 max-w-2xl space-y-3">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#2563EB]">
            INDUSTRIES WE SERVE
          </span>
          <h2 className="font-heading text-3xl font-bold text-[#101827] sm:text-4xl">
            Engineered Around Real Operational Bottlenecks
          </h2>
          <p className="text-base text-[#475569]">
            Every industry has specific friction points. We pair domain
            understanding with clean software architecture.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((industry, idx) => (
          <Reveal key={industry.name} delay={idx * 0.05}>
            <div className="flex h-full flex-col justify-between rounded-2xl border-2 border-[var(--color-border)] bg-[#F8FAFC] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#101827] hover:bg-white hover:shadow-[4px_4px_0px_#101827]">
              <div className="space-y-3">
                <SharpIcon3D
                  icon={industry.icon}
                  tone={industry.tone}
                  size="md"
                />
                <h3 className="font-heading text-lg font-bold text-[#101827]">
                  {industry.name}
                </h3>
                <p className="text-xs text-[#475569]">
                  <span className="font-mono font-bold uppercase text-[#D97706]">
                    Challenge:{" "}
                  </span>
                  {industry.bottleneck}
                </p>
              </div>
              <p className="mt-4 border-t border-[var(--color-border)] pt-4 text-sm font-medium leading-relaxed text-[#101827]">
                {industry.solution}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
