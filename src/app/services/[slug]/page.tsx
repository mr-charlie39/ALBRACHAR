import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Layers, ShieldCheck } from "lucide-react";
import {
  getServiceBySlug,
  getAllProjects,
  getAllHighlights,
} from "@/lib/catalog";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";
import { SharpIcon3D } from "@/components/ui/SharpIcon3D";
import { TechAndReviewsStrip } from "@/components/shared/TechAndReviewsStrip";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found | ALBRACHAR" };
  }

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      url: `/services/${slug}`,
      title: service.seoTitle,
      description: service.seoDescription,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, allProjects, highlights] = await Promise.all([
    getServiceBySlug(slug),
    getAllProjects(),
    getAllHighlights(),
  ]);

  if (!service) {
    notFound();
  }

  const relatedProjects = allProjects
    .filter(
      (p) =>
        p.slug === service.relatedProject ||
        p.technologies.some((t) => service.technologies.includes(t))
    )
    .slice(0, 3);

  return (
    <>
      {/* 1. Service Hero with Contextual Image */}
      <section className="border-b-2 border-[#0A194E] bg-[#0A24B5] bg-tech-grid-dark pt-[132px] pb-16 text-white sm:pt-[152px] sm:pb-20">
        <div className="mx-auto grid max-w-[1340px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
          <div className="space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/services"
                className="font-mono text-xs text-[#CBD5E1] hover:text-white"
              >
                Services
              </Link>
              <span className="font-mono text-xs text-[#CBD5E1]">/</span>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#00D4C8]">
                {service.categoryGroup}
              </span>
            </div>

            <h1 className="font-heading text-4xl font-bold leading-tight sm:text-5xl">
              {service.title}
            </h1>

            <p className="text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
              {service.shortOutcome}
            </p>

            <div className="pt-2">
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#0A194E] bg-[#F5B700] px-6 py-3.5 text-sm font-bold text-[#0A194E] shadow-[4px_4px_0px_#0A194E] transition-transform hover:-translate-y-0.5"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border-2 border-[#0A194E] bg-white shadow-[6px_6px_0px_#00D4C8]">
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. Problem, Deliverables & ALBRACHAR Role */}
      <SectionShell variant="soft">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="space-y-5 lg:col-span-6">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A24B5]">
              THE CHALLENGE &amp; OUR ROLE
            </span>
            <h2 className="font-heading text-2xl font-bold text-[#0A194E] sm:text-3xl">
              Why Off-the-Shelf Approaches Fall Short
            </h2>
            <p className="text-base leading-relaxed text-[#475569]">
              {service.description}
            </p>
            <div className="flex items-start gap-3.5 rounded-2xl border-2 border-[#0A194E] bg-white p-5 shadow-[4px_4px_0px_#0A194E]">
              <SharpIcon3D icon={ShieldCheck} tone="teal" size="sm" />
              <div>
                <div className="font-heading text-sm font-bold text-[#0A194E]">
                  ALBRACHAR&apos;s End-to-End Ownership
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  Our founders oversee system architecture, security boundaries,
                  UI/UX polish, and deployment pipelines—never outsourcing core
                  engineering decisions.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={0.08}
            className="rounded-2xl border-2 border-[#0A194E] bg-[#0B4646] p-6 text-white shadow-[6px_6px_0px_#0A194E] sm:p-8 lg:col-span-6"
          >
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#00D4C8]">
              WHAT ALBRACHAR DELIVERS
            </span>
            <ul className="mt-5 space-y-3.5">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-[#E2E8F0] sm:text-base"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4C8]" />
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
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A24B5]">
                KEY CAPABILITIES
              </span>
              <h2 className="font-heading text-2xl font-bold text-[#0A194E] sm:text-3xl">
                Engineering Scope
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {service.capabilities.map((cap) => (
                <div
                  key={cap}
                  className="rounded-xl border-2 border-[#0A194E]/15 bg-[#F8FAFC] p-5"
                >
                  <SharpIcon3D icon={Layers} tone="royal" size="sm" className="mb-3" />
                  <p className="text-sm font-semibold text-[#0A194E]">{cap}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="space-y-6 lg:col-span-5">
            <div className="space-y-2">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A24B5]">
                TYPICAL USE CASES
              </span>
              <h2 className="font-heading text-2xl font-bold text-[#0A194E] sm:text-3xl">
                Where It Fits Best
              </h2>
            </div>
            <div className="space-y-3">
              {service.useCases.map((uc) => (
                <div
                  key={uc}
                  className="rounded-xl border-2 border-[#0A194E] bg-white p-4 text-sm font-medium text-[#0A194E] shadow-[3px_3px_0px_#0A24B5]"
                >
                  {uc}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </SectionShell>

      {/* 6. Horizontal Tech & Engineering Reviews Marquee */}
      <SectionShell variant="soft">
        <TechAndReviewsStrip
          technologies={service.technologies}
          highlights={highlights}
        />
      </SectionShell>

      {/* 7. Related Projects */}
      {relatedProjects.length > 0 && (
        <SectionShell variant="default">
          <div className="mb-8 space-y-2">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A24B5]">
              PROVEN WORK IN THIS DOMAIN
            </span>
            <h2 className="font-heading text-2xl font-bold text-[#0A194E] sm:text-3xl">
              Related Projects &amp; Case Studies
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {relatedProjects.map((proj) => (
              <Link
                key={proj.slug}
                href={`/work/${proj.slug}`}
                className="group flex flex-col justify-between rounded-2xl border-2 border-[#0A194E] bg-white p-5 shadow-[4px_4px_0px_#0A194E] transition-transform hover:-translate-y-1"
              >
                <div className="space-y-3">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-[#0A194E]/20">
                    <Image
                      src={proj.coverImage}
                      alt={proj.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 360px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold">
                    <span className="text-[#0A24B5]">{proj.category}</span>
                    <span className="rounded bg-[#0A194E] px-2 py-0.5 text-white">
                      {proj.status}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#0A194E] group-hover:text-[#0A24B5]">
                    {proj.title}
                  </h3>
                  <p className="line-clamp-2 text-xs text-[#475569]">
                    {proj.shortDescription}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0A24B5]">
                  <span>View Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </SectionShell>
      )}

      {/* 9. Service-Specific FAQs */}
      <SectionShell variant="soft">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A24B5]">
              SERVICE FAQS
            </span>
            <h2 className="font-heading text-2xl font-bold text-[#0A194E] sm:text-3xl">
              Common Questions
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            <div className="rounded-xl border-2 border-[#0A194E] bg-white p-5">
              <h3 className="font-heading text-base font-bold text-[#0A194E]">
                How do we kick off {service.title}?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We start with a focused discovery session to map your
                operational requirements, data models, and milestone plan before
                writing production code.
              </p>
            </div>
            <div className="rounded-xl border-2 border-[#0A194E] bg-white p-5">
              <h3 className="font-heading text-base font-bold text-[#0A194E]">
                Can this integrate with our existing systems?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Yes. Every engagement is architected to connect cleanly with
                your current databases, APIs, or cloud infrastructure.
              </p>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* 10. Conversion CTA */}
      <SectionShell variant="default" compact>
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border-2 border-[#0A194E] bg-[#0A194E] p-8 text-white shadow-[6px_6px_0px_#00D4C8] sm:p-12 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">
              Need {service.title}?
            </h2>
            <p className="text-sm text-[#CBD5E1] sm:text-base">
              Tell us about your scope and timeline—we&apos;ll prepare a clear
              engineering plan.
            </p>
          </div>
          <Link
            href={`/contact?service=${encodeURIComponent(service.title)}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-[#0A194E] bg-[#F5B700] px-6 py-3.5 text-sm font-bold text-[#0A194E] transition-colors hover:bg-white"
          >
            <span>Start a Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </SectionShell>
    </>
  );
}
