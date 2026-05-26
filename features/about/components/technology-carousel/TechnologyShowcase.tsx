import { TechnologyShowcaseProps } from "@/features/about/components/technology-carousel/types";
import { TechnologyCarousel } from "@/features/about/components/technology-carousel/TechnologyCarousel";

export function TechnologyShowcase({
  technologies,
  autoplayDelay = 3000,
  showControls = true,
}: TechnologyShowcaseProps) {
  return (
    <section className="w-full">
      <div className="container mx-auto px-4 overflow-visible">
        <TechnologyCarousel
          technologies={technologies}
          autoplayDelay={autoplayDelay}
          showControls={showControls}
          gradientOverlay={false}
        />
      </div>
    </section>
  );
}
