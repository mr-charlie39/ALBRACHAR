import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Clock } from "lucide-react";
import { SectionShell } from "@/components/ui/section-shell";
import { ContactForm } from "@/components/contact/ContactForm";
import { Logo3D } from "@/components/ui/Logo3D";

export const metadata: Metadata = {
  title: "Contact & Consultation | ALBRACHAR",
  description:
    "Start a conversation with ALBRACHAR about custom software, AI systems, enterprise ERP, or digital growth.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-[var(--color-bg)] bg-tech-grid pt-[132px] pb-16 sm:pt-[152px] sm:pb-20">
        <div className="mx-auto flex max-w-[1340px] items-center justify-between gap-10 px-5 sm:px-8 lg:px-14">
          <div className="max-w-3xl space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
              START A CONVERSATION
            </span>
            <h1 className="font-heading text-4xl font-bold leading-tight text-[var(--color-text)] sm:text-5xl lg:text-6xl">
              Let&apos;s Scope What You&apos;re Building.
            </h1>
            <p className="text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
              Share your operational challenge, product idea, or engineering
              timeline. Our founding team reviews every submission directly.
            </p>
          </div>
          <div className="hidden shrink-0 pr-4 lg:block">
            <Logo3D size={144} scrollLinked decorative />
          </div>
        </div>
      </section>

      <SectionShell variant="navy">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Direct Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]/80 p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <Mail className="mt-1 h-5 w-5 text-[var(--color-primary-bright)]" />
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-[var(--color-muted)]">
                    DIRECT EMAIL
                  </div>
                  <a
                    href="mailto:contact@albrachar.dev"
                    className="mt-1 block text-base font-semibold text-[var(--color-text)] hover:text-[var(--color-primary-bright)]"
                  >
                    contact@albrachar.dev
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-5 w-5 text-[var(--color-accent)]" />
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-[var(--color-muted)]">
                    HEADQUARTERS
                  </div>
                  <p className="mt-1 text-base font-medium text-[var(--color-text)]">
                    Gujrat, Punjab, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-1 h-5 w-5 text-[var(--color-success)]" />
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-[var(--color-muted)]">
                    RESPONSE CADENCE
                  </div>
                  <p className="mt-1 text-sm text-[var(--color-muted)]">
                    Initial engineering review within 1–2 business days.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: RHF + Zod Contact Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-sm text-[var(--color-muted)]">
                  Loading consultation form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
