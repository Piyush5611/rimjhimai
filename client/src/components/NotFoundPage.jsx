import React from 'react';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage({ onGoHome }) {
  return (
    <section
      style={{
        minHeight: '72vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 24px 80px',
        backgroundColor: '#FFFFFF',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: '480px' }}>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '12px',
            fontWeight: 600,
            letterSpacing: '0.1em',
            color: '#0066FF',
            marginBottom: '12px',
          }}
        >
          404 — NOT FOUND
        </div>
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(32px, 5vw, 46px)',
            fontWeight: 400,
            lineHeight: 1.15,
            color: '#071430',
            margin: '0 0 14px',
          }}
        >
          Page not found
        </h1>
        <p
          style={{
            fontSize: '15px',
            lineHeight: 1.6,
            color: '#475569',
            margin: '0 0 28px',
          }}
        >
          The URL you requested does not exist on Rimjhim AI.
        </p>
        <button
          type="button"
          onClick={onGoHome}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: '#071430',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '10px',
            padding: '11px 22px',
            fontFamily: 'var(--font-mono)',
            fontSize: '11.5px',
            fontWeight: 500,
            letterSpacing: '0.08em',
            cursor: 'pointer',
          }}
        >
          <ArrowLeft size={14} />
          <span>GO TO HOME</span>
        </button>
      </div>
    </section>
  );
}
