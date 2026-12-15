import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { SectionShell } from "@/components/ui/section-shell";
import {
  TableOfContents,
  type TocHeading,
} from "@/components/insights/TableOfContents";
import { ShareActions } from "@/components/insights/ShareActions";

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
  // Supports [label](/path), **bold**, `code`, *italic*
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
          className="font-medium text-[var(--color-primary-bright)] underline decoration-[var(--color-primary-bright)]/40 underline-offset-4 hover:decoration-[var(--color-primary-bright)]"
        >
          {linkMatch[1]}
        </Link>
      );
    }
    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-[var(--color-text)]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("`") && token.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-1.5 py-0.5 font-mono text-[0.88em] text-[var(--color-primary-bright)]"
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
  const post = await prisma.blogPost
    .findUnique({ where: { slug } })
    .catch(() => null);

  if (!post) return { title: "Article Not Found | ALBRACHAR.DEV" };

  return {
    title: post.seoTitle,
    description: post.seoDescription,
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await prisma.blogPost
    .findUnique({ where: { slug } })
    .catch(() => null);

  if (!post) notFound();

  const relatedPosts =
    post.relatedSlugs.length > 0
      ? await prisma.blogPost
          .findMany({
            where: { slug: { in: post.relatedSlugs }, published: true },
            take: 3,
          })
          .catch(() => [])
      : [];

  const { headings, blocks } = parseMarkdownSections(post.content);

  return (
    <>
      <section className="bg-[var(--color-bg)] bg-tech-grid pt-[132px] pb-12 sm:pt-[152px] sm:pb-16">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-14">
          <div className="max-w-3xl space-y-5">
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--color-muted)] hover:text-[var(--color-text)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Insights</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 font-mono text-xs text-[var(--color-primary-bright)]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--color-muted)]">
                <Clock className="h-3.5 w-3.5" />
                {post.readingTime}
              </span>
              <span className="font-mono text-xs text-[var(--color-muted)]">
                By {post.authorName}
              </span>
            </div>

            <h1 className="font-heading text-3xl font-bold leading-tight text-[var(--color-text)] sm:text-5xl">
              {post.title}
            </h1>

            <p className="text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
              {post.excerpt}
            </p>

            <ShareActions title={post.title} />
          </div>
        </div>
      </section>

      <SectionShell variant="navy">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Article Body */}
          <article className="max-w-[72ch] space-y-6 lg:col-span-8">
            {blocks.map((block, idx) => {
              if (block.type === "h2") {
                return (
                  <h2
                    key={idx}
                    id={block.id}
                    className="scroll-mt-24 pt-4 font-heading text-2xl font-bold text-[var(--color-text)] sm:text-3xl"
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
                    className="scroll-mt-24 pt-2 font-heading text-xl font-semibold text-[var(--color-text)]"
                  >
                    {block.text}
                  </h3>
                );
              }
              if (block.type === "ul") {
                return (
                  <ul
                    key={idx}
                    className="list-disc space-y-2.5 pl-6 text-base leading-[1.75] text-[var(--color-muted)]"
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
                    className="list-decimal space-y-2.5 pl-6 text-base leading-[1.75] text-[var(--color-muted)]"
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
                  className="text-base leading-[1.75] text-[var(--color-muted)]"
                >
                  {renderInlineMarkdown(block.text)}
                </p>
              );
            })}

            {/* Consultation CTA inside article */}
            <div className="mt-12 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
              <h2 className="font-heading text-xl font-bold text-[var(--color-text)]">
                Planning a similar system for your organization?
              </h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                Speak with the ALBRACHAR.DEV engineering team about architecture,
                AI integration, or custom software delivery.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-bright)]"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>

          {/* Sticky Sidebar TOC */}
          <aside className="hidden lg:col-span-4 lg:block">
            <TableOfContents headings={headings} />
          </aside>
        </div>
      </SectionShell>

      {relatedPosts.length > 0 && (
        <SectionShell variant="default" compact>
          <h2 className="mb-8 font-heading text-2xl font-bold text-[var(--color-text)]">
            Related Articles
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/insights/${rel.slug}`}
                className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6 transition-colors hover:border-[var(--color-primary-bright)]"
              >
                <span className="font-mono text-xs text-[var(--color-primary-bright)]">
                  {rel.category} · {rel.readingTime}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary-bright)]">
                  {rel.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-[var(--color-muted)]">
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
