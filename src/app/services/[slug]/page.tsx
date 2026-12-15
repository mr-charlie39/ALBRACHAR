import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await prisma.service
    .findUnique({ where: { slug } })
    .catch(() => null);

  if (!service) {
    return { title: "Service Not Found | ALBRACHAR.DEV" };
  }

  return {
    title: service.seoTitle,
    description: service.seoDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await prisma.service
    .findUnique({ where: { slug } })
    .catch(() => null);

  if (!service) {
    notFound();
  }

  const relatedProject = service.relatedProject
    ? await prisma.project
        .findUnique({ where: { slug: service.relatedProject } })
        .catch(() => null)
    : null;

  return (
    <>
      {/* 1. Service Hero */}
      <section className="bg-[var(--color-bg)] bg-tech-grid pt-[132px] pb-16 sm:pt-[152px] sm:pb-20">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-14">
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/services"
                className="font-mono text-xs text-[var(--color-muted)] hover:text-[var(--color-text)]"
              >
                Services
              </Link>
              <span className="font-mono text-xs text-[var(--color-muted)]">/</span>
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-accent)]">
                {service.categoryGroup}
              </span>
            </div>

            <h1 className="font-heading text-4xl font-bold leading-tight text-[var(--color-text)] sm:text-5xl">
              {service.title}
            </h1>

            <p className="text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
              {service.shortOutcome}
            </p>

            <div className="pt-2">
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-bright)]"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. Problem & What ALBRACHAR Delivers */}
      <SectionShell variant="navy">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="space-y-4 lg:col-span-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
              THE CHALLENGE
            </span>
            <h2 className="font-heading text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
              Why Off-the-Shelf Approaches Fall Short
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-muted)]">
              {service.description}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 lg:col-span-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-primary-bright)]">
              WHAT ALBRACHAR DELIVERS
            </span>
            <ul className="mt-4 space-y-3">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-[var(--color-text)] sm:text-base"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-success)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </SectionShell>

      {/* 4 & 5. Capabilities Grid & Typical Use Cases */}
      <SectionShell variant="default">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
                KEY CAPABILITIES
              </span>
              <h2 className="font-heading text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
                Engineering Scope
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {service.capabilities.map((cap) => (
                <div
                  key={cap}
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-5"
                >
                  <Layers className="mb-3 h-4 w-4 text-[var(--color-primary-bright)]" />
                  <p className="text-sm font-medium text-[var(--color-text)]">
                    {cap}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="space-y-6 lg:col-span-5">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
                TYPICAL USE CASES
              </span>
              <h2 className="font-heading text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
                Where It Fits Best
              </h2>
            </div>
            <div className="space-y-3">
              {service.useCases.map((uc) => (
                <div
                  key={uc}
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-sm text-[var(--color-text)]"
                >
                  {uc}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </SectionShell>

      {/* 6 & 7. Technologies & Process */}
      <SectionShell variant="navy">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
              RELEVANT TECHNOLOGIES
            </span>
            <h2 className="font-heading text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
              Production Stack for This Capability
            </h2>
            <div className="flex flex-wrap gap-2 pt-2">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 font-mono text-xs text-[var(--color-text)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* 8. Related Project */}
          {relatedProject && (
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-6 sm:p-8 lg:col-span-6">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-primary-bright)]">
                RELATED WORK · {relatedProject.status}
              </span>
              <h3 className="mt-2 font-heading text-xl font-bold text-[var(--color-text)]">
                {relatedProject.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                {relatedProject.shortDescription}
              </p>
              <Link
                href={`/work/${relatedProject.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary-bright)] hover:underline"
              >
                <span>Explore Case Study</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </SectionShell>

      {/* 9. Service-Specific FAQs */}
      <SectionShell variant="default">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
              SERVICE FAQS
            </span>
            <h2 className="font-heading text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
              Common Questions
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-5">
              <h3 className="font-heading text-base font-semibold text-[var(--color-text)]">
                How do we kick off {service.title}?
              </h3>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                We start with a focused discovery session to map your
                operational requirements, data models, and milestone plan before
                writing production code.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-5">
              <h3 className="font-heading text-base font-semibold text-[var(--color-text)]">
                Can this integrate with our existing systems?
              </h3>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                Yes. Every engagement is architected to connect cleanly with
                your current databases, APIs, or cloud infrastructure.
              </p>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* 10. Conversion CTA */}
      <SectionShell variant="default" compact>
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[var(--color-border)] border-t-2 border-t-[var(--color-primary-bright)] bg-[var(--color-bg-soft)] p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <h2 className="font-heading text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
              Need {service.title}?
            </h2>
            <p className="text-sm text-[var(--color-muted)] sm:text-base">
              Tell us about your scope and timeline—we&apos;ll prepare a clear
              engineering plan.
            </p>
          </div>
          <Link
            href={`/contact?service=${encodeURIComponent(service.title)}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--color-primary)] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-bright)]"
          >
            <span>Start a Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </SectionShell>
    </>
  );
}
