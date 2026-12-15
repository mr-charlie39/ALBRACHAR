import { ShieldCheck, Cpu, Code2, Compass } from "lucide-react";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";
import { SharpIcon3D } from "@/components/ui/SharpIcon3D";

const differentiators = [
  {
    icon: Code2,
    tone: "blue" as const,
    title: "Engineering-Led Problem Solving",
    description:
      "Architecture, relational data modeling, and type safety come before visual polish—ensuring systems stay maintainable as requirements grow.",
  },
  {
    icon: Cpu,
    tone: "amber" as const,
    title: "Practical AI & Automation",
    description:
      "Focused on grounded RAG pipelines, structured document intelligence, and durable background workflows rather than surface-level AI hype.",
  },
  {
    icon: ShieldCheck,
    tone: "emerald" as const,
    title: "Maintainable, Secure Systems",
    description:
      "Role-based access control (RBAC), Zod input validation, and clean TypeScript or Java Spring Boot backends built for real operations.",
  },
  {
    icon: Compass,
    tone: "navy" as const,
    title: "End-to-End Ownership",
    description:
      "One cohesive team taking you from initial discovery and UI/UX systems through cloud deployment, SEO, and post-launch iteration.",
  },
];

export function WhyAlbracharSection() {
  return (
    <SectionShell variant="default">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <Reveal className="space-y-4 lg:col-span-5">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#2563EB]">
            WHY ALBRACHAR.DEV
          </span>
          <h2 className="font-heading text-3xl font-bold text-[#101827] sm:text-4xl">
            Built for Clarity, Durability, and Measurable Utility.
          </h2>
          <p className="text-base leading-relaxed text-[#475569]">
            Headquartered in Gujrat, Punjab, Pakistan, ALBRACHAR.DEV bridges
            traditional business operations and modern software engineering. We
            don&apos;t ship bloated templates or inflated claims—we build
            structured systems you can rely on.
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {differentiators.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.07}>
              <div className="h-full rounded-2xl border-2 border-[var(--color-border)] bg-[#F8FAFC] p-6 transition-colors hover:border-[#101827] hover:bg-white">
                <div className="mb-4">
                  <SharpIcon3D icon={item.icon} tone={item.tone} size="md" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[#101827]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
