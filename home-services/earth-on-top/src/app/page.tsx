import { DetailedRoofingSection } from "@/components/sections/DetailedRoofingSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProcessAndCraftSection } from "@/components/sections/ProcessAndCraftSection";
import { ServicesAndSurveySection } from "@/components/sections/ServicesAndSurveySection";
import { WhyAndContactSection } from "@/components/sections/WhyAndContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesAndSurveySection />
      <ProcessAndCraftSection />
      <DetailedRoofingSection />
      <WhyAndContactSection />
    </>
  );
}
