import { useState, useEffect } from "react";

export function useSlideshow(slideCount: number) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % slideCount), 5500);
    return () => window.clearInterval(timer);
  }, [slideCount]);

  return { activeSlide, setActiveSlide };
}