import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, ShieldCheck, Layers, Cpu, Target, Handshake } from "lucide-react";
import { getAllTeamMembers, getAllHighlights } from "@/lib/catalog";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";
import { SharpIcon3D } from "@/components/ui/SharpIcon3D";
import { FounderProfileCard } from "@/components/about/FounderProfileCard";
import { TechAndReviewsStrip } from "@/components/shared/TechAndReviewsStrip";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About ALBRACHAR | Leadership, Mission & Engineering",
  description:
    "Meet the founders of ALBRACHAR—Muhammad Ali Abid, Affan Tahir, and Muhammad Abdullah—headquartered in Gujrat, Punjab, Pakistan.",
};

const operatingPrinciples = [
  {
    icon: Layers,
    tone: "royal" as const,
    title: "Engineering Discipline",
    description:
      "We model data, security boundaries, and failure modes before writing UI polish.",
  },
  {
    icon: Target,
    tone: "amber" as const,
    title: "Radical Transparency",
    description:
      "Every project in our portfolio is labeled honestly—Live, Completed, Prototype, Concept, or Experimental.",
  },
  {
    icon: ShieldCheck,
    tone: "emerald" as const,
    title: "Security-First Design",
    description:
      "Type-safe schemas, RBAC permissions, and clean secret management are baseline standards.",
  },
  {
    icon: Cpu,
    tone: "cyan" as const,
    title: "Measurable Business Utility",
    description:
      "Technology only matters when it removes operational friction or creates real capability.",
  },
];

export default async function AboutPage() {
  const [members, highlights] = await Promise.all([
    getAllTeamMembers(),
    getAllHighlights(),
  ]);

  return (
    <>
      {/* 1. About Hero with Contextual Studio Image */}
      <section className="border-b-2 border-[#0A194E] bg-[#0B4646] bg-tech-grid-dark pt-[132px] pb-20 text-white sm:pt-[152px] sm:pb-24">
        <div className="mx-auto grid max-w-[1340px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0A194E] px-3.5 py-1.5 font-mono text-xs font-bold text-[#00D4C8]">
              <MapPin className="h-3.5 w-3.5 text-[#F5B700]" />
              <span>GUJRAT, PUNJAB, PAKISTAN</span>
            </div>
            <h1 className="font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Bridging Traditional Operations and Modern Software Engineering.
            </h1>
            <p className="text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
              ALBRACHAR is a software engineering, AI systems, and digital
              solutions company founded to help ambitious organizations replace
              fragmented workflows with reliable, custom-engineered software.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border-2 border-[#0A194E] bg-white shadow-[6px_6px_0px_#F5B700]">
              <Image
                src="/images/engineering-collaboration.jpg"
                alt="ALBRACHAR engineering team collaborating"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company Story & Mission */}
      <SectionShell variant="soft">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="space-y-4 lg:col-span-5">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A24B5]">
              OUR STORY &amp; MISSION
            </span>
            <h2 className="font-heading text-3xl font-bold text-[#0A194E]">
              Building Technology. Empowering Businesses.
            </h2>
          </Reveal>
          <Reveal
            delay={0.1}
            className="space-y-4 text-base leading-relaxed text-[#475569] lg:col-span-7"
          >
            <p>
              Founded by{" "}
              <strong className="text-[#0A194E]">Muhammad Ali Abid</strong>,{" "}
              <strong className="text-[#0A194E]">Affan Tahir</strong>, and{" "}
              <strong className="text-[#0A194E]">Muhammad Abdullah</strong> in
              Gujrat, Punjab, Pakistan, ALBRACHAR grew out of a shared
              observation: many businesses are forced to choose between brittle
              spreadsheets or rigid off-the-shelf software that never quite fits
              how they actually work.
            </p>
            <p>
              We combine full-stack software engineering, practical AI/RAG
              systems, and industrial ERP experience to build software that is
              clear, maintainable, and grounded in real operational utility.
            </p>
          </Reveal>
        </div>
      </SectionShell>

      {/* 3. Vision & Operating Principles */}
      <SectionShell variant="default">
        <Reveal className="mb-10 max-w-2xl space-y-3">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A24B5]">
            OPERATING PRINCIPLES
          </span>
          <h2 className="font-heading text-3xl font-bold text-[#0A194E]">
            How We Think About Engineering
          </h2>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {operatingPrinciples.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.06}>
              <div className="h-full rounded-2xl border-2 border-[#0A194E] bg-[#F8FAFC] p-6 shadow-[4px_4px_0px_#0A194E]">
                <div className="mb-4">
                  <SharpIcon3D icon={item.icon} tone={item.tone} size="md" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[#0A194E]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      {/* 4. Leadership & Founders Deep-Dive (Reference Layout) */}
      <SectionShell variant="soft">
        <Reveal className="mb-12 text-center space-y-2.5">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#0A194E]/30" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A194E]">
              OUR LEADERSHIP
            </span>
            <span className="h-px w-8 bg-[#0A194E]/30" />
          </div>
          <h2 className="font-heading text-3xl font-bold text-[#0A194E] sm:text-4xl">
            Founders &amp; Core{" "}
            <span className="text-[#0A24B5]">Leadership</span>
          </h2>
          <p className="mx-auto max-w-xl text-sm text-[#475569] sm:text-base">
            Every engagement is guided directly by our founding team.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {members.map((member, idx) => (
            <Reveal key={member.slug} delay={idx * 0.08}>
              <FounderProfileCard member={member} />
            </Reveal>
          ))}
        </div>

        {/* Bottom Collaboration Tagline Strip */}
        <Reveal delay={0.12} className="mt-8">
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#0A194E]/15 bg-[#EBF6FF] px-6 py-4 text-center sm:flex-row">
            <Handshake className="h-6 w-6 text-[#0A24B5]" />
            <span className="hidden h-5 w-px bg-[#0A194E]/20 sm:inline-block" />
            <p className="font-heading text-sm font-bold text-[#0A194E] sm:text-base">
              Together, we build innovative solutions for a smarter tomorrow.
            </p>
          </div>
        </Reveal>

        {/* 5. CEO Engineering & Academic Spotlight */}
        <Reveal delay={0.15} className="mt-10">
          <div className="rounded-2xl border-2 border-[#0A194E] bg-[#0B4646] p-6 text-white shadow-[6px_6px_0px_#0A194E] sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl space-y-2">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#F5B700]">
                  FOUNDER ACADEMIC &amp; INDUSTRY SPOTLIGHT
                </span>
                <h3 className="font-heading text-xl font-bold sm:text-2xl">
                  Muhammad Ali Abid — Verified Academic &amp; Technical Record
                </h3>
                <p className="text-sm text-[#E2E8F0]">
                  University of Gujrat (BSSE 2029), Head of Tech Club,
                  Information Secretary of the SE Society, 100% Merit
                  Scholarship &amp; CM Laptop Scheme awardee, with industry
                  exposure across Zyphora Sattar Tech Solutions, VisionBird,
                  CodeAlpha, Arch Technologies, and Apexcify.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-white/15 bg-[#0A194E] p-3.5 text-center">
                  <div className="font-heading text-lg font-bold text-[#00D4C8]">
                    4.00 / 4.00
                  </div>
                  <div className="font-mono text-[10px] uppercase text-[#CBD5E1]">
                    CGPA
                  </div>
                </div>
                <div className="rounded-xl border border-white/15 bg-[#0A194E] p-3.5 text-center">
                  <div className="font-heading text-lg font-bold text-white">
                    91.38%
                  </div>
                  <div className="font-mono text-[10px] uppercase text-[#CBD5E1]">
                    Aggregate
                  </div>
                </div>
                <div className="rounded-xl border border-white/15 bg-[#0A194E] p-3.5 text-center">
                  <div className="font-heading text-lg font-bold text-[#F5B700]">
                    1st
                  </div>
                  <div className="font-mono text-[10px] uppercase text-[#CBD5E1]">
                    Batch Position
                  </div>
                </div>
                <div className="rounded-xl border border-white/15 bg-[#0A194E] p-3.5 text-center">
                  <div className="font-heading text-lg font-bold text-[#00D4C8]">
                    16 / 16
                  </div>
                  <div className="font-mono text-[10px] uppercase text-[#CBD5E1]">
                    Grade-A Courses
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </SectionShell>

      {/* 6. Horizontal Tech & Engineering Reviews Strip */}
      <SectionShell variant="default">
        <TechAndReviewsStrip highlights={highlights} />
      </SectionShell>

      {/* 7. Conversion CTA */}
      <SectionShell variant="soft" compact>
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border-2 border-[#0A194E] bg-[#0A24B5] p-8 text-white shadow-[6px_6px_0px_#0A194E] sm:p-12 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">
              Ready to build with ALBRACHAR?
            </h2>
            <p className="text-sm text-[#E2E8F0] sm:text-base">
              Share your project goals and let&apos;s plan a practical path forward.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#0A194E] bg-[#F5B700] px-6 py-3.5 text-sm font-bold text-[#0A194E] hover:bg-white"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </SectionShell>
    </>
  );
}
