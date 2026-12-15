"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ArrowRight,
  Menu,
  Globe,
  Bot,
  Database,
  Megaphone,
  Layers,
  Factory,
  FolderKanban,
  Building2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SharpIcon3D } from "@/components/ui/SharpIcon3D";
import { MobileNavDrawer } from "./MobileNavDrawer";

export interface NavServiceItem {
  slug: string;
  title: string;
  categoryGroup: string;
  featured: boolean;
}

type MegaTabKey = "services" | "solutions" | "industries" | "projects" | "company";

const megaTabs: Array<{ key: MegaTabKey; label: string }> = [
  { key: "services", label: "Services" },
  { key: "solutions", label: "Solutions" },
  { key: "industries", label: "Industries" },
  { key: "projects", label: "Projects" },
  { key: "company", label: "Company" },
];

const flagshipPillars = [
  {
    title: "Software & Web Development",
    description: "Next.js, TypeScript, Spring Boot & scalable web platforms.",
    slug: "website-and-web-application-development",
    icon: Globe,
  },
  {
    title: "AI Solutions & Automation",
    description: "RAG knowledge assistants, AI agents & workflow pipelines.",
    slug: "ai-solutions-and-ai-agent-development",
    icon: Bot,
  },
  {
    title: "Enterprise Business Solutions",
    description: "Custom ERP, CRM, inventory & cloud DevOps infrastructure.",
    slug: "erp-and-crm-development",
    icon: Database,
  },
  {
    title: "Digital Marketing & Growth",
    description: "Technical SEO, B2B lead pipelines, branding & motion.",
    slug: "digital-marketing-and-social-media-management",
    icon: Megaphone,
  },
];

export function SiteHeader({ services }: { services: NavServiceItem[] }) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTabState, setActiveTabState] = useState<{
    tab: MegaTabKey;
    path: string;
  } | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const activeMegaTab =
    activeTabState && activeTabState.path === pathname
      ? activeTabState.tab
      : null;
  const mobileOpen = mobileOpenPath === pathname;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!activeMegaTab) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveTabState(null);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setActiveTabState(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [activeMegaTab]);

  const toggleTab = (tab: MegaTabKey) => {
    setActiveTabState((prev) =>
      prev && prev.tab === tab && prev.path === pathname
        ? null
        : { tab, path: pathname }
    );
  };

  return (
    <>
      {/* Dimming Backdrop when Mega-Menu is Open */}
      {activeMegaTab && (
        <div
          aria-hidden="true"
          onClick={() => setActiveTabState(null)}
          className="fixed inset-0 z-40 hidden bg-[#101827]/45 backdrop-blur-[2px] lg:block"
        />
      )}

      <header
        ref={menuRef}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 border-b border-[var(--color-border)] bg-white/95 backdrop-blur-md transition-all duration-200",
          isScrolled ? "h-[68px] shadow-sm" : "h-[82px]"
        )}
      >
        <div className="mx-auto flex h-full max-w-[1340px] items-center justify-between px-5 sm:px-8 lg:px-14">
          {/* Left: Light-Surface SVG Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 focus-visible:rounded-md"
            aria-label="ALBRACHAR.DEV Home"
          >
            <Image
              src="/brand/albrachar-logo-horizontal-light.svg"
              alt="ALBRACHAR.DEV"
              width={180}
              height={36}
              priority
              className="h-8 w-auto sm:h-9"
            />
          </Link>

          {/* Center: Multi-Tab Mega-Menu Triggers */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {megaTabs.map((item) => {
              const isOpen = activeMegaTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls="mega-menu-panel"
                  onClick={() => toggleTab(item.key)}
                  className={cn(
                    "flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors cursor-pointer",
                    isOpen
                      ? "bg-[#EFF6FF] text-[#2563EB]"
                      : "text-[#101827] hover:bg-[#F8FAFC] hover:text-[#2563EB]"
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
              );
            })}

            <Link
              href="/insights"
              className={cn(
                "rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors",
                pathname.startsWith("/insights")
                  ? "text-[#2563EB]"
                  : "text-[#101827] hover:bg-[#F8FAFC] hover:text-[#2563EB]"
              )}
            >
              Insights
            </Link>
          </nav>

          {/* Right: Contact & Primary Solid Electric Blue CTA */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden text-sm font-semibold text-[#101827] transition-colors hover:text-[#2563EB] xl:inline-block"
            >
              Contact Us
            </Link>

            <Link
              href="/contact"
              className="group hidden items-center gap-2 rounded-lg border-2 border-[#101827] bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white shadow-[3px_3px_0px_#101827] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#1D4ED8] sm:inline-flex"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpenPath(pathname)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#101827] bg-white text-[#101827] shadow-[2px_2px_0px_#101827] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mega-Menu Panel */}
        {activeMegaTab && (
          <div
            id="mega-menu-panel"
            role="region"
            aria-label={`${activeMegaTab} menu`}
            className="hidden border-t border-[var(--color-border)] bg-white shadow-2xl lg:block"
          >
            <div className="mx-auto grid max-w-[1340px] grid-cols-12 gap-8 px-14 py-8">
              {/* Left Links Area */}
              <div className="col-span-8">
                {activeMegaTab === "services" && (
                  <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-5 space-y-3 border-r border-[var(--color-border)] pr-6">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                          Flagship Pillars
                        </span>
                        <Link
                          href="/services"
                          onClick={() => setActiveTabState(null)}
                          className="text-xs font-semibold text-[#101827] hover:text-[#2563EB]"
                        >
                          View all →
                        </Link>
                      </div>
                      <div className="space-y-2">
                        {flagshipPillars.map((pillar) => (
                          <Link
                            key={pillar.slug}
                            href={`/services/${pillar.slug}`}
                            onClick={() => setActiveTabState(null)}
                            className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#F8FAFC]"
                          >
                            <SharpIcon3D
                              icon={pillar.icon}
                              tone="blue"
                              size="sm"
                            />
                            <div>
                              <div className="text-sm font-bold text-[#101827] group-hover:text-[#2563EB]">
                                {pillar.title}
                              </div>
                              <div className="text-xs text-[#475569]">
                                {pillar.description}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-7">
                      <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                        All 12 Core Capabilities
                      </div>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                        {services.map((service) => (
                          <Link
                            key={service.slug}
                            href={`/services/${service.slug}`}
                            onClick={() => setActiveTabState(null)}
                            className="group flex items-center justify-between rounded-lg px-2.5 py-2 text-sm font-medium text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#101827]"
                          >
                            <span className="truncate">{service.title}</span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#2563EB] opacity-0 transition-opacity group-hover:opacity-100" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeMegaTab === "solutions" && (
                  <div className="space-y-4">
                    <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                      Engineering Solutions
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        {
                          title: "Custom SaaS & Web Platforms",
                          desc: "Multi-tenant Next.js, TypeScript, and PostgreSQL architectures.",
                          href: "/services/website-and-web-application-development",
                          icon: Globe,
                        },
                        {
                          title: "RAG & AI Agent Systems",
                          desc: "Grounded knowledge assistants and automated document pipelines.",
                          href: "/services/ai-solutions-and-ai-agent-development",
                          icon: Bot,
                        },
                        {
                          title: "Custom ERP & Inventory",
                          desc: "Tailored billing, batch tracking, and ledger systems.",
                          href: "/services/erp-and-crm-development",
                          icon: Database,
                        },
                        {
                          title: "Workflow & Sales Automation",
                          desc: "Durable background jobs and CRM lead pipelines.",
                          href: "/services/business-process-automation",
                          icon: Layers,
                        },
                      ].map((sol) => (
                        <Link
                          key={sol.title}
                          href={sol.href}
                          onClick={() => setActiveTabState(null)}
                          className="group flex items-start gap-3.5 rounded-xl border border-[var(--color-border)] bg-[#F8FAFC] p-4 transition-colors hover:border-[#2563EB]"
                        >
                          <SharpIcon3D icon={sol.icon} tone="navy" size="sm" />
                          <div>
                            <div className="font-heading text-sm font-bold text-[#101827] group-hover:text-[#2563EB]">
                              {sol.title}
                            </div>
                            <p className="mt-1 text-xs text-[#475569]">
                              {sol.desc}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {activeMegaTab === "industries" && (
                  <div className="space-y-4">
                    <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                      Industries We Serve
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        "Startups & SaaS",
                        "Retail & Textile Wholesale",
                        "Healthcare & Pharmacies",
                        "Manufacturing & Industrial",
                        "Education & Institutions",
                        "Professional Services",
                      ].map((ind) => (
                        <Link
                          key={ind}
                          href="/#industries"
                          onClick={() => setActiveTabState(null)}
                          className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[#F8FAFC] p-4 text-sm font-semibold text-[#101827] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                        >
                          <SharpIcon3D icon={Factory} tone="amber" size="sm" />
                          <span>{ind}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {activeMegaTab === "projects" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                        Selected Portfolio &amp; R&amp;D
                      </span>
                      <Link
                        href="/work"
                        onClick={() => setActiveTabState(null)}
                        className="text-xs font-semibold text-[#101827] hover:text-[#2563EB]"
                      >
                        Explore all 11 projects →
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        {
                          title: "Ghost AI",
                          badge: "LIVE",
                          desc: "Collaborative AI workflow canvas built with React Flow, Liveblocks & Gemini.",
                          href: "/work/ghost-ai",
                        },
                        {
                          title: "Task Manager",
                          badge: "LIVE",
                          desc: "Fast browser-based productivity and task prioritization tool.",
                          href: "/work/task-manager",
                        },
                        {
                          title: "Quillum AI",
                          badge: "CONCEPT",
                          desc: "Citation-backed RAG knowledge workspace on PostgreSQL pgvector.",
                          href: "/work/quillum-ai",
                        },
                        {
                          title: "Al-Haq Cloth House ERP",
                          badge: "CONCEPT",
                          desc: "Textile lot, meterage inventory, and supplier ledger ERP.",
                          href: "/work/al-haq-cloth-house-erp",
                        },
                      ].map((proj) => (
                        <Link
                          key={proj.title}
                          href={proj.href}
                          onClick={() => setActiveTabState(null)}
                          className="group rounded-xl border border-[var(--color-border)] bg-[#F8FAFC] p-4 transition-colors hover:border-[#2563EB]"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-heading text-sm font-bold text-[#101827] group-hover:text-[#2563EB]">
                              {proj.title}
                            </span>
                            <span className="rounded-full bg-[#101827] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                              {proj.badge}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs text-[#475569]">
                            {proj.desc}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {activeMegaTab === "company" && (
                  <div className="space-y-4">
                    <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                      About ALBRACHAR.DEV
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <Link
                        href="/about"
                        onClick={() => setActiveTabState(null)}
                        className="group rounded-xl border border-[var(--color-border)] bg-[#F8FAFC] p-4 hover:border-[#2563EB]"
                      >
                        <SharpIcon3D icon={Building2} tone="navy" size="sm" />
                        <div className="mt-3 font-heading text-sm font-bold text-[#101827] group-hover:text-[#2563EB]">
                          Leadership &amp; Mission
                        </div>
                        <p className="mt-1 text-xs text-[#475569]">
                          Meet Muhammad Ali Abid, Affan Tahir &amp; Muhammad
                          Abdullah.
                        </p>
                      </Link>
                      <Link
                        href="/insights"
                        onClick={() => setActiveTabState(null)}
                        className="group rounded-xl border border-[var(--color-border)] bg-[#F8FAFC] p-4 hover:border-[#2563EB]"
                      >
                        <SharpIcon3D
                          icon={FolderKanban}
                          tone="blue"
                          size="sm"
                        />
                        <div className="mt-3 font-heading text-sm font-bold text-[#101827] group-hover:text-[#2563EB]">
                          Engineering Insights
                        </div>
                        <p className="mt-1 text-xs text-[#475569]">
                          Articles on RAG, custom ERP, and MVP architecture.
                        </p>
                      </Link>
                      <Link
                        href="/contact"
                        onClick={() => setActiveTabState(null)}
                        className="group rounded-xl border border-[var(--color-border)] bg-[#F8FAFC] p-4 hover:border-[#2563EB]"
                      >
                        <SharpIcon3D icon={Globe} tone="amber" size="sm" />
                        <div className="mt-3 font-heading text-sm font-bold text-[#101827] group-hover:text-[#2563EB]">
                          Contact &amp; HQ
                        </div>
                        <p className="mt-1 text-xs text-[#475569]">
                          Gujrat, Punjab, Pakistan · contact@albrachar.dev
                        </p>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Right: Solid Midnight Navy Featured Destination Card (Zero Gradient) */}
              <div className="col-span-4 flex flex-col justify-between rounded-2xl border-2 border-[#101827] bg-[#101827] p-6 text-white shadow-[4px_4px_0px_#2563EB]">
                <div className="space-y-3">
                  <span className="inline-block rounded-md bg-[#F59E0B] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#101827]">
                    FEATURED PLATFORM · LIVE
                  </span>
                  <h3 className="font-heading text-xl font-bold">
                    Ghost AI Collaborative Canvas
                  </h3>
                  <p className="text-xs leading-relaxed text-[#CBD5E1]">
                    Explore our live multi-user AI design and workflow platform
                    powered by Next.js, React Flow, Liveblocks, and Google
                    Gemini.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <Link
                    href="/work/ghost-ai"
                    onClick={() => setActiveTabState(null)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      <MobileNavDrawer
        open={mobileOpen}
        onClose={() => setMobileOpenPath(null)}
        services={services}
      />
    </>
  );
}
