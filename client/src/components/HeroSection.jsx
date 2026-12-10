import React from 'react';
import { ArrowRight } from 'lucide-react';
import { EyebrowChipIcon } from './BrandLogos';

export default function HeroSection({ onRequestDemo }) {
  return (
    <section
      className="section-pad"
      style={{
        maxWidth: '1040px',
        margin: '0 auto',
        padding: '40px 24px 16px',
        textAlign: 'center',
      }}
    >
      {/* Eyebrow Badge */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '16px',
        }}
      >
        <EyebrowChipIcon />
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '0.1em',
            color: '#4B5563',
          }}
        >
          AI ENGINEERING TEAMS
        </span>
      </div>

      {/* Main Editorial Serif Headline */}
      <h1
        style={{
          fontFamily: 'var(--font-serif)',
          fontWeight: 400,
          fontSize: 'clamp(34px, 5.2vw, 54px)',
          lineHeight: 1.07,
          letterSpacing: '-0.025em',
          color: '#111315',
          margin: '0 auto 18px',
          maxWidth: '900px',
        }}
      >
        Ship Integrated Features Faster
        <br />
        Without Backend Bottlenecks
      </h1>

      {/* Subheadline */}
      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '14.5px',
          lineHeight: 1.6,
          color: '#525866',
          maxWidth: '680px',
          margin: '0 auto 26px',
          fontWeight: 400,
        }}
      >
        Rimjhim.ai helps product teams launch user-facing features faster by abstracting away
        integration complexity with built-in observability and fewer engineering dependencies.
      </p>

      {/* Split Cyan + Deep Navy CTA Button */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button
          type="button"
          onClick={() => onRequestDemo('request_a_demo')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '16px',
            backgroundColor: '#071430',
            color: '#FFFFFF',
            border: '1px solid #071430',
            borderRadius: '5px',
            padding: '4px 20px 4px 4px',
            boxShadow: '0 8px 22px rgba(0, 71, 255, 0.18)',
            transition: 'transform 0.15s ease, box-shadow 0.15s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-1px)';
            e.currentTarget.style.boxShadow = '0 12px 28px rgba(0, 119, 255, 0.28)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 8px 22px rgba(0, 71, 255, 0.18)';
          }}
        >
          <span
            style={{
              width: '34px',
              height: '34px',
              background: 'linear-gradient(135deg, #0077FF 0%, #00D4FF 100%)',
              borderRadius: '3px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
            }}
          >
            <ArrowRight size={16} strokeWidth={2.3} />
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11.5px',
              fontWeight: 500,
              letterSpacing: '0.09em',
            }}
          >
            REQUEST A DEMO
          </span>
        </button>
      </div>
    </section>
  );
}
