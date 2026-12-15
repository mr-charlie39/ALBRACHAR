import { prisma } from "@/lib/prisma";
import { OrganizationSchema } from "@/components/seo/OrganizationSchema";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { LeadershipPreviewSection } from "@/components/home/LeadershipPreviewSection";
import { LayeredCapabilitiesSection } from "@/components/home/LayeredCapabilitiesSection";
import { FeaturedWorkSection } from "@/components/home/FeaturedWorkSection";
import { WhyAlbracharSection } from "@/components/home/WhyAlbracharSection";
import { ProcessTimelineSection } from "@/components/home/ProcessTimelineSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { TechEcosystemSection } from "@/components/home/TechEcosystemSection";
import { EngineeringHighlightsCarousel } from "@/components/home/EngineeringHighlightsCarousel";
import { InsightsPreviewSection } from "@/components/home/InsightsPreviewSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [services, projects, teamMembers, highlights, posts] = await Promise.all([
    prisma.service.findMany({ orderBy: { sortOrder: "asc" } }).catch(() => []),
    prisma.project
      .findMany({
        where: { featured: true },
        orderBy: { sortOrder: "asc" },
        take: 4,
      })
      .catch(() => []),
    prisma.teamMember.findMany({ orderBy: { sortOrder: "asc" } }).catch(() => []),
    prisma.engineeringHighlight
      .findMany({ orderBy: { sortOrder: "asc" } })
      .catch(() => []),
    prisma.blogPost
      .findMany({
        where: { published: true },
        orderBy: { publishedAt: "desc" },
        take: 3,
      })
      .catch(() => []),
  ]);

  return (
    <>
      <OrganizationSchema />
      <HeroSection />
      <ServicesShowcase services={services} />
      <LeadershipPreviewSection members={teamMembers} />
      <LayeredCapabilitiesSection />
      <FeaturedWorkSection projects={projects} />
      <WhyAlbracharSection />
      <ProcessTimelineSection />
      <IndustriesSection />
      <TechEcosystemSection />
      <EngineeringHighlightsCarousel highlights={highlights} />
      <InsightsPreviewSection posts={posts} />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
