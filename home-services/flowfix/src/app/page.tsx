import { EstimatorSection } from "@/components/sections/EstimatorSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { siteConfig } from "@/data/site";

const plumberSchema = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address,
  },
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
      <EstimatorSection />
      <PricingSection />
      <ReviewsSection />
      <FaqSection />
    </>
  );
}
