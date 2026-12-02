"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const destinations = [
  {
    label: "Culture",
    image: "/Destination_philosophy/Culture.png",
  },
  {
    label: "Heritage",
    image: "/Destination_philosophy/Heritage.png",
  },
  {
    label: "Nature",
    image: "/Destination_philosophy/Nature.png",
  },
  {
    label: "Gastronomy",
    image: "/Destination_philosophy/Gastronomy.png",
  },
  {
    label: "Connections",
    image: "/Destination_philosophy/Connections.png",
  },
];

export default function DestinationPhilosophy() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % destinations.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section className="destination-philosophy">
      {/* Section heading */}
      <div className="philosophy-header">
        <span className="philosophy-line" />
        <span>OUR DESTINATION PHILOSOPHY</span>
        <span className="philosophy-line" />
      </div>

      {/* Main content */}
      <div className="philosophy-content">
        {/* LEFT — TEXT */}
        <div className="philosophy-copy">
          {/* Large subtle background text */}
          <div className="philosophy-watermark" aria-hidden="true">
            ESSENCE
          </div>

          <h2>
            Discover the Character
            <br />
            Behind the <em>Destination</em>
          </h2>

          <div className="philosophy-divider" />

          <p className="philosophy-intro">
            A destination is more than its famous attractions.
          </p>

          <p>
            It is the stories of its people, the traditions passed through
            generations, the landscapes that shape its identity, and the
            experiences that cannot be replicated elsewhere.
          </p>

          <p className="philosophy-highlight">
            At DMC Travel, we seek to reveal the essence of each destination,
            creating journeys that inspire curiosity, connection, and
            appreciation.
          </p>
        </div>

        <div
          className="philosophy-gallery"
          role="region"
          aria-label="Destination philosophy slideshow"
        >
          {destinations.map((destination, index) => {
            const isActive = index === activeSlide;

            return (
              <div
                className={
                  isActive
                    ? "philosophy-slide philosophy-slide-active"
                    : "philosophy-slide"
                }
                key={destination.label}
                aria-hidden={!isActive}
              >
                <div className="philosophy-slide-image">
                  <Image
                    src={destination.image}
                    alt={destination.label}
                    fill
                    sizes="(max-width: 760px) 90vw, 60vw"
                    loading={index === 0 ? "eager" : "lazy"}
                    className="philosophy-slide-image-content"
                  />
                </div>
                <span aria-hidden="true">{destination.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
