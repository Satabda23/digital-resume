"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import { Project, PORTFOLIO_DATA } from "@/data/portfolioData";
const loading = () => <p role="status">Loading interactive demo...</p>;
const Iaq = dynamic(() => import("./InteractiveSimulators/IaqSimulator"), {
  loading,
});
const Rbac = dynamic(() => import("./InteractiveSimulators/RbacSimulator"), {
  loading,
});
const Sync = dynamic(
  () => import("./InteractiveSimulators/MobileSyncSimulator"),
  { loading },
);
const Payment = dynamic(
  () => import("./InteractiveSimulators/PaymentFlowSimulator"),
  { loading },
);
const titles: Record<string, string> = {
  pms: "Education, at state scale.",
  "gmc-survey": "Built for the field.",
  goodair: "Making air quality visible.",
  "gmc-payment": "Payments that keep moving.",
  "scholarship-portal": "A clearer path to education.",
};
export default function ProjectCard({ project: p }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("contributions");
  const index = PORTFOLIO_DATA.projects.findIndex((x) => x.id === p.id);
  const tabs = [
    "contributions",
    "architecture",
    "challenges",
    ...(p.simulatorType ? ["demo"] : []),
  ];
  return (
    <article className={`project-story project-${p.category}`}>
      <div className="project-index">
        {String(index + 1).padStart(2, "0")}
        <span>{p.categoryLabel}</span>
        <span>{p.timeline}</span>
      </div>
      <div className="project-layout">
        <div className="project-title">
          <h3>{titles[p.id] || p.title}</h3>
          <p>{p.title}</p>
          <span className="project-org">{p.clientOrOrg}</span>
        </div>
        <div className="project-summary">
          <p>{p.description}</p>
          <p className="tech-line">{p.techStack.join(" / ")}</p>
          <button
            className="text-link"
            aria-expanded={open}
            aria-controls={`story-${p.id}`}
            onClick={() => setOpen(!open)}
          >
            {open ? "Close project" : "Explore project"}{" "}
            <span aria-hidden="true">{open ? "\u2212" : "\u2197"}</span>
          </button>
          {p.simulatorType && (
            <button
              className="demo-link"
              onClick={() => {
                setTab("demo");
                setOpen(true);
              }}
            >
              Try demo <span aria-hidden="true">&rarr;</span>
            </button>
          )}
        </div>
      </div>
      <dl className="project-facts">
        {p.metrics.slice(0, 2).map((m) => (
          <div key={m.label}>
            <dt>{m.label}</dt>
            <dd>{m.value}</dd>
          </div>
        ))}
      </dl>
      {open && (
        <div id={`story-${p.id}`} className="project-detail">
          <div className="detail-tabs" aria-label="Project details">
            {tabs.map((t) => (
              <button
                key={t}
                aria-pressed={tab === t}
                onClick={() => setTab(t)}
              >
                {t === "demo"
                  ? "Interactive demo"
                  : t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
          <div className="detail-content">
            <dl className="expanded-facts">
              {p.metrics.slice(2).map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
            {tab === "contributions" && (
              <ul>
                {p.keyContributions.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            )}
            {tab === "architecture" && <p>{p.architectureOverview}</p>}
            {tab === "challenges" && (
              <ul>
                {p.challengesSolved.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            )}
            {tab === "demo" && (
              <>
                <p className="demo-note">
                  Interactive simulation of the workflow. Uses sample data,
                  separate from production systems.
                </p>
                <div className="simulator-shell">
                  {p.simulatorType === "pms-rbac" && <Rbac />}
                  {p.simulatorType === "gmc-survey" && <Sync />}
                  {p.simulatorType === "goodair-iaq" && <Iaq />}
                  {p.simulatorType === "gmc-payment" && <Payment />}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
