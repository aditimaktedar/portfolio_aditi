import React from 'react';

export default function Work() {
  const projects = [
    {
      id: "erp-experience",
      tag: "UX Research Case Study",
      title: "ERP Experience",
      desc: "Designed responsive UI components and conducted in-depth user research for an institutional ERP platform. Created component libraries, established design system guidelines in React + Tailwind CSS, and optimized user workflows across academic modules.",
      chips: ["UX Research", "Design System", "React.js", "Tailwind CSS", "User Flows"],
      link: "https://drive.google.com/file/d/1yxGRBg5XEZvUAmO1MPmHuU0lrzbnv1Rt/view?usp=sharing",
      linkText: "View Case Study →",
    },
    {
      id: "portfolio",
      tag: "UI/UX · Frontend Development",
      title: "Portfolio Website",
      desc: "Designed and built two versions of this portfolio from scratch. Conducted a personal UX audit between versions — rethinking information architecture, visual hierarchy, and recruiter-audience needs before a complete redesign with a warmer, more narrative-driven layout.",
      chips: ["UX Audit", "Information Architecture", "React.js", "WCAG Accessibility"],
      link: "#",
      linkText: "View Case Study →",
    },
    {
      id: "dailyflow",
      tag: "Full-Stack · UX Design",
      title: "DailyFlow — Task Management App",
      desc: "Led end-to-end UI design for a MERN task manager. Defined user flows in Excalidraw, designed role-differentiated dashboards for user and admin contexts, and translated prototypes into a production React interface with JWT auth UX — including all feedback states.",
      chips: ["User Flows", "React + Vite", "Role-Based UX", "MongoDB"],
      link: "#",
      linkText: "View Project →",
    },
    {
      id: "fitmate",
      tag: "Conversational UX · AI",
      title: "FitMate — AI Fitness Chatbot",
      desc: "Designed the conversational UX for a rule-based NLP chatbot. Developed user personas (beginner vs. advanced) to tailor recommendation depth, mapped all error and edge-case states, and validated through user testing — achieving 90% positive feedback on character consistency.",
      chips: ["Persona Design", "Conversation Design", "Python · NLP", "User Testing"],
      link: "#",
      linkText: "View Project →",
    },
    {
      id: "ml-scanner",
      tag: "Developer Tools · UX",
      title: "ML Vulnerability Scanner",
      desc: "Built a machine-learning web security tool in Flask and designed a developer-facing dashboard that surfaces vulnerability classifications (SQLi, XSS, CSRF) with triage-first information architecture — critical findings first, clear severity labelling throughout.",
      chips: ["Dashboard Design", "Info Architecture", "Python · Flask", "Scikit-learn"],
      link: "#",
      linkText: "View Project →",
    }
  ];

  return (
    <section id="work">
      <div className="section-header">
        <span className="section-label">Projects</span>
        <div className="section-rule"></div>
      </div>

      <div className="work-grid">
        {projects.map((proj) => (
          <div key={proj.id} className="project-card">
            <div className="proj-header">
              <p className="proj-tag">{proj.tag}</p>
            </div>
            <h3 className="proj-title">{proj.title}</h3>
            <p className="proj-desc">{proj.desc}</p>
            <div className="proj-meta">
              {proj.chips.map((chip, i) => (
                <span key={i} className="proj-chip">{chip}</span>
              ))}
            </div>
            <a 
              href={proj.link} 
              target={proj.link.startsWith('http') ? "_blank" : "_self"} 
              rel="noopener noreferrer" 
              className="proj-link"
            >
              {proj.linkText}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
