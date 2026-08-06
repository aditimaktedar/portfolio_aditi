import React from 'react';
import { Trophy, Activity, BookOpen, Feather } from 'lucide-react';

export default function About() {
  const hobbies = [
    {
      title: "Badminton",
      icon: Trophy,
      details: "Won several hostel fest competitions, school-level competitions, and house competitions."
    },
    {
      title: "Track & Field",
      icon: Activity,
      details: "Won competitions in hostel fest, represented school in CBSE clusters in 2022, and won 7+ competitions in school."
    },
    {
      title: "Reading Books",
      icon: BookOpen,
      details: "Mostly thriller and crime novels — although I occasionally enter reading slumps, I thoroughly enjoy reading books."
    },
    {
      title: "Writing",
      icon: Feather,
      details: "Expressing thoughts, creative ideas, and reflections through writing."
    }
  ];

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

      <div className="hobbies-container">
        <div className="hobbies-header">
          <span className="hobbies-subtitle">Beyond Code &amp; Design</span>
          <h3 className="hobbies-title">Hobbies &amp; Interests</h3>
        </div>
        <div className="hobbies-grid">
          {hobbies.map((hobby, index) => {
            const Icon = hobby.icon;
            return (
              <div key={index} className="hobby-card">
                <div className="hobby-card-header">
                  <div className="hobby-icon-wrapper">
                    <Icon size={18} className="hobby-icon" />
                  </div>
                  <h4 className="hobby-name">{hobby.title}</h4>
                </div>
                <p className="hobby-details">{hobby.details}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

