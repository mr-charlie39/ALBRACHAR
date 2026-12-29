import type { Metadata } from "next";
import { SectionShell } from "@/components/ui/section-shell";

export const metadata: Metadata = {
  title: "Privacy Policy | ALBRACHAR",
  description: "Privacy Policy for ALBRACHAR website and consultation inquiries.",
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <SectionShell variant="default" className="pt-[136px]">
      <article className="mx-auto max-w-3xl space-y-6">
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
          LEGAL
        </span>
        <h1 className="font-heading text-4xl font-bold text-[var(--color-text)]">
          Privacy Policy
        </h1>
        <p className="text-sm text-[var(--color-muted)]">
          Last updated: December 2026
        </p>
        <div className="space-y-4 text-base leading-relaxed text-[var(--color-muted)]">
          <p>
            ALBRACHAR respects your privacy. When you submit a project
            inquiry through our contact form, we collect your name, work email
            address, organization name, service interest, and project details
            solely to evaluate and respond to your consultation request.
          </p>
          <p>
            We do not sell, rent, or trade your contact information with third
            parties. Inquiry records are stored securely in our PostgreSQL
            database and accessed only by authorized ALBRACHAR team members.
          </p>
          <p>
            To request deletion or correction of your submitted information,
            email{" "}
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
