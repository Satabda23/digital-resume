'use client';

import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [subjectType, setSubjectType] = useState('Full-Time Role');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const copyPhone = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2200);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(`[${subjectType}] Inquiry from ${senderName || 'Portfolio Visitor'}`);
    const mailtoBody = encodeURIComponent(
      `Hi Saptapda,\n\n${message}\n\nBest regards,\n${senderName}\n${senderEmail}`
    );
    window.location.href = `mailto:${PORTFOLIO_DATA.personal.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" style={{
      padding: '4.5rem 0',
      borderBottom: '1px solid var(--border-subtle)',
    }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div className="section-tag">Direct Communication & Opportunities</div>
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-subtitle">
            Whether you’re looking to hire a seasoned Full Stack Engineer with proven state-scale delivery experience or discussing mobile architecture, my inbox is open.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          alignItems: 'start',
        }}>
          {/* Direct Channels Card */}
          <div className="card-craft" style={{ padding: '2rem' }}>
            <div style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--accent-primary)',
              }}>
                Direct Channels
              </span>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.25rem' }}>
                Contact Coordinates
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Email */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.85rem 1rem',
                borderRadius: '8px',
                background: 'var(--surface-secondary)',
                border: '1px solid var(--border-subtle)',
                gap: '0.5rem',
                flexWrap: 'wrap',
              }}>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Email</div>
                  <a
                    href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                    style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'monospace' }}
                  >
                    {PORTFOLIO_DATA.personal.email}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={copyEmail}
                  style={{
                    fontSize: '0.75rem',
                    padding: '0.35rem 0.65rem',
                    borderRadius: '6px',
                    border: '1px solid var(--border-strong)',
                    background: 'var(--surface-elevated)',
                    color: copiedEmail ? '#10b981' : 'var(--text-primary)',
                    cursor: 'pointer',
                    fontWeight: 500,
                  }}
                >
                  {copiedEmail ? '✓ Copied' : 'Copy'}
                </button>
              </div>

              {/* Phone */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.85rem 1rem',
                borderRadius: '8px',
                background: 'var(--surface-secondary)',
                border: '1px solid var(--border-subtle)',
                gap: '0.5rem',
                flexWrap: 'wrap',
              }}>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Phone</div>
                  <a
                    href={`tel:${PORTFOLIO_DATA.personal.phone}`}
                    style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'monospace' }}
                  >
                    {PORTFOLIO_DATA.personal.phone}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={copyPhone}
                  style={{
                    fontSize: '0.75rem',
                    padding: '0.35rem 0.65rem',
                    borderRadius: '6px',
                    border: '1px solid var(--border-strong)',
                    background: 'var(--surface-elevated)',
                    color: copiedPhone ? '#10b981' : 'var(--text-primary)',
                    cursor: 'pointer',
                    fontWeight: 500,
                  }}
                >
                  {copiedPhone ? '✓ Copied' : 'Copy'}
                </button>
              </div>

              {/* Location */}
              <div style={{
                padding: '0.85rem 1rem',
                borderRadius: '8px',
                background: 'var(--surface-secondary)',
                border: '1px solid var(--border-subtle)',
              }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Base Location</div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '0.15rem' }}>
                  📍 {PORTFOLIO_DATA.personal.location} (PIN: {PORTFOLIO_DATA.personal.postalCode})
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                  Available for Remote roles worldwide, or Hybrid/On-site opportunities.
                </div>
              </div>
            </div>

            {/* Availability Pill */}
            <div style={{
              marginTop: '1.5rem',
              padding: '1rem',
              borderRadius: '8px',
              background: 'var(--accent-soft)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981', flexShrink: 0 }} />
              <div style={{ fontSize: '0.8rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>
                <strong>Current Status:</strong> Actively discussing Full Stack Developer, React Native Engineer, and Senior Frontend roles.
              </div>
            </div>
          </div>

          {/* Quick Message Composer Form */}
          <div className="card-craft" style={{ padding: '2rem' }}>
            <div style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--accent-primary)',
              }}>
                Friction-Free Inquiry
              </span>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.25rem' }}>
                Send a Structured Message
              </h3>
            </div>

            <form onSubmit={handleSendMessage} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                  Inquiry Purpose
                </label>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {['Full-Time Role', 'Contract / Project', 'General Tech Inquiry'].map((type) => {
                    const isSelected = subjectType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setSubjectType(type)}
                        style={{
                          fontSize: '0.75rem',
                          padding: '0.3rem 0.65rem',
                          borderRadius: '6px',
                          border: isSelected ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                          background: isSelected ? 'var(--accent-primary)' : 'var(--surface-secondary)',
                          color: isSelected ? '#ffffff' : 'var(--text-secondary)',
                          cursor: 'pointer',
                          fontWeight: 500,
                        }}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.55rem 0.85rem',
                    fontSize: '0.85rem',
                    borderRadius: '6px',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--surface-secondary)',
                    color: 'var(--text-primary)',
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                  Your Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.55rem 0.85rem',
                    fontSize: '0.85rem',
                    borderRadius: '6px',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--surface-secondary)',
                    color: 'var(--text-primary)',
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                  Message / Role Overview
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Share details about the role, technical scope, or questions..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.55rem 0.85rem',
                    fontSize: '0.85rem',
                    borderRadius: '6px',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--surface-secondary)',
                    color: 'var(--text-primary)',
                    outline: 'none',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ width: '100%', padding: '0.75rem', marginTop: '0.5rem' }}
              >
                Send via Email Client ✉
              </button>

              {submitted && (
                <div style={{
                  fontSize: '0.78rem',
                  color: '#10b981',
                  textAlign: 'center',
                  padding: '0.5rem',
                  background: 'rgba(16, 185, 129, 0.1)',
                  borderRadius: '6px',
                }}>
                  ✓ Email client launched with pre-filled message! Saptapda will reply shortly.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
