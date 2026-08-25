"use client";

import React from "react";

const destinations = [
  {
    label: "Culture",
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Heritage",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Nature",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Gastronomy",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Connections",
    image:
      "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=900&q=80",
  },
];

export default function DestinationPhilosophy() {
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

        {/* RIGHT — DESTINATION IMAGE STRIP */}
        <div className="philosophy-gallery">
          {destinations.map((destination, index) => (
            <div
              className={`philosophy-image philosophy-image-${index + 1}`}
              key={destination.label}
            >
              <img
                src={destination.image}
                alt={destination.label}
                loading={index === 0 ? "eager" : "lazy"}
              />

              <span>{destination.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
