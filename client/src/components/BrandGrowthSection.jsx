import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function BrandGrowthSection({ cards = [], onSelectCard, onBookDemo, onStartFree }) {
  if (!cards.length) return null;

  return (
    <section
      id="brand-growth"
      aria-label="Brand Growth"
      className="section-pad"
      style={{
        width: '100%',
        background: 'linear-gradient(180deg, #FFFFFF 0%, #F7FAFF 52%, #FFFFFF 100%)',
        padding: '96px 24px 108px',
        position: 'relative',
        overflowX: 'clip',
      }}
    >
      {/* Subtle architectural dot-grid & radial blue-cyan aura */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '4%',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '640px',
          height: '480px',
          backgroundImage: 'radial-gradient(rgba(0, 87, 255, 0.14) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage: 'radial-gradient(ellipse at center, black 25%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 25%, transparent 72%)',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '8%',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '560px',
          height: '420px',
          borderRadius: '999px',
          background:
            'radial-gradient(circle, rgba(0, 87, 255, 0.07) 0%, rgba(0, 212, 255, 0.08) 45%, rgba(255, 255, 255, 0) 72%)',
          pointerEvents: 'none',
        }}
      />

      <div
        className="brand-growth-grid"
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 0.74fr) minmax(0, 1.26fr)',
          alignItems: 'start',
          gap: '52px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Left Centered Title + Tagline (Sticky while right cards scroll) */}
        <div
          className="brand-growth-left"
          style={{
            position: 'sticky',
            top: '96px',
            minHeight: 'calc(100vh - 140px)',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px 8px',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              backgroundColor: '#EBF5FF',
              border: '1px solid #C7E3FF',
              borderRadius: '999px',
              padding: '5px 14px',
              marginBottom: '20px',
              boxShadow: '0 2px 10px rgba(0, 87, 255, 0.06)',
            }}
          >

          </div>

          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(36px, 3.8vw, 48px)',
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: '#111315',
              margin: '0 0 18px',
            }}
          >
            Everything You Need to Grow Your Business.
          </h2>

          <div
            aria-hidden="true"

          />

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '13.5px',
              fontWeight: 500,
              lineHeight: 1.62,
              color: '#334155',
              margin: '0 0 24px',
              maxWidth: '310px',
            }}
          >
            From running ads and managing social media to converting WhatsApp conversations into customers — Rimjhim.ai brings your entire marketing journey together in one intelligent platform.
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '8px',
              maxWidth: '300px',
            }}
          >
            {['360° Touchpoints', 'Unified Identity', 'AI-Guided', 'Omnichannel'].map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  fontWeight: 500,
                  letterSpacing: '0.05em',
                  color: '#1E293B',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #DCE6F5',
                  borderRadius: '999px',
                  padding: '5px 11px',
                  boxShadow: '0 2px 8px rgba(0, 71, 255, 0.04)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              marginTop: '24px',
            }}
          >
            <button
              type="button"
              onClick={onStartFree}
              style={{
                backgroundColor: '#071430',
                color: '#FFFFFF',
                border: '1px solid #071430',
                borderRadius: '10px',
                padding: '11px 20px',
                fontFamily: 'var(--font-mono)',
                fontSize: '11.5px',
                fontWeight: 600,
                letterSpacing: '0.07em',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 8px 20px rgba(7, 20, 48, 0.14)',
              }}
            >
              <span>GET STARTED FREE</span>
              <ArrowRight size={14} />
            </button>

            <button
              type="button"
              onClick={onBookDemo}
              style={{
                backgroundColor: '#FFFFFF',
                color: '#071430',
                border: '1px solid #CBD5E1',
                borderRadius: '10px',
                padding: '11px 20px',
                fontFamily: 'var(--font-mono)',
                fontSize: '11.5px',
                fontWeight: 600,
                letterSpacing: '0.07em',
                cursor: 'pointer',
              }}
            >
              GET A DEMO
            </button>
          </div>
        </div>

        {/* Right 2x2 Cards Grid */}
        <div
          className="brand-cards-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '44px 26px',
            paddingTop: '18px',
          }}
        >
          {cards.map((card) => (
            <article
              key={card.slug}
              className="brand-growth-card"
              onClick={() => onSelectCard?.(card)}
              style={{
                position: 'relative',
                minHeight: '238px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                background: 'linear-gradient(180deg, #FFFFFF 0%, #F9FBFF 100%)',
                border: '1px solid #DCE5F2',
                borderRadius: '18px',
                padding: '48px 26px 22px',
                boxShadow:
                  '0 16px 40px rgba(7, 20, 48, 0.065), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
                cursor: 'pointer',
                transition:
                  'transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease',
              }}
            >
              {/* Floating Top Deep Navy Pill */}
              <div
                style={{
                  position: 'absolute',
                  top: '-19px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'linear-gradient(180deg, #0E1F47 0%, #07122B 100%)',
                  color: '#F8FAFC',
                  border: '1px solid rgba(0, 212, 255, 0.28)',
                  borderRadius: '10px',
                  padding: '9px 20px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  fontWeight: 600,
                  letterSpacing: '-0.01em',
                  whiteSpace: 'nowrap',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow:
                    '0 10px 24px rgba(7, 20, 48, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '999px',
                    backgroundColor: '#00D4FF',
                    boxShadow: '0 0 8px rgba(0, 212, 255, 0.9)',
                  }}
                />
                <span>{card.badge_title}</span>
              </div>

              {/* Bullet List */}
              <ul
                style={{
                  listStyle: 'none',
                  margin: 0,
                  padding: 0,
                  display: 'grid',
                  gap: '12px',
                }}
              >
                {[card.bullet_one, card.bullet_two].map((bullet, idx) => (
                  <li
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '11px',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13.5px',
                      fontWeight: 500,
                      lineHeight: 1.5,
                      color: '#334155',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '999px',
                        backgroundColor: '#0077FF',
                        boxShadow: '0 0 0 4px rgba(0, 119, 255, 0.12)',
                        marginTop: '7px',
                        flexShrink: 0,
                      }}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Refined Dashed Divider */}
              <div
                aria-hidden="true"
                style={{
                  borderTop: '1px dashed #CBD5E1',
                  margin: '22px 0 14px',
                }}
              />

              {/* Learn More Action Footer */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    fontWeight: 500,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: '#475569',
                  }}
                >
                  Learn More
                </span>

                <span
                  className="brand-card-arrow"
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '999px',
                    backgroundColor: '#EBF5FF',
                    border: '1px solid #CDE5FF',
                    color: '#0057FF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition:
                      'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease, transform 0.2s ease',
                  }}
                >
                  <ArrowRight size={13} strokeWidth={2.2} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
