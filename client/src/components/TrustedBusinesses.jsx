import React, { useState } from 'react';

function BuildingLogo({ slug, active }) {
  const primary = active ? '#0057FF' : '#434A60';
  const secondary = active ? '#00B4FF' : '#C9D0DE';
  const highlight = active ? '#E0F2FE' : '#E5E9F2';

  switch (slug) {
    case 'realbuild':
      return (
        <svg width="34" height="32" viewBox="0 0 34 32" fill="none" aria-hidden="true">
          {/* Left slim tower */}
          <path d="M5 27V12.5L10.5 9.5V27H5Z" fill={secondary} />
          <path d="M7 14.5H9V25H7V14.5Z" fill={highlight} />
          {/* Center tall angled tower */}
          <path d="M12 27V5.5L19.5 3V27H12Z" fill={primary} />
          <path d="M19.5 3L23.5 6V27H19.5V3Z" fill={secondary} />
          <path d="M14.2 8.5H17.2V25H14.2V8.5Z" fill={highlight} opacity="0.65" />
          {/* Right smaller front block */}
          <path d="M24 27V14L28.5 15.8V27H24Z" fill={primary} opacity="0.9" />
        </svg>
      );

    case 'shreekunj':
      return (
        <svg width="34" height="32" viewBox="0 0 34 32" fill="none" aria-hidden="true">
          <path d="M4.5 27V18.5L9 16.5V27H4.5Z" fill={primary} />
          <path d="M10.5 27V11L15 8.5V27H10.5Z" fill={secondary} />
          <path d="M17 27V4.5L22.5 7.5V27H17Z" fill={primary} />
          <path d="M22.5 7.5L27 10V27H22.5V7.5Z" fill={secondary} />
          <rect x="18.8" y="10" width="1.6" height="15" fill={highlight} opacity="0.7" />
        </svg>
      );

    case 'urbannest':
      return (
        <svg width="34" height="32" viewBox="0 0 34 32" fill="none" aria-hidden="true">
          <path d="M7 27V12.5L13 10.5V27H7Z" fill={secondary} />
          <path d="M13 27V12.5L15 12.5V27H13Z" fill={highlight} />
          <path d="M16 27V5.5L22.5 3.5V27H16Z" fill={primary} />
          <path d="M22.5 3.5L26.5 6.5V27H22.5V3.5Z" fill={secondary} />
          <rect x="9.5" y="15" width="2" height="10" fill={primary} opacity="0.85" />
        </svg>
      );

    case 'skyline':
      return (
        <svg width="34" height="32" viewBox="0 0 34 32" fill="none" aria-hidden="true">
          <path d="M5.5 27V18H10.5V27H5.5Z" fill={primary} />
          <path d="M12 27V12.5L17 10.5V27H12Z" fill={secondary} />
          <path d="M18.5 27V5L24.5 8.2V27H18.5Z" fill={primary} />
          <path d="M24.5 8.2L28 10.5V27H24.5V8.2Z" fill={secondary} />
          <rect x="7.3" y="20" width="1.5" height="5.5" fill={highlight} />
          <rect x="20.5" y="10.5" width="1.8" height="14.5" fill={highlight} opacity="0.65" />
        </svg>
      );

    case 'vardhan':
    default:
      return (
        <svg width="34" height="32" viewBox="0 0 34 32" fill="none" aria-hidden="true">
          <path d="M6.5 27V13L11.5 10.5V27H6.5Z" fill={secondary} />
          <path d="M13 27V5.5L17.5 3.5V27H13Z" fill={primary} />
          <path d="M17.5 3.5L22.5 6V27H17.5V3.5Z" fill={secondary} />
          <path d="M23.5 27V13L27.5 15V27H23.5Z" fill={primary} opacity="0.85" />
          <rect x="15" y="8" width="1.4" height="17" fill={highlight} opacity="0.7" />
        </svg>
      );
  }
}

export default function TrustedBusinesses({ businesses = [] }) {
  const [hoveredSlug, setHoveredSlug] = useState(null);

  if (!businesses.length) return null;

  return (
    <section
      aria-label="Trusted by Growing Real Estate Businesses"
      style={{
        width: '100%',
        background:
          'linear-gradient(180deg, #F0F7FF 0%, #FFFFFF 30%, #FFFFFF 100%)',
        borderTop: '1px solid #E5F0FF',
        borderBottom: '1px solid #EEF2F7',
        padding: '34px 0 40px',
        marginTop: '6px',
      }}
    >
      <div
        style={{
          maxWidth: '1160px',
          margin: '0 auto',
          padding: '0 24px',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            margin: '0 0 22px',
            fontFamily: 'var(--font-mono)',
            fontSize: '11.5px',
            fontWeight: 500,
            textTransform: 'uppercase',
            color: '#4B5563',
            letterSpacing: '0.08em',
          }}
        >
          Trusted by Growing Real Estate Businesses
        </p>
      </div>

      <div
        className="trusted-marquee-wrap"
        style={{
          overflow: 'hidden',
          width: '100%',
          maskImage:
            'linear-gradient(90deg, transparent 0%, black 5%, black 95%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent 0%, black 5%, black 95%, transparent 100%)',
        }}
      >
          <div className="trusted-marquee-track">
            {[...businesses, ...businesses, ...businesses, ...businesses].map((biz, index) => {
              const itemKey = `${biz.slug}-${index}`;
              const isActive =
                hoveredSlug ? hoveredSlug === biz.slug : Boolean(biz.is_featured);

              return (
                <React.Fragment key={itemKey}>
                  <div
                    className="trusted-item"
                    onMouseEnter={() => setHoveredSlug(biz.slug)}
                    onMouseLeave={() => setHoveredSlug(null)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '10px 44px',
                      flexShrink: 0,
                      cursor: 'default',
                      transition: 'transform 0.15s ease',
                    }}
                  >
                    <BuildingLogo slug={biz.slug} active={isActive} />
                    <div style={{ textAlign: 'left', lineHeight: 1.2 }}>
                      <div
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '14.5px',
                          fontWeight: 700,
                          color: '#252B37',
                          letterSpacing: '-0.01em',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {biz.name}
                      </div>
                      <div
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '12.5px',
                          fontWeight: 400,
                          color: '#6B7280',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {biz.subtitle}
                      </div>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="trusted-divider"
                    style={{
                      width: '1px',
                      height: '34px',
                      backgroundColor: '#E5E7EB',
                      display: 'inline-block',
                      flexShrink: 0,
                    }}
                  />
                </React.Fragment>
              );
            })}
        </div>
      </div>
    </section>
  );
}
