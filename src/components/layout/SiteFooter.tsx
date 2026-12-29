"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Mail,
  ArrowRight,
  ArrowUp,
  ChevronRight,
  LayoutGrid,
  Users,
  Zap,
  Sparkles,
  Check,
} from "lucide-react";
import { SharpIcon3D } from "@/components/ui/SharpIcon3D";
import { Logo3D } from "@/components/ui/Logo3D";

function LinkedInGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

function GitHubGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23C2 16.75 4.87 20.59 8.84 21.95C9.34 22.04 9.52 21.73 9.52 21.46C9.52 21.22 9.51 20.43 9.51 19.58C7 20.05 6.35 18.95 6.15 18.38C6.04 18.09 5.55 17.2 5.13 16.96C4.78 16.77 4.28 16.3 5.12 16.29C5.91 16.28 6.48 17.03 6.67 17.34C7.58 18.9 9.03 18.46 9.61 18.19C9.7 17.52 9.96 17.07 10.25 16.81C8.03 16.55 5.71 15.67 5.71 11.77C5.71 10.66 6.1 9.74 6.74 9.03C6.64 8.77 6.29 7.71 6.84 6.29C6.84 6.29 7.68 6.02 9.59 7.34C10.39 7.11 11.24 7 12.09 7C12.94 7 13.79 7.11 14.59 7.34C16.5 6.01 17.34 6.29 17.34 6.29C17.89 7.71 17.54 8.77 17.44 9.03C18.08 9.74 18.47 10.65 18.47 11.77C18.47 15.68 16.14 16.55 13.92 16.81C14.29 17.13 14.61 17.75 14.61 18.72C14.61 20.1 14.6 21.11 14.6 21.46C14.6 21.73 14.78 22.05 15.29 21.95C19.13 20.59 22 16.75 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function YouTubeGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
    </svg>
  );
}

function XGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.24 2.25H21.55L14.32 10.51L22.82 21.75H16.17L10.96 14.93L5 21.75H1.69L9.42 12.91L1.25 2.25H8.07L12.78 8.48L18.24 2.25ZM17.08 19.77H18.91L7.08 4.13H5.11L17.08 19.77Z" />
    </svg>
  );
}

function DiscordGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4C14.81 4.34 14.6 4.79 14.45 5.15C12.87 4.91 11.3 4.91 9.75 5.15C9.6 4.79 9.38 4.34 9.19 4C7.68 4.26 6.24 4.71 4.91 5.33C2.2 9.41 1.47 13.38 1.83 17.3C3.61 18.62 5.34 19.42 7.04 19.95C7.46 19.37 7.84 18.76 8.16 18.12C7.54 17.89 6.95 17.6 6.39 17.27C6.54 17.16 6.68 17.05 6.82 16.93C10.22 18.51 13.92 18.51 17.28 16.93C17.42 17.05 17.56 17.16 17.71 17.27C17.15 17.6 16.56 17.89 15.94 18.12C16.26 18.76 16.64 19.37 17.06 19.95C18.76 19.42 20.49 18.62 22.27 17.3C22.7 12.75 21.54 8.81 19.27 5.33ZM8.68 14.89C7.67 14.89 6.84 13.95 6.84 12.81C6.84 11.67 7.65 10.73 8.68 10.73C9.71 10.73 10.54 11.67 10.52 12.81C10.52 13.95 9.71 14.89 8.68 14.89ZM15.42 14.89C14.41 14.89 13.58 13.95 13.58 12.81C13.58 11.67 14.39 10.73 15.42 10.73C16.45 10.73 17.28 11.67 17.26 12.81C17.26 13.95 16.45 14.89 15.42 14.89Z" />
    </svg>
  );
}

const socialLinks = [
  { label: "LinkedIn", icon: LinkedInGlyph, href: "/contact" },
  { label: "GitHub", icon: GitHubGlyph, href: "https://github.com/mr-charlie39", external: true },
  { label: "YouTube", icon: YouTubeGlyph, href: "/contact" },
  { label: "X", icon: XGlyph, href: "/contact" },
  { label: "Discord", icon: DiscordGlyph, href: "/contact" },
];

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t-2 border-[#0A194E] bg-[#060D1E] text-[#CBD5E1]">
      {/* Top Royal Blue Action Band */}
      <div className="border-b-2 border-[#0A194E] bg-[#0A24B5] text-white">
        <div className="mx-auto grid max-w-[1340px] items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:px-14">
          <div className="space-y-4 lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0A194E] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#00D4C8]">
              <Sparkles className="h-3.5 w-3.5 text-[#F5B700]" />
              <span>ALBRACHAR · ENGINEERING INTELLIGENCE</span>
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

      {/* Main Dark Midnight Navy Footer (Matches Reference Design) */}
      <div className="relative overflow-hidden">
        {/* Subtle Geometric Corner Accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-16 w-16 bg-[#0A24B5]/25"
          style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-14 w-14 bg-[#2563EB]/30"
          style={{ clipPath: "polygon(0 0, 100% 100%, 0 100%)" }}
        />

        <div className="relative mx-auto max-w-[1340px] px-5 pt-14 pb-10 sm:px-8 lg:px-14">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Col 1: Brand, Tagline & Social Icons */}
            <div className="space-y-5 lg:col-span-3">
              <Link
                href="/"
                className="group inline-flex items-center gap-3.5"
                aria-label="ALBRACHAR Home"
              >
                <Logo3D
                  size={64}
                  variant="plate"
                  rings={false}
                  scrollLinked
                  decorative
                />
                <span className="flex flex-col leading-none">
                  <span className="font-heading text-xl font-bold tracking-[0.16em] text-white transition-colors group-hover:text-[#00D4C8]">
                    ALBRACHAR
                  </span>
                  <span className="mt-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.28em] text-[#94A3B8]">
                    Building Technology
                  </span>
                </span>
              </Link>
              <p className="text-sm leading-relaxed text-[#94A3B8]">
                Building technology. Empowering businesses. Creating the future.
              </p>
              <div className="h-0.5 w-10 bg-[#00D4C8]" />
              <div className="flex items-center gap-2.5 pt-1">
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  if (item.external) {
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0F172A] text-[#CBD5E1] transition-colors hover:border-[#00D4C8] hover:text-[#00D4C8]"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    );
                  }
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      aria-label={item.label}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0F172A] text-[#CBD5E1] transition-colors hover:border-[#00D4C8] hover:text-[#00D4C8]"
                    >
                      <Icon className="h-4 w-4" />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Col 2: Services */}
            <div className="space-y-4 lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-6">
              <div className="flex items-center gap-2 text-white">
                <LayoutGrid className="h-4 w-4 text-[#00D4C8]" />
                <h3 className="font-heading text-sm font-bold">Services</h3>
              </div>
              <ul className="space-y-2.5 text-xs text-[#94A3B8]">
                <li>
                  <Link
                    href="/services/website-and-web-application-development"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>Web Application Development</span>
                    <ChevronRight className="h-3 w-3 text-[#475569] group-hover:text-[#00D4C8]" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/ai-solutions-and-ai-agent-development"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>AI Solutions &amp; Agents</span>
                    <ChevronRight className="h-3 w-3 text-[#475569] group-hover:text-[#00D4C8]" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/erp-and-crm-development"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>ERP &amp; CRM Development</span>
                    <ChevronRight className="h-3 w-3 text-[#475569] group-hover:text-[#00D4C8]" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/cloud-solutions-and-devops"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>Cloud Solutions &amp; DevOps</span>
                    <ChevronRight className="h-3 w-3 text-[#475569] group-hover:text-[#00D4C8]" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/digital-marketing-and-social-media-management"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>Digital Marketing &amp; SEO</span>
                    <ChevronRight className="h-3 w-3 text-[#475569] group-hover:text-[#00D4C8]" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Company */}
            <div className="space-y-4 lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-6">
              <div className="flex items-center gap-2 text-white">
                <Users className="h-4 w-4 text-[#00D4C8]" />
                <h3 className="font-heading text-sm font-bold">Company</h3>
              </div>
              <ul className="space-y-2.5 text-xs text-[#94A3B8]">
                <li>
                  <Link
                    href="/about"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>About &amp; Leadership</span>
                    <ChevronRight className="h-3 w-3 text-[#475569] group-hover:text-[#00D4C8]" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/work"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>Portfolio &amp; Work</span>
                    <ChevronRight className="h-3 w-3 text-[#475569] group-hover:text-[#00D4C8]" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/insights"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>Insights</span>
                    <ChevronRight className="h-3 w-3 text-[#475569] group-hover:text-[#00D4C8]" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>All 12 Services</span>
                    <ChevronRight className="h-3 w-3 text-[#475569] group-hover:text-[#00D4C8]" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/work/ghost-ai"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>Ghost AI (Live)</span>
                    <ChevronRight className="h-3 w-3 text-[#475569] group-hover:text-[#00D4C8]" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 4: Quick Links */}
            <div className="space-y-4 lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-6">
              <div className="flex items-center gap-2 text-white">
                <Zap className="h-4 w-4 text-[#00D4C8]" />
                <h3 className="font-heading text-sm font-bold">Quick Links</h3>
              </div>
              <ul className="space-y-2.5 text-xs text-[#94A3B8]">
                <li>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>Start a Project</span>
                    <ChevronRight className="h-3 w-3 text-[#475569] group-hover:text-[#00D4C8]" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>Contact Us</span>
                    <ChevronRight className="h-3 w-3 text-[#475569] group-hover:text-[#00D4C8]" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>Privacy Policy</span>
                    <ChevronRight className="h-3 w-3 text-[#475569] group-hover:text-[#00D4C8]" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>Terms of Service</span>
                    <ChevronRight className="h-3 w-3 text-[#475569] group-hover:text-[#00D4C8]" />
                  </Link>
                </li>
                <li>
                  <a
                    href="/sitemap.xml"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>Sitemap</span>
                    <ChevronRight className="h-3 w-3 text-[#475569] group-hover:text-[#00D4C8]" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 5: Stay Updated */}
            <div className="space-y-4 lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-6">
              <div className="flex items-center gap-2 text-white">
                <Mail className="h-4 w-4 text-[#00D4C8]" />
                <h3 className="font-heading text-sm font-bold">Stay Updated</h3>
              </div>
              <p className="text-xs leading-relaxed text-[#94A3B8]">
                Get the latest insights, updates and tech trends.
              </p>

              <form onSubmit={handleSubscribe} className="relative">
                <div className="flex items-center rounded-full border border-white/15 bg-[#0F172A] p-1 pl-3.5 focus-within:border-[#00D4C8]">
                  <Mail className="mr-2 h-3.5 w-3.5 shrink-0 text-[#64748B]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    aria-label="Email address for updates"
                    className="w-full bg-transparent text-xs text-white placeholder:text-[#64748B] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to updates"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white transition-colors hover:bg-[#00D4C8] hover:text-[#0A194E] cursor-pointer"
                  >
                    {subscribed ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <ArrowRight className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
                {subscribed && (
                  <p className="mt-1.5 font-mono text-[11px] text-[#00D4C8]">
                    Subscribed! We&apos;ll keep you posted.
                  </p>
                )}
              </form>

              <div className="space-y-2 pt-1 text-xs text-[#94A3B8]">
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#00D4C8]" />
                  <span>Gujrat, Punjab, Pakistan</span>
                </div>
                <a
                  href="mailto:contact@albrachar.dev"
                  className="flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 text-[#00D4C8]" />
                  <span>contact@albrachar.dev</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Legal & Back-to-Top Bar */}
          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
            <p>
              © 2026{" "}
              <span className="font-semibold text-[#3B82F6]">ALBRACHAR</span>.
              All rights reserved. <span className="mx-2 text-white/20">|</span>{" "}
              Gujrat, Punjab, Pakistan.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <div className="hidden items-center gap-2 sm:flex">
                <span className="text-[11px] text-[#64748B]">Follow Us:</span>
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  if (item.external) {
                    return (
                      <a
                        key={`bottom-${item.label}`}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#0F172A] text-[#CBD5E1] transition-colors hover:border-[#00D4C8] hover:text-[#00D4C8]"
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </a>
                    );
                  }
                  return (
                    <Link
                      key={`bottom-${item.label}`}
                      href={item.href}
                      aria-label={item.label}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#0F172A] text-[#CBD5E1] transition-colors hover:border-[#00D4C8] hover:text-[#00D4C8]"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </Link>
                  );
                })}
              </div>

              <span className="hidden h-4 w-px bg-white/15 sm:inline-block" />

              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 text-xs font-semibold text-white transition-colors hover:text-[#00D4C8] cursor-pointer"
              >
                <span>Back to Top</span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#2563EB] text-white">
                  <ArrowUp className="h-3.5 w-3.5" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
