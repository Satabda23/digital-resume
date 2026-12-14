"use client";
import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Project } from "@/data/portfolioData";
import styles from "./ProjectCard.module.scss";
import ProjectPreview from "./ProjectPreview";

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

export default function ProjectCard({ project: p }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState("");
  const { shortTitle: title, summary } = p;
  function open(section: string) {
    setTab(section);
    dialog.current?.showModal();
  }
  const tabs = [
    "overview",
    "contributions",
    "architecture",
    "challenges",
    ...(p.simulatorType ? ["demo"] : []),
  ];
  return (
    <article className={styles.card}>
      <div className={styles.cover}>
        <ProjectPreview id={p.id} />
      </div>
      <div className={styles.heading}>
        <h3>
          <button onClick={() => open("overview")} aria-haspopup="dialog">
            {title} <span aria-hidden="true">↗</span>
          </button>
        </h3>
        {p.simulatorType && (
          <button
            className={styles.demo}
            aria-haspopup="dialog"
            aria-label={`Try demo for ${title}`}
            onClick={() => open("demo")}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 2L14 8L3 14Z" fill="currentColor" />
            </svg>{" "}
            Try demo
          </button>
        )}
      </div>
      <p>{summary}</p>
      <div className={styles.stack}>
        {p.techStack.slice(0, 3).join("  ·  ")}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby={p.id}
        className={styles.dialog}
        onClose={() => setTab("")}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <header>
            <h3 id={p.id}>{p.title}</h3>
            <button
              aria-label="Close project"
              onClick={() => dialog.current?.close()}
            >
              ×
            </button>
          </header>
          <div
            className="detail-tabs"
            role="group"
            aria-label="Project details"
          >
            {tabs.map((t) => (
              <button
                key={t}
                aria-pressed={tab === t}
                onClick={() => setTab(t)}
              >
                {t === "demo" ? "Demo" : t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
          <div className="detail-content" key={tab}>
            {tab === "overview" && (
              <>
                <p>
                  {p.clientOrOrg} · {p.timeline}
                </p>
                <p>{p.description}</p>
                <dl className="expanded-facts">
                  {p.metrics.map((m) => (
                    <div key={m.label}>
                      <dt>{m.label}</dt>
                      <dd>{m.value}</dd>
                    </div>
                  ))}
                </dl>
                <p>{p.techStack.join(" · ")}</p>
              </>
            )}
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
      </dialog>
    </article>
  );
}
