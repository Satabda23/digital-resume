"use client";
import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { PROJECT_CATEGORIES } from "@/utils/Ui-constants/project";
import ProjectCard from "./ProjectCard";
export default function ProjectsSection() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const projects = PORTFOLIO_DATA.projects.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      [p.title, p.subtitle, p.clientOrOrg, ...p.techStack]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <section id="projects" className="container section-space work-section">
      <div className="work-heading">
        <h2>
          Selected work
          <span className="accent">
            {" "}
            ({String(PORTFOLIO_DATA.projects.length).padStart(2, "0")})
          </span>
        </h2>
        <p>
          Government workflows. Field mobility. Real-time environmental data.
        </p>
      </div>
      <div className="project-toolbar">
        <div className="filter-list" aria-label="Filter projects">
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
        <label className="search-label">
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            placeholder="Search projects or technology"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <div aria-live="polite" className="sr-only">
        {projects.length} projects found
      </div>
      {projects.length ? (
        projects.map((p) => <ProjectCard key={p.id} project={p} />)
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
