import React from 'react';
import {
  ArrowUpRight,
  Calendar,
  CheckSquare,
  FileText,
  Home,
  LayoutGrid,
  MessageSquare,
  Receipt,
  Search,
  Send,
  Settings,
} from 'lucide-react';
import { ConnectorLogo } from './BrandLogos';

const FEATURE_CHIPS = [
  {
    label: 'Google Ads',
    renderIcon: () => (
      <span style={{ display: 'inline-flex', transform: 'scale(0.62)', width: '15px', height: '15px', alignItems: 'center', justifyContent: 'center' }}>
        <ConnectorLogo slug="google-ads" />
      </span>
    ),
  },
  {
    label: 'Meta Ads',
    renderIcon: () => (
      <span style={{ display: 'inline-flex', transform: 'scale(0.62)', width: '15px', height: '15px', alignItems: 'center', justifyContent: 'center' }}>
        <ConnectorLogo slug="meta-ads" />
      </span>
    ),
  },
  {
    label: 'Zoho CRM',
    renderIcon: () => (
      <img
        src="https://cdn.simpleicons.org/zoho/E42527"
        alt="Zoho CRM"
        width={15}
        height={15}
        style={{ display: 'block', objectFit: 'contain' }}
      />
    ),
  },
  {
    label: 'Google Sheet',
    renderIcon: () => (
      <img
        src="https://www.gstatic.com/images/branding/product/1x/sheets_2020q4_48dp.png"
        alt="Google Sheet"
        width={15}
        height={15}
        style={{ display: 'block', objectFit: 'contain' }}
      />
    ),
  },
  {
    label: 'Slack',
    renderIcon: () => (
      <img
        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/slack/slack-original.svg"
        alt="Slack"
        width={15}
        height={15}
        style={{ display: 'block', objectFit: 'contain' }}
      />
    ),
  },
  {
    label: 'WhatsApp',
    renderIcon: () => (
      <img
        src="https://cdn.simpleicons.org/whatsapp/25D366"
        alt="WhatsApp"
        width={15}
        height={15}
        style={{ display: 'block', objectFit: 'contain' }}
      />
    ),
  },
];

const PROJECT_ROWS = [
  {
    name: 'BizFlow',
    sub: 'Business automation platform',
    status: 'Done',
    statusBg: '#DCFCE7',
    statusColor: '#15803D',
    date: 'Jan 24, 2025',
    iconBg: '#DCFCE7',
    iconColor: '#16A34A',
    glyph: '⚡',
  },
  {
    name: 'ProfitPilot',
    sub: 'AI-powered trading assistant',
    status: 'Paused',
    statusBg: '#FEF3C7',
    statusColor: '#B45309',
    date: 'Feb 10, 2025',
    iconBg: '#F3E8FF',
    iconColor: '#7C3AED',
    glyph: '🚀',
  },
  {
    name: 'ClientBridge',
    sub: 'Client management system',
    status: 'In progress',
    statusBg: '#DBEAFE',
    statusColor: '#1D4ED8',
    date: 'Mar 05, 2025',
    iconBg: '#E0F2FE',
    iconColor: '#0284C7',
    glyph: '🔗',
  },
  {
    name: 'TaskHive',
    sub: 'Smart task management',
    status: 'Done',
    statusBg: '#DCFCE7',
    statusColor: '#15803D',
    date: 'Jan 28, 2025',
    iconBg: '#FFEDD5',
    iconColor: '#EA580C',
    glyph: '✓',
  },
];

function ProjectsMockup() {
  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #C7E0FF 0%, #E8F2FF 55%, #D5E8FF 100%)',
        borderRadius: '16px',
        padding: '22px 0 0 22px',
        overflow: 'hidden',
        position: 'relative',
        minHeight: '290px',
        minHeight: '340px',
      }}
    >
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderTopLeftRadius: '14px',
          border: '1px solid #DCE7F5',
          borderRight: 'none',
          borderBottom: 'none',
          boxShadow: '0 14px 34px rgba(15, 23, 42, 0.08)',
          display: 'grid',
          gridTemplateColumns: '40px minmax(0, 1fr)',
          minHeight: '268px',
          minHeight: '316px',
        }}
      >
        {/* Slim Icon Sidebar */}
        <div
          style={{
            borderRight: '1px solid #F1F5F9',
            padding: '12px 0',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '14px',
            color: '#64748B',
          }}
        >
          <span
            style={{
              width: '22px',
              height: '22px',
              borderRadius: '6px',
              backgroundColor: '#C4F135',
              color: '#111315',
              fontSize: '12px',
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            !
          </span>
          <Home size={13} />
          <LayoutGrid size={13} />
          <FileText size={13} />
          <Send size={13} />
          <Calendar size={13} color="#0057FF" />
          <Settings size={13} />
        </div>

        {/* Projects Main */}
        <div style={{ padding: '14px 16px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              marginBottom: '10px',
            }}
          >
            <div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A' }}>Projects</div>
              <div style={{ fontSize: '9.5px', color: '#64748B' }}>
                Manage and track all your projects in one place.
              </div>
            </div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                border: '1px solid #E2E8F0',
                borderRadius: '999px',
                padding: '4px 9px',
                fontSize: '9.5px',
                color: '#94A3B8',
              }}
            >
              <Search size={10} />
              <span>Search projects</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
            <span
              style={{
                background: 'linear-gradient(90deg, #0047FF 0%, #0088FF 100%)',
                color: '#FFFFFF',
                borderRadius: '999px',
                padding: '3px 10px',
                fontSize: '9.5px',
                fontWeight: 600,
              }}
            >
              All projects 12
            </span>
            <span
              style={{
                backgroundColor: '#F8FAFC',
                border: '1px solid #E2E8F0',
                color: '#475569',
                borderRadius: '999px',
                padding: '3px 10px',
                fontSize: '9.5px',
                fontWeight: 600,
              }}
            >
              Archived 4
            </span>
          </div>

          <div style={{ display: 'grid', gap: '8px' }}>
            {PROJECT_ROWS.map((row) => (
              <div
                key={row.name}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.3fr 0.7fr 0.8fr',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 0',
                  borderTop: '1px solid #F1F5F9',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '7px', minWidth: 0 }}>
                  <span
                    style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '6px',
                      backgroundColor: row.iconBg,
                      color: row.iconColor,
                      fontSize: '11px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {row.glyph}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '10.5px', fontWeight: 700, color: '#0F172A' }}>
                      {row.name}
                    </div>
                    <div
                      style={{
                        fontSize: '8.5px',
                        color: '#64748B',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {row.sub}
                    </div>
                  </div>
                </div>

                <div>
                  <span
                    style={{
                      backgroundColor: row.statusBg,
                      color: row.statusColor,
                      borderRadius: '999px',
                      padding: '2px 7px',
                      fontSize: '9px',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    • {row.status}
                  </span>
                </div>

                <div style={{ fontSize: '9.5px', color: '#475569', whiteSpace: 'nowrap' }}>
                  {row.date}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FinanceMockup() {
  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #D0F5CC 0%, #EAFCE8 55%, #D5F5E3 100%)',
        borderRadius: '16px',
        padding: '22px 0 0 22px',
        overflow: 'hidden',
        position: 'relative',
        minHeight: '290px',
        minHeight: '340px',
      }}
    >
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderTopLeftRadius: '14px',
          border: '1px solid #D5EEDB',
          borderRight: 'none',
          borderBottom: 'none',
          boxShadow: '0 14px 34px rgba(15, 23, 42, 0.08)',
          display: 'grid',
          gridTemplateColumns: '40px minmax(0, 1fr)',
          minHeight: '268px',
          minHeight: '316px',
        }}
      >
        {/* Slim Icon Sidebar */}
        <div
          style={{
            borderRight: '1px solid #F1F5F9',
            padding: '12px 0',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '14px',
            color: '#64748B',
          }}
        >
          <span
            style={{
              width: '22px',
              height: '22px',
              borderRadius: '6px',
              backgroundColor: '#C4F135',
              color: '#111315',
              fontSize: '12px',
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            !
          </span>
          <Home size={13} color="#16A34A" />
          <LayoutGrid size={13} />
          <FileText size={13} />
          <Send size={13} />
          <Calendar size={13} />
          <Settings size={13} />
        </div>

        {/* Finance Dashboard Main */}
        <div style={{ padding: '14px 16px' }}>
          <div style={{ marginBottom: '10px' }}>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A' }}>Dashboard</div>
            <div style={{ fontSize: '9.5px', color: '#64748B' }}>
              Here&apos;s what&apos;s happening with your business today.
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '8px',
              marginBottom: '12px',
            }}
          >
            {[
              { label: 'Sales', val: '1,345', delta: '↑ 12.5%', color: '#16A34A' },
              { label: 'Leads', val: '892', delta: '↑ 8.3%', color: '#0057FF' },
              { label: 'Orders', val: '418', delta: '↑ 6.1%', color: '#D97706' },
            ].map((k) => (
              <div
                key={k.label}
                style={{
                  border: '1px solid #F1F5F9',
                  borderRadius: '9px',
                  padding: '8px',
                  backgroundColor: '#FAFBFD',
                }}
              >
                <div style={{ fontSize: '9px', color: '#64748B' }}>{k.label}</div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    marginTop: '3px',
                  }}
                >
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A' }}>
                    {k.val}
                  </span>
                  <span style={{ fontSize: '8.5px', fontWeight: 700, color: k.color }}>
                    {k.delta}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Wave Chart & Sources */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.35fr 0.85fr',
              gap: '10px',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                border: '1px solid #F1F5F9',
                borderRadius: '10px',
                padding: '10px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '6px',
                }}
              >
                <span style={{ fontSize: '10px', fontWeight: 700, color: '#0F172A' }}>Orders</span>
                <span
                  style={{
                    fontSize: '9px',
                    fontWeight: 700,
                    backgroundColor: '#071430',
                    color: '#FFFFFF',
                    borderRadius: '6px',
                    padding: '2px 7px',
                  }}
                >
                  $48,200
                </span>
              </div>
              <svg viewBox="0 0 180 64" style={{ width: '100%', height: '62px', display: 'block' }}>
                <path
                  d="M0 48 Q 30 16, 60 34 T 120 22 T 180 30 L 180 64 L 0 64 Z"
                  fill="#DCFCE7"
                  opacity="0.7"
                />
                <path
                  d="M0 48 Q 30 16, 60 34 T 120 22 T 180 30"
                  fill="none"
                  stroke="#22C55E"
                  strokeWidth="2"
                />
                <path
                  d="M0 54 Q 35 38, 70 46 T 135 28 T 180 42"
                  fill="none"
                  stroke="#0077FF"
                  strokeWidth="1.6"
                  opacity="0.8"
                />
              </svg>
            </div>

            <div
              style={{
                border: '1px solid #F1F5F9',
                borderRadius: '10px',
                padding: '10px',
                display: 'grid',
                gap: '6px',
              }}
            >
              <div style={{ fontSize: '10px', fontWeight: 700, color: '#0F172A' }}>
                Top Sources
              </div>
              {[
                { name: 'Organic Search', dot: '#22C55E' },
                { name: 'Direct', dot: '#0077FF' },
                { name: 'Social Media', dot: '#00D4FF' },
                { name: 'Referrals', dot: '#F59E0B' },
              ].map((s) => (
                <div
                  key={s.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '9px',
                    color: '#475569',
                  }}
                >
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '999px',
                      backgroundColor: s.dot,
                      flexShrink: 0,
                    }}
                  />
                  <span>{s.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureCopyBlock({ title, onExplore }) {
  return (
    <div style={{ padding: '6px 4px' }}>
      <h2
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(32px, 3.6vw, 42px)',
          fontWeight: 400,
          lineHeight: 1.1,
          letterSpacing: '-0.025em',
          color: '#111315',
          margin: '0 0 14px',
        }}
      >
        {title}
      </h2>

      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '14.5px',
          lineHeight: 1.62,
          color: '#475569',
          margin: '0 0 20px',
        }}
      >
        Bring your marketing tools and business apps together with Rimjhim AI. Connect Google Ads, Meta Ads, WhatsApp, CRMs and more to manage campaigns, organize leads and keep customer conversations flowing — all in one place.
      </p>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          marginBottom: '26px',
        }}
      >
        {[FEATURE_CHIPS.slice(0, 3), FEATURE_CHIPS.slice(3)].map((row, rowIdx) => (
          <div key={rowIdx} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {row.map((chip) => (
              <span
                key={chip.label}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '999px',
                  padding: '6px 13px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '12px',
                  fontWeight: 500,
                  color: '#1E293B',
                  boxShadow: '0 2px 6px rgba(15, 23, 42, 0.03)',
                }}
              >
                {chip.renderIcon()}
                <span>{chip.label}</span>
              </span>
            ))}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onExplore}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: 'transparent',
          color: '#111315',
          border: '1px solid #1E293B',
          borderRadius: '999px',
          padding: '10px 20px',
          fontFamily: 'var(--font-mono)',
          fontSize: '11.5px',
          fontWeight: 500,
          letterSpacing: '0.05em',
          transition: 'background-color 0.15s ease, color 0.15s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#071430';
          e.currentTarget.style.color = '#FFFFFF';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.color = '#111315';
        }}
      >
        <span>Explore More</span>
        <ArrowUpRight size={15} strokeWidth={2} />
      </button>
    </div>
  );
}

export default function ManagementShowcaseSection({ onExplore }) {
  return (
    <section
      id="management-suite"
      aria-label="Connect Your Tools. Work Smarter."
      className="section-pad"
      style={{
        width: '100%',
        backgroundColor: '#FFFFFF',
        padding: '64px 24px 76px',
      }}
    >
      <div
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          display: 'grid',
          gap: '28px',
        }}
      >
        {/* Card 1: AI Project Management */}
        <article
          className="mgmt-card-grid"
          style={{
            backgroundColor: '#F3F4F7',
            border: '1px solid #EAECEF',
            borderRadius: '22px',
            padding: '32px',
            padding: '44px 36px',
            minHeight: '410px',
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.02fr) minmax(0, 0.98fr)',
            alignItems: 'center',
            gap: '38px',
          }}
        >
          <ProjectsMockup />
          <FeatureCopyBlock title="Connect Your Tools. Work Smarter." onExplore={onExplore} />
        </article>
      </div>
    </section>
  );
}
