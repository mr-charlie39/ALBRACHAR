"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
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
  coverImage?: string | null;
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
                "rounded-full border-2 px-4 py-2 font-mono text-xs font-bold transition-colors cursor-pointer",
                active
                  ? "border-[#0A194E] bg-[#0A24B5] text-white"
                  : "border-[#0A194E]/20 bg-white text-[#475569] hover:border-[#0A194E] hover:text-[#0A194E]"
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
            className="group flex h-full flex-col justify-between rounded-2xl border-2 border-[#0A194E] bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[5px_5px_0px_#0A24B5]"
          >
            <div className="space-y-4">
              {post.coverImage && (
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-[#0A194E]/20 bg-[#EBF6FF]">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md border border-[#0A24B5]/30 bg-[#EBF6FF] px-2.5 py-1 font-mono text-[11px] font-bold text-[#0A24B5]">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#475569]">
                  <Clock className="h-3 w-3" />
                  {post.readingTime}
                </span>
              </div>
              <h2 className="font-heading text-lg font-bold text-[#0A194E] group-hover:text-[#0A24B5]">
                {post.title}
              </h2>
              <p className="line-clamp-3 text-sm leading-relaxed text-[#475569]">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border)] pt-4 text-xs">
              <span className="text-[#475569]">{post.authorName}</span>
              <span className="inline-flex items-center gap-1 font-bold text-[#0A24B5]">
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
