"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./DestinationPartners.module.css";

type DestinationCarouselProps = {
  children: ReactNode;
  showControls: boolean;
};

export default function DestinationCarousel({
  children,
  showControls,
}: DestinationCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollBack, setCanScrollBack] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(false);

  const updateNavigation = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    setCanScrollBack(track.scrollLeft > 1);
    setCanScrollForward(
      track.scrollLeft + track.clientWidth < track.scrollWidth - 1,
    );
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !showControls) return;

    track.addEventListener("scroll", updateNavigation, { passive: true });
    window.addEventListener("resize", updateNavigation);
    updateNavigation();

    return () => {
      track.removeEventListener("scroll", updateNavigation);
      window.removeEventListener("resize", updateNavigation);
    };
  }, [showControls, updateNavigation]);

  const scroll = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    track.scrollBy({
      left: direction * track.clientWidth,
      behavior: "smooth",
    });
  };

  return (
    <div className={styles.destinationCarousel}>
      {showControls && (
        <div className={styles.destinationNavigation}>
          <button
            type="button"
            className={styles.destinationArrow}
            aria-label="Previous destinations"
            disabled={!canScrollBack}
            onClick={() => scroll(-1)}
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={styles.destinationArrow}
            aria-label="Next destinations"
            disabled={!canScrollForward}
            onClick={() => scroll(1)}
          >
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}
      <div
        className={styles.destinationGrid}
        ref={trackRef}
        role="region"
        aria-label="Destination partners"
        tabIndex={0}
      >
        {children}
      </div>
    </div>
  );
}
