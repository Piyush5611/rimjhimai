import React, { useState, useRef, useEffect } from 'react';
import {
  Building2,
  Calendar,
  Car,
  ChevronDown,
  DollarSign,
  GraduationCap,
  Handshake,
  Home,
  Layers,
  Menu,
  PlusSquare,
  RefreshCw,
  ShoppingCart,
  Tag,
  Wifi,
  X,
} from 'lucide-react';
import { RimjhimLogo } from './BrandLogos';

const NAV_DROPDOWNS = {
  SOLUTIONS: [
    {
      title: 'Brand Growth Ecosystem',
      desc: 'Social, ads, WhatsApp sync, and reputation in one place.',
      targetId: '#brand-growth',
    },
    {
      title: 'AI Sales Funnel',
      desc: 'Turn visitors into customers across 4 automated stages.',
      targetId: '#sales-funnel',
    },
    {
      title: 'Real-Time Dashboard',
      desc: 'Live KPIs, funnel drop-off, and attribution reporting.',
      targetId: '#dashboard',
    },
    {
      title: 'Platform in Action',
      desc: 'AI ad builder, CRM lead tracking, and WhatsApp AI chat.',
      targetId: '#platform-in-action',
    },
  ],
  INDUSTRIES: [
    { title: 'All Industries', desc: 'Industry-wise Use Cases', icon: RefreshCw },
    { title: 'Education', desc: 'Edtech, Coaches, Institutes', icon: GraduationCap },
    { title: 'E-commerce', desc: 'Brands & D2C', icon: ShoppingCart },
    { title: 'Finance & Insurance', desc: 'Fintech, Banking & more', icon: DollarSign },
    { title: 'Healthcare', desc: 'Appointment Booking, Hospitals', icon: PlusSquare },
    { title: 'Automobile', desc: 'Book Test Drive, Sell Faster', icon: Car },
    { title: 'Real Estate', desc: 'Developers, Brokers, Coworking', icon: Home },
    { title: 'IT Services & Internet', desc: 'Showcase your services', icon: Wifi },
    { title: 'Events & Webinar', desc: 'Boost Attendance', icon: Calendar },
  ],
};

export default function Navbar({ onBookDemo, onToggleInspector }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <>
      {scrolled && (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            height: '86px',
            zIndex: 49,
            background:
              'linear-gradient(180deg, rgba(255, 255, 255, 0.90) 0%, rgba(255, 255, 255, 0.62) 68%, rgba(255, 255, 255, 0) 100%)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            pointerEvents: 'none',
          }}
        />
      )}
      <header
      ref={navRef}
      style={{
        width: '100%',
        position: 'fixed',
        top: scrolled ? '14px' : '0px',
        left: 0,
        right: 0,
        zIndex: 50,
        padding: scrolled ? '0 14px' : '0px',
        pointerEvents: 'none',
        transition: 'top 0.28s cubic-bezier(0.22, 1, 0.36, 1), padding 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <div
        className="navbar-inner"
        style={{
          pointerEvents: 'auto',
          maxWidth: scrolled ? '780px' : '1240px',
          margin: '0 auto',
          padding: scrolled ? '10px 18px 10px 22px' : '18px 32px',
          backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(14px)',
          borderRadius: scrolled ? '999px' : '0px',
          border: scrolled ? '1px solid rgba(226, 232, 240, 0.9)' : '1px solid transparent',
          boxShadow: scrolled
            ? '0 14px 38px rgba(7, 20, 48, 0.10), 0 2px 8px rgba(0, 71, 255, 0.05)'
            : 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          transition:
            'max-width 0.28s cubic-bezier(0.22, 1, 0.36, 1), padding 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-radius 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease',
        }}
      >
        {/* Brand Logo */}
        <a
          href="#top"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '11px',
            fontWeight: 700,
            fontSize: '21px',
            letterSpacing: '-0.02em',
            color: '#071430',
            flexShrink: 0,
          }}
        >
          <RimjhimLogo size={scrolled ? 36 : 34} />
          <span className={scrolled ? 'brand-wordmark-scrolled' : ''}>Rimjhim AI</span>
        </a>

        {/* Center Navigation */}
        <nav
          aria-label="Primary"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '34px',
            position: 'relative',
          }}
          className="desktop-nav"
        >
          {['Solutions', 'Industries'].map((item) => {
            const isOpen = openMenu === item;
            const menuKey = item.toUpperCase();
            return (
              <div
                key={item}
                style={{ position: 'relative' }}
                onMouseEnter={() => item === 'Industries' && setOpenMenu('Industries')}
                onMouseLeave={() => item === 'Industries' && setOpenMenu(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenMenu(isOpen ? null : item)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    padding: '4px 2px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    fontWeight: 500,
                    letterSpacing: '0.08em',
                    color: isOpen ? '#0066FF' : '#475569',
                    transition: 'color 0.15s ease',
                  }}
                >
                  <span>{item}</span>
                  <ChevronDown
                    size={12}
                    strokeWidth={2}
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.15s ease',
                    }}
                  />
                </button>

                {isOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '100%',
                      left: '-16px',
                      paddingTop: '10px',
                      zIndex: 50,
                    }}
                  >
                  <div
                    style={{
                      width: '290px',
                      background: '#FFFFFF',
                      border: '1px solid #E5E7EB',
                      borderRadius: '8px',
                      boxShadow: '0 14px 36px rgba(15, 23, 42, 0.1)',
                      padding: '8px',
                    }}
                  >
                    {NAV_DROPDOWNS[menuKey].map((entry) => {
                      const EntryIcon = entry.icon;
                      return (
                        <button
                          key={entry.title}
                          type="button"
                          onClick={() => {
                            setOpenMenu(null);
                            if (item === 'Industries') {
                              window.location.hash = '#/industries';
                            } else if (entry.targetId) {
                              document
                                .querySelector(entry.targetId)
                                ?.scrollIntoView({ behavior: 'smooth' });
                            } else {
                              onToggleInspector();
                            }
                          }}
                          style={{
                            width: '100%',
                            textAlign: 'left',
                            background: 'transparent',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '8px 10px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            cursor: 'pointer',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#F1F5F9';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                          }}
                        >
                          {EntryIcon && (
                            <span
                              style={{
                                width: '28px',
                                height: '28px',
                                borderRadius: '7px',
                                backgroundColor: '#EFF6FF',
                                color: '#0066FF',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                              }}
                            >
                              <EntryIcon size={15} />
                            </span>
                          )}
                          <div>
                            <div
                              style={{
                                fontSize: '13px',
                                fontWeight: 600,
                                color: '#071430',
                                marginBottom: '1px',
                              }}
                            >
                              {entry.title}
                            </div>
                            <div style={{ fontSize: '11.5px', color: '#64748B', lineHeight: 1.35 }}>
                              {entry.desc}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  </div>
                )}
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => {
              window.location.hash = '#/become-partner';
            }}
            style={{
              background: 'transparent',
              border: 'none',
              padding: '4px 2px',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.08em',
              color: '#4B5563',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            Become Partner
          </button>

          <button
            type="button"
            onClick={() => {
              window.location.hash = '#/pricing';
            }}
            style={{
              background: 'transparent',
              border: 'none',
              padding: '4px 2px',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.08em',
              color: '#4B5563',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            Pricings
          </button>
        </nav>

        {/* Right Actions (Login + CTA + Mobile Toggle) */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
          <a
            href="https://app.rimjhimai.kalaakchar.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-login"
            style={{
              backgroundColor: 'transparent',
              color: '#071430',
              border: '1px solid #CBD5E1',
              borderRadius: scrolled ? '6px' : '4px',
              padding: scrolled ? '8px 14px' : '10px 16px',
              fontFamily: 'var(--font-mono)',
              fontSize: scrolled ? '10.5px' : '11px',
              fontWeight: 500,
              letterSpacing: '0.08em',
              whiteSpace: 'nowrap',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background-color 0.15s ease, border-color 0.15s ease, padding 0.25s ease, border-radius 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#F1F5F9';
              e.currentTarget.style.borderColor = '#94A3B8';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.borderColor = '#CBD5E1';
            }}
          >
            Login
          </a>

          <a
            href="https://app.rimjhimai.kalaakchar.in/register"
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-cta"
            style={{
              backgroundColor: '#071430',
              color: '#FFFFFF',
              border: '1px solid #071430',
              borderRadius: scrolled ? '6px' : '4px',
              padding: scrolled ? '8px 14px' : '10px 18px',
              fontFamily: 'var(--font-mono)',
              fontSize: scrolled ? '10.5px' : '11px',
              fontWeight: 500,
              letterSpacing: '0.08em',
              whiteSpace: 'nowrap',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background-color 0.15s ease, padding 0.25s ease, border-radius 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#0D2354';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#071430';
            }}
          >
            Start Free Trial
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '4px',
              border: '1px solid #E5E7EB',
              backgroundColor: '#FFFFFF',
              color: '#141619',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          style={{
            borderTop: '1px solid #E5E7EB',
            borderBottom: '1px solid #E5E7EB',
            backgroundColor: '#FFFFFF',
            padding: '14px 18px 18px',
            display: 'grid',
            gap: '8px',
          }}
        >
          {[
            { label: 'Solutions', hash: '#/solutions' },
            { label: 'Industries', hash: '#/industries' },
            { label: 'Become Partner', hash: '#/become-partner' },
            { label: 'Pricings', hash: '#/pricing' },
            { label: 'Contact Us', hash: '#/contact-us' },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                setMobileOpen(false);
                window.location.hash = item.hash;
              }}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '10px 8px',
                background: 'transparent',
                border: 'none',
                borderBottom: '1px solid #F3F4F6',
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                fontWeight: 500,
                letterSpacing: '0.08em',
                color: '#374151',
              }}
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://app.rimjhimai.kalaakchar.in/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            style={{
              width: '100%',
              textAlign: 'center',
              padding: '10px 12px',
              marginTop: '4px',
              backgroundColor: '#F8FAFC',
              border: '1px solid #CBD5E1',
              borderRadius: '6px',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.08em',
              color: '#071430',
              textDecoration: 'none',
              display: 'block',
            }}
          >
            Login
          </a>
        </div>
      )}
      {/* Mobile & Tablet Fixed Bottom Navigation */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="mobile-bottom-nav"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 55,
          backgroundColor: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(14px)',
          borderTop: '1px solid #E2E8F0',
          boxShadow: '0 -6px 24px rgba(7, 20, 48, 0.08)',
          padding: '8px 6px calc(8px + env(safe-area-inset-bottom))',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: '4px',
          pointerEvents: 'auto',
        }}
      >
        {[
          { label: 'Solutions', hash: '#/solutions', icon: Layers },
          { label: 'Industries', hash: '#/industries', icon: Building2 },
          { label: 'Partner', hash: '#/become-partner', icon: Handshake },
          { label: 'Pricing', hash: '#/pricing', icon: Tag },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = window.location.hash === item.hash;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                setMobileOpen(false);
                window.location.hash = item.hash;
              }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
                background: 'transparent',
                border: 'none',
                padding: '4px 2px',
                color: isActive ? '#0066FF' : '#475569',
                cursor: 'pointer',
              }}
            >
              <Icon size={18} strokeWidth={2} />
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '10.5px',
                  fontWeight: isActive ? 600 : 500,
                  lineHeight: 1.1,
                  whiteSpace: 'nowrap',
                }}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </header>
    </>
  );
}
