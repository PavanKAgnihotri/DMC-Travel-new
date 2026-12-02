export default function ServicesSection() {
  const services = [
    {
      number: "01",
      title: (
        <>
          Travel Advisor
          <br />
          FAM Experiences
        </>
      ),
      description:
        "Immersive itineraries that allow travel professionals to experience destinations firsthand and confidently inspire their clients.",
      link: "#services",
      icon: (
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="22" />
          <path d="M32 18V32L41 38" />
          <path d="M20 45C16 41 14 36 14 32C14 22 22 14 32 14C42 14 50 22 50 32C50 42 42 50 32 50" />
          <path d="M23 49L18 55" />
          <path d="M41 49L46 55" />
        </svg>
      ),
    },

    {
      number: "02",
      title: (
        <>
          Signature Guaranteed
          <br />
          Departures
        </>
      ),
      description:
        "Curated small-group journeys designed with intention for travelers seeking authentic discovery, connection, and comfort.",
      link: "#services",
      icon: (
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="22" />
          <path d="M32 16L36.5 25.5L47 27L39.5 34.5L41.5 45L32 40L22.5 45L24.5 34.5L17 27L27.5 25.5L32 16Z" />
          <path d="M32 21V35" />
          <path d="M25 30H39" />
        </svg>
      ),
    },

    {
      number: "03",
      title: (
        <>
          Bespoke
          <br />
          Travel Design
        </>
      ),
      description:
        "Tailor-made journeys for discerning travelers, private groups, families, special-interest communities, educational programs, and MICE.",
      link: "#services",
      icon: (
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M32 10L50 20V44L32 54L14 44V20L32 10Z" />
          <path d="M14 20L32 30L50 20" />
          <path d="M32 30V54" />
          <path d="M23 15L41 25" />
          <path d="M41 15L23 25" />
        </svg>
      ),
    },

    {
      number: "04",
      title: (
        <>
          Destination
          <br />
          Partners
        </>
      ),
      description:
        "Helping destinations and experience providers build visibility and meaningful relationships in key global markets.",
      link: "/destination-partners",
      icon: (
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="22" />
          <path d="M10 32H54" />
          <path d="M32 10C38 16 41 24 41 32C41 40 38 48 32 54" />
          <path d="M32 10C26 16 23 24 23 32C23 40 26 48 32 54" />
          <path d="M15 21H49" />
          <path d="M15 43H49" />
        </svg>
      ),
    },
  ];

  return (
    <section id="services" className="services-section">
      {/* Background texture */}
      <div className="services-background" />

      <div className="services-inner">
        {/* Section heading */}
        <div className="services-heading">
          <div className="services-label">
            <span />
            OUR SERVICES
            <span />
          </div>

          <h2>
            Curated Solutions for the <em>Global Travel Community</em>
          </h2>

          <div className="services-heading-line" />

          <p>
            Four specialized pathways for travel professionals seeking depth,
            authenticity, and meaningful destination partnerships.
          </p>
        </div>

        {/* Services */}
        <div className="services-grid">
          {services.map((service) => (
            <article className="service-item" key={service.number}>
              <div className="service-icon">{service.icon}</div>

              <div className="service-number">{service.number}</div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <a href={service.link}>
                LEARN MORE
                <span>→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
