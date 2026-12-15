"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";
import { SharpIcon3D, type SharpIconTone } from "@/components/ui/SharpIcon3D";

export interface HighlightItem {
  id: string;
  projectName: string;
  focusArea: string;
  summary: string;
  tag: string;
  projectSlug: string;
}

const tones: SharpIconTone[] = ["royal", "cyan", "amber", "violet"];

export function EngineeringHighlightsCarousel({
  highlights,
}: {
  highlights: HighlightItem[];
}) {
  const items = highlights.length > 0 ? [...highlights, ...highlights] : [];

  return (
    <SectionShell variant="soft" className="overflow-hidden">
      <Reveal>
        <div className="mb-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A24B5]">
              COLLABORATION &amp; ENGINEERING REVIEWS
            </span>
            <h2 className="font-heading text-3xl font-bold text-[#0A194E] sm:text-4xl">
              Engineering Behind Every Experience
            </h2>
            <p className="text-base text-[#475569]">
              Continuous architectural highlights and technical decisions across
              our live deployments and R&amp;D prototypes (hover any card to
              pause).
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border-2 border-[#0A194E] shadow-[5px_5px_0px_#0A24B5]">
              <Image
                src="/images/engineering-collaboration.jpg"
                alt="ALBRACHAR.DEV engineering collaboration"
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Reveal>

      {/* Continuous Horizontal Motion Marquee */}
      <div className="marquee-container overflow-hidden py-2">
        <div className="animate-marquee-left gap-5">
          {items.map((item, idx) => {
            const tone = tones[idx % tones.length];
            return (
              <div
                key={`${item.id}-${idx}`}
                className="w-[330px] shrink-0 sm:w-[390px] flex flex-col justify-between rounded-2xl border-2 border-[#0A194E] bg-white p-6 shadow-[4px_4px_0px_#0A194E]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <SharpIcon3D icon={Sparkles} tone={tone} size="sm" />
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A24B5]">
                        {item.projectName}
                      </span>
                    </div>
                    <span className="rounded-full border border-[#0A194E] bg-[#F5B700] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0A194E]">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#0A194E]">
                    {item.focusArea}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#475569]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-[var(--color-border)] pt-4">
                  <Link
                    href={`/work/${item.projectSlug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0A24B5] hover:underline"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
