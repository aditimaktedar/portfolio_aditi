import React from 'react';

export default function Certifications() {
  return (
    <section id="certs">
      <div className="section-header reveal">
        <span className="section-label">Certifications</span>
        <div className="section-rule"></div>
      </div>
      <div className="certs-grid">
        <div className="cert-card reveal">
          <div className="cert-issuer">Google · Coursera</div>
          <div className="cert-name">Foundations of User Experience (UX) Design</div>
        </div>
        <div className="cert-card reveal reveal-delay-1">
          <div className="cert-issuer">Coursera</div>
          <div className="cert-name">AI Workflow: Feature Engineering & Bias Detection</div>
        </div>
        <div className="cert-card reveal reveal-delay-2">
          <div className="cert-issuer">Coursera</div>
          <div className="cert-name">Blockchain Evolution and Technology Concepts</div>
        </div>
        <div className="cert-card reveal">
          <div className="cert-issuer">Coursera</div>
          <div className="cert-name">Understanding SQL Queries</div>
        </div>
        <div className="cert-card reveal reveal-delay-1">
          <div className="cert-issuer">Cisco Networking Academy</div>
          <div className="cert-name">Python Essentials</div>
        </div>
        <div className="cert-card reveal reveal-delay-2">
          <div className="cert-issuer">Infosys Springboard</div>
          <div className="cert-name">Programming in C</div>
        </div>
      </div>
    </section>
  );
}
