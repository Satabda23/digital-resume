'use client';

import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section style={{
      padding: '4.5rem 0 3.5rem 0',
      borderBottom: '1px solid var(--border-subtle)',
      position: 'relative',
    }}>
      <div className="container">
        {/* Top Status & Role Pill */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.6rem',
          padding: '0.35rem 0.85rem',
          borderRadius: '9999px',
          background: 'var(--surface-primary)',
          border: '1px solid var(--border-strong)',
          fontSize: '0.8rem',
          fontWeight: 500,
          color: 'var(--text-secondary)',
          marginBottom: '1.5rem',
        }}>
          <span style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: '#10b981',
            boxShadow: '0 0 10px #10b981',
          }} />
          <span>Full Stack & Mobile Engineer</span>
          <span style={{ color: 'var(--border-strong)' }}>|</span>
          <span style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>1.5+ Years Production Experience</span>
        </div>

        {/* Main Title & Editorial Headline */}
        <div style={{ maxWidth: '940px' }}>
          <h1 style={{
            fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: '-0.035em',
            color: 'var(--text-primary)',
            marginBottom: '1.25rem',
          }}>
            Architecting robust web portals and mobile systems for{' '}
            <span style={{
              background: 'linear-gradient(135deg, var(--accent-primary) 0%, #38bdf8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              civic scale & mission-critical workflows.
            </span>
          </h1>

          <p style={{
            fontSize: 'clamp(1.05rem, 2vw, 1.25rem)',
            color: 'var(--text-secondary)',
            lineHeight: 1.65,
            maxWidth: '820px',
            marginBottom: '2rem',
          }}>
            Hi, I’m <strong>{PORTFOLIO_DATA.personal.name}</strong>, a Full Stack Developer based in Guwahati, India. 
            I build end-to-end applications across Next.js, React Native, TypeScript, Node.js, and PostgreSQL. 
            Currently engineering civic field mobility tools for <strong>Guwahati Municipal Corporation (GMC)</strong> and state-scale governance portals managing <strong>10,000+ institutions and 35,000+ educators</strong> launched by the Hon’ble Chief Minister of Assam.
          </p>
        </div>

        {/* Call to Actions & Direct Contacts */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.85rem',
          flexWrap: 'wrap',
          marginBottom: '3rem',
        }}>
          <a href="#projects" className="btn-primary">
            Explore Production Case Studies ↓
          </a>

          <button type="button" onClick={onOpenResume} className="btn-secondary">
            View / Print ATS Resume 📄
          </button>

          <button
            type="button"
            onClick={copyEmail}
            className="btn-secondary"
            style={{ fontFamily: 'monospace' }}
          >
            {copied ? '✓ Email Copied' : PORTFOLIO_DATA.personal.email}
          </button>

          <a
            href={`tel:${PORTFOLIO_DATA.personal.phone}`}
            className="btn-secondary"
            style={{ fontSize: '0.85rem' }}
          >
            📞 {PORTFOLIO_DATA.personal.phone}
          </a>
        </div>

        {/* Verified Scale Metrics Ribbon */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem',
          background: 'var(--surface-primary)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '12px',
          padding: '1.5rem',
          boxShadow: 'var(--card-shadow)',
        }}>
          {PORTFOLIO_DATA.highlights.map((item, idx) => (
            <div key={idx} style={{
              padding: '0.5rem',
              borderLeft: idx > 0 ? '1px solid var(--border-subtle)' : 'none',
              paddingLeft: idx > 0 ? '1.25rem' : '0.5rem',
            }} className="metric-box">
              <div style={{
                fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
                fontWeight: 800,
                color: idx === 2 ? 'var(--color-warning)' : 'var(--text-primary)',
                fontFamily: 'var(--font-sans)',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
              }}>
                {item.metric}
              </div>
              <div style={{
                fontSize: '0.85rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginTop: '0.35rem',
              }}>
                {item.label}
              </div>
              <div style={{
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
                marginTop: '0.15rem',
                lineHeight: 1.4,
              }}>
                {item.detail}
              </div>
            </div>
          ))}
        </div>

        {/* Engineering Stack Pills */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          flexWrap: 'wrap',
          marginTop: '2rem',
        }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Core Verified Tooling:
          </span>
          {[
            'Next.js 15',
            'React Native & Expo',
            'TypeScript',
            'Node.js REST APIs',
            'PostgreSQL',
            'Redis Caching',
            'Multi-Tier RBAC',
            'Cashfree Payments',
            'Ant Design',
            'Git',
          ].map((tag, idx) => (
            <span
              key={idx}
              style={{
                fontSize: '0.75rem',
                padding: '0.25rem 0.6rem',
                borderRadius: '6px',
                background: 'var(--surface-secondary)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontWeight: 500,
                fontFamily: 'monospace',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .metric-box {
            border-left: none !important;
            padding-left: 0.5rem !important;
            border-bottom: 1px solid var(--border-subtle);
            padding-bottom: 1rem;
          }
          .metric-box:last-child {
            border-bottom: none;
            padding-bottom: 0;
          }
        }
      `}</style>
    </section>
  );
}
