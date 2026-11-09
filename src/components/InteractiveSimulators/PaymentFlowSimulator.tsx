'use client';

import React, { useState } from 'react';

type TxnState = 'idle' | 'generating_token' | 'cashfree_checkout' | 'verifying_webhook' | 'success' | 'failed';

export default function PaymentFlowSimulator() {
  const [amount, setAmount] = useState('150');
  const [txnState, setTxnState] = useState<TxnState>('idle');
  const [txnLogs, setTxnLogs] = useState<string[]>([]);
  const [lastTxnId, setLastTxnId] = useState<string | null>(null);

  const startPayment = (shouldFail = false) => {
    setTxnState('generating_token');
    const orderId = `GMC_ORDER_${Date.now().toString().slice(-6)}`;
    setLastTxnId(orderId);
    setTxnLogs([
      `[${new Date().toLocaleTimeString()}] Initiating payment for ₹${amount} for municipal fee...`,
      `[${new Date().toLocaleTimeString()}] POST /api/v1/cashfree/order -> Token generated: cf_token_${Math.random().toString(36).substring(2, 9)}`,
    ]);

    setTimeout(() => {
      setTxnState('cashfree_checkout');
      setTxnLogs((prev) => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] Cashfree SDK initialized on React Native client (UPI / Card modal opened)`,
      ]);

      setTimeout(() => {
        setTxnState('verifying_webhook');
        setTxnLogs((prev) => [
          ...prev,
          `[${new Date().toLocaleTimeString()}] Customer authorized payment. Awaiting signed webhook signature...`,
          `[${new Date().toLocaleTimeString()}] HMAC-SHA256 signature verified against merchant secret.`,
        ]);

        setTimeout(() => {
          if (shouldFail) {
            setTxnState('failed');
            setTxnLogs((prev) => [
              ...prev,
              `[${new Date().toLocaleTimeString()}] ❌ Transaction failed: Bank gateway timeout. Safe rollback initiated.`,
            ]);
          } else {
            setTxnState('success');
            setTxnLogs((prev) => [
              ...prev,
              `[${new Date().toLocaleTimeString()}] ✅ Payment settled. Transaction recorded. Digital receipt issued!`,
            ]);
          }
        }, 1100);
      }, 1000);
    }, 900);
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
            Cashfree Payment Gateway Integration Pipeline
          </strong>
          <span style={{
            fontSize: '0.75rem',
            padding: '0.15rem 0.5rem',
            borderRadius: '4px',
            background: 'var(--badge-bg)',
            color: 'var(--badge-text)',
            fontFamily: 'monospace'
          }}>
            React Native + Cashfree Gateway + Webhooks
          </span>
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
          Simulate secure mobile transactions, cryptographic token issuance, and webhook reconciliation for municipal fee collections.
        </p>
      </div>

      {/* Amount and Action Controls */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'var(--surface-elevated)',
        padding: '0.85rem 1rem',
        borderRadius: '8px',
        border: '1px solid var(--border-subtle)',
        marginBottom: '1rem',
        flexWrap: 'wrap',
        gap: '0.75rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Municipal Fee:</span>
          <select
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={txnState !== 'idle' && txnState !== 'success' && txnState !== 'failed'}
            style={{
              padding: '0.3rem 0.6rem',
              borderRadius: '6px',
              border: '1px solid var(--border-subtle)',
              background: 'var(--surface-secondary)',
              color: 'var(--text-primary)',
              fontSize: '0.8rem',
              fontWeight: 600
            }}
          >
            <option value="150">₹150 (Residential Sanitation Fee)</option>
            <option value="350">₹350 (Commercial Waste Collection)</option>
            <option value="1200">₹1,200 (Quarterly Bulk Assessment)</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            type="button"
            disabled={txnState === 'generating_token' || txnState === 'cashfree_checkout' || txnState === 'verifying_webhook'}
            onClick={() => startPayment(false)}
            style={{
              fontSize: '0.75rem',
              padding: '0.35rem 0.8rem',
              borderRadius: '6px',
              border: 'none',
              background: '#10b981',
              color: '#ffffff',
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            Simulate Successful Payment
          </button>
          <button
            type="button"
            disabled={txnState === 'generating_token' || txnState === 'cashfree_checkout' || txnState === 'verifying_webhook'}
            onClick={() => startPayment(true)}
            style={{
              fontSize: '0.75rem',
              padding: '0.35rem 0.75rem',
              borderRadius: '6px',
              border: '1px solid var(--border-subtle)',
              background: 'transparent',
              color: 'var(--text-secondary)',
              cursor: 'pointer'
            }}
          >
            Simulate Gateway Failure
          </button>
        </div>
      </div>

      {/* Pipeline Status Indicator */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
        gap: '0.5rem',
        marginBottom: '1rem'
      }}>
        {[
          { key: 'generating_token', label: '1. Token Grant' },
          { key: 'cashfree_checkout', label: '2. SDK Modal' },
          { key: 'verifying_webhook', label: '3. Webhook HMAC' },
          { key: 'success', label: '4. Reconciliation' },
        ].map((step, idx) => {
          let isActive = false;
          let isPassed = false;
          if (txnState === step.key) isActive = true;
          if (txnState === 'success') isPassed = true;
          if (txnState === 'verifying_webhook' && idx < 2) isPassed = true;
          if (txnState === 'cashfree_checkout' && idx === 0) isPassed = true;

          return (
            <div
              key={idx}
              style={{
                padding: '0.5rem 0.75rem',
                borderRadius: '6px',
                textAlign: 'center',
                background: isActive ? 'var(--accent-primary)' : isPassed ? 'rgba(16, 185, 129, 0.15)' : 'var(--surface-elevated)',
                border: '1px solid var(--border-subtle)',
                color: isActive ? '#ffffff' : isPassed ? '#10b981' : 'var(--text-tertiary)',
                fontSize: '0.75rem',
                fontWeight: 600
              }}
            >
              {step.label}
            </div>
          );
        })}
      </div>

      {/* Terminal / Webhook Logs */}
      <div style={{
        background: '#090d16',
        borderRadius: '6px',
        padding: '0.75rem 1rem',
        fontFamily: 'monospace',
        fontSize: '0.75rem',
        color: '#94a3b8',
        maxHeight: '140px',
        overflowY: 'auto'
      }}>
        {txnLogs.length === 0 ? (
          <div style={{ color: '#475569' }}>Terminal ready. Click a button above to run simulated Cashfree transaction pipeline.</div>
        ) : (
          txnLogs.map((log, idx) => (
            <div key={idx} style={{ marginBottom: '0.25rem', color: log.includes('✅') ? '#34d399' : log.includes('❌') ? '#f87171' : '#cbd5e1' }}>
              {log}
            </div>
          ))
        )}
      </div>

      <div style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)', marginTop: '0.75rem', display: 'flex', justifyContent: 'space-between' }}>
        <span>Cashfree REST & Mobile Native SDK Integration</span>
        {lastTxnId && <span>Active Reference: <code>{lastTxnId}</code></span>}
      </div>
    </div>
  );
}
