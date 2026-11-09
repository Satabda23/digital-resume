'use client';

import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export default function ArchitectureSection() {
  const [selectedArchId, setSelectedArchId] = useState<string>('pms-architecture');

  const activeArch = PORTFOLIO_DATA.architectures.find((a) => a.id === selectedArchId) || PORTFOLIO_DATA.architectures[0];

  return (
    <section id="architecture" style={{
      padding: '4.5rem 0',
      borderBottom: '1px solid var(--border-subtle)',
    }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div className="section-tag">System Architecture & Engineering Depth</div>
          <h2 className="section-title">End-to-End System Pipelines</h2>
          <p className="section-subtitle">
            A deeper look into how state machine constraints, in-memory caching, and offline-first mobile sync mechanisms are implemented in production.
          </p>
        </div>

        {/* Pipeline Selector Tabs */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '0.75rem',
          marginBottom: '2rem',
        }}>
          {PORTFOLIO_DATA.architectures.map((arch) => {
            const isSelected = selectedArchId === arch.id;
            return (
              <button
                key={arch.id}
                type="button"
                onClick={() => setSelectedArchId(arch.id)}
                style={{
                  textAlign: 'left',
                  padding: '1rem',
                  borderRadius: '10px',
                  border: isSelected ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                  background: isSelected ? 'var(--surface-primary)' : 'var(--surface-secondary)',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  boxShadow: isSelected ? '0 4px 12px rgba(2, 132, 199, 0.12)' : 'none',
                }}
              >
                <div style={{
                  fontSize: '0.72rem',
                  color: isSelected ? 'var(--accent-primary)' : 'var(--text-tertiary)',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                }}>
                  Pipeline {arch.id.includes('pms') ? '01 • Governance' : arch.id.includes('goodair') ? '02 • IoT Telemetry' : '03 • Mobile Sync'}
                </div>
                <div style={{
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginTop: '0.25rem',
                  lineHeight: 1.3,
                }}>
                  {arch.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Architecture Breakdown Card */}
        <div className="card-craft" style={{ padding: '2rem' }}>
          <div style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-subtle)' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
              Architecture Deep Dive
            </span>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.25rem' }}>
              {activeArch.title}
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              {activeArch.context}
            </p>
          </div>

          {/* Sequential Step Pipeline */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {activeArch.steps.map((step, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  gap: '1.25rem',
                  alignItems: 'flex-start',
                  position: 'relative',
                }}
              >
                {/* Node indicator with connection line */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  flexShrink: 0,
                  width: '32px',
                }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'var(--surface-elevated)',
                    border: '2px solid var(--accent-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    fontFamily: 'monospace',
                  }}>
                    {idx + 1}
                  </div>
                  {idx < activeArch.steps.length - 1 && (
                    <div style={{
                      width: '2px',
                      height: '100%',
                      minHeight: '40px',
                      background: 'var(--border-strong)',
                      margin: '0.35rem 0',
                    }} />
                  )}
                </div>

                {/* Step content */}
                <div style={{
                  flex: '1 1 auto',
                  background: 'var(--surface-secondary)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '8px',
                  padding: '1rem 1.25rem',
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    marginBottom: '0.35rem',
                  }}>
                    <strong style={{ fontSize: '0.92rem', color: 'var(--text-primary)' }}>
                      {step.stage}
                    </strong>
                    <span style={{
                      fontSize: '0.72rem',
                      padding: '0.15rem 0.5rem',
                      borderRadius: '4px',
                      background: 'var(--surface-elevated)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-secondary)',
                      fontWeight: 600,
                    }}>
                      {step.role}
                    </span>
                  </div>

                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: '0.4rem 0' }}>
                    {step.action}
                  </p>

                  <div style={{
                    fontSize: '0.75rem',
                    fontFamily: 'monospace',
                    color: 'var(--accent-primary)',
                    background: 'var(--accent-soft)',
                    padding: '0.3rem 0.6rem',
                    borderRadius: '4px',
                    display: 'inline-block',
                    marginTop: '0.35rem',
                  }}>
                    Data Guarantee: {step.dataPoint}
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
