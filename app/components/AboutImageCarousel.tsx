"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const highlights = [
  {
    number: "01",
    title: "Authentic Encounters",
    image: "/About_DMC_Travel/Authentic_Encounters.png",
  },
  {
    number: "02",
    title: "Meaningful Connections",
    image: "/About_DMC_Travel/Meaningful_Connections.png",
  },
  {
    number: "03",
    title: "Exceptional Experiences",
    image: "/About_DMC_Travel/Exceptional_Experiences.png",
  },
];

export default function AboutImageCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % highlights.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div
      className="about-images"
      role="region"
      aria-label="About DMC Travel highlights"
    >
      {highlights.map((highlight, index) => {
        const offset =
          (index - activeIndex + highlights.length) % highlights.length;
        const position =
          offset === 0 ? "front" : offset === 1 ? "right" : "left";
        const isActive = position === "front";

        return (
          <div
            className="about-image-card"
            data-position={position}
            key={highlight.number}
            aria-hidden={!isActive}
          >
            <Image
              src={highlight.image}
              alt={isActive ? highlight.title : ""}
              fill
              sizes="(max-width: 760px) 65vw, (max-width: 1100px) 25vw, 18vw"
              loading="eager"
            />
            <div className="image-overlay" aria-hidden="true" />
            <div className="image-caption" aria-hidden="true">
              <span>{highlight.number}</span>
              <strong>{highlight.title}</strong>
            </div>
          </div>
        );
      })}
    </div>
  );
}
