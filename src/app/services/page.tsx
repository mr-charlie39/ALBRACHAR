import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services & Capabilities | ALBRACHAR.DEV",
  description:
    "Explore ALBRACHAR.DEV's 12 core capabilities across Software & Web Development, AI Solutions, Enterprise ERP/CRM, and Digital Growth.",
};

const categoryGroups = [
  "Software & Web Development",
  "AI Solutions & Automation",
  "Enterprise Business Solutions",
  "Digital Marketing & Growth",
];

export default async function ServicesPage() {
  const services = await prisma.service
    .findMany({ orderBy: { sortOrder: "asc" } })
    .catch(() => []);

  const flagship = services.filter((s) => s.featured);

  return (
    <>
      {/* Hero */}
      <section className="bg-[var(--color-bg)] bg-tech-grid pt-[132px] pb-16 sm:pt-[152px] sm:pb-20">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-14">
          <div className="max-w-3xl space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
              CAPABILITIES &amp; SERVICES
            </span>
            <h1 className="font-heading text-4xl font-bold leading-tight text-[var(--color-text)] sm:text-5xl lg:text-6xl">
              End-to-End Engineering &amp; Digital Systems.
            </h1>
            <p className="text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
              Twelve specialized services organized around four flagship
              pillars—designed to take ambitious organizations from architecture
              to measurable operational leverage.
            </p>
          </div>

          {/* Anchor Jump Bar */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {categoryGroups.map((group) => (
              <a
                key={group}
                href={`#${group.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-4 py-2 font-mono text-xs text-[var(--color-text)] transition-colors hover:border-[var(--color-primary-bright)]"
              >
                {group}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Pillars */}
      <SectionShell variant="navy">
        <Reveal className="mb-10 space-y-2">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
            4 FLAGSHIP PILLARS
          </span>
          <h2 className="font-heading text-3xl font-bold text-[var(--color-text)]">
            Core Practice Areas
          </h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {flagship.map((service, idx) => (
            <Reveal key={service.slug} delay={idx * 0.06}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 transition-all duration-200 hover:-translate-y-1 hover:border-[rgba(59,130,246,0.45)]"
              >
                <div className="space-y-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-primary-bright)]">
                    {service.categoryGroup}
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary-bright)]">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                    {service.description}
                  </p>
                  <div className="space-y-2 pt-2">
                    {service.deliverables.slice(0, 3).map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 text-xs text-[var(--color-text)] sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-success)]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-[var(--color-border)] pt-4 text-sm font-semibold text-[var(--color-primary-bright)]">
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
                <div className="border-b border-[var(--color-border)] pb-3">
                  <h2 className="font-heading text-2xl font-bold text-[var(--color-text)]">
                    {group}
                  </h2>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {groupServices.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group flex flex-col justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[rgba(59,130,246,0.45)]"
                    >
                      <div className="space-y-3">
                        <h3 className="font-heading text-lg font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary-bright)]">
                          {service.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                          {service.shortOutcome}
                        </p>
                      </div>
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {service.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--color-muted)]"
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
    </>
  );
}
