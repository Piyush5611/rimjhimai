import React from 'react';
import { Check, FileText, Sparkles } from 'lucide-react';

const BULLETS = [
  'Connect with Customers in Just a Few Steps',
  'Reach Customers Through Simple Chats',
  'Every Lead in One Place',
  'Track Your Campaign Performance Easily',
];

const LEAD_BADGE_STYLES = {
  New: { bg: '#E0F0FF', color: '#0057FF' },
  Interested: { bg: '#DCFCE7', color: '#15803D' },
  'Site Visit': { bg: '#E0F7FF', color: '#0284C7' },
  'Follow-up': { bg: '#FEF3C7', color: '#B45309' },
};

function ApartmentCreativeArt() {
  return (
    <svg
      viewBox="0 0 260 154"
      preserveAspectRatio="none"
      style={{ width: '100%', height: '148px', display: 'block' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skyBg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#CBE5FF" />
          <stop offset="65%" stopColor="#EEF6FF" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id="waveOverlay" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#061436" />
          <stop offset="55%" stopColor="#0A2B7A" />
          <stop offset="100%" stopColor="#0066FF" />
        </linearGradient>
      </defs>

      <rect width="260" height="154" fill="url(#skyBg)" />

      {/* Distant apartment block */}
      <rect x="132" y="28" width="44" height="106" rx="2" fill="#E2E8F0" />
      <rect x="137" y="36" width="8" height="10" fill="#94A3B8" opacity="0.6" />
      <rect x="149" y="36" width="8" height="10" fill="#94A3B8" opacity="0.6" />
      <rect x="161" y="36" width="8" height="10" fill="#94A3B8" opacity="0.6" />
      <rect x="137" y="52" width="8" height="10" fill="#94A3B8" opacity="0.6" />
      <rect x="149" y="52" width="8" height="10" fill="#94A3B8" opacity="0.6" />
      <rect x="161" y="52" width="8" height="10" fill="#94A3B8" opacity="0.6" />

      {/* Main luxury high-rise tower on right */}
      <rect x="168" y="12" width="66" height="128" rx="3" fill="#FFF7ED" stroke="#CBD5E1" strokeWidth="1" />
      <rect x="218" y="16" width="16" height="124" fill="#CBD5E1" />
      {/* Floors & balconies */}
      {[22, 36, 50, 64, 78, 92, 106].map((y) => (
        <g key={y}>
          <rect x="174" y={y} width="16" height="9" rx="1" fill="#475569" />
          <rect x="195" y={y} width="16" height="9" rx="1" fill="#334155" />
          <rect x="172" y={y + 9} width="42" height="2" fill="#92400E" opacity="0.7" />
        </g>
      ))}
      {/* Green trees at base */}
      <circle cx="152" cy="128" r="14" fill="#15803D" />
      <circle cx="170" cy="132" r="12" fill="#166534" />
      <circle cx="238" cy="126" r="13" fill="#15803D" />

      {/* Curved deep indigo overlay wave on bottom-left */}
      <path
        d="M 0 48 Q 108 44 166 94 T 254 154 L 0 154 Z"
        fill="url(#waveOverlay)"
        opacity="0.96"
      />
    </svg>
  );
}

function AdPlatformIcons() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px' }}>
      {/* Meta Infinity */}
      <svg width="20" height="14" viewBox="0 0 28 18" fill="none" aria-label="Meta">
        <path
          d="M8.2 3C4.8 3 2.5 5.9 2.5 9.2C2.5 12.6 4.7 15 7.4 15C9.5 15 11.2 13.5 13.6 9.5C16 5.5 17.7 4 19.8 4C22.5 4 24.7 6.4 24.7 9.8C24.7 13.1 22.4 15 19.6 15C17.4 15 15.8 13.4 14.3 10.9"
          stroke="#0081FB"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>

      {/* Google Ads Triangle */}
      <svg width="17" height="16" viewBox="0 0 24 22" fill="none" aria-label="Google Ads">
        <path d="M10.2 3.2L2.8 16.4C2 17.8 3 19.5 4.6 19.5C5.5 19.5 6.3 19 6.7 18.2L14 5L10.2 3.2Z" fill="#FBBC04" />
        <path d="M13.8 3.2L21.2 16.4C22 17.8 21 19.5 19.4 19.5C18.5 19.5 17.7 19 17.3 18.2L10 5L13.8 3.2Z" fill="#4285F4" />
        <circle cx="5.2" cy="17.2" r="2.6" fill="#34A853" />
      </svg>

      {/* Instagram Icon */}
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-label="Instagram">
        <defs>
          <linearGradient id="igGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="url(#igGrad)" strokeWidth="2.2" />
        <circle cx="12" cy="12" r="3.8" stroke="url(#igGrad)" strokeWidth="2" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="#EC4899" />
      </svg>
    </div>
  );
}

function WhatsAppBadgeIcon() {
  return (
    <span
      style={{
        width: '20px',
        height: '20px',
        borderRadius: '999px',
        backgroundColor: '#25D366',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M17.5 14.4C17.2 14.2 15.7 13.5 15.4 13.4C15.1 13.3 14.9 13.2 14.7 13.5C14.5 13.8 13.9 14.5 13.8 14.7C13.6 14.9 13.4 14.9 13.1 14.8C12.8 14.6 11.8 14.3 10.6 13.3C9.7 12.5 9.1 11.5 8.9 11.2C8.7 10.9 8.9 10.7 9 10.6C9.2 10.4 9.3 10.2 9.5 10C9.7 9.8 9.7 9.7 9.8 9.5C9.9 9.3 9.9 9.1 9.8 8.9C9.7 8.8 9.1 7.3 8.9 6.7C8.6 6.1 8.4 6.2 8.2 6.2H7.6C7.4 6.2 7.1 6.3 6.8 6.6C6.5 6.9 5.8 7.6 5.8 9C5.8 10.5 6.9 11.9 7 12.1C7.2 12.3 9.1 15.3 12.1 16.6C12.8 16.9 13.4 17.1 13.8 17.2C14.5 17.4 15.2 17.4 15.7 17.3C16.3 17.2 17.5 16.6 17.7 15.9C17.9 15.2 17.9 14.6 17.8 14.5C17.7 14.5 17.6 14.4 17.5 14.4Z"
          fill="#FFFFFF"
        />
      </svg>
    </span>
  );
}

export default function PlatformInActionSection({
  leads = [],
  totalLeadCount = 428,
  onBookSiteVisit,
  onCycleLead,
}) {
  return (
    <section
      id="platform-in-action"
      aria-label="Complete Journey from Ads to Customers"
      className="section-pad"
      style={{
        width: '100%',
        background:
          'linear-gradient(125deg, #EDF6FF 0%, #FFFFFF 46%, #E8F7FF 100%)',
        padding: '84px 24px 92px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle decorative cyan-blue corner glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '-80px',
          bottom: '-80px',
          width: '280px',
          height: '280px',
          borderRadius: '999px',
          background: 'radial-gradient(circle, rgba(0, 180, 255, 0.16) 0%, rgba(255,255,255,0) 72%)',
          pointerEvents: 'none',
        }}
      />

      <div
        className="platform-action-grid"
        style={{
          maxWidth: '1220px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 0.72fr) minmax(0, 1.38fr)',
          alignItems: 'center',
          gap: '32px',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Left Feature Summary */}
        <div style={{ maxWidth: '370px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: '#E0F0FF',
              border: '1px solid #BAE0FF',
              borderRadius: '999px',
              padding: '5px 13px',
              marginBottom: '16px',
            }}
          >
            <Sparkles size={12} strokeWidth={2.2} color="#0057FF" />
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
              Platform in Action
            </span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(28px, 2.9vw, 38px)',
              fontWeight: 500,
              lineHeight: 1.09,
              letterSpacing: '-0.025em',
              color: '#111315',
              margin: '0 0 14px',
            }}
          >
            Complete Journey
            <br />
            from Ads to Customers
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '14.5px',
              lineHeight: 1.58,
              color: '#475569',
              margin: '0 0 22px',
            }}
          >
            From creating ads to getting leads and connecting with customers, Rimjhim AI helps you manage everything in one place.
          </p>

          <ul
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'grid',
              gap: '12px',
            }}
          >
            {BULLETS.map((text) => (
              <li
                key={text}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '14px',
                  fontWeight: 500,
                  color: '#1E293B',
                }}
              >
                <span
                  style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '999px',
                    backgroundColor: '#E0F0FF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Check size={12} strokeWidth={2.6} color="#0057FF" />
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right 3-Card Interactive Showcase */}
        <div
          style={{
            position: 'relative',
            padding: '22px 10px 18px',
          }}
        >
          {/* Tilted Frosted Backdrop Panel */}
          <div
            aria-hidden="true"
            className="platform-backdrop"
            style={{
              position: 'absolute',
              inset: '14px 28px 6px 28px',
              borderRadius: '24px',
              backgroundColor: 'rgba(255, 255, 255, 0.72)',
              border: '1px solid rgba(226, 232, 240, 0.8)',
              boxShadow: '0 24px 60px rgba(99, 102, 241, 0.08)',
              transform: 'rotate(-1.2deg)',
              zIndex: 0,
            }}
          />

          <div
            className="platform-cards-row"
            style={{
              position: 'relative',
              zIndex: 1,
              display: 'grid',
              gridTemplateColumns: '0.96fr 1.16fr 0.98fr',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            {/* Card 1: AI Ad Generator */}
            <div
              className="tilt-left"
              style={{
                position: 'relative',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid #EAECEF',
                padding: '22px 12px 14px',
                boxShadow: '0 16px 36px rgba(15, 23, 42, 0.08)',
              }}
            >
              {/* Floating Top Blue-Cyan Badge */}
              <div
                style={{
                  position: 'absolute',
                  top: '-14px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'linear-gradient(90deg, #0047FF 0%, #00B4FF 100%)',
                  color: '#FFFFFF',
                  borderRadius: '999px',
                  padding: '5px 14px',
                  fontSize: '11px',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  boxShadow: '0 6px 16px rgba(0, 119, 255, 0.3)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                <span>AI Generates Ad for You</span>
                <Sparkles size={11} />
              </div>

              {/* Ad Creative Box */}
              <div
                style={{
                  position: 'relative',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  border: '1px solid #E2E8F0',
                  marginBottom: '12px',
                }}
              >
                <ApartmentCreativeArt />

                <div
                  style={{
                    position: 'absolute',
                    left: '16px',
                    right: '16px',
                    bottom: '12px',
                    color: '#FFFFFF',
                    textAlign: 'left',
                    zIndex: 2,
                  }}
                >
                  <div style={{ fontSize: '9.5px', opacity: 0.9, fontWeight: 500 }}>Premium</div>
                  <div style={{ fontSize: '12.5px', fontWeight: 700, lineHeight: 1.18 }}>
                    2 &amp; 3 BHK Homes
                  </div>
                  <div style={{ fontSize: '10px', color: '#E0E7FF', marginTop: '2px' }}>
                    Starting at ₹75 Lakh*
                  </div>
                  <button
                    type="button"
                    onClick={onBookSiteVisit}
                    style={{
                      marginTop: '7px',
                      backgroundColor: '#FFFFFF',
                      color: '#1E1B4B',
                      border: 'none',
                      borderRadius: '999px',
                      padding: '4px 10px',
                      fontSize: '10px',
                      fontWeight: 700,
                      boxShadow: '0 2px 6px rgba(0,0,0,0.18)',
                    }}
                  >
                    Book a Site Visit
                  </button>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '14px',
                }}
              >
                <img
                  src="https://cdn.simpleicons.org/meta/0081FB"
                  alt="Meta Ads"
                  width={18}
                  height={18}
                  style={{ display: 'block', objectFit: 'contain' }}
                />
                <img
                  src="https://www.gstatic.com/images/branding/product/1x/ads_48dp.png"
                  alt="Google Ads"
                  width={18}
                  height={18}
                  style={{ display: 'block', objectFit: 'contain' }}
                />
                <img
                  src="https://cdn.simpleicons.org/instagram/E4405F"
                  alt="Instagram"
                  width={18}
                  height={18}
                  style={{ display: 'block', objectFit: 'contain' }}
                />
              </div>
              <div
                style={{
                  textAlign: 'center',
                  fontSize: '11px',
                  color: '#475569',
                  fontWeight: 500,
                  marginTop: '7px',
                }}
              >
                Run on Meta, Google & More
              </div>
            </div>

            {/* Card 2: Leads (428) CRM List */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid #EAECEF',
                padding: '16px 14px',
                boxShadow: '0 16px 36px rgba(15, 23, 42, 0.08)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '15px',
                  fontWeight: 700,
                  color: '#0F172A',
                  marginBottom: '10px',
                }}
              >
                Leads ({totalLeadCount})
              </div>

              <div style={{ display: 'grid' }}>
                {leads.map((lead, idx) => {
                  const badge = LEAD_BADGE_STYLES[lead.status] || LEAD_BADGE_STYLES.New;
                  return (
                    <button
                      key={lead.id || lead.full_name}
                      type="button"
                      title="Click to cycle lead status"
                      onClick={() => onCycleLead?.(lead.id)}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '24px minmax(0, 1fr) auto auto',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '9px 2px',
                        background: 'transparent',
                        border: 'none',
                        borderBottom: idx < leads.length - 1 ? '1px solid #F1F5F9' : 'none',
                        textAlign: 'left',
                      }}
                    >
                      <span
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '999px',
                          backgroundColor: lead.avatar_bg || '#E0E7FF',
                          color: '#1E293B',
                          fontSize: '9.5px',
                          fontWeight: 700,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {lead.initials}
                      </span>

                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 600,
                          color: '#1E293B',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {lead.full_name}
                      </span>

                      <span
                        style={{
                          backgroundColor: badge.bg,
                          color: badge.color,
                          borderRadius: '999px',
                          padding: '2px 6px',
                          fontSize: '9.5px',
                          fontWeight: 600,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {lead.status}
                      </span>

                      <span
                        style={{
                          fontSize: '9.5px',
                          color: '#94A3B8',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {lead.time_label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Card 3: WhatsApp AI Chat */}
            <div
              className="tilt-right"
              style={{
                position: 'relative',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid #E2E8F0',
                padding: '6px',
                boxShadow: '0 16px 36px rgba(15, 23, 42, 0.08)',
              }}
            >
              {/* Decorative accent lines top-right matching image */}
              <svg
                width="26"
                height="24"
                viewBox="0 0 26 24"
                fill="none"
                aria-hidden="true"
                style={{ position: 'absolute', top: '-20px', right: '-10px' }}
              >
                <line x1="6" y1="16" x2="10" y2="4" stroke="#6366F1" strokeWidth="1.6" strokeLinecap="round" />
                <line x1="12" y1="18" x2="21" y2="10" stroke="#6366F1" strokeWidth="1.6" strokeLinecap="round" />
                <line x1="14" y1="22" x2="24" y2="19" stroke="#6366F1" strokeWidth="1.6" strokeLinecap="round" />
              </svg>

              {/* Floating WhatsApp AI Header Pill */}
              <div
                style={{
                  position: 'absolute',
                  top: '-14px',
                  left: '14px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '999px',
                  padding: '4px 12px 4px 6px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  boxShadow: '0 6px 16px rgba(15, 23, 42, 0.08)',
                  zIndex: 2,
                }}
              >
                <WhatsAppBadgeIcon />
                <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#0F172A' }}>
                  WhatsApp AI
                </span>
              </div>

              {/* Green Chat Inner Canvas */}
              <div
                style={{
                  backgroundColor: '#DCF3DF',
                  borderRadius: '12px',
                  padding: '22px 10px 12px',
                  display: 'grid',
                  gap: '10px',
                }}
              >
                {/* Incoming Lead Message */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                  <span
                    style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '999px',
                      backgroundColor: '#FDE68A',
                      fontSize: '9px',
                      fontWeight: 700,
                      color: '#1E293B',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: '2px',
                    }}
                  >
                    RS
                  </span>
                  <div
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '10px',
                      padding: '8px 10px',
                      fontSize: '10.5px',
                      lineHeight: 1.4,
                      color: '#1E293B',
                      boxShadow: '0 2px 6px rgba(15, 23, 42, 0.04)',
                    }}
                  >
                    Hi! I&apos;m interested in your 2 BHK project. Can you share details?
                  </div>
                </div>

                {/* Outgoing AI Reply */}
                <div
                  style={{
                    marginLeft: '20px',
                    backgroundColor: '#ECFCCB',
                    borderRadius: '10px',
                    padding: '8px 10px',
                    fontSize: '10.5px',
                    lineHeight: 1.4,
                    color: '#1E293B',
                    boxShadow: '0 2px 6px rgba(15, 23, 42, 0.04)',
                  }}
                >
                  Sure! Here are the project details, pricing and a quick brochure. Would you like
                  to book a site visit? 😊
                </div>

                {/* PDF Attachment Card */}
                <div
                  style={{
                    marginLeft: '14px',
                    backgroundColor: '#FFFFFF',
                    borderRadius: '9px',
                    padding: '7px 10px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '9px',
                    boxShadow: '0 2px 8px rgba(15, 23, 42, 0.06)',
                  }}
                >
                  <span
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '6px',
                      backgroundColor: '#EF4444',
                      color: '#FFFFFF',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <FileText size={13} strokeWidth={2.2} />
                  </span>
                  <div style={{ lineHeight: 1.25 }}>
                    <div style={{ fontSize: '11px', fontWeight: 600, color: '#0F172A' }}>
                      Project Brochure.pdf
                    </div>
                    <div style={{ fontSize: '9.5px', color: '#64748B' }}>2.3 MB</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
