import { AboutAndReviewsSection } from "@/components/sections/AboutAndReviewsSection";
import { CraftAndMaterialsSection } from "@/components/sections/CraftAndMaterialsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { ServicesGridSection } from "@/components/sections/ServicesGridSection";
import { SkylightAndEstimatorSection } from "@/components/sections/SkylightAndEstimatorSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SelectedWorkSection />
      <ServicesGridSection />
      <CraftAndMaterialsSection />
      <SkylightAndEstimatorSection />
      <AboutAndReviewsSection />
    </>
  );
}
