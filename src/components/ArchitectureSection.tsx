"use client";
import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
export default function ArchitectureSection() {
  const [index, setIndex] = useState(0);
  const arch = PORTFOLIO_DATA.architectures[index];
  return (
    <section id="architecture" className="architecture-section section-space">
      <div className="container">
        <h2>Behind the interface.</h2>
        <p className="section-intro">
          A closer look at the workflows, constraints, and data moving through
          these systems.
        </p>
        <div className="architecture-tabs" aria-label="Choose architecture">
          {["Education governance", "Sensor telemetry", "Offline mobility"].map(
            (label, i) => (
              <button
                key={label}
                onClick={() => setIndex(i)}
                aria-pressed={index === i}
              >
                {label} <span aria-hidden="true">↗</span>
              </button>
            ),
          )}
        </div>
        <div className="architecture-layout">
          <div>
            <h3>{arch.title}</h3>
            <p>{arch.context}</p>
          </div>
          <ol className="pipeline">
            {arch.steps.map((s, i) => (
              <li key={s.stage}>
                <span className="pipeline-number">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4>{s.stage.replace(/^\d+\. /, "")}</h4>
                  <span className="step-role">{s.role}</span>
                  <p>{s.action}</p>
                  <p className="data-point">{s.dataPoint}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
