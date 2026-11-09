'use client';

import React from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      padding: '3rem 0',
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-subtle)',
      fontSize: '0.82rem',
      color: 'var(--text-secondary)',
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1.5rem',
      }}>
        {/* Left Side */}
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
            {PORTFOLIO_DATA.personal.name}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-tertiary)', marginTop: '0.15rem' }}>
            Full Stack Developer • Next.js, React Native, TypeScript, PostgreSQL
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)', marginTop: '0.35rem' }}>
            © {currentYear} Saptapda Hazarika. Guwahati, Assam, India.
          </div>
        </div>

        {/* Center / Engineering Note */}
        <div style={{ maxWidth: '420px', fontSize: '0.75rem', color: 'var(--text-tertiary)', lineHeight: 1.5 }}>
          Built with <strong>Next.js 15</strong>, <strong>TypeScript</strong>, and custom CSS variables. 
          Zero generic AI fluff — focused strictly on verifiable metrics, state machine architectures, and civic impact.
        </div>

        {/* Right Nav */}
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', fontSize: '0.8rem' }}>
          <a href="#projects" style={{ color: 'var(--text-secondary)' }}>Projects</a>
          <a href="#architecture" style={{ color: 'var(--text-secondary)' }}>Architecture</a>
          <a href="#experience" style={{ color: 'var(--text-secondary)' }}>Experience</a>
          <a href="#contact" style={{ color: 'var(--text-secondary)' }}>Contact</a>
          <a
            href="#"
            style={{
              padding: '0.3rem 0.6rem',
              borderRadius: '4px',
              background: 'var(--surface-primary)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--accent-primary)',
              fontWeight: 600,
            }}
          >
            ↑ Top
          </a>
        </div>
      </div>
    </footer>
  );
}
