import React from 'react';
import { X, Database, Activity, RefreshCw, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function InspectorDrawer({
  isOpen,
  onClose,
  selectedNode,
  health,
  bottlenecks,
  recentDemos,
  onToggleBottleneck,
}) {
  if (!isOpen) return null;

  return (
    <aside
      aria-label="Live Observability and MySQL Inspector"
      style={{
        position: 'fixed',
        right: '20px',
        bottom: '20px',
        width: 'min(400px, calc(100vw - 40px))',
        maxHeight: '78vh',
        overflowY: 'auto',
        backgroundColor: '#FFFFFF',
        border: '1px solid #E5E7EB',
        borderRadius: '10px',
        boxShadow: '0 20px 50px rgba(15, 23, 42, 0.16)',
        padding: '18px',
        zIndex: 80,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity size={16} color="#1A66FF" />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.08em',
              color: '#111827',
            }}
          >
            LIVE OBSERVABILITY
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inspector"
          style={{
            border: 'none',
            background: '#F3F4F6',
            borderRadius: '5px',
            width: '26px',
            height: '26px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#4B5563',
          }}
        >
          <X size={14} />
        </button>
      </div>

      {/* Backend / MySQL Connection Pill */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: '#F9FAFB',
          border: '1px solid #E5E7EB',
          borderRadius: '6px',
          padding: '8px 10px',
          marginBottom: '14px',
          fontSize: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
          <Database size={14} color={health?.database?.connected ? '#16A34A' : '#D97706'} />
          <span style={{ fontWeight: 600, color: '#1F2937' }}>
            {health?.database?.connected ? 'MySQL Connected' : 'Express API (Fallback Store)'}
          </span>
        </div>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10.5px',
            color: '#6B7280',
          }}
        >
          {health?.database?.database || 'refold_ai'}
        </span>
      </div>

      {/* Selected Node Context */}
      {selectedNode && (
        <div
          style={{
            backgroundColor: '#F0F6FF',
            border: '1px solid #BFDBFE',
            borderRadius: '8px',
            padding: '12px',
            marginBottom: '14px',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              letterSpacing: '0.08em',
              color: '#1D4ED8',
              marginBottom: '4px',
              textTransform: 'uppercase',
            }}
          >
            Selected {selectedNode.type}
          </div>

          {selectedNode.type === 'connector' && (
            <>
              <div style={{ fontWeight: 600, fontSize: '14px', color: '#111827' }}>
                {selectedNode.data.name}
              </div>
              <div style={{ fontSize: '12.5px', color: '#4B5563', marginTop: '4px' }}>
                Category: {selectedNode.data.category} · Avg latency:{' '}
                <strong>{selectedNode.data.latency_ms}ms</strong> · State:{' '}
                <strong>{selectedNode.data.status}</strong>
              </div>
            </>
          )}

          {selectedNode.type === 'bottleneck' && (
            <>
              <div style={{ fontWeight: 600, fontSize: '14px', color: '#111827' }}>
                {selectedNode.data.label} ({selectedNode.data.connector_slug})
              </div>
              <div style={{ fontSize: '12.5px', color: '#4B5563', marginTop: '4px', lineHeight: 1.45 }}>
                {selectedNode.data.description}
              </div>
            </>
          )}

          {selectedNode.type === 'destination' && (
            <>
              <div style={{ fontWeight: 600, fontSize: '14px', color: '#111827' }}>
                {selectedNode.data.label}
              </div>
              <div style={{ fontSize: '12.5px', color: '#4B5563', marginTop: '4px', lineHeight: 1.45 }}>
                {selectedNode.data.description}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: '#1E40AF',
                  marginTop: '6px',
                }}
              >
                {selectedNode.data.active_streams} active streams ·{' '}
                {selectedNode.data.throughput_rpm.toLocaleString()} req/min
              </div>
            </>
          )}

          {selectedNode.type === 'core' && (
            <div style={{ fontSize: '12.5px', color: '#374151', lineHeight: 1.45 }}>
              Refold AI normalizes auth, retries, rate-limits, and schema drift across all 7
              upstream connectors before streaming clean models downstream.
            </div>
          )}

          {selectedNode.type === 'product' && (
            <>
              <div style={{ fontWeight: 600, fontSize: '14px', color: '#111827' }}>
                {selectedNode.data.title}
              </div>
              <div style={{ fontSize: '12.5px', color: '#4B5563', marginTop: '4px', lineHeight: 1.45 }}>
                {selectedNode.data.description}
              </div>
            </>
          )}

          {selectedNode.type === 'funnel' && (
            <>
              <div style={{ fontWeight: 600, fontSize: '14px', color: '#111827' }}>
                {selectedNode.data.title} {selectedNode.data.subtitle}
              </div>
              <div style={{ fontSize: '12.5px', color: '#4B5563', marginTop: '4px', lineHeight: 1.45 }}>
                {selectedNode.data.details}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: '#1E40AF',
                  marginTop: '6px',
                }}
              >
                Benchmark: {selectedNode.data.conversion_rate}
              </div>
            </>
          )}

          {selectedNode.type === 'sample' && (
            <>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10.5px',
                  color: '#1E40AF',
                  marginBottom: '4px',
                }}
              >
                {selectedNode.data.eyebrow}
              </div>
              <div style={{ fontWeight: 600, fontSize: '14px', color: '#111827' }}>
                {selectedNode.data.title}
              </div>
              <div style={{ fontSize: '12.5px', color: '#4B5563', marginTop: '4px', lineHeight: 1.45 }}>
                {selectedNode.data.description}
              </div>
            </>
          )}

          {selectedNode.type === 'brandGrowth' && (
            <>
              <div style={{ fontWeight: 600, fontSize: '14px', color: '#111827' }}>
                {selectedNode.data.badge_title}
              </div>
              <div style={{ fontSize: '12.5px', color: '#4B5563', marginTop: '4px', lineHeight: 1.45 }}>
                {selectedNode.data.details}
              </div>
            </>
          )}
        </div>
      )}

      {/* Bottleneck Mitigation Controls */}
      <div style={{ marginBottom: '14px' }}>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10.5px',
            letterSpacing: '0.08em',
            color: '#6B7280',
            marginBottom: '8px',
          }}
        >
          INTERCEPTED BOTTLENECKS (CLICK TO TOGGLE)
        </div>
        <div style={{ display: 'grid', gap: '6px' }}>
          {bottlenecks.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => onToggleBottleneck(b.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 10px',
                borderRadius: '6px',
                border: '1px solid #E5E7EB',
                backgroundColor: '#FFFFFF',
                fontSize: '12.5px',
                textAlign: 'left',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                {b.mitigated ? (
                  <CheckCircle2 size={14} color="#16A34A" />
                ) : (
                  <AlertTriangle size={14} color="#DC2626" />
                )}
                <span style={{ fontWeight: 500, color: '#111827' }}>{b.label}</span>
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10.5px',
                  color: b.mitigated ? '#15803D' : '#B91C1C',
                }}
              >
                {b.mitigated ? 'MITIGATED' : 'ACTIVE'}
                <RefreshCw size={11} />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Demo Requests */}
      {recentDemos.length > 0 && (
        <div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10.5px',
              letterSpacing: '0.08em',
              color: '#6B7280',
              marginBottom: '6px',
            }}
          >
            RECENT DEMO REQUESTS ({recentDemos.length})
          </div>
          <div style={{ display: 'grid', gap: '5px' }}>
            {recentDemos.slice(0, 3).map((d) => (
              <div
                key={d.id}
                style={{
                  padding: '7px 10px',
                  borderRadius: '6px',
                  backgroundColor: '#F9FAFB',
                  border: '1px solid #F3F4F6',
                  fontSize: '12px',
                  color: '#374151',
                }}
              >
                <strong>{d.full_name}</strong> · {d.company}
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
