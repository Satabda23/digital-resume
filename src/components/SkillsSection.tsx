'use client';

import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  return (
    <section id="skills" style={{
      padding: '4.5rem 0',
      borderBottom: '1px solid var(--border-subtle)',
    }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div className="section-tag">Competencies & Production Tooling</div>
          <h2 className="section-title">Technical Skills Matrix</h2>
          <p className="section-subtitle">
            Ground-truth engineering capabilities proven across high-concurrency government portals, municipal mobile apps, and low-latency IoT systems.
          </p>
        </div>

        {/* Categories Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem',
        }}>
          {PORTFOLIO_DATA.skills.map((category, idx) => (
            <div
              key={idx}
              className="card-craft"
              style={{ padding: '1.5rem' }}
            >
              <div style={{ marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-subtle)' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                  {category.category}
                </h3>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  {category.description}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {category.skills.map((skill, sIdx) => {
                  const isHighlighted = activeFilter === skill.name;
                  return (
                    <div
                      key={sIdx}
                      onClick={() => setActiveFilter(isHighlighted ? null : skill.name)}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.6rem 0.85rem',
                        borderRadius: '8px',
                        background: isHighlighted ? 'var(--accent-soft)' : 'var(--surface-secondary)',
                        border: isHighlighted ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <div>
                        <div style={{
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          color: isHighlighted ? 'var(--accent-primary)' : 'var(--text-primary)',
                        }}>
                          {skill.name}
                        </div>
                        <div style={{
                          fontSize: '0.7rem',
                          color: 'var(--text-tertiary)',
                          marginTop: '0.1rem',
                        }}>
                          Verified in: {skill.projectsApplied.join(', ')}
                        </div>
                      </div>

                      <span style={{
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        padding: '0.2rem 0.5rem',
                        borderRadius: '4px',
                        background: 'var(--surface-elevated)',
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--border-subtle)',
                      }}>
                        {skill.level}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Technical Philosophy Note */}
        <div style={{
          marginTop: '2rem',
          padding: '1.25rem 1.5rem',
          borderRadius: '10px',
          background: 'var(--surface-primary)',
          border: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
        }}>
          <span style={{ fontSize: '1.5rem' }}>⚡</span>
          <div style={{ flex: '1 1 300px' }}>
            <strong style={{ fontSize: '0.88rem', color: 'var(--text-primary)' }}>
              Engineered with Pragmatic First Principles
            </strong>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
              From bare-metal hardware and network administration at IIT Guwahati to building high-scale Next.js portals and offline-first React Native mobile apps at Gratia Technology, my engineering emphasizes data integrity, clean architectures, and reliable user workflows.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
