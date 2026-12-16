import { prisma } from "@/lib/prisma";
import {
  fallbackServices,
  fallbackProjects,
  fallbackTeamMembers,
  fallbackHighlights,
  fallbackBlogPosts,
  type CatalogService,
  type CatalogProject,
  type CatalogTeamMember,
  type CatalogHighlight,
  type CatalogBlogPost,
} from "@/data/fallback-catalog";

export async function getAllServices(): Promise<CatalogService[]> {
  try {
    const rows = await prisma.service.findMany({ orderBy: { sortOrder: "asc" } });
    if (rows.length > 0) {
      return rows.map((r) => {
        const fb = fallbackServices.find((f) => f.slug === r.slug);
        return {
          ...r,
          image: fb?.image ?? "/images/service-ai-engineering.jpg",
        };
      });
    }
  } catch {
    // Fallback below
  }
  return fallbackServices;
}

export async function getServiceBySlug(slug: string): Promise<CatalogService | null> {
  const all = await getAllServices();
  return all.find((s) => s.slug === slug) ?? null;
}

export async function getAllProjects(): Promise<CatalogProject[]> {
  try {
    const rows = await prisma.project.findMany({ orderBy: { sortOrder: "asc" } });
    if (rows.length > 0) {
      // Merge DB rows with any additional prioritized fallback projects
      const dbSlugs = new Set(rows.map((r) => r.slug));
      const extras = fallbackProjects.filter((p) => !dbSlugs.has(p.slug));
      return [...rows, ...extras];
    }
  } catch {
    // Fallback below
  }
  return fallbackProjects;
}

export async function getFeaturedProjects(): Promise<CatalogProject[]> {
  const all = await getAllProjects();
  return all.filter((p) => p.featured).slice(0, 4);
}

export async function getProjectBySlug(slug: string): Promise<CatalogProject | null> {
  const all = await getAllProjects();
  return all.find((p) => p.slug === slug) ?? null;
}

export async function getAllTeamMembers(): Promise<CatalogTeamMember[]> {
  try {
    const rows = await prisma.teamMember.findMany({ orderBy: { sortOrder: "asc" } });
    if (rows.length > 0) return rows;
  } catch {
    // Fallback below
  }
  return fallbackTeamMembers;
}

export async function getAllHighlights(): Promise<CatalogHighlight[]> {
  try {
    const rows = await prisma.engineeringHighlight.findMany({
      orderBy: { sortOrder: "asc" },
    });
    if (rows.length > 0) return rows;
  } catch {
    // Fallback below
  }
  return fallbackHighlights;
}

export async function getAllBlogPosts(): Promise<CatalogBlogPost[]> {
  try {
    const rows = await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
    });
    if (rows.length > 0) {
      return rows.map((r) => {
        const fb = fallbackBlogPosts.find((f) => f.slug === r.slug);
        return {
          ...r,
          coverImage: r.coverImage ?? fb?.coverImage ?? "/images/service-ai-engineering.jpg",
        };
      });
    }
  } catch {
    // Fallback below
  }
  return fallbackBlogPosts;
}

export async function getBlogPostBySlug(slug: string): Promise<CatalogBlogPost | null> {
  const all = await getAllBlogPosts();
  return all.find((b) => b.slug === slug) ?? null;
}
