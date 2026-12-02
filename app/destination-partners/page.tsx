import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Globe2,
  Handshake,
  MapPinned,
  Star,
  UsersRound,
} from "lucide-react";
import {
  FaLinkedinIn as Linkedin,
  FaInstagram as Camera,
  FaYoutube as Youtube,
} from "react-icons/fa";
import DestinationCarousel from "./DestinationCarousel";
import styles from "./DestinationPartners.module.css";

export const metadata: Metadata = {
  title: "Destination Partners | DMC Travel",
  description:
    "Discover DMC Travel destination partners, specialist local expertise and distinctive travel experiences for the global travel trade.",
};

const destinations = [
  {
    name: "Jordan",
    image: "/destination-partners/jordan.jpg",
    note: "Ancient wonders & desert journeys",
    comingSoon: false,
  },
  {
    name: "India",
    image: "/destination-partners/india.jpg",
    note: "Palaces, heritage & vibrant culture",
    comingSoon: false,
  },
  {
    name: "Switzerland",
    image: "/destination-partners/switzerland.jpg",
    note: "Alpine escapes & scenic journeys",
    comingSoon: true,
  },
  {
    name: "Italy",
    image: "/destination-partners/italy.jpg",
    note: "Culture, cuisine & timeless places",
    comingSoon: true,
  },
  {
    name: "France",
    image: "/destination-partners/france.jpg",
    note: "Art, heritage & refined experiences",
    comingSoon: true,
  },
];

const partnershipPillars = [
  {
    icon: Globe2,
    title: "Business Development",
    description:
      "Helping destination partners build visibility and reach relevant travel markets.",
  },
  {
    icon: Handshake,
    title: "Market Outreach",
    description:
      "Creating meaningful connections with travel advisors, operators and agencies.",
  },
  {
    icon: UsersRound,
    title: "Industry Engagement",
    description:
      "Supporting B2B engagement, webinars and curated familiarisation programmes.",
  },
  {
    icon: Star,
    title: "Collaborative Growth",
    description:
      "Working together to develop distinctive products and market opportunities.",
  },
];

export default function DestinationPartnersPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label="DMC Travel home">
          <Image
            src="/DMC_Travel_logo.png"
            alt="DMC Travel"
            width={200}
            height={67}
            priority
            className={styles.logo}
          />
        </Link>
      </header>

      <section className={styles.hero}>
        <div
          className={styles.heroImage}
          role="img"
          aria-label="Petra, Jordan, among dramatic sandstone cliffs"
        />
        <div className={styles.heroShade} />
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>OUR GLOBAL NETWORK</span>
          <h1>
            Destination
            <br />
            Partners
          </h1>
          <span className={styles.goldRule} />
          <p>Connecting destinations, experiences and global travel markets.</p>
        </div>
        <div className={styles.heroLocation}>
          <MapPinned size={15} />
          <span>LOCAL EXPERTISE. GLOBAL CONNECTIONS.</span>
        </div>
      </section>

      <section className={styles.approach} id="our-approach">
        <div className={styles.approachCopy}>
          <span className={styles.sectionEyebrow}>
            <i /> OUR PARTNERSHIP APPROACH
          </span>
          <h2>Building Meaningful Partnerships Worldwide</h2>
          <p>
            At DMC Travel, we collaborate with carefully selected Destination
            Management Companies (DMCs), travel specialists and experience
            curators to bring distinctive destinations and exceptional travel
            experiences to the global travel trade.
          </p>
          <p>
            We act as an extended business development and market outreach
            partner, helping our destination partners build visibility,
            establish meaningful industry connections and develop business
            opportunities across international markets.
          </p>
          <p>
            Through targeted B2B engagement, buyer outreach, industry webinars,
            curated familiarisation (FAM) programmes and collaborative product
            development, we connect our partners with travel advisors, tour
            operators, agencies and other relevant industry professionals.
          </p>
          <p>
            Our approach goes beyond introductions. We work alongside our
            partners to understand their strengths, identify market
            opportunities and co-create compelling travel experiences that
            respond to evolving traveller interests and market demand.
          </p>
          <p className={styles.approachEmphasis}>
            Our focus is on building meaningful partnerships, creating market
            opportunities and bringing distinctive travel experiences to a wider
            global audience.
          </p>
        </div>
        <div className={styles.pillars}>
          {partnershipPillars.map(({ icon: Icon, title, description }) => (
            <article className={styles.pillar} key={title}>
              <Icon size={27} strokeWidth={1.45} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.directory} id="destination-directory">
        <div className={styles.directoryHeading}>
          <span className={styles.sectionEyebrow}>
            <i /> OUR DESTINATION PARTNERS <i />
          </span>
          <h2>Explore Our Destination Network</h2>
          <p>
            Explore our growing network of destination partners, each bringing
            specialist local knowledge, distinctive experiences and a deep
            understanding of their destination.
          </p>
          <p>
            From luxury journeys and immersive cultural experiences to bespoke
            itineraries and specialised travel programmes, our partners help us
            connect the global travel trade with experiences worth discovering.
          </p>
        </div>
        <DestinationCarousel showControls={destinations.length > 5}>
          {destinations.map((destination, index) => {
            const cardContent = (
              <>
                <div
                  className={styles.destinationPhoto}
                  style={{ backgroundImage: `url("${destination.image}")` }}
                />
                <div className={styles.destinationOverlay} />
                <div className={styles.destinationText}>
                  <span className={styles.destinationIndex}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{destination.name}</h3>
                  <p>{destination.note}</p>
                  {destination.comingSoon ? (
                    <span className={styles.destinationComingSoon}>
                      COMING SOON
                    </span>
                  ) : (
                    <span className={styles.destinationLink}>
                      Explore Partner <ArrowRight size={15} />
                    </span>
                  )}
                </div>
              </>
            );
            const cardClassName = destination.comingSoon
              ? `${styles.destinationCard} ${styles.destinationCardComingSoon}`
              : styles.destinationCard;

            return (
              <article
                className={cardClassName}
                key={destination.name}
                aria-label={
                  destination.comingSoon
                    ? `${destination.name}, coming soon`
                    : destination.name
                }
              >
                {cardContent}
              </article>
            );
          })}
        </DestinationCarousel>
      </section>

      <section className={styles.partnerCta} id="become-a-partner">
        <div className={styles.ctaMap} aria-hidden="true" />
        <div className={styles.ctaContent}>
          <span className={styles.sectionEyebrow}>
            <i /> BECOME A PARTNER <i />
          </span>
          <h2>Let&apos;s Grow Together.</h2>
          <p>
            Join our global network of destination partners and discover new
            opportunities across international travel markets.
          </p>
          <Link href="/connect-with-us" className={styles.goldButton}>
            Connect With Us <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <footer id="contact" className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-logo">
              <Image
                src="/DMC_Travel_logo.png"
                alt="DMC Travel"
                className="footer-logo-image"
                width={120}
                height={40}
              />
            </div>
            <p>
              Connecting travel partners worldwide through meaningful
              relationships and extraordinary journeys.
            </p>
          </div>

          <div className="footer-column">
            <div className="footer-column-title">COMPANY</div>
            <Link href="/#about">About Us</Link>
            <Link href="/#approach">Our Approach</Link>
            <Link href="/#careers">Careers</Link>
          </div>

          <div className="footer-column">
            <div className="footer-column-title">SERVICES</div>
            <Link href="/#services">FAM Experiences</Link>
            <Link href="/#services">Guaranteed Departures</Link>
            <Link href="/#services">Bespoke Travel</Link>
            <Link href="/#services">Destination Representation</Link>
          </div>

          <div className="footer-column">
            <div className="footer-column-title">RESOURCES</div>
            <Link href="/#insights">Insights</Link>
            <Link href="/#travel-advisor">Travel Advisor Hub</Link>
            <Link href="/#destination-guides">Destination Guides</Link>
            <Link href="/#events">Events</Link>
          </div>

          <div className="footer-column">
            <div className="footer-column-title">PARTNER WITH US</div>
            <Link href="/#partner">Become a Partner</Link>
            <Link href="/#partner-login">Partner Login</Link>
            <Link href="/#benefits">Partner Benefits</Link>
          </div>

          <div className="footer-social">
            <div className="footer-column-title">STAY CONNECTED</div>
            <a href="mailto:info@dmctravel.com" className="footer-email">
              info@dmctravel.com
            </a>
            <div className="social-icons">
              <a href="#linkedin" aria-label="LinkedIn">
                <Linkedin />
              </a>
              <a href="#instagram" aria-label="Instagram">
                <Camera />
              </a>
              <a href="#youtube" aria-label="YouTube">
                <Youtube />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            © {new Date().getFullYear()} DMC Travel. All Rights Reserved.
          </div>
          <div className="footer-legal">
            <Link href="#privacy">Privacy Policy</Link>
            <span>|</span>
            <Link href="#terms">Terms of Use</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
