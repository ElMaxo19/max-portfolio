import {
  Carousel,
  CarouselContent,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { TechnologyCarouselProps } from "@/features/about/components/technology-carousel/types";
import { defaultTechnologies } from "@/features/about/components/technology-carousel/constants";
import { useTechnologyCarousel } from "@/features/about/components/technology-carousel/useTechnologyCarousel";
import { TechnologyCarouselItem } from "@/features/about/components/technology-carousel/TechnologyCarouselItem";

export function TechnologyCarousel({
  technologies = defaultTechnologies,
  autoplayDelay = 3000,
  className,
  itemClassName,
  showControls = true,
  itemsPerView = {
    base: 2,
    sm: 3,
    md: 4,
    lg: 5,
    xl: 6,
  },
  gradientOverlay = false,
}: TechnologyCarouselProps) {
  const { plugin, itemsPerViewConfig, handleMouseEnter, handleMouseLeave } =
    useTechnologyCarousel({
      autoplayDelay,
      itemsPerView,
    });

  return (
    <div className={cn("relative w-full overflow-visible", className)}>
      <Carousel
        opts={{
          align: "start",
          loop: true,
          skipSnaps: false,
          dragFree: false,
        }}
        plugins={[plugin.current]}
        className="w-full overflow-visible"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <CarouselContent className="-ml-2 md:-ml-4 overflow-visible">
          {technologies.map((tech) => (
            <TechnologyCarouselItem
              key={tech.id}
              tech={tech}
              itemsPerViewConfig={itemsPerViewConfig}
              itemClassName={itemClassName}
            />
          ))}
        </CarouselContent>

        {showControls && technologies.length > itemsPerViewConfig.base + 1 && (
          <>
            <CarouselPrevious className="absolute left-0 -translate-x-1/2 bg-background/80 backdrop-blur-sm border-border hover:bg-accent hover:text-accent-foreground transition-all duration-300 z-30" />
            <CarouselNext className="absolute right-0 translate-x-1/2 bg-background/80 backdrop-blur-sm border-border hover:bg-accent hover:text-accent-foreground transition-all duration-300 z-30" />
          </>
        )}
      </Carousel>

      {gradientOverlay && (
        <>
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-linear-to-r from-background to-transparent pointer-events-none z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-linear-to-l from-background to-transparent pointer-events-none z-10" />
        </>
      )}
    </div>
  );
}
