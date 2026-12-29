import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { getAllBlogPosts, getAllHighlights } from "@/lib/catalog";
import { SectionShell } from "@/components/ui/section-shell";
import { InsightsFilterGrid } from "@/components/insights/InsightsFilterGrid";
import { TechAndReviewsStrip } from "@/components/shared/TechAndReviewsStrip";
import { editorialRoadmap } from "@/data/editorial-roadmap";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Insights & Engineering Perspectives | ALBRACHAR",
  description:
    "Articles and technical perspectives on AI systems, custom software engineering, RAG architectures, and B2B digital growth.",
  alternates: { canonical: "/insights" },
  openGraph: { url: "/insights" },
};

export default async function InsightsPage() {
  const [posts, highlights] = await Promise.all([
    getAllBlogPosts(),
    getAllHighlights(),
  ]);

  return (
    <>
      <section className="border-b-2 border-[#0A194E] bg-[#0A24B5] bg-tech-grid-dark pt-[132px] pb-16 text-white sm:pt-[152px] sm:pb-20">
        <div className="mx-auto grid max-w-[1340px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
          <div className="space-y-4 lg:col-span-7">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#00D4C8]">
              ALBRACHAR INSIGHTS
            </span>
            <h1 className="font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Ideas, Insights &amp; Perspectives on Technology.
            </h1>
            <p className="text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
              Engineering notes, architectural trade-offs, and practical guides
              from our team.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border-2 border-[#0A194E] bg-white shadow-[6px_6px_0px_#00D4C8]">
              <Image
                src="/images/service-ai-engineering.jpg"
                alt="ALBRACHAR technical insights"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Continuous Motion Featured Insights Flow */}
      <SectionShell variant="default" compact className="overflow-hidden">
        <div className="mb-6 flex items-center justify-between">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A24B5]">
            FEATURED READING FLOW
          </span>
        </div>
        <div className="marquee-container overflow-hidden py-1">
          <div className="animate-marquee-left gap-5">
            {[...posts, ...posts].map((post, idx) => (
              <Link
                key={`${post.slug}-${idx}`}
                href={`/insights/${post.slug}`}
                className="flex w-[320px] shrink-0 flex-col justify-between rounded-2xl border-2 border-[#0A194E] bg-[#EBF6FF] p-5 shadow-[4px_4px_0px_#0A194E] hover:bg-white sm:w-[360px]"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold text-[#0A24B5]">
                    <span>{post.category}</span>
                    <span className="inline-flex items-center gap-1 text-[#475569]">
                      <Clock className="h-3 w-3" />
                      {post.readingTime}
                    </span>
                  </div>
                  <h2 className="font-heading text-base font-bold text-[#0A194E]">
                    {post.title}
                  </h2>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0A24B5]">
                  <span>Read Now</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell variant="soft">
        <InsightsFilterGrid posts={posts} />
      </SectionShell>

      <SectionShell variant="default">
        <TechAndReviewsStrip highlights={highlights} />
      </SectionShell>

      {/* Upcoming Editorial Roadmap — Dual-Row Horizontal Flow */}
      <SectionShell variant="soft" className="overflow-hidden">
        <div className="mb-8 max-w-2xl space-y-2">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A24B5]">
            EDITORIAL ROADMAP
          </span>
          <h2 className="font-heading text-2xl font-bold text-[#0A194E] sm:text-3xl">
            Upcoming Topics (20-Article Queue)
          </h2>
          <p className="text-sm text-[#475569]">
            Topics currently in research and drafting by the ALBRACHAR
            engineering team (hover any card to pause).
          </p>
        </div>

        <div className="space-y-4">
          {/* Row 1: Topics 1–10 flowing left */}
          <div className="marquee-container overflow-hidden py-1">
            <div className="animate-marquee-left gap-4">
              {[...editorialRoadmap.slice(0, 10), ...editorialRoadmap.slice(0, 10)].map(
                (topic, idx) => (
                  <div
                    key={`topic1-${topic.number}-${idx}`}
                    className="w-[290px] shrink-0 rounded-xl border-2 border-[#0A194E] bg-white p-4 shadow-[3px_3px_0px_#0A194E] sm:w-[320px]"
                  >
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className="font-bold text-[#475569]">
                        #{String(topic.number).padStart(2, "0")}
                      </span>
                      <span className="rounded-full bg-[#EBF6FF] px-2.5 py-0.5 font-bold text-[#0A24B5]">
                        {topic.category}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs font-bold leading-relaxed text-[#0A194E]">
                      {topic.title}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Row 2: Topics 11–20 flowing right */}
          <div className="marquee-container overflow-hidden py-1">
            <div className="animate-marquee-right gap-4">
              {[...editorialRoadmap.slice(10), ...editorialRoadmap.slice(10)].map(
                (topic, idx) => (
                  <div
                    key={`topic2-${topic.number}-${idx}`}
                    className="w-[290px] shrink-0 rounded-xl border-2 border-[#0A194E] bg-white p-4 shadow-[3px_3px_0px_#0A24B5] sm:w-[320px]"
                  >
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className="font-bold text-[#475569]">
                        #{String(topic.number).padStart(2, "0")}
                      </span>
                      <span className="rounded-full bg-[#FFFBEB] px-2.5 py-0.5 font-bold text-[#B45309]">
                        {topic.category}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs font-bold leading-relaxed text-[#0A194E]">
                      {topic.title}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
