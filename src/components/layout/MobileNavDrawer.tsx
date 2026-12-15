"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { X, ChevronDown, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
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
  const pathname = usePathname();
  const [servicesExpanded, setServicesExpanded] = useState(false);

  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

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
      className="fixed inset-0 z-50 lg:hidden"
    >
      <div
        className="fixed inset-0 bg-[#101827]/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col border-l-2 border-[#101827] bg-white shadow-2xl">
        <div className="flex h-[68px] items-center justify-between border-b border-[var(--color-border)] px-5">
          <Image
            src="/brand/albrachar-logo-horizontal-light.svg"
            alt="ALBRACHAR.DEV"
            width={150}
            height={32}
            className="h-7 w-auto"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#101827] bg-white text-[#101827] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav
          aria-label="Mobile Navigation Links"
          className="flex-1 overflow-y-auto px-5 py-6 space-y-2"
        >
          <Link
            href="/"
            className="block rounded-lg px-3 py-2.5 text-base font-semibold text-[#101827] hover:bg-[#F8FAFC]"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="block rounded-lg px-3 py-2.5 text-base font-semibold text-[#101827] hover:bg-[#F8FAFC]"
          >
            About
          </Link>

          <div className="rounded-xl border border-[var(--color-border)] bg-[#F8FAFC]">
            <button
              type="button"
              onClick={() => setServicesExpanded((prev) => !prev)}
              aria-expanded={servicesExpanded}
              className="flex w-full items-center justify-between px-3 py-2.5 text-base font-semibold text-[#101827] cursor-pointer"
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
                  className="block rounded-md px-2 py-1.5 text-sm font-bold text-[#2563EB] hover:bg-white"
                >
                  All Services Overview →
                </Link>
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="block rounded-md px-2 py-1.5 text-sm text-[#475569] hover:bg-white hover:text-[#101827]"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/work"
            className="block rounded-lg px-3 py-2.5 text-base font-semibold text-[#101827] hover:bg-[#F8FAFC]"
          >
            Work
          </Link>
          <Link
            href="/insights"
            className="block rounded-lg px-3 py-2.5 text-base font-semibold text-[#101827] hover:bg-[#F8FAFC]"
          >
            Insights
          </Link>
          <Link
            href="/contact"
            className="block rounded-lg px-3 py-2.5 text-base font-semibold text-[#101827] hover:bg-[#F8FAFC]"
          >
            Contact
          </Link>
        </nav>

        <div className="border-t border-[var(--color-border)] p-5">
          <Link
            href="/contact"
            className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-[#101827] bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white shadow-[3px_3px_0px_#101827]"
          >
            <span>Start a Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
