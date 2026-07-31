import React from 'react';

export default function Process() {
  return (
    <section id="process">
      <div className="section-header reveal">
        <span className="section-label">Design Process</span>
        <div className="section-rule"></div>
      </div>
      <div className="process-steps">
        <div className="process-step reveal reveal-delay-1">
          <div className="step-dot"></div>
          <div className="step-title">Understand</div>
          <div className="step-desc">User research, stakeholder interviews, problem framing. I start with questions, not solutions.</div>
        </div>
        <div className="process-step reveal reveal-delay-2">
          <div className="step-dot"></div>
          <div className="step-title">Define</div>
          <div className="step-desc">Personas, user flows, information architecture. Structure before aesthetics.</div>
        </div>
        <div className="process-step reveal reveal-delay-3">
          <div className="step-dot"></div>
          <div className="step-title">Design</div>
          <div className="step-desc">Wireframes in Excalidraw, high-fidelity in Figma. Iterated against real content.</div>
        </div>
        <div className="process-step reveal reveal-delay-4">
          <div className="step-dot"></div>
          <div className="step-title">Ship</div>
          <div className="step-desc">React implementation, cross-device testing, Core Web Vitals. Design that actually works.</div>
        </div>
      </div>
    </section>
  );
}
