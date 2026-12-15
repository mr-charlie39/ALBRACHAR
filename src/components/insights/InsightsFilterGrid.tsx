"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BlogPostListItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: string;
  authorName: string;
}

const categories = [
  "All",
  "Artificial Intelligence",
  "Software Engineering",
  "Digital Growth",
  "AI Engineering",
  "Product Engineering",
  "Business Automation",
];

export function InsightsFilterGrid({ posts }: { posts: BlogPostListItem[] }) {
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All"
      ? posts
      : posts.filter((p) => p.category === selected);

  return (
    <div className="space-y-10">
      <div
        role="tablist"
        aria-label="Filter insights by category"
        className="flex flex-wrap gap-2"
      >
        {categories.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(cat)}
              className={cn(
                "rounded-lg border px-3.5 py-2 font-mono text-xs transition-colors cursor-pointer",
                active
                  ? "border-[var(--color-primary-bright)] bg-[var(--color-primary)] text-white"
                  : "border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)]"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <Link
            key={post.slug}
            href={`/insights/${post.slug}`}
            className="group flex h-full flex-col justify-between rounded-2xl border-2 border-[#101827] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[5px_5px_0px_#2563EB]"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-primary-bright)]">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--color-muted)]">
                  <Clock className="h-3 w-3" />
                  {post.readingTime}
                </span>
              </div>
              <h2 className="font-heading text-lg font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary-bright)]">
                {post.title}
              </h2>
              <p className="line-clamp-3 text-sm leading-relaxed text-[var(--color-muted)]">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border)] pt-4 text-xs">
              <span className="text-[var(--color-muted)]">{post.authorName}</span>
              <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-primary-bright)]">
                <span>Read Article</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
