"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Check, ArrowUpRight } from "lucide-react";
import styles from "./ConnectWithUs.module.css";

const enquiryOptions = [
  "Destination partnership",
  "MICE and corporate travel",
  "FAM trips",
  "Curated journeys and fixed departures",
  "Travel trade collaboration",
  "Other enquiry",
];

export default function ConnectWithUsPage() {
  const [interest, setInterest] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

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
          />
        </Link>
      </header>

      <section className={styles.formPanel}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <span className={styles.eyebrow}>PARTNER ENQUIRY</span>
          <h1>Send us an enquiry</h1>

          <label className={styles.fieldLabel}>I&apos;m interested in</label>
          <div className={styles.selectWrap}>
            <button
              type="button"
              className={styles.selectButton}
              aria-haspopup="listbox"
              aria-expanded={isOpen}
              onClick={() => setIsOpen((open) => !open)}
            >
              <span className={interest ? undefined : styles.selectPlaceholder}>
                {interest || "Select an option"}
              </span>
              <ChevronDown
                size={20}
                className={isOpen ? styles.chevronOpen : undefined}
              />
            </button>

            {isOpen && (
              <div className={styles.selectMenu} role="listbox">
                {enquiryOptions.map((option) => (
                  <button
                    type="button"
                    role="option"
                    aria-selected={interest === option}
                    className={styles.selectOption}
                    key={option}
                    onClick={() => {
                      setInterest(option);
                      setIsOpen(false);
                    }}
                  >
                    {interest === option && <Check size={20} />}
                    <span>{option}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <label className={styles.fieldLabel} htmlFor="name">
            Your name
          </label>
          <input
            id="name"
            name="name"
            className={styles.input}
            placeholder="Full name"
            required
          />

          <label className={styles.fieldLabel} htmlFor="company">
            Company / Organisation
          </label>
          <input
            id="company"
            name="company"
            className={styles.input}
            placeholder="Company name"
          />

          <label className={styles.fieldLabel} htmlFor="email">
            Business email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={styles.input}
            placeholder="name@company.com"
            required
          />

          <label className={styles.fieldLabel} htmlFor="country">
            Country / Market
          </label>
          <input
            id="country"
            name="country"
            className={styles.input}
            placeholder="Your country"
          />

          <label className={styles.fieldLabel} htmlFor="message">
            Tell us about your enquiry
          </label>
          <textarea
            id="message"
            name="message"
            className={styles.textarea}
            placeholder="How would you like to collaborate?"
            rows={5}
            required
          />

          <button type="submit" className={styles.submitButton}>
            Send Enquiry <ArrowUpRight size={16} />
          </button>

          {submitted && (
            <p className={styles.success}>
              Thank you. Our team will be in touch shortly.
            </p>
          )}
        </form>
      </section>

      <aside
        className={styles.visualPanel}
        aria-label="Global destination partnerships"
      >
        <div className={styles.visualShade} />
        <div className={styles.visualCopy}>
          <span>LOCAL EXPERTISE</span>
          <strong>Global Connections</strong>
        </div>
      </aside>
    </main>
  );
}
