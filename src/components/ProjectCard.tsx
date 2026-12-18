"use client";
import { useRef, useState } from "react";
import { Project } from "@/data/portfolioData";
import styles from "./ProjectCard.module.scss";
import ProjectPreview from "./ProjectPreview";

export default function ProjectCard({ project: p }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState("");
  const { shortTitle: title, summary } = p;

  function open(section: string) {
    setTab(section);
    dialog.current?.showModal();
  }

  const tabs = ["overview", "contributions", "architecture", "challenges"];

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
                {t.charAt(0).toUpperCase() + t.slice(1)}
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

          </div>
        </div>
      </dialog>
    </article>
  );
}