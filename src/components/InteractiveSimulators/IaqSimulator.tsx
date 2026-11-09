'use client';

import React, { useState, useEffect } from 'react';

export default function IaqSimulator() {
  const [isLive, setIsLive] = useState(true);
  const [cacheMode, setCacheMode] = useState<'redis' | 'directDb'>('redis');
  const [telemetry, setTelemetry] = useState({
    pm25: 18.4,
    pm10: 32.1,
    co2: 462,
    temp: 23.5,
    humidity: 54,
    aqi: 42,
    status: 'Good',
    cacheLatencyMs: 3.2,
    dbLatencyMs: 168.0,
    lastUpdated: 'Just now',
  });

  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setTelemetry((prev) => {
        // Natural small jitter
        const deltaPm25 = (Math.random() - 0.48) * 1.5;
        const newPm25 = Math.max(8, Math.min(85, +(prev.pm25 + deltaPm25).toFixed(1)));
        const newPm10 = Math.max(15, +(newPm25 * 1.7 + (Math.random() * 4 - 2)).toFixed(1));
        const newCo2 = Math.max(400, Math.min(950, Math.round(prev.co2 + (Math.random() * 12 - 5))));
        const newTemp = +(23.0 + Math.sin(Date.now() / 10000) * 1.5).toFixed(1);
        const newHumidity = Math.round(52 + Math.cos(Date.now() / 12000) * 4);

        let status = 'Good';
        let aqi = Math.round(newPm25 * 2.2);
        if (aqi > 100) status = 'Unhealthy for Sensitive';
        else if (aqi > 50) status = 'Moderate';

        return {
          pm25: newPm25,
          pm10: newPm10,
          co2: newCo2,
          temp: newTemp,
          humidity: newHumidity,
          aqi,
          status,
          cacheLatencyMs: +(2.8 + Math.random() * 1.2).toFixed(1),
          dbLatencyMs: +(145 + Math.random() * 40).toFixed(0),
          lastUpdated: new Date().toLocaleTimeString(),
        };
      });
    }, 2400);

    return () => clearInterval(interval);
  }, [isLive]);

  const triggerSpike = () => {
    setTelemetry((prev) => ({
      ...prev,
      pm25: 78.5,
      pm10: 114.2,
      co2: 890,
      aqi: 156,
      status: 'Spike Detected (Unhealthy)',
      lastUpdated: new Date().toLocaleTimeString(),
    }));
  };

  const triggerVentilation = () => {
    setTelemetry((prev) => ({
      ...prev,
      pm25: 12.0,
      pm10: 22.4,
      co2: 420,
      aqi: 28,
      status: 'Clean Air Purified',
      lastUpdated: new Date().toLocaleTimeString(),
    }));
  };

  const aqiColor =
    telemetry.aqi <= 50
      ? 'var(--color-success, #10b981)'
      : telemetry.aqi <= 100
      ? 'var(--color-warning, #f59e0b)'
      : 'var(--color-danger, #ef4444)';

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
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{
              display: 'inline-block',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: isLive ? '#10b981' : '#64748b',
              boxShadow: isLive ? '0 0 8px #10b981' : 'none'
            }} />
            <strong style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>GoodAir Live IAQ Telemetry Stream</strong>
            <span style={{
              fontSize: '0.75rem',
              padding: '0.15rem 0.5rem',
              borderRadius: '4px',
              background: 'var(--badge-bg)',
              color: 'var(--badge-text)',
              fontFamily: 'monospace'
            }}>
              Node.js + Redis Pipeline
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
            Simulating live hardware sensor ingestion with in-memory caching vs direct relational disk queries.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <button
            type="button"
            onClick={() => setIsLive(!isLive)}
            style={{
              fontSize: '0.75rem',
              padding: '0.35rem 0.75rem',
              borderRadius: '6px',
              border: '1px solid var(--border-subtle)',
              background: isLive ? 'var(--btn-active-bg)' : 'var(--surface-elevated)',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              fontWeight: 500
            }}
          >
            {isLive ? '❚❚ Pause Feed' : '▶ Resume Live Feed'}
          </button>
        </div>
      </div>

      {/* Primary Telemetry Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
        gap: '0.75rem',
        marginBottom: '1rem'
      }}>
        {/* AQI */}
        <div style={{
          background: 'var(--surface-elevated)',
          padding: '0.85rem',
          borderRadius: '8px',
          border: '1px solid var(--border-subtle)'
        }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Air Quality Index</span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', margin: '0.25rem 0' }}>
            <span style={{ fontSize: '1.6rem', fontWeight: 700, color: aqiColor, fontFamily: 'monospace' }}>
              {telemetry.aqi}
            </span>
            <span style={{ fontSize: '0.8rem', color: aqiColor, fontWeight: 600 }}>{telemetry.status}</span>
          </div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)' }}>US-EPA Standard</span>
        </div>

        {/* PM2.5 */}
        <div style={{
          background: 'var(--surface-elevated)',
          padding: '0.85rem',
          borderRadius: '8px',
          border: '1px solid var(--border-subtle)'
        }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>PM 2.5 Fine Dust</span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', margin: '0.25rem 0' }}>
            <span style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'monospace' }}>
              {telemetry.pm25}
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>µg/m³</span>
          </div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)' }}>Laser Scattering Sensor</span>
        </div>

        {/* CO2 */}
        <div style={{
          background: 'var(--surface-elevated)',
          padding: '0.85rem',
          borderRadius: '8px',
          border: '1px solid var(--border-subtle)'
        }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>CO₂ Concentration</span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', margin: '0.25rem 0' }}>
            <span style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'monospace' }}>
              {telemetry.co2}
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>ppm</span>
          </div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)' }}>NDIR Optical Module</span>
        </div>

        {/* Climate */}
        <div style={{
          background: 'var(--surface-elevated)',
          padding: '0.85rem',
          borderRadius: '8px',
          border: '1px solid var(--border-subtle)'
        }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Temperature / RH</span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', margin: '0.25rem 0' }}>
            <span style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'monospace' }}>
              {telemetry.temp}°C
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>/ {telemetry.humidity}%</span>
          </div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)' }}>Ambient Relative Humidity</span>
        </div>
      </div>

      {/* Latency Comparison: Redis vs Direct Database */}
      <div style={{
        background: 'var(--surface-elevated)',
        padding: '0.85rem',
        borderRadius: '8px',
        border: '1px solid var(--border-subtle)',
        marginBottom: '0.85rem'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            Architecture Performance Benchmark: In-Memory Caching vs SQL Ingestion
          </span>
          <div style={{ display: 'flex', gap: '0.35rem' }}>
            <button
              type="button"
              onClick={() => setCacheMode('redis')}
              style={{
                fontSize: '0.75rem',
                padding: '0.2rem 0.5rem',
                borderRadius: '4px',
                border: '1px solid var(--border-subtle)',
                background: cacheMode === 'redis' ? 'var(--accent-primary)' : 'transparent',
                color: cacheMode === 'redis' ? '#ffffff' : 'var(--text-secondary)',
                cursor: 'pointer'
              }}
            >
              Redis Cache Enabled
            </button>
            <button
              type="button"
              onClick={() => setCacheMode('directDb')}
              style={{
                fontSize: '0.75rem',
                padding: '0.2rem 0.5rem',
                borderRadius: '4px',
                border: '1px solid var(--border-subtle)',
                background: cacheMode === 'directDb' ? 'var(--accent-primary)' : 'transparent',
                color: cacheMode === 'directDb' ? '#ffffff' : 'var(--text-secondary)',
                cursor: 'pointer'
              }}
            >
              Direct SQL Only
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 200px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.2rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Simulated Query Latency:</span>
              <strong style={{
                color: cacheMode === 'redis' ? '#10b981' : '#f59e0b',
                fontFamily: 'monospace',
                fontSize: '0.85rem'
              }}>
                {cacheMode === 'redis' ? `${telemetry.cacheLatencyMs} ms (98% faster)` : `${telemetry.dbLatencyMs} ms (High IOPS)`}
              </strong>
            </div>
            <div style={{ height: '6px', background: 'var(--border-subtle)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{
                height: '100%',
                width: cacheMode === 'redis' ? '3%' : '85%',
                background: cacheMode === 'redis' ? '#10b981' : '#f59e0b',
                transition: 'width 0.4s ease'
              }} />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              onClick={triggerSpike}
              style={{
                fontSize: '0.72rem',
                padding: '0.3rem 0.6rem',
                borderRadius: '4px',
                border: '1px solid var(--border-subtle)',
                background: 'var(--surface-secondary)',
                color: 'var(--text-primary)',
                cursor: 'pointer'
              }}
            >
              ⚡ Simulate Particulate Spike
            </button>
            <button
              type="button"
              onClick={triggerVentilation}
              style={{
                fontSize: '0.72rem',
                padding: '0.3rem 0.6rem',
                borderRadius: '4px',
                border: '1px solid var(--border-subtle)',
                background: 'var(--surface-secondary)',
                color: 'var(--text-primary)',
                cursor: 'pointer'
              }}
            >
              🍃 Simulate Air Purifier Run
            </button>
          </div>
        </div>
      </div>

      <div style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>Hardware Node: <code>IAQ-SENSOR-GW-04</code> (MQTT Protocol via TLS)</span>
        <span>Telemetry Packet Synced: {telemetry.lastUpdated}</span>
      </div>
    </div>
  );
}
