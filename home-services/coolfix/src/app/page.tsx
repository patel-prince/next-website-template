import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FaultLookupSection } from "@/components/sections/FaultLookupSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { ProcessDialSection } from "@/components/sections/ProcessDialSection";
import { ProofStripSection } from "@/components/sections/ProofStripSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { siteConfig } from "@/data/site";

const hvacSchema = {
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
    name: siteConfig.pricingSection.title,
    itemListElement: siteConfig.pricingSection.tiers.map((tier) => ({
      "@type": "Offer",
      name: tier.name,
      price: tier.price,
      priceCurrency: "USD",
    })),
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hvacSchema) }}
      />
      <HeroSection />
      <ProofStripSection />
      <ExperienceSection />
      <BeforeAfterSection />
      <ProcessDialSection />
      <TeamSection />
      <FaultLookupSection />
      <PricingSection />
      <FaqSection />
    </>
  );
}
