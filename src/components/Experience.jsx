import React from 'react';

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-header">
        <span className="section-label">Work Experience &amp; Education</span>
        <div className="section-rule"></div>
      </div>
      <div className="exp-list">
        <div className="exp-item">
          <div className="exp-date">Feb 2026 — May 2026</div>
          <div className="exp-body">
            <div className="exp-role">Frontend Developer Intern</div>
            <div className="exp-org">ERP Project · RNSIT (On-Campus)</div>
            <p className="exp-desc">Building responsive UI components in React.js + Tailwind CSS, applying design system principles across the ERP platform. Collaborating in Agile sprint cycles, translating feedback into UI refinements, and authoring a component library for cross-feature visual consistency.</p>
          </div>
        </div>
        <div className="exp-item">
          <div className="exp-date">2024 — Present</div>
          <div className="exp-body">
            <div className="exp-role">Co-Head of Delegations</div>
            <div className="exp-org">RNSIT MUN Society</div>
            <p className="exp-desc">Managing delegate experience end-to-end for 100+ participants — onboarding communications, on-ground coordination, and visual promotions. Applied empathy-led, user-journey thinking to live event design, contributing to year-on-year registration growth.</p>
          </div>
        </div>
        <div className="exp-item">
          <div className="exp-date">2023 — Present</div>
          <div className="exp-body">
            <div className="exp-role">B.E. Computer Science &amp; Engineering</div>
            <div className="exp-org">R.N. Shetty Institute of Technology, Bengaluru · CGPA 8.6</div>
            <p className="exp-desc">Specialising in software systems, data structures, machine learning, and web technologies. Active in cross-disciplinary projects bridging frontend development with user-centred design.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
