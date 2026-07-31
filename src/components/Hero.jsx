import React from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-container">
        <div className="hero-text">
          <p className="hero-eyebrow">UI/UX Designer · Code-Fluent · Bengaluru, India</p>
          <h1 className="hero-name">
            Design that<br /><em>thinks</em> &amp; builds.
          </h1>
          <p className="hero-sub">
            I design interfaces from research to pixel — and then write the code to ship them. Currently interning as a Frontend Developer while actively seeking a UI/UX design role.
          </p>
          <div className="hero-cta">
            <Link to="/projects" className="btn-primary">View Projects →</Link>
            <Link to="/contact" className="btn-ghost">Get in touch ↗</Link>
          </div>
        </div>

        <div className="hero-image-frame">
          <div className="hero-image-backdrop"></div>
          <img src="/aditi.jpg" alt="Aditi Maktedar" className="hero-profile-img" />
        </div>
      </div>

      <div className="hero-scroll-hint">
        <span className="scroll-label"></span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
}
