import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { SectionShell } from "@/components/ui/section-shell";
import { InsightsFilterGrid } from "@/components/insights/InsightsFilterGrid";
import { editorialRoadmap } from "@/data/editorial-roadmap";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Insights & Engineering Perspectives | ALBRACHAR.DEV",
  description:
    "Articles and technical perspectives on AI systems, custom software engineering, RAG architectures, and B2B digital growth.",
};

export default async function InsightsPage() {
  const posts = await prisma.blogPost
    .findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
    })
    .catch(() => []);

  return (
    <>
      <section className="bg-[var(--color-bg)] bg-tech-grid pt-[132px] pb-16 sm:pt-[152px] sm:pb-20">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-14">
          <div className="max-w-3xl space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
              ALBRACHAR INSIGHTS
            </span>
            <h1 className="font-heading text-4xl font-bold leading-tight text-[var(--color-text)] sm:text-5xl lg:text-6xl">
              Ideas, Insights &amp; Perspectives on Technology.
            </h1>
            <p className="text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
              Engineering notes, architectural trade-offs, and practical guides
              from our team.
            </p>
          </div>
        </div>
      </section>

      <SectionShell variant="navy">
        <InsightsFilterGrid posts={posts} />
      </SectionShell>

      {/* Upcoming Editorial Roadmap */}
      <SectionShell variant="default">
        <div className="mb-8 max-w-2xl space-y-2">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
            EDITORIAL ROADMAP
          </span>
          <h2 className="font-heading text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
            Upcoming Topics (20-Article Queue)
          </h2>
          <p className="text-sm text-[var(--color-muted)]">
            Topics currently in research and drafting by the ALBRACHAR
            engineering team.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {editorialRoadmap.map((topic) => (
            <div
              key={topic.number}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-4"
            >
              <div className="flex items-center justify-between font-mono text-[10px] text-[var(--color-muted)]">
                <span>#{String(topic.number).padStart(2, "0")}</span>
                <span className="text-[var(--color-primary-bright)]">
                  {topic.category}
                </span>
              </div>
              <p className="mt-2 text-xs font-medium leading-relaxed text-[var(--color-text)]">
                {topic.title}
              </p>
            </div>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
