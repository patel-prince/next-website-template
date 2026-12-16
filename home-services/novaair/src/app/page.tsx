import { FaqSection } from "@/components/sections/FaqSection";
import { GalleryBeforeAfterSection } from "@/components/sections/GalleryBeforeAfterSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyScheduleSection } from "@/components/sections/WhyScheduleSection";
import { siteConfig } from "@/data/site";

const hvacSchema = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hvacSchema) }}
      />
      <HeroSection />
      <ServicesSection />
      <WhyScheduleSection />
      <GalleryBeforeAfterSection />
      <ReviewsSection />
      <PricingSection />
      <FaqSection />
    </>
  );
}
