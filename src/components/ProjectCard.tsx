"use client";

import React, { useState } from "react";
import { Project } from "@/data/portfolioData";
import {
  PROJECT_TABS,
  PROJECTS_CONSTANTS,
  ProjectTabKey,
} from "@/utils/Ui-constants/project";
import IaqSimulator from "./InteractiveSimulators/IaqSimulator";
import RbacSimulator from "./InteractiveSimulators/RbacSimulator";
import MobileSyncSimulator from "./InteractiveSimulators/MobileSyncSimulator";
import PaymentFlowSimulator from "./InteractiveSimulators/PaymentFlowSimulator";
import styles from "./ProjectCard.module.scss";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [activeTab, setActiveTab] = useState<ProjectTabKey>("contributions");
  const isCmBadge = project.badge?.includes(
    PROJECTS_CONSTANTS.CARD.CM_BADGE_KEYWORD
  );

  return (
    <article className={`card-craft ${styles.card}`}>
      {/* Top Banner Metadata */}
      <div className={styles.topBanner}>
        <div className={styles.badgeGroup}>
          <span className={styles.categoryBadge}>{project.categoryLabel}</span>
          <span className={styles.clientOrg}>{project.clientOrOrg}</span>
          {project.badge && (
            <span
              className={`${styles.highlightBadge} ${
                isCmBadge ? styles.cmLaunch : ""
              }`}
            >
              {PROJECTS_CONSTANTS.CARD.BADGE_PREFIX} {project.badge}
            </span>
          )}
        </div>

        <div className={styles.timeline}>{project.timeline}</div>
      </div>

      {/* Title & Subtitle */}
      <div className={styles.titleSection}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.subtitle}>{project.subtitle}</p>
      </div>

      {/* Metrics Grid */}
      <div className={styles.metricsGrid}>
        {project.metrics.map((m, idx) => (
          <div key={idx}>
            <div className={styles.metricValue}>{m.value}</div>
            <div className={styles.metricLabel}>{m.label}</div>
          </div>
        ))}
      </div>

      {/* Tech Stack Pills */}
      <div className={styles.techStack}>
        {project.techStack.map((tech, idx) => (
          <span key={idx} className={styles.techTag}>
            {tech}
          </span>
        ))}
      </div>

      {/* Tab Navigation for Deep Dive */}
      <div className={styles.tabBar} role="tablist">
        {PROJECT_TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`${styles.tabBtn} ${
              activeTab === tab.key ? styles.activeTab : ""
            }`}
          >
            {tab.label}
          </button>
        ))}

        {project.simulatorType && (
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "simulator"}
            onClick={() => setActiveTab("simulator")}
            className={`${styles.tabBtn} ${styles.simulatorTab} ${
              activeTab === "simulator" ? styles.activeTab : ""
            }`}
          >
            {PROJECTS_CONSTANTS.CARD.SIMULATOR_TAB_LABEL}
          </button>
        )}
      </div>

      {/* Tab Panels */}
      {activeTab === "contributions" && (
        <div>
          <p className={styles.description}>{project.description}</p>
          <ul className={styles.contributionsList}>
            {project.keyContributions.map((item, idx) => (
              <li key={idx} className={styles.contributionItem}>
                <span className={styles.bulletIcon} aria-hidden="true">
                  {PROJECTS_CONSTANTS.CARD.BULLET_SYMBOL}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {activeTab === "architecture" && (
        <div className={styles.architectureBox}>
          <h4 className={styles.architectureTitle}>
            {PROJECTS_CONSTANTS.CARD.ARCHITECTURE_HEADING}
          </h4>
          <p className={styles.architectureText}>
            {project.architectureOverview}
          </p>
        </div>
      )}

      {activeTab === "challenges" && (
        <div className={styles.challengesList}>
          {project.challengesSolved.map((item, idx) => (
            <div key={idx} className={styles.challengeItem}>
              <span className={styles.challengeBadge}>
                [{PROJECTS_CONSTANTS.CARD.CHALLENGE_PREFIX} {idx + 1}]
              </span>
              <span className={styles.challengeText}>{item}</span>
            </div>
          ))}
        </div>
      )}

      {activeTab === "simulator" && project.simulatorType && (
        <div>
          {project.simulatorType === "goodair-iaq" && <IaqSimulator />}
          {project.simulatorType === "pms-rbac" && <RbacSimulator />}
          {project.simulatorType === "gmc-survey" && <MobileSyncSimulator />}
          {project.simulatorType === "gmc-payment" && <PaymentFlowSimulator />}
        </div>
      )}
    </article>
  );
}