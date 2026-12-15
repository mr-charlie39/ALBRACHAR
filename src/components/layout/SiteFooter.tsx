import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, ArrowUpRight, ArrowRight, Globe, Sparkles } from "lucide-react";
import { SharpIcon3D } from "@/components/ui/SharpIcon3D";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-[#0A194E] bg-white text-[#475569]">
      {/* Brochure Page 14 Inspired Royal Blue Action Band */}
      <div className="border-b-2 border-[#0A194E] bg-[#0A24B5] text-white">
        <div className="mx-auto grid max-w-[1340px] items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:px-14">
          <div className="space-y-4 lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0A194E] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#00D4C8]">
              <Sparkles className="h-3.5 w-3.5 text-[#F5B700]" />
              <span>ALBRACHAR.DEV · ENGINEERING INTELLIGENCE</span>
            </div>
            <h2 className="font-heading text-3xl font-bold leading-tight sm:text-4xl">
              Let&apos;s Build Something{" "}
              <span className="text-[#00D4C8]">Extraordinary.</span>
            </h2>
            <div className="flex flex-wrap items-center gap-6 pt-1 text-sm text-[#E2E8F0]">
              <a
                href="mailto:contact@albrachar.dev"
                className="inline-flex items-center gap-2 font-medium hover:text-[#00D4C8]"
              >
                <Mail className="h-4 w-4 text-[#F5B700]" />
                <span>contact@albrachar.dev</span>
              </a>
              <span className="inline-flex items-center gap-2 font-mono text-xs">
                <MapPin className="h-4 w-4 text-[#00D4C8]" />
                <span>Gujrat, Punjab, Pakistan</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="flex items-center justify-between gap-4 rounded-2xl border-2 border-[#0A194E] bg-white p-5 text-[#0A194E] shadow-[5px_5px_0px_#00D4C8]">
              <div className="space-y-1">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0A24B5]">
                  DIRECT CONSULTATION
                </div>
                <div className="font-heading text-base font-bold">
                  Start Your Project
                </div>
                <p className="text-xs text-[#475569]">
                  Scope software, AI, or ERP with our founders.
                </p>
              </div>
              <Link
                href="/contact"
                aria-label="Start a project"
                className="shrink-0"
              >
                <SharpIcon3D icon={ArrowRight} tone="amber" size="md" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main White Structured Footer */}
      <div className="mx-auto max-w-[1340px] px-5 py-14 sm:px-8 lg:px-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand Positioning */}
          <div className="space-y-4 lg:col-span-4">
            <Link href="/" className="inline-block">
              <Image
                src="/brand/albrachar-logo-horizontal-light.svg"
                alt="ALBRACHAR.DEV"
                width={184}
                height={36}
                className="h-8 w-auto"
              />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#475569]">
              Building technology. Empowering businesses. Creating the future.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-border-strong)] bg-[#EBF6FF] px-3 py-1.5 font-mono text-xs font-semibold text-[#0A194E]">
              <Globe className="h-3.5 w-3.5 text-[#0A24B5]" />
              <span>albrachar.dev</span>
            </div>
          </div>

          {/* Col 2: Core Services */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A194E]">
              Core Services
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/services/website-and-web-application-development"
                  className="transition-colors hover:text-[#0A24B5]"
                >
                  Web Application Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ai-solutions-and-ai-agent-development"
                  className="transition-colors hover:text-[#0A24B5]"
                >
                  AI Solutions &amp; Agents
                </Link>
              </li>
              <li>
                <Link
                  href="/services/erp-and-crm-development"
                  className="transition-colors hover:text-[#0A24B5]"
                >
                  ERP &amp; CRM Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/cloud-solutions-and-devops"
                  className="transition-colors hover:text-[#0A24B5]"
                >
                  Cloud Solutions &amp; DevOps
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 font-bold text-[#0A24B5] hover:underline"
                >
                  <span>All 12 Services</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div className="space-y-3 lg:col-span-2">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A194E]">
              Company
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="transition-colors hover:text-[#0A24B5]">
                  About &amp; Leadership
                </Link>
              </li>
              <li>
                <Link href="/work" className="transition-colors hover:text-[#0A24B5]">
                  Portfolio &amp; Work
                </Link>
              </li>
              <li>
                <Link href="/insights" className="transition-colors hover:text-[#0A24B5]">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-[#0A24B5]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Featured Work */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A194E]">
              Featured Platforms
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/work/ghost-ai"
                  className="inline-flex items-center gap-1.5 font-medium text-[#0A194E] transition-colors hover:text-[#0A24B5]"
                >
                  <span>Ghost AI (Live)</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#059669]" />
                </Link>
              </li>
              <li>
                <Link
                  href="/work/quillum-ai"
                  className="transition-colors hover:text-[#0A24B5]"
                >
                  Quillum AI (RAG Concept)
                </Link>
              </li>
              <li>
                <Link
                  href="/work/al-haq-cloth-house-erp"
                  className="transition-colors hover:text-[#0A24B5]"
                >
                  Al-Haq Cloth House ERP
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Solid Midnight Navy Legal Strip */}
      <div className="bg-[#0A194E] text-[#CBD5E1]">
        <div className="mx-auto flex max-w-[1340px] flex-col items-start justify-between gap-4 px-5 py-5 text-xs sm:flex-row sm:items-center sm:px-8 lg:px-14">
          <p>© 2026 ALBRACHAR.DEV. All rights reserved. Gujrat, Punjab, Pakistan.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
