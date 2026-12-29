import type { MetadataRoute } from "next";
import {
  getAllServices,
  getAllProjects,
  getAllBlogPosts,
} from "@/lib/catalog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://albrachar.dev";
  // Fixed content date: claiming "changed now" on every request misleads crawlers.
  const contentUpdated = new Date("2026-12-29");

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/services",
    "/solutions",
    "/industries",
    "/work",
    "/insights",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: contentUpdated,
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const [services, projects, posts] = await Promise.all([
    getAllServices(),
    getAllProjects(),
    getAllBlogPosts(),
  ]);

  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: contentUpdated,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${baseUrl}/work/${p.slug}`,
    lastModified: contentUpdated,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/insights/${post.slug}`,
    lastModified: contentUpdated,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...postRoutes];
}
