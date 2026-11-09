'use client';

import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import ProjectCard from './ProjectCard';

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { key: 'all', label: 'All Projects', count: PORTFOLIO_DATA.projects.length },
    { key: 'civic', label: 'Civic & Gov Tech', count: PORTFOLIO_DATA.projects.filter((p) => p.category === 'civic').length },
    { key: 'mobile', label: 'Mobile (React Native)', count: PORTFOLIO_DATA.projects.filter((p) => p.category === 'mobile').length },
    { key: 'iot', label: 'Real-Time & IoT', count: PORTFOLIO_DATA.projects.filter((p) => p.category === 'iot').length },
    { key: 'web', label: 'Enterprise Web', count: PORTFOLIO_DATA.projects.filter((p) => p.category === 'web').length },
  ];

  const filteredProjects = PORTFOLIO_DATA.projects.filter((project) => {
    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      project.clientOrOrg.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" style={{
      padding: '4.5rem 0',
      borderBottom: '1px solid var(--border-subtle)',
    }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div className="section-tag">Featured Works & Production Engineering</div>
          <h2 className="section-title">Selected Production Systems</h2>
          <p className="section-subtitle">
            Engineered across government administrative workflows, field mobility for civic corporations, and real-time sensor telemetry platforms.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '2rem',
        }}>
          {/* Category Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  style={{
                    padding: '0.45rem 0.85rem',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    borderRadius: '8px',
                    border: isSelected ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                    background: isSelected ? 'var(--accent-primary)' : 'var(--surface-primary)',
                    color: isSelected ? '#ffffff' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {cat.label} ({cat.count})
                </button>
              );
            })}
          </div>

          {/* Quick Search */}
          <div style={{ position: 'relative', minWidth: '240px' }}>
            <input
              type="text"
              placeholder="Search by tech (e.g. Redis, Expo, Next.js)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.45rem 0.85rem',
                fontSize: '0.8rem',
                borderRadius: '8px',
                border: '1px solid var(--border-subtle)',
                background: 'var(--surface-primary)',
                color: 'var(--text-primary)',
                outline: 'none',
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                style={{
                  position: 'absolute',
                  right: '8px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-tertiary)',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                }}
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Project List */}
        {filteredProjects.length === 0 ? (
          <div style={{
            padding: '3rem',
            textAlign: 'center',
            background: 'var(--surface-primary)',
            borderRadius: '12px',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-secondary)',
          }}>
            No projects matched your search query. Try searching for "Next.js", "React Native", or "PostgreSQL".
          </div>
        ) : (
          filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))
        )}
      </div>
    </section>
  );
}
