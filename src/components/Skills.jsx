import React from 'react';
import Certifications from './Certifications';

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-header">
        <span className="section-label">Skills &amp; Expertise</span>
        <div className="section-rule"></div>
      </div>
      <div className="skills-grid">
        <div className="skill-cell">
          <div className="skill-cell-icon">Growth</div>
          <div className="skill-cell-title">Growth &amp; Marketing</div>
          <div className="skill-tags">
            <span className="tag">Google Analytics (GA4)</span>
            <span className="tag">Google Ads</span>
            <span className="tag">HubSpot Inbound Marketing</span>
            <span className="tag">A/B/C Testing</span>
            <span className="tag">Cohort &amp; Funnel Analysis</span>
            <span className="tag">Growth Metrics (AARRR)</span>
            <span className="tag">Experimentation Design</span>
          </div>
        </div>
        <div className="skill-cell">
          <div className="skill-cell-icon">Analytics</div>
          <div className="skill-cell-title">Analytics &amp; Data</div>
          <div className="skill-tags">
            <span className="tag">SQL</span>
            <span className="tag">Google BigQuery</span>
            <span className="tag">Python (Pandas, NumPy)</span>
            <span className="tag">Statistical Significance Testing</span>
            <span className="tag">Data Visualization</span>
            <span className="tag">SciPy</span>
          </div>
        </div>
        <div className="skill-cell">
          <div className="skill-cell-icon">Design</div>
          <div className="skill-cell-title">UX &amp; Product Design</div>
          <div className="skill-tags">
            <span className="tag">Wireframing</span>
            <span className="tag">Prototyping</span>
            <span className="tag">User Research</span>
            <span className="tag">Usability Testing</span>
            <span className="tag">Personas</span>
            <span className="tag">Info Architecture</span>
            <span className="tag">Heuristic Evaluation</span>
          </div>
        </div>
        <div className="skill-cell">
          <div className="skill-cell-icon">Tools</div>
          <div className="skill-cell-title">Productivity &amp; Design Tools</div>
          <div className="skill-tags">
            <span className="tag">Figma</span>
            <span className="tag">Notion</span>
            <span className="tag">Canva</span>
            <span className="tag">Excalidraw</span>
            <span className="tag">Microsoft Office Suite</span>
            <span className="tag">Adobe Basics</span>
          </div>
        </div>
        <div className="skill-cell">
          <div className="skill-cell-icon">Engineering</div>
          <div className="skill-cell-title">Technical Toolkit</div>
          <div className="skill-tags">
            <span className="tag">React.js</span>
            <span className="tag">Python</span>
            <span className="tag">HTML5 · CSS3</span>
            <span className="tag">Tailwind CSS</span>
            <span className="tag">MongoDB</span>
            <span className="tag">PostgreSQL</span>
            <span className="tag">Node.js · Express</span>
            <span className="tag">REST APIs</span>
          </div>
        </div>
        <div className="skill-cell">
          <div className="skill-cell-icon">Workflow</div>
          <div className="skill-cell-title">Process &amp; Collaboration</div>
          <div className="skill-tags">
            <span className="tag">Agile / SDLC</span>
            <span className="tag">Cross-Functional Collaboration</span>
            <span className="tag">Git · GitHub</span>
            <span className="tag">Sprint Planning</span>
            <span className="tag">Code Review</span>
            <span className="tag">UX Design Foundations</span>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '5rem' }}>
        <Certifications />
      </div>
    </section>
  );
}

