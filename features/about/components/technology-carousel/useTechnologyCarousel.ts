import Autoplay from "embla-carousel-autoplay";
import { TechnologyCarouselProps } from "./types";
import { useCallback, useMemo, useRef } from "react";

interface UseTechnologyCarouselProps {
  autoplayDelay?: number;
  itemsPerView?: TechnologyCarouselProps["itemsPerView"];
}

export function useTechnologyCarousel({
  autoplayDelay = 3000,
  itemsPerView = {
    base: 2,
    sm: 3,
    md: 4,
    lg: 5,
    xl: 6,
  },
}: UseTechnologyCarouselProps = {}) {
  const plugin = useRef(
    Autoplay({ delay: autoplayDelay, stopOnInteraction: true }),
  );

  const itemsPerViewConfig = useMemo(() => {
    const base = itemsPerView.base;
    return {
      base,
      sm: itemsPerView.sm || base,
      md: itemsPerView.md || itemsPerView.sm || base,
      lg: itemsPerView.lg || itemsPerView.md || itemsPerView.sm || base,
      xl:
        itemsPerView.xl ||
        itemsPerView.lg ||
        itemsPerView.md ||
        itemsPerView.sm ||
        base,
    };
  }, [itemsPerView]);

  const handleMouseEnter = useCallback(() => {
    plugin.current.stop();
  }, []);

  const handleMouseLeave = useCallback(() => {
    plugin.current.play();
  }, []);

  return {
    plugin,
    itemsPerViewConfig,
    handleMouseEnter,
    handleMouseLeave,
  };
}
