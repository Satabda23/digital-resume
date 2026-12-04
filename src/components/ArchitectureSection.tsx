"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import {
  ARCHITECTURE_CONSTANTS,
  getPipelineLabel,
} from "@/utils/Ui-constants/architecture";
import styles from "./ArchitectureSection.module.scss";

export default function ArchitectureSection() {
  const [selectedArchId, setSelectedArchId] = useState<string>(
    ARCHITECTURE_CONSTANTS.DEFAULT_ARCH_ID
  );

  const activeArch =
    PORTFOLIO_DATA.architectures.find((a) => a.id === selectedArchId) ||
    PORTFOLIO_DATA.architectures[0];

  return (
    <section
      id={ARCHITECTURE_CONSTANTS.SECTION_ID}
      className={styles.architectureSection}
    >
      <div className="container">
        {/* Header */}
        <div className={styles.sectionHeader}>
          <div className="section-tag">
            {ARCHITECTURE_CONSTANTS.HEADER.TAG}
          </div>
          <h2 className="section-title">
            {ARCHITECTURE_CONSTANTS.HEADER.TITLE}
          </h2>
          <p className="section-subtitle">
            {ARCHITECTURE_CONSTANTS.HEADER.SUBTITLE}
          </p>
        </div>

        {/* Pipeline Selector Tabs */}
        <div className={styles.selectorGrid} role="tablist">
          {PORTFOLIO_DATA.architectures.map((arch) => {
            const isSelected = selectedArchId === arch.id;
            return (
              <button
                key={arch.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedArchId(arch.id)}
                className={`${styles.selectorCard} ${
                  isSelected ? styles.active : ""
                }`}
              >
                <div className={styles.pipelineTag}>
                  {getPipelineLabel(arch.id)}
                </div>
                <div className={styles.pipelineTitle}>{arch.title}</div>
              </button>
            );
          })}
        </div>

        {/* Selected Architecture Breakdown Card */}
        <div className={`card-craft ${styles.breakdownCard}`}>
          <div className={styles.cardHeader}>
            <span className={styles.cardEyebrow}>
              {ARCHITECTURE_CONSTANTS.CARD.EYEBROW}
            </span>
            <h3 className={styles.cardTitle}>{activeArch.title}</h3>
            <p className={styles.cardContext}>{activeArch.context}</p>
          </div>

          {/* Sequential Step Pipeline */}
          <div className={styles.pipelineList}>
            {activeArch.steps.map((step, idx) => (
              <div key={idx} className={styles.stepRow}>
                {/* Node indicator with connection line */}
                <div className={styles.nodeColumn} aria-hidden="true">
                  <div className={styles.nodeCircle}>{idx + 1}</div>
                  {idx < activeArch.steps.length - 1 && (
                    <div className={styles.connectorLine} />
                  )}
                </div>

                {/* Step content */}
                <div className={styles.stepContent}>
                  <div className={styles.stepHeader}>
                    <strong className={styles.stepStage}>{step.stage}</strong>
                    <span className={styles.stepRole}>{step.role}</span>
                  </div>

                  <p className={styles.stepAction}>{step.action}</p>

                  <div className={styles.dataGuaranteeBadge}>
                    {ARCHITECTURE_CONSTANTS.CARD.DATA_GUARANTEE_PREFIX}{" "}
                    {step.dataPoint}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}