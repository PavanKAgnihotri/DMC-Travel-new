import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      {/* Decorative background */}
      <div className="about-background-text">DMC</div>

      <div className="about-inner">
        {/* LEFT SIDE */}
        <div className="about-heading-column">
          <div className="section-label">
            <span></span>
            ABOUT DMC TRAVEL
          </div>

          <h2 className="about-title">
            A Different
            <br />
            Approach to
            <br />
            Destination
            <br />
            <em>Partnerships</em>
          </h2>

          {/* Decorative travel stamp */}
          <div className="about-stamp">
            <div className="stamp-circle">
              <span>D</span>
            </div>

            <div className="stamp-lines">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>

        {/* CENTER CONTENT */}
        <div className="about-content-column">
          <blockquote className="about-quote">
            “The most memorable journeys are not defined by how many places
            travelers visit, but by how deeply they experience them.”
          </blockquote>

          <div className="about-line"></div>

          <p>
            DMC Travel was created with a simple belief: the most memorable
            journeys are not defined by how many places travelers visit, but by
            how deeply they experience them.
          </p>

          <p>
            Built on years of expertise across international travel, luxury
            experiences, educational travel, MICE, and curated group journeys,
            DMC Travel connects travel professionals with carefully selected
            destination partners who share our commitment to authenticity,
            creativity, and exceptional service.
          </p>

          <p>
            Our approach is <em>intentionally selective.</em> We seek
            destinations, experiences, and partners that offer something beyond
            the expected — places where culture, heritage, gastronomy, nature,
            and local connections come together to create truly meaningful
            journeys.
          </p>

          <p>
            Through our network across North America and international markets,
            we help travel professionals discover, promote, and deliver
            extraordinary experiences for their clients.
          </p>

          <a href="#services" className="about-link">
            DISCOVER OUR STORY
            <span>→</span>
          </a>
        </div>

        {/* RIGHT IMAGE STACK */}
        <div className="about-images">
          <div className="about-image-card about-image-1">
            <Image
              src="/about/about-1.png"
              alt="Authentic travel experience"
              width={800}
              height={1000}
            />

            <div className="image-overlay"></div>

            <div className="image-caption">
              <span>01</span>
              <strong>
                Authentic
                <br />
                Encounters
              </strong>
            </div>
          </div>

          <div className="about-image-card about-image-2">
            <Image
              src="/about/about-2.png"
              alt="Meaningful destination"
              width={800}
              height={1000}
            />

            <div className="image-overlay"></div>

            <div className="image-caption">
              <span>02</span>
              <strong>
                Meaningful
                <br />
                Connections
              </strong>
            </div>
          </div>

          <div className="about-image-card about-image-3">
            <Image
              src="/about/about-2.png"
              alt="Exceptional travel experience"
              width={800}
              height={1000}
            />

            <div className="image-overlay"></div>

            <div className="image-caption">
              <span>03</span>
              <strong>
                Exceptional
                <br />
                Experiences
              </strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
