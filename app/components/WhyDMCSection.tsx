import Image from "next/image";

function ReasonIcon({ type }: { type: "gem" | "globe" | "people" | "spark" }) {
  const commonProps = {
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (type === "gem") {
    return (
      <svg {...commonProps} aria-hidden="true">
        <path d="M16 22.5h32l-4.8 19.5H20.8L16 22.5Z" />
        <path d="M22 22.5 32 11l10 11.5M22 22.5l10 20 10-20" />
        <path d="M16 22.5 28 20l4 7 4-7 12 2.5" />
      </svg>
    );
  }

  if (type === "globe") {
    return (
      <svg {...commonProps} aria-hidden="true">
        <circle cx="32" cy="32" r="18" />
        <path d="M14 32h36M32 14c-5.5 5.8-8.5 11.7-8.5 18 0 6.3 3 12.2 8.5 18 5.5-5.8 8.5-11.7 8.5-18 0-6.3-3-12.2-8.5-18Z" />
        <path d="M22 20.5c4.5 3.6 7 8.3 7 11.5s-2.5 7.9-7 11.5c-4.5-3.6-7-8.3-7-11.5s2.5-7.9 7-11.5Zm20 0c-4.5 3.6-7 8.3-7 11.5s2.5 7.9 7 11.5c4.5-3.6 7-8.3 7-11.5s-2.5-7.9-7-11.5Z" />
      </svg>
    );
  }

  if (type === "people") {
    return (
      <svg {...commonProps} aria-hidden="true">
        <circle cx="24" cy="22" r="6.5" />
        <circle cx="41" cy="22" r="6" />
        <path d="M14 46c1.8-6.6 7.2-10 10-10s8.2 3.4 10 10" />
        <path d="M33 46c1.7-5.9 6.3-9 10-9 3.7 0 8.3 3.1 10 9" />
      </svg>
    );
  }

  return (
    <svg {...commonProps} aria-hidden="true">
      <path d="M32 12v9M32 43v9M12 32h9M43 32h9M18.5 18.5l6.5 6.5M39 39l6.5 6.5M18.5 45.5l6.5-6.5M39 25l6.5-6.5" />
      <circle cx="32" cy="32" r="7.5" />
    </svg>
  );
}

export default function WhyDMCSection() {
  const reasons = [
    {
      type: "gem" as const,
      title: "A Boutique Approach",
      text: "We believe in quality over quantity. Our partnerships are carefully developed to ensure every destination and experience aligns with our standards.",
    },
    {
      type: "globe" as const,
      title: "Global Connections, Local Expertise",
      text: "We collaborate with trusted destination specialists who understand their regions intimately and bring genuine local knowledge to every journey.",
    },
    {
      type: "people" as const,
      title: "Designed for Travel Professionals",
      text: "Our focus is B2B. We understand the needs of travel advisors, tour operators, and industry partners because we are built around collaboration.",
    },
    {
      type: "spark" as const,
      title: "Beyond the Ordinary",
      text: "We look beyond iconic landmarks to uncover culture, traditions, hidden gems, culinary experiences, and meaningful encounters.",
    },
  ];

  return (
    <section id="why-dmc" className="why-dmc-section">
      <div className="why-dmc-inner">
        <div className="why-dmc-visual">
          <Image
            src="/why_dmc_travel.png"
            alt="A traveler overlooking a destination"
            width={900}
            height={1200}
            className="why-dmc-image"
          />
        </div>

        <div className="why-dmc-header">
          <div className="why-dmc-label">
            <span />
            WHY DMC TRAVEL
          </div>

          <h2>
            Expertise.
            <br />
            Relationships.
            <br />
            <em>Authenticity.</em>
          </h2>
        </div>

        <div className="why-dmc-grid">
          {reasons.map((reason) => (
            <article className="why-dmc-item" key={reason.title}>
              <div className="why-dmc-icon">
                <ReasonIcon type={reason.type} />
              </div>

              <div className="why-dmc-copy">
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
