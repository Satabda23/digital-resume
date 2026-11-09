'use client';

import React, { useState } from 'react';
import { Project } from '@/data/portfolioData';
import IaqSimulator from './InteractiveSimulators/IaqSimulator';
import RbacSimulator from './InteractiveSimulators/RbacSimulator';
import MobileSyncSimulator from './InteractiveSimulators/MobileSyncSimulator';
import PaymentFlowSimulator from './InteractiveSimulators/PaymentFlowSimulator';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [activeTab, setActiveTab] = useState<'contributions' | 'architecture' | 'challenges' | 'simulator'>('contributions');

  return (
    <article
      className="card-craft"
      style={{
        padding: '1.75rem',
        marginBottom: '1.75rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top Banner Metadata */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: '0.75rem',
        marginBottom: '1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span style={{
            fontSize: '0.72rem',
            padding: '0.2rem 0.6rem',
            borderRadius: '9999px',
            background: 'var(--badge-bg)',
            color: 'var(--badge-text)',
            border: '1px solid var(--badge-border)',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
          }}>
            {project.categoryLabel}
          </span>

          <span style={{
            fontSize: '0.8rem',
            fontWeight: 600,
            color: 'var(--text-secondary)',
          }}>
            {project.clientOrOrg}
          </span>

          {project.badge && (
            <span style={{
              fontSize: '0.72rem',
              padding: '0.2rem 0.6rem',
              borderRadius: '9999px',
              background: project.badge.includes('CM') ? 'rgba(245, 158, 11, 0.15)' : 'var(--surface-secondary)',
              color: project.badge.includes('CM') ? '#f59e0b' : 'var(--text-primary)',
              border: project.badge.includes('CM') ? '1px solid rgba(245, 158, 11, 0.4)' : '1px solid var(--border-subtle)',
              fontWeight: 600,
            }}>
              ★ {project.badge}
            </span>
          )}
        </div>

        <div style={{ fontSize: '0.78rem', color: 'var(--text-tertiary)', fontFamily: 'monospace' }}>
          {project.timeline}
        </div>
      </div>

      {/* Title & Subtitle */}
      <div style={{ marginBottom: '1.25rem' }}>
        <h3 style={{
          fontSize: 'clamp(1.25rem, 2.5vw, 1.65rem)',
          fontWeight: 700,
          color: 'var(--text-primary)',
          letterSpacing: '-0.02em',
          lineHeight: 1.25,
          marginBottom: '0.35rem',
        }}>
          {project.title}
        </h3>
        <p style={{
          fontSize: '0.95rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.5,
        }}>
          {project.subtitle}
        </p>
      </div>

      {/* Metrics Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
        gap: '0.75rem',
        background: 'var(--surface-secondary)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '8px',
        padding: '0.85rem 1rem',
        marginBottom: '1.25rem',
      }}>
        {project.metrics.map((m, idx) => (
          <div key={idx}>
            <div style={{
              fontSize: '1.1rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-sans)',
            }}>
              {m.value}
            </div>
            <div style={{
              fontSize: '0.72rem',
              color: 'var(--text-tertiary)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              marginTop: '0.15rem',
            }}>
              {m.label}
            </div>
          </div>
        ))}
      </div>

      {/* Tech Stack Pills */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.4rem',
        marginBottom: '1.5rem',
      }}>
        {project.techStack.map((tech, idx) => (
          <span
            key={idx}
            style={{
              fontSize: '0.74rem',
              padding: '0.2rem 0.55rem',
              borderRadius: '4px',
              background: 'var(--surface-elevated)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)',
              fontWeight: 500,
              fontFamily: 'monospace',
            }}
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Tab Navigation for Deep Dive */}
      <div style={{
        display: 'flex',
        borderBottom: '1px solid var(--border-subtle)',
        gap: '0.5rem',
        marginBottom: '1.25rem',
        overflowX: 'auto',
      }}>
        <button
          type="button"
          onClick={() => setActiveTab('contributions')}
          style={{
            background: 'none',
            border: 'none',
            padding: '0.5rem 0.75rem',
            fontSize: '0.82rem',
            fontWeight: 600,
            cursor: 'pointer',
            color: activeTab === 'contributions' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            borderBottom: activeTab === 'contributions' ? '2px solid var(--accent-primary)' : '2px solid transparent',
            whiteSpace: 'nowrap',
          }}
        >
          Scope & Key Contributions
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('architecture')}
          style={{
            background: 'none',
            border: 'none',
            padding: '0.5rem 0.75rem',
            fontSize: '0.82rem',
            fontWeight: 600,
            cursor: 'pointer',
            color: activeTab === 'architecture' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            borderBottom: activeTab === 'architecture' ? '2px solid var(--accent-primary)' : '2px solid transparent',
            whiteSpace: 'nowrap',
          }}
        >
          Architecture & System Design
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('challenges')}
          style={{
            background: 'none',
            border: 'none',
            padding: '0.5rem 0.75rem',
            fontSize: '0.82rem',
            fontWeight: 600,
            cursor: 'pointer',
            color: activeTab === 'challenges' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            borderBottom: activeTab === 'challenges' ? '2px solid var(--accent-primary)' : '2px solid transparent',
            whiteSpace: 'nowrap',
          }}
        >
          Engineering Challenges
        </button>

        {project.simulatorType && (
          <button
            type="button"
            onClick={() => setActiveTab('simulator')}
            style={{
              background: activeTab === 'simulator' ? 'var(--accent-soft)' : 'none',
              border: 'none',
              padding: '0.5rem 0.75rem',
              fontSize: '0.82rem',
              fontWeight: 700,
              cursor: 'pointer',
              color: activeTab === 'simulator' ? 'var(--accent-primary)' : '#10b981',
              borderBottom: activeTab === 'simulator' ? '2px solid var(--accent-primary)' : '2px solid transparent',
              whiteSpace: 'nowrap',
              borderRadius: '4px 4px 0 0',
            }}
          >
            ⚡ Live Interactive Demo
          </button>
        )}
      </div>

      {/* Tab Panels */}
      {activeTab === 'contributions' && (
        <div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.85rem', lineHeight: 1.6 }}>
            {project.description}
          </p>
          <ul style={{
            listStyleType: 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
          }}>
            {project.keyContributions.map((item, idx) => (
              <li
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.6rem',
                  fontSize: '0.85rem',
                  color: 'var(--text-primary)',
                  lineHeight: 1.5,
                }}
              >
                <span style={{ color: 'var(--accent-primary)', fontWeight: 700, flexShrink: 0 }}>▹</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {activeTab === 'architecture' && (
        <div style={{
          background: 'var(--surface-secondary)',
          padding: '1.25rem',
          borderRadius: '8px',
          border: '1px solid var(--border-subtle)',
        }}>
          <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
            System Architecture Overview
          </h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '0.75rem' }}>
            {project.architectureOverview}
          </p>
        </div>
      )}

      {activeTab === 'challenges' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {project.challengesSolved.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.65rem',
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                background: 'var(--surface-secondary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <span style={{
                color: 'var(--color-warning)',
                fontWeight: 700,
                fontSize: '0.85rem',
                flexShrink: 0,
              }}>
                [Challenge {idx + 1}]
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                {item}
              </span>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'simulator' && project.simulatorType && (
        <div>
          {project.simulatorType === 'goodair-iaq' && <IaqSimulator />}
          {project.simulatorType === 'pms-rbac' && <RbacSimulator />}
          {project.simulatorType === 'gmc-survey' && <MobileSyncSimulator />}
          {project.simulatorType === 'gmc-payment' && <PaymentFlowSimulator />}
        </div>
      )}
    </article>
  );
}
