import type { Metadata } from "next";
import { SectionShell } from "@/components/ui/section-shell";

export const metadata: Metadata = {
  title: "Terms of Service | ALBRACHAR",
  description: "Terms of Service for ALBRACHAR.",
  alternates: { canonical: "/terms" },
  openGraph: { url: "/terms" },
};

export default function TermsPage() {
  return (
    <SectionShell variant="default" className="pt-[136px]">
      <article className="mx-auto max-w-3xl space-y-6">
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
          LEGAL
        </span>
        <h1 className="font-heading text-4xl font-bold text-[var(--color-text)]">
          Terms of Service
        </h1>
        <p className="text-sm text-[var(--color-muted)]">
          Last updated: December 2026
        </p>
        <div className="space-y-4 text-base leading-relaxed text-[var(--color-muted)]">
          <p>
            By accessing ALBRACHAR, you agree to use this website for lawful
            informational and consultation purposes. All brand assets, copy, and
            technical descriptions belong to ALBRACHAR unless otherwise
            stated.
          </p>
          <p>
            Project engagements, deliverables, timelines, and intellectual
            property ownership are governed by separate written statements of
            work executed between ALBRACHAR and each client.
          </p>
          <p>
            For questions regarding these terms, contact{" "}
            <a
              href="mailto:contact@albrachar.dev"
              className="text-[var(--color-primary-bright)] hover:underline"
            >
              contact@albrachar.dev
            </a>
            .
          </p>
        </div>
      </article>
    </SectionShell>
  );
}
