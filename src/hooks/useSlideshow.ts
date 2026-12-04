import { useState, useEffect, useRef } from "react";

export function useSlideshow(slideCount: number) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [galleryProgress, setGalleryProgress] = useState(0);
  const galleryRef = useRef<HTMLDivElement>(null);

  const scrollGallery = (direction: -1 | 1) => {
    const container = galleryRef.current;
    if (!container) return;
    container.scrollBy({ left: direction * container.clientWidth * 0.82, behavior: "smooth" });
  };

  const updateGalleryProgress = () => {
    const container = galleryRef.current;
    if (!container) return;
    const maxScroll = container.scrollWidth - container.clientWidth;
    setGalleryProgress(maxScroll > 0 ? container.scrollLeft / maxScroll : 0);
  };

  useEffect(() => {
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % slideCount), 5500);
    return () => window.clearInterval(timer);
  }, [slideCount]);

  return { activeSlide, setActiveSlide, galleryProgress, setGalleryProgress, galleryRef, scrollGallery, updateGalleryProgress };
}