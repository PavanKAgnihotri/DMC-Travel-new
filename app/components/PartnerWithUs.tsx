import {
  Building2,
  Globe2,
  Hotel,
  UsersRound,
  UserRound,
  HeartHandshake,
  BriefcaseBusiness,
} from "lucide-react";

const partnerTypes = [
  {
    icon: Building2,
    title: "Destination",
    subtitle: "Management",
    subtitle2: "Companies",
  },
  {
    icon: Globe2,
    title: "Tourism",
    subtitle: "Boards",
  },
  {
    icon: Hotel,
    title: "Hotels &",
    subtitle: "Resorts",
  },
  {
    icon: UsersRound,
    title: "Travel",
    subtitle: "Advisors",
  },
  {
    icon: UserRound,
    title: "Tour",
    subtitle: "Operators",
  },
  {
    icon: HeartHandshake,
    title: "Experience",
    subtitle: "Providers",
  },
  {
    icon: BriefcaseBusiness,
    title: "MICE",
    subtitle: "Specialists",
  },
];

export default function PartnerWithUs() {
  return (
    <section id="partner" className="partner-section">
      <div className="partner-inner">
        {/* LEFT — Heading */}
        <div className="partner-intro">
          <div className="partner-eyebrow">PARTNER WITH US</div>

          <h2>
            Creating Meaningful
            <br />
            Connections
            <br />
            Across Markets
          </h2>

          <div className="partner-gold-line" />
        </div>

        {/* MIDDLE — Description */}
        <div className="partner-description">
          <p>
            We collaborate with a global network of visionary partners who share
            our commitment to excellence and authenticity.
          </p>

          <a href="#contact" className="partner-link">
            LET&apos;S PARTNER
            <span>→</span>
          </a>
        </div>

        {/* RIGHT — Partner Types */}
        <div className="partner-types">
          {partnerTypes.map((partner, index) => {
            const Icon = partner.icon;

            return (
              <div className="partner-type" key={index}>
                <Icon className="partner-icon" strokeWidth={1.3} />

                <div className="partner-type-title">{partner.title}</div>

                <div className="partner-type-subtitle">{partner.subtitle}</div>

                {partner.subtitle2 && (
                  <div className="partner-type-subtitle">
                    {partner.subtitle2}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
