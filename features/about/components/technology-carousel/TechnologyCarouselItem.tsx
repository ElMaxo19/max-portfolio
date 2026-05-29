import { CarouselItem } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { Technology } from "./types";

interface TechnologyCarouselItemProps {
  tech: Technology;
  itemsPerViewConfig: {
    base: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  itemClassName?: string;
}

export function TechnologyCarouselItem({
  tech,
  itemsPerViewConfig,
  itemClassName,
}: TechnologyCarouselItemProps) {
  return (
    <CarouselItem
      className={cn(
        "pl-2 md:pl-4 overflow-visible",
        `basis-1/${itemsPerViewConfig.base}`,
        itemsPerViewConfig.sm && `sm:basis-1/${itemsPerViewConfig.sm}`,
        itemsPerViewConfig.md && `md:basis-1/${itemsPerViewConfig.md}`,
        itemsPerViewConfig.lg && `lg:basis-1/${itemsPerViewConfig.lg}`,
        itemsPerViewConfig.xl && `xl:basis-1/${itemsPerViewConfig.xl}`,
        itemClassName,
      )}
    >
      <div className="bg-secondary group relative flex flex-col items-center justify-center p-6 rounded-lg border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-xl hover:scale-105 z-10 hover:z-20">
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
  );
}
