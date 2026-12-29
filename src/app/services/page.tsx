import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getAllServices, getAllHighlights } from "@/lib/catalog";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";
import { TechAndReviewsStrip } from "@/components/shared/TechAndReviewsStrip";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services & Capabilities | ALBRACHAR",
  description:
    "Explore ALBRACHAR's 12 core capabilities across Software & Web Development, AI Solutions, Enterprise ERP/CRM, and Digital Growth.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services" },
};

const categoryGroups = [
  "Software & Web Development",
  "AI Solutions & Automation",
  "Enterprise Business Solutions",
  "Digital Marketing & Growth",
];

export default async function ServicesPage() {
  const [services, highlights] = await Promise.all([
    getAllServices(),
    getAllHighlights(),
  ]);

  const flagship = services.filter((s) => s.featured);

  return (
    <>
      {/* Hero */}
      <section className="border-b-2 border-[#0A194E] bg-[#0A24B5] bg-tech-grid-dark pt-[132px] pb-16 text-white sm:pt-[152px] sm:pb-20">
        <div className="mx-auto grid max-w-[1340px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
          <div className="space-y-4 lg:col-span-7">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#00D4C8]">
              CAPABILITIES &amp; SERVICES
            </span>
            <h1 className="font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              End-to-End Engineering &amp; Digital Systems.
            </h1>
            <p className="text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
              Twelve specialized services organized around four flagship
              pillars—designed to take ambitious organizations from architecture
              to measurable operational leverage.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {categoryGroups.map((group) => (
                <a
                  key={group}
                  href={`#${group.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="rounded-full border border-white/25 bg-[#0A194E] px-4 py-2 font-mono text-xs font-semibold text-white transition-colors hover:border-[#00D4C8] hover:text-[#00D4C8]"
                >
                  {group}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border-2 border-[#0A194E] bg-white shadow-[6px_6px_0px_#00D4C8]">
              <Image
                src="/images/service-ai-engineering.jpg"
                alt="ALBRACHAR software and AI engineering capabilities"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Pillars */}
      <SectionShell variant="soft">
        <Reveal className="mb-10 space-y-2">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A24B5]">
            4 FLAGSHIP PILLARS
          </span>
          <h2 className="font-heading text-3xl font-bold text-[#0A194E]">
            Core Practice Areas
          </h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {flagship.map((service, idx) => (
            <Reveal key={service.slug} delay={idx * 0.06}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col justify-between rounded-2xl border-2 border-[#0A194E] bg-white p-6 shadow-[5px_5px_0px_#0A194E] transition-all duration-200 hover:-translate-y-1 hover:shadow-[6px_6px_0px_#0A24B5] sm:p-8"
              >
                <div className="space-y-4">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A24B5]">
                    {service.categoryGroup}
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-[#0A194E] group-hover:text-[#0A24B5]">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#475569]">
                    {service.description}
                  </p>
                  <div className="space-y-2 pt-2">
                    {service.deliverables.slice(0, 3).map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 text-xs font-medium text-[#0A194E] sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-[var(--color-border)] pt-4 text-sm font-bold text-[#0A24B5]">
                  <span>Explore service details</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      {/* Grouped 12-Service Directory */}
      <SectionShell variant="default">
        <div className="space-y-16">
          {categoryGroups.map((group) => {
            const groupServices = services.filter(
              (s) => s.categoryGroup === group
            );
            if (groupServices.length === 0) return null;
            return (
              <div
                key={group}
                id={group.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                className="scroll-mt-24 space-y-6"
              >
                <div className="border-b-2 border-[#0A194E]/15 pb-3">
                  <h2 className="font-heading text-2xl font-bold text-[#0A194E]">
                    {group}
                  </h2>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {groupServices.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group flex flex-col justify-between rounded-xl border-2 border-[#0A194E]/15 bg-[#F8FAFC] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#0A194E] hover:bg-white hover:shadow-[4px_4px_0px_#0A24B5]"
                    >
                      <div className="space-y-3">
                        <h3 className="font-heading text-lg font-bold text-[#0A194E] group-hover:text-[#0A24B5]">
                          {service.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#475569]">
                          {service.shortOutcome}
                        </p>
                      </div>
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {service.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[var(--color-border-strong)] bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-[#0A194E]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </SectionShell>

      <SectionShell variant="soft">
        <TechAndReviewsStrip highlights={highlights} />
      </SectionShell>
    </>
  );
}
