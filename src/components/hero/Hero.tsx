'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { HERO_CONSTANTS } from '@/utils/Ui-constants/hero';
import styles from './Hero.module.scss';

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const [copied, setCopied] = useState(false);
  const [activeHighlightIndex, setActiveHighlightIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  // Auto-advance highlight switcher every 4.5s
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHighlightIndex((prev) => (prev + 1) % PORTFOLIO_DATA.highlights.length);
    }, HERO_CONSTANTS.AUTO_ADVANCE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  const copyEmail = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), HERO_CONSTANTS.COPY_TIMEOUT_MS);
  };

  // Interactive spotlight cursor tracking
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mx', `${x}px`);
    cardRef.current.style.setProperty('--my', `${y}px`);
  };

  const currentHighlight = PORTFOLIO_DATA.highlights[activeHighlightIndex];

  return (
    <section className={styles.heroSection}>
      {/* Subtle Architectural Background Grid */}
      <div className={styles.subtleGrid} aria-hidden="true" />

      <div className={`container ${styles.heroContent}`}>
        <div className={styles.heroGrid}>
          {/* Left Column: Editorial Content & Typography */}
          <div className={styles.leftColumn}>
            <div>
              {/* Availability Pill with Pulsing Status Indicator */}
              <div className={styles.availabilityPill}>
                <span className={styles.statusIndicator} aria-hidden="true">
                  <span className={styles.statusPulse} />
                  <span className={styles.statusDot} />
                </span>
                <span>{PORTFOLIO_DATA.personal.status}</span>
              </div>

              {/* Main Display Headline */}
              <h1 className={styles.headline}>
                <span className={styles.headlineMain}>
                  {HERO_CONSTANTS.HEADLINE_MAIN}
                </span>
                <span className={styles.headlineAccent}>
                  {HERO_CONSTANTS.HEADLINE_ACCENT}
                </span>
              </h1>

              {/* Subheadline / Role Statement */}
              <p className={styles.bioText}>
                Hi, I’m <strong>{PORTFOLIO_DATA.personal.name}</strong>, a Full Stack Developer
                and Mobile Engineer based in Guwahati, India. Partnering with ambitious teams to
                build resilient governance portals, civic field apps for{' '}
                <strong>Guwahati Municipal Corporation (GMC)</strong>, and mission-critical
                platforms managing <strong>10,000+ institutions and 35,000+ educators</strong>.
              </p>

              {/* Action Buttons Row */}
              <div className={styles.actionRow}>
                <a href="#projects" className={styles.btnPrimary}>
                  <span>{HERO_CONSTANTS.BUTTONS.EXPLORE}</span>
                  <span className={styles.arrowIcon} aria-hidden="true">
                    ↘
                  </span>
                </a>

                <button type="button" onClick={onOpenResume} className={styles.btnSecondary}>
                  <span>{HERO_CONSTANTS.BUTTONS.RESUME}</span>
                </button>

                <button
                  type="button"
                  onClick={copyEmail}
                  title="Click to copy email address"
                  className={`${styles.btnSecondary} ${styles.emailBtn} ${
                    copied ? styles.copiedState : ''
                  }`}
                >
                  <span>
                    {copied
                      ? HERO_CONSTANTS.BUTTONS.EMAIL_COPIED
                      : `✉ ${PORTFOLIO_DATA.personal.email}`}
                  </span>
                </button>
              </div>
            </div>

            {/* Architectural Metadata Strip */}
            <div className={styles.metadataStrip}>
              <div className={styles.metadataBlock}>
                <span className={styles.metaLabel}>{HERO_CONSTANTS.METADATA.ROLE_LABEL}</span>
                <span className={styles.metaValue}>{HERO_CONSTANTS.METADATA.ROLE_VALUE}</span>
              </div>
              <div className={styles.metadataBlock}>
                <span className={styles.metaLabel}>{HERO_CONSTANTS.METADATA.LOCATION_LABEL}</span>
                <span className={styles.metaValue}>{HERO_CONSTANTS.METADATA.LOCATION_VALUE}</span>
              </div>
              <div className={styles.metadataBlock}>
                <span className={styles.metaLabel}>{HERO_CONSTANTS.METADATA.FOCUS_LABEL}</span>
                <span className={styles.metaValue}>{HERO_CONSTANTS.METADATA.FOCUS_VALUE}</span>
              </div>
            </div>

            {/* Core Verified Tooling Badges */}
            <div className={styles.toolingRow}>
              <span className={styles.toolingLabel}>Core Tooling:</span>
              {HERO_CONSTANTS.VERIFIED_TOOLING.map((tool, idx) => (
                <span key={idx} className={styles.toolingTag}>
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Frame with Spotlight & Interactive Project Switcher */}
          <div className={styles.rightColumn}>
            <div
              id="heroVisualCard"
              ref={cardRef}
              onMouseMove={handleMouseMove}
              className={styles.heroVisualCard}
            >
              {/* Sculpture Artwork Image */}
              <Image
                src={HERO_CONSTANTS.ARTWORK_SRC}
                alt={HERO_CONSTANTS.ARTWORK_ALT}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 440px"
                className={styles.heroArtwork}
              />

              {/* Spotlight Layer tracking mouse movement */}
              <div className={styles.spotlightLayer} aria-hidden="true" />

              {/* Interactive Floating Glass Highlight Card */}
              <div className={styles.glassOverlayCard}>
                <div className={styles.glassTopRow}>
                  <span className={styles.glassBadge}>
                    Impact Metric [{activeHighlightIndex + 1}/{PORTFOLIO_DATA.highlights.length}]
                  </span>
                  <span className={styles.glassVerifiedStatus}>
                    <span style={{ fontSize: '0.75rem' }}>✓</span> Production Verified
                  </span>
                </div>

                <div className={styles.highlightContent}>
                  <div className={styles.highlightMetric}>{currentHighlight.metric}</div>
                  <div className={styles.highlightLabel}>{currentHighlight.label}</div>
                  <div className={styles.highlightDetail}>{currentHighlight.detail}</div>
                </div>

                {/* Switcher Indicator Bars */}
                <div className={styles.pillSwitcherRow} role="tablist" aria-label="Highlight switcher">
                  {PORTFOLIO_DATA.highlights.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeHighlightIndex}
                      aria-label={`Show highlight ${idx + 1}`}
                      onClick={() => setActiveHighlightIndex(idx)}
                      className={`${styles.switcherPill} ${
                        idx === activeHighlightIndex ? styles.activePill : ''
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
