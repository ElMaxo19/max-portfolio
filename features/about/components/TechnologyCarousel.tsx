// components/TechnologyCarousel.tsx
"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiHtml5,
  SiCss,
  SiJavascript,
} from "react-icons/si";

export interface Technology {
  id: string;
  name: string;
  icon: React.ReactNode;
  color?: string;
}

export interface TechnologyCarouselProps {
  technologies?: Technology[];
  autoplayDelay?: number;
  className?: string;
  itemClassName?: string;
  showControls?: boolean;
  itemsPerView?: {
    base: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  gradientOverlay?: boolean;
}

const defaultTechnologies: Technology[] = [
  {
    id: "1",
    name: "Html",
    icon: <SiHtml5 className="text-[#E34F26]" />,
    color: "#E34F26",
  },
  {
    id: "2",
    name: "Css",
    icon: <SiCss className="text-[#A855F7]" />,
    color: "#A855F7",
  },
  {
    id: "3",
    name: "Javascript",
    icon: <SiJavascript className="text-[#F7DF1E]" />,
    color: "#F7DF1E",
  },
  {
    id: "4",
    name: "React",
    icon: <SiReact className="text-[#61DAFB]" />,
    color: "#61DAFB",
  },
  {
    id: "5",
    name: "Next.js",
    icon: <SiNextdotjs className="text-foreground" />,
  },
  {
    id: "6",
    name: "Tailwind",
    icon: <SiTailwindcss className="text-[#06B6D4]" />,
    color: "#06B6D4",
  },
  {
    id: "7",
    name: "TypeScript",
    icon: <SiTypescript className="text-[#3178C6]" />,
    color: "#3178C6",
  },
  {
    id: "8",
    name: "Node.js",
    icon: <SiNodedotjs className="text-[#339933]" />,
    color: "#339933",
  },
  {
    id: "9",
    name: "Python",
    icon: <SiPython className="text-[#3776AB]" />,
    color: "#3776AB",
  },
  {
    id: "10",
    name: "PostgreSQL",
    icon: <SiPostgresql className="text-[#4169E1]" />,
    color: "#4169E1",
  },
];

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
  const plugin = React.useRef(
    Autoplay({ delay: autoplayDelay, stopOnInteraction: true }),
  );

  const getItemsPerView = () => {
    return {
      base: itemsPerView.base,
      sm: itemsPerView.sm || itemsPerView.base,
      md: itemsPerView.md || itemsPerView.sm || itemsPerView.base,
      lg:
        itemsPerView.lg ||
        itemsPerView.md ||
        itemsPerView.sm ||
        itemsPerView.base,
      xl:
        itemsPerView.xl ||
        itemsPerView.lg ||
        itemsPerView.md ||
        itemsPerView.sm ||
        itemsPerView.base,
    };
  };

  const itemsPerViewConfig = getItemsPerView();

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
        className="w-full overflow-visible" // Añadido overflow-visible
        onMouseEnter={() => plugin.current.stop()}
        onMouseLeave={() => plugin.current.play()}
      >
        <CarouselContent className="-ml-2 md:-ml-4 overflow-visible">
          {" "}
          {/* Añadido overflow-visible */}
          {technologies.map((tech) => (
            <CarouselItem
              key={tech.id}
              className={cn(
                "pl-2 md:pl-4 overflow-visible", // Añadido overflow-visible
                `basis-1/${itemsPerViewConfig.base}`,
                itemsPerViewConfig.sm && `sm:basis-1/${itemsPerViewConfig.sm}`,
                itemsPerViewConfig.md && `md:basis-1/${itemsPerViewConfig.md}`,
                itemsPerViewConfig.lg && `lg:basis-1/${itemsPerViewConfig.lg}`,
                itemsPerViewConfig.xl && `xl:basis-1/${itemsPerViewConfig.xl}`,
                itemClassName,
              )}
            >
              <div className="group relative flex flex-col items-center justify-center p-6 rounded-lg bg-card border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-xl hover:scale-105 z-10 hover:z-20">
                {/* z-index para que el elemento hover quede por encima */}
                <div
                  className={cn(
                    "text-4xl mb-3 transition-transform duration-300 group-hover:scale-110",
                    tech.color && `text-[${tech.color}]`,
                  )}
                >
                  {tech.icon}
                </div>
                <h3 className="text-sm font-medium text-foreground text-center">
                  {tech.name}
                </h3>
                <div className="absolute inset-0 rounded-lg bg-linear-to-r from-transparent via-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            </CarouselItem>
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

interface TechnologyShowcaseProps {
  title?: string;
  description?: string;
  technologies?: Technology[];
  autoplayDelay?: number;
  showControls?: boolean;
}

export function TechnologyShowcase({
  technologies,
  autoplayDelay = 3000,
  showControls = true,
}: TechnologyShowcaseProps) {
  return (
    <section className="w-full">
      <div className="container mx-auto px-4 overflow-visible">
        {" "}
        {/* Añadido overflow-visible */}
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
