import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  Send,
  Zap,
} from 'lucide-react';
import { RimjhimLogo } from './BrandLogos';

function LaptopRocketArt() {
  return (
    <svg
      viewBox="0 0 360 220"
      style={{ width: '100%', maxWidth: '340px', height: 'auto', display: 'block', marginLeft: 'auto' }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="bannerGlow" cx="55%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#0047FF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="screenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id="barGrad" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#0047FF" />
          <stop offset="100%" stopColor="#00D4FF" />
        </linearGradient>
        <linearGradient id="rocketBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
      </defs>

      {/* Soft ambient cyan glow */}
      <circle cx="195" cy="115" r="105" fill="url(#bannerGlow)" />

      {/* Left Cloud */}
      <g opacity="0.92">
        <circle cx="54" cy="186" r="16" fill="#BAE6FD" />
        <circle cx="74" cy="180" r="20" fill="#E0F2FE" />
        <circle cx="94" cy="188" r="14" fill="#7DD3FC" />
        <rect x="44" y="188" width="60" height="14" rx="7" fill="#BAE6FD" />
      </g>

      {/* Right Cloud */}
      <g opacity="0.92">
        <circle cx="268" cy="185" r="16" fill="#7DD3FC" />
        <circle cx="288" cy="178" r="21" fill="#E0F2FE" />
        <circle cx="308" cy="187" r="15" fill="#BAE6FD" />
        <rect x="256" y="186" width="64" height="15" rx="7.5" fill="#BAE6FD" />
      </g>

      {/* Laptop Lid & Frame (slightly tilted perspective) */}
      <g transform="translate(88, 52) rotate(-2)">
        <rect x="0" y="0" width="176" height="118" rx="10" fill="#071430" stroke="#7DD3FC" strokeWidth="1.5" />
        <rect x="7" y="7" width="162" height="104" rx="6" fill="url(#screenGrad)" />

        {/* Mini top window dots */}
        <circle cx="17" cy="16" r="2.2" fill="#CBD5E1" />
        <circle cx="24" cy="16" r="2.2" fill="#CBD5E1" />
        <circle cx="31" cy="16" r="2.2" fill="#CBD5E1" />

        {/* Rising Growth Bar Chart */}
        <rect x="26" y="76" width="18" height="22" rx="3" fill="url(#barGrad)" opacity="0.72" />
        <rect x="52" y="62" width="18" height="36" rx="3" fill="url(#barGrad)" opacity="0.82" />
        <rect x="78" y="48" width="18" height="50" rx="3" fill="url(#barGrad)" opacity="0.9" />
        <rect x="104" y="34" width="18" height="64" rx="3" fill="url(#barGrad)" />
        <rect x="130" y="22" width="18" height="76" rx="3" fill="#0066FF" />

        {/* Upward trend line */}
        <path
          d="M 28 70 L 58 55 L 86 42 L 112 29 L 142 15"
          fill="none"
          stroke="#0038FF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>

      {/* Laptop Keyboard Base */}
      <path d="M 72 174 L 278 170 L 294 185 Q 296 190 288 190 L 64 192 Q 58 192 60 186 Z" fill="#E0F2FE" />
      <rect x="148" y="177" width="54" height="4" rx="2" fill="#7DD3FC" />

      {/* Launching 3D Rocket top-right */}
      <g transform="translate(242, 16) rotate(36)">
        {/* Exhaust Flame */}
        <path d="M 18 68 Q 24 88 24 94 Q 24 88 30 68 Z" fill="#FDE047" />
        <path d="M 20 68 Q 24 81 24 86 Q 24 81 28 68 Z" fill="#FB923C" />
        {/* Side Fins */}
        <path d="M 14 48 L 4 64 L 15 62 Z" fill="#0077FF" />
        <path d="M 34 48 L 44 64 L 33 62 Z" fill="#00D4FF" />
        {/* Rocket Body */}
        <path
          d="M 24 4 C 35 18 36 42 32 64 L 16 64 C 12 42 13 18 24 4 Z"
          fill="url(#rocketBody)"
          stroke="#7DD3FC"
          strokeWidth="1.2"
        />
        {/* Nose Cone */}
        <path d="M 24 4 C 29 11 31 18 32 23 L 16 23 C 17 18 19 11 24 4 Z" fill="#0057FF" />
        {/* Porthole Window */}
        <circle cx="24" cy="36" r="5.5" fill="#071430" stroke="#00D4FF" strokeWidth="1.8" />
        <circle cx="22.5" cy="34.5" r="1.6" fill="#FFFFFF" opacity="0.8" />
      </g>
    </svg>
  );
}

const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#/solutions' },
      { label: 'Pricing', href: '#/pricing' },
      { label: 'Integrations', href: '#/solutions' },
      { label: 'Dashboard', href: '#/solutions' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'For Developers', href: '#/industries' },
      { label: 'For Brokers', href: '#/industries' },
      { label: 'For Real Estate', href: '#/industries' },
      { label: 'For Agencies', href: '#/become-partner' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'AI Samples', href: '#/solutions' },
      { label: 'Sales Funnel', href: '#/solutions' },
      { label: 'Case Studies', href: '#/industries' },
      { label: 'Platform Demo', href: '#/contact-us' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#/about-us' },
      { label: 'Customers', href: '#/industries' },
      { label: 'Contact Us', href: '#/contact-us' },
      { label: 'Privacy Policy', href: '#/privacy-policy' },
    ],
  },
];

export default function TrialFooterSection({ onStartTrial, onBookDemo }) {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [statusError, setStatusError] = useState('');

  const [openFooterCol, setOpenFooterCol] = useState(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setStatusMsg('');
    setStatusError('');

    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatusError('Please enter a valid email address.');
      return;
    }

    setStatusMsg('Subscribed! Thanks for joining Rimjhim.ai updates.');
    setEmail('');
  };

  return (
    <div style={{ backgroundColor: '#FFFFFF' }}>
      {/* CTA Banner Card */}
      <section
        id="free-trial"
        aria-label="Start Your Free Trial Today"
        className="section-pad"
        style={{
          padding: '64px 24px 24px',
        }}
      >
        <div
          className="trial-cta-card"
          style={{
            maxWidth: '1180px',
            margin: '0 auto',
            borderRadius: '20px',
            background:
              'linear-gradient(115deg, #06133B 0%, #0A2A7A 46%, #0057FF 78%, #0099FF 100%)',
            padding: '42px 44px',
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 0.85fr)',
            alignItems: 'center',
            gap: '24px',
            boxShadow: '0 22px 54px rgba(0, 71, 255, 0.22)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Left Text & Buttons */}
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: 'rgba(255, 255, 255, 0.14)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '999px',
                padding: '5px 13px',
                marginBottom: '18px',
              }}
            >
              <Zap size={12} strokeWidth={2.2} color="#E9D5FF" />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#F3E8FF',
                }}
              >
                Ready to Grow?
              </span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(34px, 3.8vw, 44px)',
                fontWeight: 400,
                lineHeight: 1.1,
                letterSpacing: '-0.025em',
                color: '#FFFFFF',
                margin: '0 0 12px',
              }}
            >
              Start Your Free Trial Today
            </h2>

            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '14.5px',
                lineHeight: 1.58,
                color: 'rgba(226, 232, 240, 0.9)',
                margin: '0 0 26px',
                maxWidth: '470px',
              }}
            >
              Ready to make marketing easier? Start your free trial with Rimjhim AI and discover how
              simple it can be to manage campaigns, track leads and stay connected with your
              customers — all in one place.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <button
                type="button"
                onClick={() => window.open('https://app.rimjhimai.kalaakchar.in/register', '_blank', 'noopener,noreferrer')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'linear-gradient(90deg, #0077FF 0%, #00C8FF 100%)',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '12px 22px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11.5px',
                  fontWeight: 500,
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                  boxShadow: '0 10px 24px rgba(0, 180, 255, 0.36)',
                }}
              >
                <span>Start Free Trial</span>
                <ArrowRight size={15} strokeWidth={2.3} />
              </button>

              <button
                type="button"
                onClick={onBookDemo}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255, 255, 255, 0.32)',
                  borderRadius: '10px',
                  padding: '12px 20px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11.5px',
                  fontWeight: 500,
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                }}
              >
                <Calendar size={14} strokeWidth={2.1} />
                <span>Book a Demo</span>
              </button>
            </div>
          </div>

          {/* Right Laptop & Rocket Illustration */}
          <div style={{ position: 'relative', zIndex: 2 }}>
            <LaptopRocketArt />
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <footer
        style={{
          background: '#090B10',
          color: '#E2E8F0',
          padding: '56px 24px 32px',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
          <div
            className="footer-main-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.35fr 0.85fr 0.85fr 0.85fr 0.85fr 1.45fr',
              gap: '28px',
              alignItems: 'start',
            }}
          >
            {/* Brand Column */}
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <RimjhimLogo size={32} />
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '19px',
                    fontWeight: 700,
                    color: '#FFFFFF',
                  }}
                >
                  Rimjhim.ai
                </span>
              </div>

              <div
                style={{
                  fontSize: '12.5px',
                  fontWeight: 600,
                  color: '#E2E8F0',
                  marginBottom: '8px',
                }}
              >
                AI. Marketing. Growth.
              </div>

              <p
                style={{
                  fontSize: '12.5px',
                  lineHeight: 1.55,
                  color: '#94A3B8',
                  margin: '0 0 16px',
                  maxWidth: '215px',
                }}
              >
                The complete AI marketing platform for real estate businesses.
              </p>

              {/* Social Icons */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {[
                  {
                    label: 'LinkedIn',
                    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg',
                  },
                  { label: 'YouTube', src: 'https://cdn.simpleicons.org/youtube/FF0000' },
                  { label: 'X', src: 'https://cdn.simpleicons.org/x/000000' },
                  { label: 'Facebook', src: 'https://cdn.simpleicons.org/facebook/1877F2' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#top"
                    aria-label={social.label}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '999px',
                      backgroundColor: '#FFFFFF',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <img
                      src={social.src}
                      alt={social.label}
                      width={15}
                      height={15}
                      style={{ display: 'block', objectFit: 'contain' }}
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* 4 Link Columns */}
            {FOOTER_COLUMNS.map((col) => {
              const isColOpen = openFooterCol === col.title;
              return (
                <div key={col.title} className="footer-col-wrap">
                  <button
                    type="button"
                    className="footer-col-trigger"
                    onClick={() => setOpenFooterCol(isColOpen ? null : col.title)}
                    style={{
                      width: '100%',
                      background: 'transparent',
                      border: 'none',
                      padding: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13.5px',
                      fontWeight: 700,
                      color: '#FFFFFF',
                      marginBottom: '14px',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <span>{col.title}</span>
                    <ChevronRight
                      size={16}
                      className="footer-col-chevron"
                      style={{
                        color: '#CBD5E1',
                        transform: isColOpen ? 'rotate(90deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </button>
                  <ul
                    className={`footer-col-links${isColOpen ? ' is-open' : ''}`}
                    style={{
                      listStyle: 'none',
                      margin: 0,
                      padding: 0,
                      display: 'grid',
                      gap: '10px',
                    }}
                  >
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          style={{
                            fontSize: '12.5px',
                            color: '#94A3B8',
                          }}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}

            {/* Newsletter Column */}
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  marginBottom: '8px',
                }}
              >
                Stay Updated
              </div>
              <p
                style={{
                  fontSize: '12.5px',
                  color: '#94A3B8',
                  margin: '0 0 14px',
                }}
              >
                Get the latest updates &amp; insights.
              </p>

              <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '8px' }}>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    flex: 1,
                    minWidth: 0,
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    padding: '9px 12px',
                    fontSize: '12.5px',
                    color: '#FFFFFF',
                    outline: 'none',
                  }}
                />
                <button
                  type="submit"
                  disabled={submitting}
                  aria-label="Subscribe"
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #0047FF 0%, #00B8FF 100%)',
                    color: '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    opacity: submitting ? 0.7 : 1,
                  }}
                >
                  <Send size={14} strokeWidth={2.2} />
                </button>
              </form>

              {statusMsg && (
                <div style={{ fontSize: '11.5px', color: '#15803D', marginTop: '8px' }}>
                  {statusMsg}
                </div>
              )}
              {statusError && (
                <div style={{ fontSize: '11.5px', color: '#B91C1C', marginTop: '8px' }}>
                  {statusError}
                </div>
              )}
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div
            className="footer-bottom-bar"
            style={{
              borderTop: '1px solid #E5E7EB',
              marginTop: '42px',
              paddingTop: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              fontSize: '12px',
              color: '#CBD5E1',
            }}
          >
            <span>© 2026 Rimjhim.ai. All rights reserved.</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <a href="#/terms-and-conditions">Terms &amp; Conditions</a>
              <a href="#/privacy-policy">Privacy Policy</a>
              <a href="#/cookie-policy">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
