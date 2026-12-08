"use client";
import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
export default function SkillsSection() {
  const [active, setActive] = useState<string | null>(null);
  return (
    <section id="skills" className="container section-space skills-section">
      <h2>The tools behind the work.</h2>
      <div className="skills-list">
        {PORTFOLIO_DATA.skills.map((c) => (
          <div className="skill-category" key={c.category}>
            <div>
              <h3>{c.category}</h3>
              <p>{c.description}</p>
            </div>
            <div className="skill-items">
              {c.skills.map((s) => (
                <div key={s.name}>
                  <button
                    aria-expanded={active === s.name}
                    onClick={() => setActive(active === s.name ? null : s.name)}
                  >
                    {s.name}
                    <span aria-hidden="true">
                      {active === s.name ? "\u2212" : "+"}
                    </span>
                  </button>
                  {active === s.name && (
                    <p className="skill-context">
                      {s.level}. Applied in {s.projectsApplied.join(", ")}.
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
