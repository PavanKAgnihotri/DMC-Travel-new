import Image from "next/image";
import {
  FaLinkedinIn as Linkedin,
  FaInstagram as Camera,
  FaYoutube as Youtube,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="footer-main">
        {/* BRAND */}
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

        {/* COMPANY */}
        <div className="footer-column">
          <div className="footer-column-title">COMPANY</div>

          <a href="#about">About Us</a>
          <a href="#approach">Our Approach</a>
          <a href="#careers">Careers</a>
        </div>

        {/* SERVICES */}
        <div className="footer-column">
          <div className="footer-column-title">SERVICES</div>

          <a href="#services">FAM Experiences</a>
          <a href="#services">Guaranteed Departures</a>
          <a href="#services">Bespoke Travel</a>
          <a href="#services">Destination Representation</a>
        </div>

        {/* RESOURCES */}
        <div className="footer-column">
          <div className="footer-column-title">RESOURCES</div>

          <a href="#insights">Insights</a>
          <a href="#travel-advisor">Travel Advisor Hub</a>
          <a href="#destination-guides">Destination Guides</a>
          <a href="#events">Events</a>
        </div>

        {/* PARTNER */}
        <div className="footer-column">
          <div className="footer-column-title">PARTNER WITH US</div>

          <a href="#partner">Become a Partner</a>
          <a href="#partner-login">Partner Login</a>
          <a href="#benefits">Partner Benefits</a>
        </div>

        {/* SOCIAL */}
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

      {/* BOTTOM */}
      <div className="footer-bottom">
        <div className="footer-copyright">
          © 2026 DMC Travel. All Rights Reserved.
        </div>

        <div className="footer-legal">
          <a href="#privacy">Privacy Policy</a>

          <span>|</span>

          <a href="#terms">Terms of Use</a>
        </div>
      </div>
    </footer>
  );
}
