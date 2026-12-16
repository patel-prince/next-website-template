import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HiringAndPipeSection } from "@/components/sections/HiringAndPipeSection";
import { IntroAndToolsSection } from "@/components/sections/IntroAndToolsSection";
import { ProcessAndBrandsSection } from "@/components/sections/ProcessAndBrandsSection";
import { QuickEstimateSection } from "@/components/sections/QuickEstimateSection";
import { RemodelingBandSection } from "@/components/sections/RemodelingBandSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ServiceAreaSection } from "@/components/sections/ServiceAreaSection";
import { SpecialtyAndFaqSection } from "@/components/sections/SpecialtyAndFaqSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroAndToolsSection />
      <ProcessAndBrandsSection />
      <RemodelingBandSection />
      <BeforeAfterSection />
      <SpecialtyAndFaqSection />
      <ReviewsSection />
      <ServiceAreaSection />
      <HiringAndPipeSection />
      <QuickEstimateSection />
      <CtaBannerSection />
    </>
  );
}
