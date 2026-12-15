import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/animations/Reveal";

export interface InsightPreviewItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: string;
  authorName: string;
}

export function InsightsPreviewSection({
  posts,
}: {
  posts: InsightPreviewItem[];
}) {
  return (
    <SectionShell variant="soft">
      <Reveal>
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#2563EB]">
              ALBRACHAR INSIGHTS
            </span>
            <h2 className="font-heading text-3xl font-bold text-[#101827] sm:text-4xl">
              Ideas, Architecture &amp; Perspectives
            </h2>
            <p className="text-base text-[#475569]">
              Practical engineering notes on AI systems, custom ERP decisions,
              and modern web architecture.
            </p>
          </div>
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline"
          >
            <span>Explore Insights</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        {posts.map((post, idx) => (
          <Reveal key={post.slug} delay={idx * 0.08}>
            <Link
              href={`/insights/${post.slug}`}
              className="group flex h-full flex-col justify-between rounded-2xl border-2 border-[var(--color-border)] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#101827] hover:shadow-[4px_4px_0px_#2563EB]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md border border-[#2563EB]/30 bg-[#EFF6FF] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#2563EB]">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#475569]">
                    <Clock className="h-3 w-3" />
                    {post.readingTime}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-[#101827] group-hover:text-[#2563EB]">
                  {post.title}
                </h3>
                <p className="line-clamp-3 text-sm leading-relaxed text-[#475569]">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border)] pt-4 text-xs">
                <span className="text-[#475569]">{post.authorName}</span>
                <span className="inline-flex items-center gap-1 font-bold text-[#2563EB]">
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
