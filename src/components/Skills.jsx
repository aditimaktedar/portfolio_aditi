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
          <div className="skill-cell-icon">Design</div>
          <div className="skill-cell-title">UX Methods</div>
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
          <div className="skill-cell-title">Design Tools</div>
          <div className="skill-tags">
            <span className="tag">Figma</span>
            <span className="tag">Excalidraw</span>
            <span className="tag">Canva</span>
            <span className="tag">Adobe Basics</span>
            <span className="tag">Notion</span>
          </div>
        </div>
        <div className="skill-cell">
          <div className="skill-cell-icon">Frontend</div>
          <div className="skill-cell-title">Development</div>
          <div className="skill-tags">
            <span className="tag">React.js</span>
            <span className="tag">HTML5 · CSS3</span>
            <span className="tag">Tailwind CSS</span>
            <span className="tag">JavaScript</span>
            <span className="tag">Vite</span>
          </div>
        </div>
        <div className="skill-cell">
          <div className="skill-cell-icon">Backend</div>
          <div className="skill-cell-title">Engineering</div>
          <div className="skill-tags">
            <span className="tag">Node.js</span>
            <span className="tag">Express.js</span>
            <span className="tag">Flask</span>
            <span className="tag">PostgreSQL</span>
            <span className="tag">MongoDB</span>
            <span className="tag">REST APIs</span>
            <span className="tag">JWT</span>
          </div>
        </div>
        <div className="skill-cell">
          <div className="skill-cell-icon">AI / ML</div>
          <div className="skill-cell-title">Machine Learning</div>
          <div className="skill-tags">
            <span className="tag">Python</span>
            <span className="tag">Scikit-learn</span>
            <span className="tag">Pandas · NumPy</span>
            <span className="tag">XGBoost</span>
            <span className="tag">TensorFlow</span>
          </div>
        </div>
        <div className="skill-cell">
          <div className="skill-cell-icon">Workflow</div>
          <div className="skill-cell-title">Process &amp; Collaboration</div>
          <div className="skill-tags">
            <span className="tag">Agile · Scrum</span>
            <span className="tag">Git · GitHub</span>
            <span className="tag">Sprint Planning</span>
            <span className="tag">Code Review</span>
            <span className="tag">SDLC</span>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '5rem' }}>
        <Certifications />
      </div>
    </section>
  );
}
