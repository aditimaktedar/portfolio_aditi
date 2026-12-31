import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mountain } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero">
      <div>
        <p className="hero-eyebrow">Based in Bengaluru, India</p>
        <h1 className="hero-name">UI/UX Designer<br />&amp; <em>Developer.</em></h1>
        <p className="hero-sub">
          I’m Aditi, a frontend developer intern looking for a UI/UX design role.
          I turn user research into prototypes and build them in code.
        </p>
        <div className="hero-cta">
          <Link to="/projects">View projects <ArrowRight size={18} /></Link>
          <Link to="/contact">Get in touch <ArrowUpRight size={18} /></Link>
        </div>
      </div>
      <small className="scene-caption"><Mountain size={18} /> Mount Fuji, Japan</small>
    </section>
  );
}
