import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { QuoteEstimatorSection } from "@/components/sections/QuoteEstimatorSection";
import { ServiceAreaSection } from "@/components/sections/ServiceAreaSection";
import { SpotlightSection } from "@/components/sections/SpotlightSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { TrustStripSection } from "@/components/sections/TrustStripSection";
import { siteConfig } from "@/data/site";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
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
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: siteConfig.packagesSection.title,
    itemListElement: siteConfig.packagesSection.packages.map((pkg) => ({
      "@type": "Offer",
      name: pkg.name,
      description: pkg.description,
      price: pkg.price,
      priceCurrency: "USD",
    })),
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <HeroSection />
      <BenefitsSection />
      <SpotlightSection />
      <BeforeAfterSection />
      <ProcessSection />
      <PackagesSection />
      <QuoteEstimatorSection />
      <TrustStripSection />
      <ServiceAreaSection />
      <TestimonialsSection />
      <FaqSection />
    </>
  );
}
