'use client';

import React, { useState } from 'react';

interface QueuedSurvey {
  id: string;
  householdName: string;
  wardNo: string;
  wasteType: 'Segregated (Wet/Dry)' | 'Mixed' | 'Commercial';
  timestamp: string;
  syncStatus: 'queued_local' | 'syncing' | 'synced_server';
}

export default function MobileSyncSimulator() {
  const [isOnline, setIsOnline] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [surveys, setSurveys] = useState<QueuedSurvey[]>([
    {
      id: 'GMC-781022-01',
      householdName: 'Baruah Residency (Flat 3B)',
      wardNo: 'Ward 24 (Ulubari)',
      wasteType: 'Segregated (Wet/Dry)',
      timestamp: '10:14 AM',
      syncStatus: 'synced_server',
    },
    {
      id: 'GMC-781022-02',
      householdName: 'Kalita Commercial Stores',
      wardNo: 'Ward 24 (GS Road)',
      wasteType: 'Commercial',
      timestamp: '10:28 AM',
      syncStatus: 'synced_server',
    },
  ]);

  const addHouseholdSurvey = () => {
    const id = `GMC-781022-0${surveys.length + 1}`;
    const wards = ['Ward 12 (Panbazar)', 'Ward 24 (Ulubari)', 'Ward 31 (Dispur)', 'Ward 45 (Beltola)'];
    const names = [
      'Goswami Household (Holding #42)',
      'Pranab Dutta (Bora Service)',
      'Sarma Apartment Complex',
      'Assam Silk Traders (Store #09)',
    ];
    const types: ('Segregated (Wet/Dry)' | 'Mixed' | 'Commercial')[] = [
      'Segregated (Wet/Dry)',
      'Segregated (Wet/Dry)',
      'Mixed',
      'Commercial',
    ];

    const randomWard = wards[Math.floor(Math.random() * wards.length)];
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomType = types[Math.floor(Math.random() * types.length)];

    const newSurvey: QueuedSurvey = {
      id,
      householdName: randomName,
      wardNo: randomWard,
      wasteType: randomType,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      syncStatus: isOnline ? 'synced_server' : 'queued_local',
    };

    setSurveys((prev) => [newSurvey, ...prev]);
  };

  const handleManualSync = () => {
    if (!isOnline) return;
    setIsSyncing(true);

    setTimeout(() => {
      setSurveys((prev) =>
        prev.map((item) => ({
          ...item,
          syncStatus: 'synced_server',
        }))
      );
      setIsSyncing(false);
    }, 1200);
  };

  const pendingCount = surveys.filter((s) => s.syncStatus === 'queued_local').length;
  const syncedCount = surveys.filter((s) => s.syncStatus === 'synced_server').length;

  return (
    <div style={{
      border: '1px solid var(--border-subtle)',
      borderRadius: '12px',
      background: 'var(--surface-secondary)',
      padding: '1.25rem',
      marginTop: '1rem',
      fontFamily: 'inherit'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <strong style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>
              Swachhata Sakhi Offline-First Mobile Sync Engine
            </strong>
            <span style={{
              fontSize: '0.75rem',
              padding: '0.15rem 0.5rem',
              borderRadius: '4px',
              background: 'var(--badge-bg)',
              color: 'var(--badge-text)',
              fontFamily: 'monospace'
            }}>
              React Native + Expo + Local Storage
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
            Simulate field surveyor doorstep surveys with intermittent mobile connectivity across Guwahati Municipal wards.
          </p>
        </div>

        {/* Network Toggle Button */}
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <button
            type="button"
            onClick={() => {
              const nextState = !isOnline;
              setIsOnline(nextState);
              if (nextState) {
                // Auto sync when reconnected
                setIsSyncing(true);
                setTimeout(() => {
                  setSurveys((prev) => prev.map((s) => ({ ...s, syncStatus: 'synced_server' })));
                  setIsSyncing(false);
                }, 1000);
              }
            }}
            style={{
              fontSize: '0.75rem',
              padding: '0.35rem 0.75rem',
              borderRadius: '6px',
              border: '1px solid var(--border-subtle)',
              background: isOnline ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
              color: isOnline ? '#10b981' : '#ef4444',
              cursor: 'pointer',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: isOnline ? '#10b981' : '#ef4444' }} />
            {isOnline ? 'Cellular Status: Online (4G)' : 'Cellular Status: Offline (No Signal)'}
          </button>
        </div>
      </div>

      {/* Control Bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'var(--surface-elevated)',
        padding: '0.75rem 1rem',
        borderRadius: '8px',
        border: '1px solid var(--border-subtle)',
        marginBottom: '1rem',
        flexWrap: 'wrap',
        gap: '0.5rem'
      }}>
        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem' }}>
          <div>
            <span style={{ color: 'var(--text-secondary)' }}>Synced to GMC Cloud: </span>
            <strong style={{ color: '#10b981', fontFamily: 'monospace' }}>{syncedCount}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-secondary)' }}>Pending in Local Storage: </span>
            <strong style={{ color: pendingCount > 0 ? '#f59e0b' : 'var(--text-tertiary)', fontFamily: 'monospace' }}>
              {pendingCount} drafts
            </strong>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            type="button"
            onClick={addHouseholdSurvey}
            style={{
              fontSize: '0.75rem',
              padding: '0.35rem 0.75rem',
              borderRadius: '6px',
              border: 'none',
              background: 'var(--accent-primary)',
              color: '#ffffff',
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            + Add Doorstep Survey
          </button>

          {pendingCount > 0 && (
            <button
              type="button"
              disabled={!isOnline || isSyncing}
              onClick={handleManualSync}
              style={{
                fontSize: '0.75rem',
                padding: '0.35rem 0.75rem',
                borderRadius: '6px',
                border: '1px solid var(--border-subtle)',
                background: isOnline ? 'var(--surface-secondary)' : 'var(--surface-elevated)',
                color: isOnline ? 'var(--text-primary)' : 'var(--text-tertiary)',
                cursor: isOnline ? 'pointer' : 'not-allowed',
                fontWeight: 500
              }}
            >
              {isSyncing ? 'Syncing...' : 'Force Queue Flush'}
            </button>
          )}
        </div>
      </div>

      {/* Survey List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '220px', overflowY: 'auto' }}>
        {surveys.map((survey) => (
          <div
            key={survey.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0.6rem 0.85rem',
              borderRadius: '6px',
              background: 'var(--surface-elevated)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.8rem',
              gap: '0.5rem',
              flexWrap: 'wrap'
            }}
          >
            <div>
              <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                {survey.householdName}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)', marginTop: '0.1rem' }}>
                {survey.wardNo} • Waste Category: <span style={{ color: 'var(--text-secondary)' }}>{survey.wasteType}</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', fontFamily: 'monospace' }}>
                {survey.timestamp}
              </span>
              <span style={{
                fontSize: '0.7rem',
                padding: '0.2rem 0.5rem',
                borderRadius: '4px',
                fontWeight: 600,
                background:
                  survey.syncStatus === 'synced_server'
                    ? 'rgba(16, 185, 129, 0.15)'
                    : 'rgba(245, 158, 11, 0.15)',
                color:
                  survey.syncStatus === 'synced_server' ? '#10b981' : '#f59e0b'
              }}>
                {survey.syncStatus === 'synced_server' ? '☁ Synced to GMC' : '💾 Stored in Local Draft'}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)', marginTop: '0.75rem', display: 'flex', justifyContent: 'space-between' }}>
        <span>Target: Guwahati Municipal Corporation (GMC) Sanitation Infrastructure</span>
        <span>Client: React Native with Reusable Screen Components</span>
      </div>
    </div>
  );
}
