import { AboutSection } from "@/components/sections/AboutSection";
import { EstimatorSection } from "@/components/sections/EstimatorSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ReviewsAndFaqSection } from "@/components/sections/ReviewsAndFaqSection";
import { ServicesSection } from "@/components/sections/ServicesSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <GallerySection />
      <ServicesSection />
      <EstimatorSection />
      <AboutSection />
      <ReviewsAndFaqSection />
    </>
  );
}
