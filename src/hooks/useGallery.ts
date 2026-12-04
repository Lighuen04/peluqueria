import { useState, useRef } from "react";

export function useGallery() {
  const [galleryProgress, setGalleryProgress] = useState(0);
  const galleryRef = useRef<HTMLDivElement | null>(null);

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

  return {
    galleryProgress,
    galleryRef,
    scrollGallery,
    updateGalleryProgress,
  };
}
