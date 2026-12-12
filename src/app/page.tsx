import React from "react";
import { HeroSlider } from "@/components/home/HeroSlider";
import { BrandStatementSection } from "@/components/home/BrandStatementSection";
import { ProjectsCarouselSection } from "@/components/home/ProjectsCarouselSection";
import { CategoryShowcaseSection } from "@/components/home/CategoryShowcaseSection";
import { CraftsmanshipSection } from "@/components/home/CraftsmanshipSection";
import { ServicesListSection } from "@/components/home/ServicesListSection";
import { ServicePointsSection } from "@/components/home/ServicePointsSection";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <BrandStatementSection />
      <ProjectsCarouselSection />
      <CategoryShowcaseSection />
      <CraftsmanshipSection />
      <ServicesListSection />
      <ServicePointsSection />
    </>
  );
}
