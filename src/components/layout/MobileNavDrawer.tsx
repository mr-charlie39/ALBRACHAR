"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X, ChevronDown, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo3D } from "@/components/ui/Logo3D";
import type { NavServiceItem } from "./SiteHeader";

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  services: NavServiceItem[];
}

export function MobileNavDrawer({
  open,
  onClose,
  services,
}: MobileNavDrawerProps) {
  const [servicesExpanded, setServicesExpanded] = useState(false);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-[60] lg:hidden"
    >
      <div
        className="fixed inset-0 bg-[#0A194E]/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col border-l-2 border-[#0A194E] bg-white shadow-2xl">
        <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-[var(--color-border)] px-5">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-2.5"
            aria-label="ALBRACHAR Home"
          >
            <Logo3D size={38} rings={false} decorative />
            <span className="font-heading text-[17px] font-bold tracking-[0.16em] text-[#0A194E]">
              ALBRACHAR
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#0A194E] bg-white text-[#0A194E] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav
          aria-label="Mobile Navigation Links"
          className="flex-1 overflow-y-auto px-5 py-6 space-y-1.5"
        >
          <Link
            href="/"
            onClick={onClose}
            className="block rounded-lg px-3 py-2.5 text-base font-semibold text-[#0A194E] hover:bg-[#EBF6FF]"
          >
            Home
          </Link>

          {/* Expandable Services Accordion */}
          <div className="rounded-xl border border-[var(--color-border)] bg-[#F8FAFC]">
            <button
              type="button"
              onClick={() => setServicesExpanded((prev) => !prev)}
              aria-expanded={servicesExpanded}
              className="flex w-full items-center justify-between px-3 py-2.5 text-base font-semibold text-[#0A194E] cursor-pointer"
            >
              <span>Services</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-200",
                  servicesExpanded && "rotate-180"
                )}
              />
            </button>

            {servicesExpanded && (
              <div className="border-t border-[var(--color-border)] px-3 py-2 space-y-1">
                <Link
                  href="/services"
                  onClick={onClose}
                  className="block rounded-md px-2 py-1.5 text-sm font-bold text-[#0A24B5] hover:bg-white"
                >
                  All Services Overview →
                </Link>
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    onClick={onClose}
                    className="block rounded-md px-2 py-1.5 text-sm text-[#475569] hover:bg-white hover:text-[#0A194E]"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/solutions"
            onClick={onClose}
            className="block rounded-lg px-3 py-2.5 text-base font-semibold text-[#0A194E] hover:bg-[#EBF6FF]"
          >
            Solutions
          </Link>
          <Link
            href="/industries"
            onClick={onClose}
            className="block rounded-lg px-3 py-2.5 text-base font-semibold text-[#0A194E] hover:bg-[#EBF6FF]"
          >
            Industries
          </Link>
          <Link
            href="/work"
            onClick={onClose}
            className="block rounded-lg px-3 py-2.5 text-base font-semibold text-[#0A194E] hover:bg-[#EBF6FF]"
          >
            Projects &amp; Work
          </Link>
          <Link
            href="/about"
            onClick={onClose}
            className="block rounded-lg px-3 py-2.5 text-base font-semibold text-[#0A194E] hover:bg-[#EBF6FF]"
          >
            Company &amp; Leadership
          </Link>
          <Link
            href="/insights"
            onClick={onClose}
            className="block rounded-lg px-3 py-2.5 text-base font-semibold text-[#0A194E] hover:bg-[#EBF6FF]"
          >
            Insights
          </Link>
          <Link
            href="/contact"
            onClick={onClose}
            className="block rounded-lg px-3 py-2.5 text-base font-semibold text-[#0A194E] hover:bg-[#EBF6FF]"
          >
            Contact Us
          </Link>
        </nav>

        <div className="shrink-0 border-t border-[var(--color-border)] p-5">
          <Link
            href="/contact"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-[#0A194E] bg-[#0A24B5] px-4 py-3 text-sm font-semibold text-white shadow-[3px_3px_0px_#0A194E]"
          >
            <span>Start a Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
