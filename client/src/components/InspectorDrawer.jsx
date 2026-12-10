import React, { useEffect } from 'react';
import { Sparkles, X } from 'lucide-react';

export default function InspectorDrawer({
  isOpen,
  onClose,
  selectedNode,
}) {
  useEffect(() => {
    if (!isOpen || !selectedNode) return;
    const timer = setTimeout(() => {
      onClose?.();
    }, 4500);
    return () => clearTimeout(timer);
  }, [isOpen, selectedNode, onClose]);

  if (!isOpen || !selectedNode) return null;

  return (
    <aside
      aria-label="Rimjhim.ai Details"
      style={{
        position: 'fixed',
        right: '20px',
        bottom: '20px',
        width: 'min(340px, calc(100vw - 40px))',
        backgroundColor: '#FFFFFF',
        border: '1px solid #DCE8F8',
        borderRadius: '14px',
        boxShadow: '0 18px 44px rgba(7, 20, 48, 0.14)',
        padding: '16px 18px',
        zIndex: 80,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '10px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
          <Sparkles size={15} color="#0057FF" />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10.5px',
              fontWeight: 600,
              letterSpacing: '0.08em',
              color: '#0057FF',
              textTransform: 'uppercase',
            }}
          >
            Rimjhim.ai {selectedNode.type === 'core' ? 'Core' : selectedNode.type}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          style={{
            border: 'none',
            background: '#F1F5F9',
            borderRadius: '6px',
            width: '26px',
            height: '26px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#475569',
          }}
        >
          <X size={14} />
        </button>
      </div>

      {selectedNode.type === 'connector' && (
        <div>
          <div style={{ fontWeight: 700, fontSize: '15px', color: '#071430' }}>
            {selectedNode.data.name}
          </div>
          <div style={{ fontSize: '13px', color: '#475569', marginTop: '4px', lineHeight: 1.5 }}>
            Connected seamlessly to Rimjhim.ai ({selectedNode.data.category}) for automated
            campaign sync, lead capture, and WhatsApp reporting.
          </div>
        </div>
      )}

      {selectedNode.type === 'destination' && (
        <div>
          <div style={{ fontWeight: 700, fontSize: '15px', color: '#071430' }}>
            {selectedNode.data.label}
          </div>
          <div style={{ fontSize: '13px', color: '#475569', marginTop: '4px', lineHeight: 1.5 }}>
            {selectedNode.data.description}
          </div>
        </div>
      )}

      {selectedNode.type === 'core' && (
        <div>
          <div style={{ fontWeight: 700, fontSize: '15px', color: '#071430' }}>
            Rimjhim.ai Unified Engine
          </div>
          <div style={{ fontSize: '13px', color: '#475569', marginTop: '4px', lineHeight: 1.5 }}>
            Connects your ad channels, website, sheets, and CRM so you can launch campaigns and
            track leads directly from WhatsApp.
          </div>
        </div>
      )}

      {selectedNode.type === 'funnel' && (
        <div>
          <div style={{ fontWeight: 700, fontSize: '15px', color: '#071430' }}>
            {selectedNode.data.title} {selectedNode.data.subtitle}
          </div>
          <div style={{ fontSize: '13px', color: '#475569', marginTop: '4px', lineHeight: 1.5 }}>
            {selectedNode.data.details}
          </div>
        </div>
      )}

      {selectedNode.type === 'sample' && (
        <div>
          <div style={{ fontWeight: 700, fontSize: '15px', color: '#071430' }}>
            {selectedNode.data.title}
          </div>
          <div style={{ fontSize: '13px', color: '#475569', marginTop: '4px', lineHeight: 1.5 }}>
            {selectedNode.data.description}
          </div>
        </div>
      )}

      {selectedNode.type === 'brandGrowth' && (
        <div>
          <div style={{ fontWeight: 700, fontSize: '15px', color: '#071430' }}>
            {selectedNode.data.badge_title}
          </div>
          <div style={{ fontSize: '13px', color: '#475569', marginTop: '4px', lineHeight: 1.5 }}>
            {selectedNode.data.details}
          </div>
        </div>
      )}
    </aside>
  );
}
