import { BeforeAfterPipeSection } from "@/components/sections/BeforeAfterPipeSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PricingEstimatorSection } from "@/components/sections/PricingEstimatorSection";
import { ServiceAreaSection } from "@/components/sections/ServiceAreaSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TrustWhySection } from "@/components/sections/TrustWhySection";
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
      <ServicesSection />
      <PricingEstimatorSection />
      <BeforeAfterPipeSection />
      <ServiceAreaSection />
      <TrustWhySection />
      <FaqSection />
    </>
  );
}
