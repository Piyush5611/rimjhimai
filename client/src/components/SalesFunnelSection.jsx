import React, { useState } from 'react';
import {
  ArrowRight,
  CircleArrowRight,
  DollarSign,
  Eye,
  Filter,
  Heart,
  RotateCw,
} from 'lucide-react';

function renderStageIcon(slug) {
  switch (slug) {
    case 'awareness':
      return <Eye size={16} strokeWidth={2.3} color="#FFFFFF" />;
    case 'interest':
      return <Heart size={16} strokeWidth={2.3} color="#FFFFFF" />;
    case 'conversion':
      return <DollarSign size={16} strokeWidth={2.4} color="#FFFFFF" />;
    case 'retention':
    default:
      return <RotateCw size={15} strokeWidth={2.3} color="#FFFFFF" />;
  }
}

export default function SalesFunnelSection({
  stages = [],
  onBuildFunnel,
  onSelectStage,
}) {
  const [activeSlug, setActiveSlug] = useState(null);

  if (!stages.length) return null;

  return (
    <section
      id="sales-funnel"
      aria-label="Turn Visitors Into Loyal Customers"
      className="section-pad"
      style={{
        width: '100%',
        backgroundColor: '#FFFFFF',
        padding: '84px 24px 92px',
      }}
    >
      <div
        className="funnel-section-grid"
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 0.92fr) minmax(0, 1.18fr)',
          alignItems: 'center',
          gap: '40px',
        }}
      >
        {/* Left Copy & CTAs */}
        <div style={{ maxWidth: '430px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: '#EBF5FF',
              border: '1px solid #C7E3FF',
              borderRadius: '999px',
              padding: '5px 13px',
              marginBottom: '18px',
            }}
          >
            <Filter size={12} strokeWidth={2.3} color="#0057FF" />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#0057FF',
              }}
            >
              Sales Funnel
            </span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(36px, 4vw, 48px)',
              fontWeight: 400,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: '#111315',
              margin: '0 0 16px',
            }}
          >
            Turn More Visitors Into Customers.
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '14.5px',
              lineHeight: 1.62,
              color: '#525866',
              margin: '0 0 28px',
            }}
          >
            Getting visitors is just the beginning. Rimjhim.ai helps you attract people, bring in leads, follow up with them, and turn them into customers — all in one place.
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '20px',
              marginBottom: '26px',
            }}
          >
            <button
              type="button"
              onClick={onBuildFunnel}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'linear-gradient(90deg, #0047FF 0%, #00A8FF 100%)',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '999px',
                padding: '12px 22px',
                fontFamily: 'var(--font-mono)',
                fontSize: '11.5px',
                fontWeight: 500,
                letterSpacing: '0.07em',
                textTransform: 'uppercase',
                boxShadow: '0 8px 22px rgba(0, 119, 255, 0.28)',
                transition: 'transform 0.15s ease, box-shadow 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 10px 26px rgba(0, 168, 255, 0.36)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 22px rgba(0, 119, 255, 0.28)';
              }}
            >
              <span>Build Your Funnel</span>
              <ArrowRight size={15} strokeWidth={2.3} />
            </button>

            <button
              type="button"
              onClick={() => onSelectStage?.(stages[0])}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                background: 'transparent',
                border: 'none',
                padding: '6px 4px',
                fontFamily: 'var(--font-mono)',
                fontSize: '11.5px',
                fontWeight: 500,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: '#1E293B',
              }}
            >
              <CircleArrowRight size={16} strokeWidth={2} color="#1E293B" />
              <span>Learn More</span>
            </button>
          </div>

          {/* Mini Conversion Highlights */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
            }}
          >
            {['Reach More People', 'Faster Follow-ups', '24/7 AI Support'].map((stat) => (
              <span
                key={stat}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  fontWeight: 500,
                  letterSpacing: '0.04em',
                  color: '#0F275C',
                  backgroundColor: '#F2F8FF',
                  border: '1px solid #D3E6FC',
                  borderRadius: '999px',
                  padding: '5px 11px',
                }}
              >
                {stat}
              </span>
            ))}
          </div>
        </div>

        {/* Right 3D Funnel + Stage Cards */}
        <div
          className="funnel-visual-grid"
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '630px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1.05fr 0.95fr',
            alignItems: 'center',
            gap: '0px',
          }}
        >
          {/* SVG 3D Funnel + Connector Lines */}
          <svg
            className="funnel-connectors-svg"
            viewBox="0 0 360 350"
            style={{
              width: '100%',
              height: 'auto',
              overflow: 'visible',
              zIndex: 1,
            }}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="funnelRimGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0038FF" />
                <stop offset="50%" stopColor="#0066FF" />
                <stop offset="100%" stopColor="#0099FF" />
              </linearGradient>
              <linearGradient id="tier1Grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0047FF" />
                <stop offset="55%" stopColor="#0077FF" />
                <stop offset="100%" stopColor="#00A3FF" />
              </linearGradient>
              <linearGradient id="tier2Grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0066FF" />
                <stop offset="55%" stopColor="#0095FF" />
                <stop offset="100%" stopColor="#00B8FF" />
              </linearGradient>
              <linearGradient id="tier3Grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0088FF" />
                <stop offset="55%" stopColor="#00B4FF" />
                <stop offset="100%" stopColor="#00D4FF" />
              </linearGradient>
              <linearGradient id="tier4Grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="55%" stopColor="#67E8F9" />
                <stop offset="100%" stopColor="#A5F3FC" />
              </linearGradient>
              <linearGradient id="funnelInnerRim" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#051B5C" />
                <stop offset="100%" stopColor="#0047FF" />
              </linearGradient>
              <linearGradient id="funnelSheen" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="funnelTipGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#00D4FF" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Ambient glow at funnel tip */}
            <circle cx="165" cy="306" r="42" fill="url(#funnelTipGlow)" />

            {/* Faint subtle outer arc line matching reference image */}
            <path
              d="M 48 64 C -8 148, 22 332, 165 344 C 215 348, 255 322, 274 286"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="1.2"
            />

            {/* Connector lines extending right to the 4 cards */}
            {[
              { slug: 'awareness', x1: 274, y: 74, color: '#2563EB' },
              { slug: 'interest', x1: 237, y: 152, color: '#22C55E' },
              { slug: 'conversion', x1: 213, y: 222, color: '#F59E0B' },
              { slug: 'retention', x1: 193, y: 284, color: '#7C3AED' },
            ].map((line) => {
              const isHighlighted = activeSlug === line.slug;
              return (
                <g key={line.slug} className="funnel-connector-line">
                  <line
                    x1={line.x1}
                    y1={line.y}
                    x2="362"
                    y2={line.y}
                    stroke={isHighlighted ? line.color : '#CBD5E1'}
                    strokeWidth={isHighlighted ? 1.8 : 1.15}
                    style={{ transition: 'stroke 0.2s ease, stroke-width 0.2s ease' }}
                  />
                  <circle
                    cx="362"
                    cy={line.y}
                    r="3"
                    fill={isHighlighted ? line.color : '#CBD5E1'}
                    style={{ transition: 'fill 0.2s ease' }}
                  />
                </g>
              );
            })}

            {/* Tier 1: Awareness */}
            <g
              style={{
                transform: activeSlug === 'awareness' ? 'scale(1.02)' : 'scale(1)',
                transformOrigin: '165px 80px',
                transition: 'transform 0.2s ease',
              }}
            >
              <path
                d="M 44 44 L 84 114 Q 165 130 246 114 L 286 44 Z"
                fill="url(#tier1Grad)"
              />
              <path
                d="M 64 56 L 96 115 Q 124 121 138 122 L 116 58 Z"
                fill="url(#funnelSheen)"
              />
              <ellipse cx="165" cy="44" rx="121" ry="18" fill="url(#funnelRimGrad)" />
              <ellipse cx="165" cy="45" rx="108" ry="13" fill="url(#funnelInnerRim)" opacity="0.88" />
              <ellipse
                cx="165"
                cy="44"
                rx="121"
                ry="18"
                fill="none"
                stroke="#BAE6FD"
                strokeWidth="1.2"
                opacity="0.7"
              />
              <text
                x="165"
                y="92"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="11"
                fontFamily="var(--font-mono)"
                fontWeight="600"
                opacity="0.92"
              >
                100%
              </text>
            </g>

            {/* Tier 2: Interest */}
            <g
              style={{
                transform: activeSlug === 'interest' ? 'scale(1.02)' : 'scale(1)',
                transformOrigin: '165px 155px',
                transition: 'transform 0.2s ease',
              }}
            >
              <path
                d="M 88 122 Q 165 136 242 122 L 218 184 Q 165 196 112 184 Z"
                fill="url(#tier2Grad)"
              />
              <path
                d="M 102 126 L 122 185 Q 138 188 148 189 L 136 130 Z"
                fill="url(#funnelSheen)"
              />
              <path
                d="M 88 122 Q 165 136 242 122"
                fill="none"
                stroke="#BAE6FD"
                strokeWidth="1.2"
                opacity="0.65"
              />
              <text
                x="165"
                y="162"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="10.5"
                fontFamily="var(--font-mono)"
                fontWeight="600"
                opacity="0.92"
              >
                64%
              </text>
            </g>

            {/* Tier 3: Conversion */}
            <g
              style={{
                transform: activeSlug === 'conversion' ? 'scale(1.03)' : 'scale(1)',
                transformOrigin: '165px 220px',
                transition: 'transform 0.2s ease',
              }}
            >
              <path
                d="M 116 192 Q 165 203 214 192 L 194 248 Q 165 257 136 248 Z"
                fill="url(#tier3Grad)"
              />
              <path
                d="M 126 195 L 143 249 Q 152 251 158 252 L 148 197 Z"
                fill="url(#funnelSheen)"
              />
              <path
                d="M 116 192 Q 165 203 214 192"
                fill="none"
                stroke="#E0F2FE"
                strokeWidth="1.2"
                opacity="0.68"
              />
              <text
                x="165"
                y="228"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="10"
                fontFamily="var(--font-mono)"
                fontWeight="600"
                opacity="0.94"
              >
                28%
              </text>
            </g>

            {/* Tier 4: Retention */}
            <g
              style={{
                transform: activeSlug === 'retention' ? 'scale(1.04)' : 'scale(1)',
                transformOrigin: '165px 282px',
                transition: 'transform 0.2s ease',
              }}
            >
              <path
                d="M 139 256 Q 165 264 191 256 L 179 298 Q 165 314 151 298 Z"
                fill="url(#tier4Grad)"
              />
              <path
                d="M 139 256 Q 165 264 191 256"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                opacity="0.75"
              />
              <text
                x="165"
                y="286"
                textAnchor="middle"
                fill="#061B3A"
                fontSize="9.5"
                fontFamily="var(--font-mono)"
                fontWeight="700"
              >
                91%
              </text>
            </g>
          </svg>

          {/* 4 Vertical Stage Cards */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              paddingLeft: '4px',
              zIndex: 2,
            }}
          >
            {stages.map((stage) => {
              const isActive = activeSlug === stage.slug;
              return (
                <button
                  key={stage.slug}
                  type="button"
                  onMouseEnter={() => setActiveSlug(stage.slug)}
                  onMouseLeave={() => setActiveSlug(null)}
                  onClick={() => onSelectStage?.(stage)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    width: '100%',
                    textAlign: 'left',
                    backgroundColor: '#FFFFFF',
                    border: isActive ? `1px solid ${stage.accent_color}` : '1px solid #EEF1F6',
                    borderRadius: '14px',
                    padding: '10px 16px 10px 12px',
                    boxShadow: isActive
                      ? '0 10px 24px rgba(15, 23, 42, 0.08)'
                      : '0 4px 16px rgba(15, 23, 42, 0.04)',
                    transition: 'border-color 0.18s ease, box-shadow 0.18s ease, transform 0.18s ease',
                    transform: isActive ? 'translateX(2px)' : 'translateX(0)',
                  }}
                >
                  <span
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '999px',
                      backgroundColor: stage.accent_color,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      boxShadow: `0 4px 10px ${stage.accent_color}33`,
                    }}
                  >
                    {renderStageIcon(stage.slug)}
                  </span>

                  <div style={{ flex: 1, minWidth: 0, lineHeight: 1.25 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '13.5px',
                          fontWeight: 700,
                          color: '#0F172A',
                        }}
                      >
                        {stage.title}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '9.5px',
                          fontWeight: 600,
                          color: stage.accent_color,
                          backgroundColor: `${stage.accent_color}14`,
                          borderRadius: '999px',
                          padding: '2px 7px',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {stage.conversion_rate}
                      </span>
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '11.5px',
                        color: '#64748B',
                        marginTop: '3px',
                      }}
                    >
                      {stage.subtitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
