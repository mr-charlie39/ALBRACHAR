import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";
import { Logo3D } from "@/components/ui/Logo3D";

export function FinalCtaSection() {
  return (
    <SectionShell variant="soft" compact>
      <Reveal>
        <div className="rounded-2xl border-2 border-[#101827] bg-[#101827] p-8 text-white shadow-[6px_6px_0px_#2563EB] sm:p-12 lg:p-16">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#F59E0B]">
                START A PROJECT
              </span>
              <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
                Have a challenge worth solving?
              </h2>
              <p className="text-base text-[#CBD5E1] sm:text-lg">
                Let&apos;s discuss the product, platform, or digital system you
                want to build.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-7">
              <div className="hidden md:block">
                <Logo3D size={96} variant="plate" scrollLinked decorative />
              </div>
              <Link
                href="/contact"
                className="group inline-flex shrink-0 items-center gap-2 rounded-lg border-2 border-white bg-[#2563EB] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
