import React from 'react';

export default function About() {
  return (
    <section id="about">
      <div className="section-header">
        <span className="section-label">About Me</span>
        <div className="section-rule"></div>
      </div>
      <div className="about-grid">
        <div className="about-text">
          <p>I'm a Computer Science student who found her home at the intersection of design and engineering — where a wireframe becomes a working product.</p>
          <p>My work starts with questions: Who is this for? What do they actually need? What's the shortest path to clarity? I move through research and systems thinking into Figma, and then into React — without ever losing the original intent.</p>
          <p>Beyond design, I lead delegations at RNSIT's MUN Society, where managing 100+ participants across a live event taught me that user experience isn't confined to screens.</p>
        </div>
        <div className="about-stats">
          <div className="stat-card">
            <div className="stat-num">8.6</div>
            <div className="stat-desc">CGPA · CSE at RNSIT</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">4+</div>
            <div className="stat-desc">End-to-end product projects</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">90%</div>
            <div className="stat-desc">User satisfaction · FitMate AI</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">UX</div>
            <div className="stat-desc">Certified · Google / Coursera</div>
          </div>
        </div>
      </div>
    </section>
  );
}
