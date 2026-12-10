import React from 'react';
import {
  ArrowRight,
  BarChart3,
  Megaphone,
  MessageSquareMore,
  Shuffle,
  Sparkles,
  Target,
} from 'lucide-react';

const THEME_STYLES = {
  blue: {
    bg: '#EEF4FF',
    color: '#2563EB',
  },
  purple: {
    bg: '#F3EEFF',
    color: '#7C3AED',
  },
  green: {
    bg: '#ECFDF3',
    color: '#16A34A',
  },
  orange: {
    bg: '#FFF4EB',
    color: '#F97316',
  },
  indigo: {
    bg: '#EEF0FF',
    color: '#4338CA',
  },
};

function renderProductIcon(slug, color) {
  switch (slug) {
    case 'marketing-automation':
      return <Megaphone size={20} strokeWidth={2.1} color={color} />;
    case 'lead-management':
      return <Target size={20} strokeWidth={2.1} color={color} />;
    case 'analytics-insights':
      return <BarChart3 size={20} strokeWidth={2.1} color={color} />;
    case 'ad-campaigns':
      return (
        <span
          style={{
            width: '22px',
            height: '22px',
            borderRadius: '5px',
            backgroundColor: color,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
          }}
        >
          <Shuffle size={13} strokeWidth={2.4} />
        </span>
      );
    case 'conversational-ai':
    default:
      return (
        <span
          style={{
            width: '22px',
            height: '22px',
            borderRadius: '6px',
            backgroundColor: color,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
          }}
        >
          <MessageSquareMore size={13} strokeWidth={2.3} />
        </span>
      );
  }
}

export default function ProductSuite({ products = [], onExplore }) {
  if (!products.length) return null;

  return (
    <section
      aria-label="A Complete AI Marketing Suite"
      className="section-pad"
      style={{
        width: '100%',
        background: 'linear-gradient(180deg, #FBFBFE 0%, #F8F9FC 100%)',
        padding: '80px 24px 88px',
      }}
    >
      <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: '#EFF6FF',
              border: '1px solid #DBEAFE',
              borderRadius: '999px',
              padding: '5px 14px',
              marginBottom: '16px',
            }}
          >
            <Sparkles size={13} strokeWidth={2.2} color="#2563EB" />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#2563EB',
              }}
            >
              Our Products
            </span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(34px, 3.8vw, 46px)',
              fontWeight: 400,
              lineHeight: 1.1,
              letterSpacing: '-0.025em',
              color: '#111315',
              margin: '0 0 14px',
            }}
          >
            A Complete AI Marketing Suite
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '15px',
              lineHeight: 1.55,
              color: '#475569',
              margin: '0 auto',
              maxWidth: '640px',
            }}
          >
            Everything you need to attract, engage and convert more customers — in one powerful
            platform.
          </p>
        </div>

        {/* 5-Column Cards Grid */}
        <div className="product-suite-grid">
          {products.map((product) => {
            const theme = THEME_STYLES[product.accent_theme] || THEME_STYLES.blue;
            return (
              <article
                key={product.slug}
                className="product-suite-card"
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #EDF0F5',
                  borderRadius: '12px',
                  padding: '22px 18px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 4px 18px rgba(15, 23, 42, 0.03)',
                  transition: 'transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease',
                }}
              >
                <div>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '10px',
                      backgroundColor: theme.bg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '18px',
                    }}
                  >
                    {renderProductIcon(product.slug, theme.color)}
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '15px',
                      fontWeight: 700,
                      lineHeight: 1.35,
                      color: '#0F172A',
                      margin: '0 0 8px',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {product.title}
                  </h3>

                  <p
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13px',
                      lineHeight: 1.52,
                      color: '#64748B',
                      margin: '0 0 22px',
                    }}
                  >
                    {product.description}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onExplore?.(product)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      padding: 0,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13px',
                      fontWeight: 600,
                      color: '#2563EB',
                    }}
                  >
                    <span>Explore</span>
                    <ArrowRight size={14} strokeWidth={2.2} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
