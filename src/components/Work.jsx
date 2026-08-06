import React from 'react';

export default function Work() {
  const projects = [
    {
      id: "growth-analytics",
      tag: "Growth Analytics · SQL · GA4",
      title: "Growth Analytics Platform",
      desc: "Built a growth analytics platform turning GA4 ecommerce event data into funnel, cohort, and segmentation insights for growth, product, and marketing teams — replacing ad-hoc spreadsheet analysis. Computed acquisition → retention funnels, cohort retention heatmaps, interactive filterable dashboards, and applied statistical significance testing to distinguish real segment differences from noise.",
      chips: ["Funnel & Cohort Analysis", "GA4 Event Data", "SQL · BigQuery", "A/B Testing", "Statistical Testing"],
      link: "#",
      linkText: "View Project →",
    },
    {
      id: "dailyflow-growth",
      tag: "Growth Experimentation · Full-Stack",
      title: "DailyFlow: Signup Growth Experimentation",
      desc: "Built a full-stack SaaS productivity app end-to-end, then used it as a live testbed to design and run growth experiments. Designed & ran a 3-variant (A/B/C) signup messaging test instrumented with GA4 and first-party event tracking, achieving a statistically significant +33.7% lift in signup conversion (p = 0.018) for benefit-led messaging using a two-proportion z-test.",
      chips: ["A/B/C Testing", "GA4 Tracking", "Python · SciPy", "Conversion Lift (+33.7%)", "React.js", "MongoDB"],
      link: "#",
      linkText: "View Case Study →",
    },
    {
      id: "erp-experience",
      tag: "UX Research Case Study",
      title: "ERP Experience",
      desc: "Designed responsive UI components and conducted in-depth user research for an institutional ERP platform. Created component libraries, established design system guidelines in React + Tailwind CSS, and optimized user workflows across asset, plant, and user/role workflows.",
      chips: ["UX Research", "Design System", "React.js", "Tailwind CSS", "User Flows"],
      link: "https://drive.google.com/file/d/1yxGRBg5XEZvUAmO1MPmHuU0lrzbnv1Rt/view?usp=sharing",
      linkText: "View Case Study →",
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
    },
    {
      id: "portfolio",
      tag: "UI/UX · Frontend Development",
      title: "Portfolio Website",
      desc: "Designed and built two versions of this portfolio from scratch. Conducted a personal UX audit between versions — rethinking information architecture, visual hierarchy, and recruiter-audience needs before a complete redesign with a warmer, more narrative-driven layout.",
      chips: ["UX Audit", "Information Architecture", "React.js", "WCAG Accessibility"],
      link: "#",
      linkText: "View Case Study →",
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

