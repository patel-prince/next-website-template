import { FaqSection } from "@/components/sections/FaqSection";
import { FeatureRowsSection } from "@/components/sections/FeatureRowsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { ProjectsGallerySection } from "@/components/sections/ProjectsGallerySection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { siteConfig } from "@/data/site";

const plumberSchema = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  openingHours: siteConfig.serviceHours,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(plumberSchema) }}
      />
      <HeroSection />
      <FeatureRowsSection />
      <ReviewsSection />
      <HowItWorksSection />
      <ProjectsGallerySection />
      <FaqSection />
    </>
  );
}
