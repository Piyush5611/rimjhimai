import React from 'react';

function SamplesIllustrationIcon() {
  return (
    <svg width="52" height="50" viewBox="0 0 56 52" fill="none" aria-hidden="true">
      {/* Sparkle top-left */}
      <path
        d="M11 6L12.3 9.7L16 11L12.3 12.3L11 16L9.7 12.3L6 11L9.7 9.7L11 6Z"
        fill="#3B82F6"
      />
      {/* Phone Frame */}
      <rect
        x="15"
        y="4"
        width="23"
        height="40"
        rx="4"
        fill="#FFFFFF"
        stroke="#86EFAC"
        strokeWidth="2"
      />
      {/* Code tag inside phone top */}
      <text
        x="26.5"
        y="15"
        textAnchor="middle"
        fill="#34A853"
        fontSize="7"
        fontFamily="monospace"
        fontWeight="700"
      >
        {'< />'}
      </text>
      {/* Magnifying Glass */}
      <circle
        cx="23"
        cy="28"
        r="8.5"
        fill="#ECFDF5"
        stroke="#22C55E"
        strokeWidth="2.2"
      />
      <line
        x1="16.8"
        y1="34.2"
        x2="10.5"
        y2="40.5"
        stroke="#15803D"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      {/* Blue Test Tube */}
      <g transform="translate(41, 14) rotate(16)">
        <rect x="0" y="0" width="6.5" height="24" rx="3.2" fill="#3B82F6" />
        <rect x="-1" y="-2" width="8.5" height="3" rx="1.5" fill="#93C5FD" />
        <path d="M1 12H5.5V20.5C5.5 22 4.4 23 3.25 23C2.1 23 1 22 1 20.5V12Z" fill="#1D4ED8" />
      </g>
    </svg>
  );
}

export default function TryOutSamplesSection({
  samples = [],
  onSelectSample,
  onSeeAllSamples,
}) {
  if (!samples.length) return null;

  return (
    <section
      id="samples"
      aria-label="Try out samples"
      className="section-pad"
      style={{
        width: '100%',
        backgroundColor: '#D6E5FB',
        padding: '76px 24px 84px',
      }}
    >
      <div
        className="samples-section-grid"
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 0.72fr) minmax(0, 1fr) minmax(0, 1fr)',
          gap: '24px',
          alignItems: 'stretch',
        }}
      >
        {/* Left Info Column */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            padding: '6px 8px 6px 0',
          }}
        >
          <div>
            <div style={{ marginBottom: '18px' }}>
              <SamplesIllustrationIcon />
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(38px, 4vw, 48px)',
                fontWeight: 400,
                lineHeight: 1.04,
                letterSpacing: '-0.025em',
                color: '#111315',
                margin: '0 0 14px',
              }}
            >
              Try out
              <br />
              samples
            </h2>

            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '14.5px',
                lineHeight: 1.58,
                color: '#374151',
                margin: '0 0 28px',
                maxWidth: '250px',
              }}
            >
              Explore our collection of live AI workflows and templates for real estate teams.
            </p>
          </div>

          <button
            type="button"
            onClick={onSeeAllSamples}
            style={{
              backgroundColor: 'transparent',
              color: '#111315',
              border: '1px solid #1E293B',
              borderRadius: '999px',
              padding: '10px 22px',
              fontFamily: 'var(--font-mono)',
              fontSize: '11.5px',
              fontWeight: 500,
              letterSpacing: '0.05em',
              transition: 'background-color 0.15s ease, color 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#111315';
              e.currentTarget.style.color = '#FFFFFF';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#111315';
            }}
          >
            See all samples
          </button>
        </div>

        {/* 2 Sample Cards */}
        {samples.map((sample) => (
          <article
            key={sample.slug}
            onClick={() => onSelectSample?.(sample)}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '22px',
              padding: '28px 28px 34px',
              boxShadow: '0 4px 18px rgba(15, 23, 42, 0.04)',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              transition: 'transform 0.18s ease, box-shadow 0.18s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 12px 28px rgba(15, 23, 42, 0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 18px rgba(15, 23, 42, 0.04)';
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10.5px',
                fontWeight: 500,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#4B5563',
                marginBottom: '10px',
              }}
            >
              {sample.eyebrow}
            </div>

            <h3
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '21px',
                fontWeight: 600,
                lineHeight: 1.25,
                letterSpacing: '-0.02em',
                color: '#111315',
                margin: '0 0 14px',
              }}
            >
              {sample.title}
            </h3>

            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '14px',
                lineHeight: 1.62,
                color: '#4B5563',
                margin: 0,
              }}
            >
              {sample.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
