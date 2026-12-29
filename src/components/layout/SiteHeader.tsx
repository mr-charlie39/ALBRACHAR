"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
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
import { Logo3D } from "@/components/ui/Logo3D";
import { MobileNavDrawer } from "./MobileNavDrawer";

export interface NavServiceItem {
  slug: string;
  title: string;
  categoryGroup: string;
  featured: boolean;
  shortOutcome?: string;
  technologies?: string[];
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
  const [hoveredServiceSlug, setHoveredServiceSlug] = useState<string | null>(
    services[0]?.slug ?? null
  );
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const activeMegaTab =
    activeTabState && activeTabState.path === pathname
      ? activeTabState.tab
      : null;
  const mobileOpen = mobileOpenPath === pathname;

  const hoveredService =
    services.find((s) => s.slug === hoveredServiceSlug) ?? services[0] ?? null;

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
      {activeMegaTab && (
        <div
          aria-hidden="true"
          onClick={() => setActiveTabState(null)}
          className="fixed inset-0 z-40 hidden bg-[#0A194E]/45 backdrop-blur-[2px] lg:block"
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
          <Link
            href="/"
            className="group flex items-center gap-2.5 focus-visible:rounded-md"
            aria-label="ALBRACHAR Home"
          >
            <Logo3D size={42} rings={false} float={false} priority decorative />
            <span className="flex flex-col leading-none">
              <span className="font-heading text-[19px] font-bold tracking-[0.16em] text-[#0A194E] transition-colors group-hover:text-[#0A24B5]">
                ALBRACHAR
              </span>
              <span className="mt-1 hidden font-mono text-[8.5px] font-semibold uppercase tracking-[0.28em] text-[#475569] sm:block">
                Building Technology
              </span>
            </span>
          </Link>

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
                      ? "bg-[#EFF6FF] text-[#0A24B5]"
                      : "text-[#0A194E] hover:bg-[#F8FAFC] hover:text-[#0A24B5]"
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
                  ? "text-[#0A24B5]"
                  : "text-[#0A194E] hover:bg-[#F8FAFC] hover:text-[#0A24B5]"
              )}
            >
              Insights
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden text-sm font-semibold text-[#0A194E] transition-colors hover:text-[#0A24B5] xl:inline-block"
            >
              Contact Us
            </Link>

            <Link
              href="/contact"
              className="group hidden items-center gap-2 rounded-lg border-2 border-[#0A194E] bg-[#0A24B5] px-4 py-2 text-sm font-semibold text-white shadow-[3px_3px_0px_#0A194E] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#0A194E] sm:inline-flex"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpenPath(pathname)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#0A194E] bg-white text-[#0A194E] shadow-[2px_2px_0px_#0A194E] lg:hidden cursor-pointer"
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
              <div className="col-span-8">
                {activeMegaTab === "services" && (
                  <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-5 space-y-2.5 border-r border-[var(--color-border)] pr-5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A24B5]">
                          Flagship Pillars
                        </span>
                        <Link
                          href="/services"
                          onClick={() => setActiveTabState(null)}
                          className="text-xs font-semibold text-[#0A194E] hover:text-[#0A24B5]"
                        >
                          View all →
                        </Link>
                      </div>
                      <div className="space-y-1.5">
                        {flagshipPillars.map((pillar) => (
                          <Link
                            key={pillar.slug}
                            href={`/services/${pillar.slug}`}
                            onMouseEnter={() => setHoveredServiceSlug(pillar.slug)}
                            onClick={() => setActiveTabState(null)}
                            className="group flex items-start gap-3 rounded-xl p-2 transition-colors hover:bg-[#EBF6FF]"
                          >
                            <SharpIcon3D icon={pillar.icon} tone="royal" size="sm" />
                            <div>
                              <div className="text-sm font-bold text-[#0A194E] group-hover:text-[#0A24B5]">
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
                      <div className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-[#475569]">
                        All 12 Core Capabilities (Hover to preview)
                      </div>
                      <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                        {services.map((service) => {
                          const isHovered = hoveredService?.slug === service.slug;
                          return (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              onMouseEnter={() => setHoveredServiceSlug(service.slug)}
                              onClick={() => setActiveTabState(null)}
                              className={cn(
                                "group flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors",
                                isHovered
                                  ? "bg-[#EBF6FF] text-[#0A24B5]"
                                  : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0A194E]"
                              )}
                            >
                              <span className="truncate">{service.title}</span>
                              <ArrowRight
                                className={cn(
                                  "h-3.5 w-3.5 shrink-0 text-[#0A24B5] transition-opacity",
                                  isHovered ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                                )}
                              />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {activeMegaTab === "solutions" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A24B5]">
                        Engineering Solutions
                      </span>
                      <Link
                        href="/solutions"
                        onClick={() => setActiveTabState(null)}
                        className="text-xs font-semibold text-[#0A194E] hover:text-[#0A24B5]"
                      >
                        Explore All Solutions →
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        {
                          title: "Custom SaaS & Web Platforms",
                          desc: "Multi-tenant Next.js, TypeScript, and PostgreSQL architectures.",
                          href: "/solutions#saas-web",
                          icon: Globe,
                        },
                        {
                          title: "RAG & AI Agent Systems",
                          desc: "Grounded knowledge assistants and automated document pipelines.",
                          href: "/solutions#ai-rag",
                          icon: Bot,
                        },
                        {
                          title: "Custom ERP & Inventory",
                          desc: "Tailored billing, multi-branch hostel, retail & clinic systems.",
                          href: "/solutions#enterprise-erp",
                          icon: Database,
                        },
                        {
                          title: "Workflow & Sales Automation",
                          desc: "Durable background jobs and CRM lead pipelines.",
                          href: "/solutions#automation",
                          icon: Layers,
                        },
                      ].map((sol) => (
                        <Link
                          key={sol.title}
                          href={sol.href}
                          onClick={() => setActiveTabState(null)}
                          className="group flex items-start gap-3.5 rounded-xl border border-[var(--color-border)] bg-[#F8FAFC] p-4 transition-colors hover:border-[#0A24B5]"
                        >
                          <SharpIcon3D icon={sol.icon} tone="navy" size="sm" />
                          <div>
                            <div className="font-heading text-sm font-bold text-[#0A194E] group-hover:text-[#0A24B5]">
                              {sol.title}
                            </div>
                            <p className="mt-1 text-xs text-[#475569]">{sol.desc}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {activeMegaTab === "industries" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A24B5]">
                        Industries We Serve
                      </span>
                      <Link
                        href="/industries"
                        onClick={() => setActiveTabState(null)}
                        className="text-xs font-semibold text-[#0A194E] hover:text-[#0A24B5]"
                      >
                        View All Industries →
                      </Link>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        "Startups & SaaS",
                        "Retail & Textile Wholesale",
                        "Healthcare & Pharmacies",
                        "Manufacturing & Industrial",
                        "Education & Hostels",
                        "Professional Services",
                      ].map((ind) => (
                        <Link
                          key={ind}
                          href="/industries"
                          onClick={() => setActiveTabState(null)}
                          className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[#F8FAFC] p-4 text-sm font-semibold text-[#0A194E] transition-colors hover:border-[#0A24B5] hover:text-[#0A24B5]"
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
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A24B5]">
                        Prioritized Portfolio &amp; R&amp;D
                      </span>
                      <Link
                        href="/work"
                        onClick={() => setActiveTabState(null)}
                        className="text-xs font-semibold text-[#0A194E] hover:text-[#0A24B5]"
                      >
                        Explore all projects →
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        {
                          title: "Ghost AI",
                          badge: "LIVE",
                          desc: "AI architecture workspace with React Flow, Liveblocks & Gemini.",
                          href: "/work/ghost-ai",
                        },
                        {
                          title: "Reelcraft",
                          badge: "LIVE",
                          desc: "Reactive Java Spring WebFlux YouTube SEO & metadata toolkit.",
                          href: "/work/reelcraft",
                        },
                        {
                          title: "Mubarak Group of Hostels",
                          badge: "COMPLETED",
                          desc: "Multi-tenant hostel ERP with Super Admin & Warden RBAC.",
                          href: "/work/mubarak-hostels",
                        },
                        {
                          title: "Quillum AI",
                          badge: "COMPLETED",
                          desc: "Citation-backed RAG document assistant on PostgreSQL pgvector.",
                          href: "/work/quillum-ai",
                        },
                      ].map((proj) => (
                        <Link
                          key={proj.title}
                          href={proj.href}
                          onClick={() => setActiveTabState(null)}
                          className="group rounded-xl border border-[var(--color-border)] bg-[#F8FAFC] p-4 transition-colors hover:border-[#0A24B5]"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-heading text-sm font-bold text-[#0A194E] group-hover:text-[#0A24B5]">
                              {proj.title}
                            </span>
                            <span className="rounded-full bg-[#0A194E] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                              {proj.badge}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs text-[#475569]">{proj.desc}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {activeMegaTab === "company" && (
                  <div className="space-y-4">
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A24B5]">
                      About ALBRACHAR
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <Link
                        href="/about"
                        onClick={() => setActiveTabState(null)}
                        className="group rounded-xl border border-[var(--color-border)] bg-[#F8FAFC] p-4 hover:border-[#0A24B5]"
                      >
                        <SharpIcon3D icon={Building2} tone="navy" size="sm" />
                        <div className="mt-3 font-heading text-sm font-bold text-[#0A194E] group-hover:text-[#0A24B5]">
                          Leadership &amp; Mission
                        </div>
                        <p className="mt-1 text-xs text-[#475569]">
                          Meet Muhammad Ali Abid, Affan Tahir &amp; Muhammad Abdullah.
                        </p>
                      </Link>
                      <Link
                        href="/insights"
                        onClick={() => setActiveTabState(null)}
                        className="group rounded-xl border border-[var(--color-border)] bg-[#F8FAFC] p-4 hover:border-[#0A24B5]"
                      >
                        <SharpIcon3D icon={FolderKanban} tone="royal" size="sm" />
                        <div className="mt-3 font-heading text-sm font-bold text-[#0A194E] group-hover:text-[#0A24B5]">
                          Engineering Insights
                        </div>
                        <p className="mt-1 text-xs text-[#475569]">
                          Articles on RAG, custom ERP, and MVP architecture.
                        </p>
                      </Link>
                      <Link
                        href="/contact"
                        onClick={() => setActiveTabState(null)}
                        className="group rounded-xl border border-[var(--color-border)] bg-[#F8FAFC] p-4 hover:border-[#0A24B5]"
                      >
                        <SharpIcon3D icon={Globe} tone="amber" size="sm" />
                        <div className="mt-3 font-heading text-sm font-bold text-[#0A194E] group-hover:text-[#0A24B5]">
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

              {/* Right Column: Live Hover Service Preview on Services Tab, or Featured Ghost AI Card */}
              {activeMegaTab === "services" && hoveredService ? (
                <div className="col-span-4 flex flex-col justify-between rounded-2xl border-2 border-[#0A194E] bg-white p-6 text-[#0A194E] shadow-[5px_5px_0px_#0A24B5]">
                  <div className="space-y-3">
                    <span className="inline-block rounded-full border border-[#0A194E] bg-[#00D4C8] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0A194E]">
                      {hoveredService.categoryGroup}
                    </span>
                    <h3 className="font-heading text-lg font-bold leading-snug">
                      {hoveredService.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#475569]">
                      {hoveredService.shortOutcome}
                    </p>
                    {hoveredService.technologies && hoveredService.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {hoveredService.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-[var(--color-border-strong)] bg-[#EBF6FF] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0A194E]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="mt-5">
                    <Link
                      href={`/services/${hoveredService.slug}`}
                      onClick={() => setActiveTabState(null)}
                      className="inline-flex items-center gap-2 rounded-lg border-2 border-[#0A194E] bg-[#0A24B5] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0A194E]"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="col-span-4 flex flex-col justify-between rounded-2xl border-2 border-[#0A194E] bg-[#0A194E] p-6 text-white shadow-[4px_4px_0px_#00D4C8]">
                  <div className="space-y-3">
                    <span className="inline-block rounded-md bg-[#F5B700] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0A194E]">
                      FEATURED PLATFORM · LIVE
                    </span>
                    <h3 className="font-heading text-xl font-bold">
                      Ghost AI Architecture Workspace
                    </h3>
                    <p className="text-xs leading-relaxed text-[#CBD5E1]">
                      Explore our live AI-powered architecture diagramming &amp;
                      collaboration platform built with React Flow, Liveblocks,
                      and Google Gemini.
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link
                      href="/work/ghost-ai"
                      onClick={() => setActiveTabState(null)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0A24B5] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#00D4C8] hover:text-[#0A194E]"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}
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
