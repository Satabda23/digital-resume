'use client';

import React from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" style={{
      padding: '4.5rem 0',
      borderBottom: '1px solid var(--border-subtle)',
    }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div className="section-tag">Career History & Foundational Background</div>
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle">
            A track record spanning software engineering for state and municipal platforms to foundational IT and systems administration at a premier national research institution.
          </p>
        </div>

        {/* Timeline Stack */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {PORTFOLIO_DATA.experiences.map((exp, idx) => (
            <article
              key={exp.id}
              className="card-craft"
              style={{ padding: '2rem', position: 'relative' }}
            >
              {/* Header row */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: '0.75rem',
                marginBottom: '1rem',
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {exp.role}
                    </h3>
                    <span style={{ fontSize: '1.1rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
                      @ {exp.company}
                    </span>
                    {exp.badge && (
                      <span style={{
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        padding: '0.15rem 0.5rem',
                        borderRadius: '9999px',
                        background: exp.id === 'gratia' ? 'rgba(16, 185, 129, 0.15)' : 'var(--surface-secondary)',
                        color: exp.id === 'gratia' ? '#10b981' : 'var(--text-secondary)',
                        border: '1px solid var(--border-subtle)',
                      }}>
                        {exp.badge}
                      </span>
                    )}
                  </div>

                  <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginTop: '0.2rem' }}>
                    📍 {exp.location}
                  </div>
                </div>

                <div style={{
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  fontFamily: 'monospace',
                  padding: '0.25rem 0.65rem',
                  borderRadius: '6px',
                  background: 'var(--surface-secondary)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}>
                  {exp.period}
                </div>
              </div>

              {/* Summary */}
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                {exp.summary}
              </p>

              {/* Bullet Points */}
              <ul style={{
                listStyle: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem',
                marginBottom: '1.5rem',
              }}>
                {exp.bullets.map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.65rem',
                      fontSize: '0.85rem',
                      color: 'var(--text-primary)',
                      lineHeight: 1.55,
                    }}
                  >
                    <span style={{ color: 'var(--accent-primary)', fontWeight: 700, flexShrink: 0 }}>▹</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Used Pills */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                flexWrap: 'wrap',
                paddingTop: '1rem',
                borderTop: '1px solid var(--border-subtle)',
              }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)', fontWeight: 600, textTransform: 'uppercase' }}>
                  Technologies & Domains:
                </span>
                {exp.techUsed.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    style={{
                      fontSize: '0.74rem',
                      padding: '0.2rem 0.55rem',
                      borderRadius: '4px',
                      background: 'var(--surface-secondary)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-primary)',
                      fontFamily: 'monospace',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Education Card */}
        <div style={{ marginTop: '2.5rem' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem' }}>
            Academic Credentials
          </h3>
          <div
            className="card-craft"
            style={{
              padding: '1.5rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {PORTFOLIO_DATA.education.degree}
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--accent-primary)', fontWeight: 600, marginTop: '0.2rem' }}>
                {PORTFOLIO_DATA.education.institution} • {PORTFOLIO_DATA.education.location}
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.5rem', maxWidth: '700px' }}>
                {PORTFOLIO_DATA.education.details}
              </p>
            </div>

            <div style={{
              fontSize: '0.82rem',
              fontFamily: 'monospace',
              padding: '0.25rem 0.65rem',
              borderRadius: '6px',
              background: 'var(--surface-secondary)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}>
              Completed: {PORTFOLIO_DATA.education.graduationDate}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
