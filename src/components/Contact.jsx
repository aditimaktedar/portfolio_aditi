import React from 'react';

export default function Contact() {
  return (
    <section id="contact">
      <div className="section-header">
        <span className="section-label">Contact</span>
        <div className="section-rule"></div>
      </div>
      
      <div className="contact-container">
        <h2 className="contact-headline">Have a design problem worth <em>solving?</em></h2>
        <p className="contact-sub">Open to UI/UX internships, frontend development roles, and freelance design projects.</p>
        <div className="contact-links">
          <a href="mailto:aditimak.2005@gmail.com" className="contact-link">✉ Email Me</a>
          <a href="https://linkedin.com/in/aditi-maktedar-a71617295" className="contact-link" target="_blank" rel="noopener noreferrer">↗ LinkedIn</a>
          <a href="https://github.com/aditimaktedar" className="contact-link" target="_blank" rel="noopener noreferrer">↗ GitHub</a>
        </div>
      </div>
    </section>
  );
}
