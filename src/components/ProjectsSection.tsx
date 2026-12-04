"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import {
  PROJECT_CATEGORIES,
  PROJECTS_CONSTANTS,
} from "@/utils/Ui-constants/project";
import ProjectCard from "./ProjectCard";
import styles from "./ProjectsSection.module.scss";

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = PROJECT_CATEGORIES.map((cat) => ({
    ...cat,
    count:
      cat.key === "all"
        ? PORTFOLIO_DATA.projects.length
        : PORTFOLIO_DATA.projects.filter((p) => p.category === cat.key).length,
  }));

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProjects = PORTFOLIO_DATA.projects.filter((project) => {
    const matchesCategory =
      selectedCategory === "all" || project.category === selectedCategory;
    const matchesSearch =
      !normalizedQuery ||
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.subtitle.toLowerCase().includes(normalizedQuery) ||
      project.techStack.some((t) =>
        t.toLowerCase().includes(normalizedQuery)
      ) ||
      project.clientOrOrg.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id={PROJECTS_CONSTANTS.SECTION_ID}
      className={styles.projectsSection}
    >
      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className="section-tag">{PROJECTS_CONSTANTS.HEADER.TAG}</div>
          <h2 className="section-title">{PROJECTS_CONSTANTS.HEADER.TITLE}</h2>
          <p className="section-subtitle">
            {PROJECTS_CONSTANTS.HEADER.SUBTITLE}
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className={styles.toolbar}>
          {/* Category Pills */}
          <div className={styles.categoryList}>
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`${styles.categoryPill} ${
                    isSelected ? styles.active : ""
                  }`}
                >
                  {cat.label} ({cat.count})
                </button>
              );
            })}
          </div>

          {/* Quick Search */}
          <div className={styles.searchWrapper}>
            <input
              type="text"
              placeholder={PROJECTS_CONSTANTS.SEARCH.PLACEHOLDER}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label={PROJECTS_CONSTANTS.SEARCH.CLEAR_ARIA}
                className={styles.clearBtn}
              >
                {PROJECTS_CONSTANTS.SEARCH.CLEAR_ICON}
              </button>
            )}
          </div>
        </div>

        {/* Project List */}
        {filteredProjects.length === 0 ? (
          <div className={styles.emptyState}>
            {PROJECTS_CONSTANTS.SEARCH.EMPTY_MESSAGE}
          </div>
        ) : (
          filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))
        )}
      </div>
    </section>
  );
}