'use client';

import React, { useState } from 'react';

type RoleKey = 'applicant' | 'district' | 'stateVerifier' | 'stateAdmin';

interface RoleConfig {
  name: string;
  badge: string;
  description: string;
  permissions: { action: string; allowed: boolean; note: string }[];
  currentRecordStatus: string;
}

const ROLES: Record<RoleKey, RoleConfig> = {
  applicant: {
    name: 'School / College Principal (Applicant)',
    badge: 'Tier 1 • Field Submitter',
    description: 'Represents institutional authorities from 10,000+ venture schools submitting institutional credentials and teacher rosters.',
    currentRecordStatus: 'Draft / Submitted to District',
    permissions: [
      { action: 'Edit Institutional Profile & Land Deed', allowed: true, note: 'Allowed only in Draft stage' },
      { action: 'Upload Teacher Appointment Letters & Service Books', allowed: true, note: 'Requires cryptographically hashed PDF' },
      { action: 'Approve District Scrutiny Decisions', allowed: false, note: 'Unauthorized: Requires District Inspector signature' },
      { action: 'Issue Final State Provincialization Order', allowed: false, note: 'Unauthorized: Reserved for State Directorate' },
    ],
  },
  district: {
    name: 'District Scrutiny Inspector (DEO)',
    badge: 'Tier 2 • District Scrutiny',
    description: 'District Authorities reviewing applications across Assam’s 33 districts against physical records.',
    currentRecordStatus: 'Under District Physical Verification',
    permissions: [
      { action: 'View Encrypted Institutional Documents', allowed: true, note: 'Full read-only audit access' },
      { action: 'Modify Teacher Service Length / Subject Code', allowed: false, note: 'Applicant data is frozen upon submission' },
      { action: 'Mark Scrutiny Audit: Recommend or Reject with Remark', allowed: true, note: 'Mandatory statutory notes required' },
      { action: 'Issue Final State Provincialization Order', allowed: false, note: 'Unauthorized: Escalates to State Level' },
    ],
  },
  stateVerifier: {
    name: 'State Directorate Scrutiny Officer',
    badge: 'Tier 3 • State Scrutiny',
    description: 'State Level Directorate running automated cross-district deduplication (Aadhaar/PAN) across 35,000+ teachers.',
    currentRecordStatus: 'Automated Deduplication & Legal Scrutiny',
    permissions: [
      { action: 'Cross-District Duplicate Teacher Detection', allowed: true, note: 'SQL deduplication across 35k records' },
      { action: 'Overturn District Rejection with Statutory Cause', allowed: true, note: 'Requires legal quorum log' },
      { action: 'Forward Validated Docket to Hon’ble CM Cabinet', allowed: true, note: 'Generates consolidated sanction docket' },
      { action: 'Edit Raw Document Files Directly', allowed: false, note: 'Immutable audit vault policy' },
    ],
  },
  stateAdmin: {
    name: 'State Administrator / Chief Minister Cabinet',
    badge: 'Tier 4 • Executive Sanction',
    description: 'Executive governance layer officially launched by the Hon’ble Chief Minister of Assam to sanction provincialization.',
    currentRecordStatus: 'Official Gazette Sanction Issued',
    permissions: [
      { action: 'View State-wide Heatmap (10k+ Schools, 35k+ Teachers)', allowed: true, note: 'Real-time district aggregate dashboard' },
      { action: 'Generate CM Gazette Provincialization Notification', allowed: true, note: 'Digital signature applied to public order' },
      { action: 'Export District-wise Budgetary Impact Schedule', allowed: true, note: 'Automated salary grant computation' },
      { action: 'Bypass Verification Without Audit Trail', allowed: false, note: 'Zero bypass policy enforced at DB level' },
    ],
  },
};

export default function RbacSimulator() {
  const [activeRole, setActiveRole] = useState<RoleKey>('applicant');
  const [simulatedActionMessage, setSimulatedActionMessage] = useState<string | null>(null);

  const role = ROLES[activeRole];

  const handleTestPermission = (actionName: string, allowed: boolean, note: string) => {
    if (allowed) {
      setSimulatedActionMessage(`✅ [ALLOWED] ${actionName} executed successfully. Status: ${note}`);
    } else {
      setSimulatedActionMessage(`⛔ [ACCESS DENIED 403] ${actionName} was blocked by PMS RBAC Middleware. ${note}`);
    }
  };

  return (
    <div style={{
      border: '1px solid var(--border-subtle)',
      borderRadius: '12px',
      background: 'var(--surface-secondary)',
      padding: '1.25rem',
      marginTop: '1rem',
      fontFamily: 'inherit'
    }}>
      <div style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <strong style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>
            PMS Multi-Tier RBAC & State Machine Explorer
          </strong>
          <span style={{
            fontSize: '0.75rem',
            padding: '0.15rem 0.5rem',
            borderRadius: '4px',
            background: 'var(--badge-bg)',
            color: 'var(--badge-text)',
            fontFamily: 'monospace'
          }}>
            Next.js + Node.js + PostgreSQL
          </span>
          <span style={{
            fontSize: '0.72rem',
            padding: '0.15rem 0.5rem',
            borderRadius: '4px',
            background: '#fef3c7',
            color: '#92400e',
            fontWeight: 600
          }}>
            Assam CM Launch Milestone
          </span>
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Explore how role-based permissions enforce strict state machine immutability across 10,000+ schools and 35,000+ teachers.
        </p>
      </div>

      {/* Role Selector Tabs */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '0.5rem',
        marginBottom: '1rem'
      }}>
        {(Object.keys(ROLES) as RoleKey[]).map((key) => {
          const isSelected = activeRole === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                setActiveRole(key);
                setSimulatedActionMessage(null);
              }}
              style={{
                textAlign: 'left',
                padding: '0.65rem 0.85rem',
                borderRadius: '8px',
                border: isSelected ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                background: isSelected ? 'var(--surface-elevated)' : 'transparent',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ fontSize: '0.7rem', color: isSelected ? 'var(--accent-primary)' : 'var(--text-tertiary)', fontWeight: 600 }}>
                {ROLES[key].badge}
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '0.15rem' }}>
                {ROLES[key].name.split('(')[0]}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Role Detail & Permission Matrix */}
      <div style={{
        background: 'var(--surface-elevated)',
        padding: '1rem',
        borderRadius: '8px',
        border: '1px solid var(--border-subtle)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-subtle)' }}>
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              Active Context: {role.name}
            </h4>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{role.description}</span>
          </div>
          <div style={{
            fontSize: '0.75rem',
            padding: '0.25rem 0.6rem',
            borderRadius: '6px',
            background: 'var(--surface-secondary)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-primary)'
          }}>
            Docket Workflow State: <strong>{role.currentRecordStatus}</strong>
          </div>
        </div>

        {/* Action Testing Matrix */}
        <div style={{ marginBottom: '0.75rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Interactive RBAC Permission Test (Click to Evaluate Security Check)
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
            {role.permissions.map((perm, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.55rem 0.75rem',
                  borderRadius: '6px',
                  background: 'var(--surface-secondary)',
                  border: '1px solid var(--border-subtle)',
                  gap: '0.5rem'
                }}
              >
                <div style={{ flex: '1 1 auto' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--text-primary)' }}>
                    {perm.action}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)' }}>{perm.note}</div>
                </div>

                <button
                  type="button"
                  onClick={() => handleTestPermission(perm.action, perm.allowed, perm.note)}
                  style={{
                    fontSize: '0.72rem',
                    padding: '0.25rem 0.65rem',
                    borderRadius: '4px',
                    border: 'none',
                    fontWeight: 600,
                    cursor: 'pointer',
                    background: perm.allowed ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                    color: perm.allowed ? '#10b981' : '#ef4444'
                  }}
                >
                  {perm.allowed ? 'Simulate Permit' : 'Test Restricted'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive feedback output */}
        {simulatedActionMessage && (
          <div style={{
            padding: '0.65rem 0.85rem',
            borderRadius: '6px',
            fontSize: '0.8rem',
            fontFamily: 'monospace',
            background: simulatedActionMessage.includes('ALLOWED') ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
            color: simulatedActionMessage.includes('ALLOWED') ? '#10b981' : '#ef4444',
            border: simulatedActionMessage.includes('ALLOWED') ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid rgba(239, 68, 68, 0.3)'
          }}>
            {simulatedActionMessage}
          </div>
        )}
      </div>

      <div style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)', marginTop: '0.75rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
        <span>Scale: 10,000+ Schools & Colleges | 35,000+ Teachers Processed</span>
        <span>Relational Database: PostgreSQL with Role-Based Constraints</span>
      </div>
    </div>
  );
}
