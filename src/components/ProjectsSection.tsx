"use client";
import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { PROJECT_CATEGORIES } from "@/utils/Ui-constants/project";
import ProjectCard from "./ProjectCard";
import styles from "./ProjectsSection.module.scss";
export default function ProjectsSection() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const projects = PORTFOLIO_DATA.projects.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      [
        p.title,
        p.shortTitle,
        p.summary,
        p.subtitle,
        p.categoryLabel,
        p.description,
        p.clientOrOrg,
        ...p.techStack,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <section id="projects" className="container">
      <div className={styles.toolbar}>
        <h2>
          Selected projects <sup aria-hidden="true">{projects.length}</sup>
        </h2>
        <div
          className={styles.filters}
          role="group"
          aria-label="Filter projects"
        >
          {PROJECT_CATEGORIES.map((c) => (
            <button
              key={c.key}
              aria-pressed={category === c.key}
              onClick={() => setCategory(c.key)}
            >
              {c.label}
            </button>
          ))}
        </div>
        <label className={styles.search}>
          <span className="sr-only">Search projects</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <circle cx={10} cy={10} r={7} />
            <path d="M15 15l6 6" />
          </svg>
          <input
            type="search"
            placeholder="Search projects or tech"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <div aria-live="polite" className="sr-only">
        {projects.length} projects found
      </div>
      {projects.length ? (
        <div className={styles.grid}>
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No matching projects.</h3>
          <p>Try Next.js, Expo, Redis, or a different category.</p>
          <button
            className="text-link"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
          >
            Reset filters ↗
          </button>
        </div>
      )}
    </section>
  );
}
