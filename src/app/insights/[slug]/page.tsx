import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { getBlogPostBySlug, getAllBlogPosts, getAllHighlights } from "@/lib/catalog";
import { SectionShell } from "@/components/ui/section-shell";
import {
  TableOfContents,
  type TocHeading,
} from "@/components/insights/TableOfContents";
import { ShareActions } from "@/components/insights/ShareActions";
import { TechAndReviewsStrip } from "@/components/shared/TechAndReviewsStrip";

export const dynamic = "force-dynamic";

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function parseMarkdownSections(content: string): {
  headings: TocHeading[];
  blocks: Array<
    | { type: "h2"; id: string; text: string }
    | { type: "h3"; id: string; text: string }
    | { type: "ul"; items: string[] }
    | { type: "ol"; items: string[] }
    | { type: "p"; text: string }
  >;
} {
  const lines = content.split("\n");
  const headings: TocHeading[] = [];
  const blocks: Array<
    | { type: "h2"; id: string; text: string }
    | { type: "h3"; id: string; text: string }
    | { type: "ul"; items: string[] }
    | { type: "ol"; items: string[] }
    | { type: "p"; text: string }
  > = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    if (line.startsWith("## ")) {
      const text = line.replace(/^##\s+/, "");
      const id = slugifyHeading(text);
      headings.push({ id, text, level: 2 });
      blocks.push({ type: "h2", id, text });
      i++;
    } else if (line.startsWith("### ")) {
      const text = line.replace(/^###\s+/, "");
      const id = slugifyHeading(text);
      headings.push({ id, text, level: 3 });
      blocks.push({ type: "h3", id, text });
      i++;
    } else if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) {
        items.push(lines[i].trim().replace(/^-\s+/, ""));
        i++;
      }
      blocks.push({ type: "ul", items });
    } else if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push({ type: "ol", items });
    } else {
      blocks.push({ type: "p", text: line });
      i++;
    }
  }

  return { headings, blocks };
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const tokens = text.split(
    /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g
  );
  return tokens.map((token, idx) => {
    const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return (
        <Link
          key={idx}
          href={linkMatch[2]}
          className="font-semibold text-[#0A24B5] underline decoration-[#0A24B5]/40 underline-offset-4 hover:decoration-[#0A24B5]"
        >
          {linkMatch[1]}
        </Link>
      );
    }
    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-[#0A194E]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("`") && token.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded border border-[var(--color-border-strong)] bg-[#EBF6FF] px-1.5 py-0.5 font-mono text-[0.88em] text-[#0A24B5]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    if (token.startsWith("*") && token.endsWith("*")) {
      return <em key={idx}>{token.slice(1, -1)}</em>;
    }
    return token;
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) return { title: "Article Not Found | ALBRACHAR" };

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    alternates: { canonical: `/insights/${slug}` },
    openGraph: {
      url: `/insights/${slug}`,
      title: post.seoTitle,
      description: post.seoDescription,
    },
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts, highlights] = await Promise.all([
    getBlogPostBySlug(slug),
    getAllBlogPosts(),
    getAllHighlights(),
  ]);

  if (!post) notFound();

  const relatedPosts = allPosts
    .filter((p) => post.relatedSlugs.includes(p.slug))
    .slice(0, 2);

  const { headings, blocks } = parseMarkdownSections(post.content);

  return (
    <>
      <section className="border-b-2 border-[#0A194E] bg-[#0A24B5] bg-tech-grid-dark pt-[132px] pb-12 text-white sm:pt-[152px] sm:pb-16">
        <div className="mx-auto grid max-w-[1340px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
          <div className="space-y-5 lg:col-span-7">
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#CBD5E1] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Insights</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-md bg-[#00D4C8] px-2.5 py-1 font-mono text-xs font-bold text-[#0A194E]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-[#CBD5E1]">
                <Clock className="h-3.5 w-3.5" />
                {post.readingTime}
              </span>
              <span className="font-mono text-xs text-[#CBD5E1]">
                By {post.authorName}
              </span>
            </div>

            <h1 className="font-heading text-3xl font-bold leading-tight sm:text-5xl">
              {post.title}
            </h1>

            <p className="text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
              {post.excerpt}
            </p>

            <ShareActions title={post.title} />

            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/25 bg-[#0A194E] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#00D4C8]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {post.coverImage && (
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border-2 border-[#0A194E] bg-white shadow-[6px_6px_0px_#00D4C8]">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      <SectionShell variant="soft">
        {/* Engineering Article Flow Strip */}
        <div className="mb-10 grid gap-3 sm:grid-cols-4">
          {[
            { step: "01", title: "Problem Context", desc: "Real operational bottleneck" },
            { step: "02", title: "Architecture", desc: "Data & system boundaries" },
            { step: "03", title: "Implementation", desc: "Production stack & patterns" },
            { step: "04", title: "Outcome", desc: "Maintainable business impact" },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-xl border-2 border-[#0A194E] bg-white p-4 shadow-[3px_3px_0px_#0A194E]"
            >
              <span className="font-mono text-[10px] font-bold text-[#0A24B5]">
                STEP {item.step}
              </span>
              <div className="mt-1 font-heading text-sm font-bold text-[#0A194E]">
                {item.title}
              </div>
              <div className="text-xs text-[#475569]">{item.desc}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          <article className="max-w-[72ch] space-y-6 lg:col-span-8">
            {blocks.map((block, idx) => {
              if (block.type === "h2") {
                return (
                  <h2
                    key={idx}
                    id={block.id}
                    className="scroll-mt-24 pt-4 font-heading text-2xl font-bold text-[#0A194E] sm:text-3xl"
                  >
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "h3") {
                return (
                  <h3
                    key={idx}
                    id={block.id}
                    className="scroll-mt-24 pt-2 font-heading text-xl font-bold text-[#0A194E]"
                  >
                    {block.text}
                  </h3>
                );
              }
              if (block.type === "ul") {
                return (
                  <ul
                    key={idx}
                    className="list-disc space-y-2.5 pl-6 text-base leading-[1.75] text-[#475569]"
                  >
                    {block.items.map((item, itemIdx) => (
                      <li key={itemIdx}>{renderInlineMarkdown(item)}</li>
                    ))}
                  </ul>
                );
              }
              if (block.type === "ol") {
                return (
                  <ol
                    key={idx}
                    className="list-decimal space-y-2.5 pl-6 text-base leading-[1.75] text-[#475569]"
                  >
                    {block.items.map((item, itemIdx) => (
                      <li key={itemIdx}>{renderInlineMarkdown(item)}</li>
                    ))}
                  </ol>
                );
              }
              return (
                <p
                  key={idx}
                  className="text-base leading-[1.75] text-[#475569]"
                >
                  {renderInlineMarkdown(block.text)}
                </p>
              );
            })}

            <div className="mt-12 rounded-2xl border-2 border-[#0A194E] bg-[#0B4646] p-6 text-white shadow-[5px_5px_0px_#0A194E] sm:p-8">
              <h2 className="font-heading text-xl font-bold">
                Planning a similar system for your organization?
              </h2>
              <p className="mt-2 text-sm text-[#E2E8F0]">
                Speak with the ALBRACHAR engineering team about architecture,
                AI integration, or custom software delivery.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-[#0A194E] bg-[#F5B700] px-5 py-2.5 text-sm font-bold text-[#0A194E] hover:bg-white"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>

          <aside className="hidden lg:col-span-4 lg:block">
            <TableOfContents headings={headings} />
          </aside>
        </div>
      </SectionShell>

      <SectionShell variant="default">
        <TechAndReviewsStrip
          technologies={post.tags}
          highlights={highlights}
        />
      </SectionShell>

      {relatedPosts.length > 0 && (
        <SectionShell variant="soft" compact>
          <h2 className="mb-8 font-heading text-2xl font-bold text-[#0A194E]">
            Related Articles
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/insights/${rel.slug}`}
                className="group rounded-2xl border-2 border-[#0A194E] bg-white p-6 shadow-[4px_4px_0px_#0A194E] transition-transform hover:-translate-y-1"
              >
                <span className="font-mono text-xs font-bold text-[#0A24B5]">
                  {rel.category} · {rel.readingTime}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#0A194E] group-hover:text-[#0A24B5]">
                  {rel.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-[#475569]">
                  {rel.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </SectionShell>
      )}
    </>
  );
}
