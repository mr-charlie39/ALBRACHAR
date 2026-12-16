import {
  getAllServices,
  getFeaturedProjects,
  getAllTeamMembers,
  getAllHighlights,
  getAllBlogPosts,
} from "@/lib/catalog";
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
    getAllServices(),
    getFeaturedProjects(),
    getAllTeamMembers(),
    getAllHighlights(),
    getAllBlogPosts(),
  ]);

  return (
    <>
      <OrganizationSchema />
      <HeroSection />
      <LeadershipPreviewSection members={teamMembers} />
      <ServicesShowcase services={services} />
      <LayeredCapabilitiesSection />
      <FeaturedWorkSection projects={projects} />
      <WhyAlbracharSection />
      <ProcessTimelineSection />
      <IndustriesSection />
      <TechEcosystemSection />
      <EngineeringHighlightsCarousel highlights={highlights} />
      <InsightsPreviewSection posts={posts.slice(0, 3)} />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
