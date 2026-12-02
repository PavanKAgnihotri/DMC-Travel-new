"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AboutSection from "./components/AboutSection";
import PhilosophySection from "./components/PhilosophySection";
import ServicesSection from "./components/ServicesSection";
import WhyDMCSection from "./components/WhyDMCSection";
import PartnerWithUs from "./components/PartnerWithUs";
import Footer from "./components/Footer";

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const toggleVideo = () => {
    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      <main className="hero">
        {/* Background Video */}
        <video
          ref={videoRef}
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/main_video.mp4" type="video/mp4" />
        </video>

        {/* Cinematic Overlay */}
        <div className="hero-overlay" />

        {/* Header */}
        <header className="hero-header">
          <Link href="/" className="logo-link" aria-label="DMC Travel Home">
            <Image
              src="/DMC_Travel_logo.png"
              alt="DMC Travel"
              className="hero-logo"
              width={160}
              height={80}
              priority
            />
          </Link>
        </header>

        {/* Main Hero Content */}
        <div className="hero-content">
          <div className="hero-eyebrow">BEYOND DESTINATIONS</div>

          <h1 className="hero-title">
            Into <span className="hero-title-gold">Experiences</span>
            <br />
            That Define a Place.
          </h1>

          <div className="hero-divider" />

          <p className="hero-description">
            DMC Travel creates thoughtfully curated journeys through trusted
            global partnerships, connecting travel professionals with
            distinctive destinations, authentic encounters, and exceptional
            experiences.
          </p>

          <p className="hero-subtitle">
            For travel advisors seeking depth.
            <br />
            For destinations seeking meaningful connections.
          </p>

          <div className="hero-actions">
            <a
              href="/destination-partners"
              className="hero-button hero-button-primary"
            >
              Explore Our Partnerships
              <span>→</span>
            </a>

            <a href="#partner" className="hero-button hero-button-secondary">
              Become a B2B Partner
            </a>
          </div>
        </div>

        {/* Right Side Slide Indicator */}
        <div className="hero-pagination">
          <span className="hero-pagination-active">01</span>
          <span>02</span>
          <span>03</span>
          <span>04</span>
        </div>

        {/* Watch Story */}
        <button
          className="watch-story"
          onClick={toggleVideo}
          aria-label={isPlaying ? "Pause video" : "Play video"}
        >
          <span className="watch-icon">{isPlaying ? "Ⅱ" : "▶"}</span>

          <span className="watch-text">
            {isPlaying ? "WATCH OUR STORY" : "PLAY OUR STORY"}
          </span>
        </button>

        {/* Scroll Indicator */}
        <a href="#about" className="scroll-indicator">
          <span>SCROLL TO DISCOVER</span>
          <span className="scroll-arrow">↓</span>
        </a>
      </main>
      <AboutSection />
      <ServicesSection />
      <WhyDMCSection />
      <PhilosophySection />
      <PartnerWithUs />
      <Footer />
    </>
  );
}
