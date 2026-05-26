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

export interface TechnologyShowcaseProps {
  title?: string;
  description?: string;
  technologies?: Technology[];
  autoplayDelay?: number;
  showControls?: boolean;
}
