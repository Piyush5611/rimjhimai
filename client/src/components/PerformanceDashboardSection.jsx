import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart2,
  Bell,
  ChevronDown,
  Filter,
  Home,
  Megaphone,
  MessageCircle,
  Settings,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import { RimjhimLogo } from './BrandLogos';

const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'leads', label: 'Leads', icon: Users },
  { id: 'campaigns', label: 'Campaigns', icon: Megaphone },
  { id: 'whatsapp', label: 'WhatsApp AI', icon: MessageCircle },
  { id: 'funnel', label: 'Sales Funnel', icon: Filter },
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  { id: 'automation', label: 'Automation', icon: Zap },
  { id: 'settings', label: 'Settings', icon: Settings },
];

function DonutChart({ total, metaPct, googlePct, whatsappPct, othersPct }) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;

  const segments = [
    { label: 'Meta Ads', pct: metaPct, color: '#0047FF' },
    { label: 'Google Ads', pct: googlePct, color: '#00A8FF' },
    { label: 'WhatsApp', pct: whatsappPct, color: '#00D4FF' },
    { label: 'Others', pct: othersPct, color: '#CBD5E1' },
  ];

  let offsetAccumulator = 0;

  return (
    <div style={{ position: 'relative', width: '104px', height: '104px', flexShrink: 0 }}>
      <svg width="104" height="104" viewBox="0 0 104 104" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="52" cy="52" r={radius} fill="none" stroke="#F1F5F9" strokeWidth="14" />
        {segments.map((seg) => {
          const dashLen = (seg.pct / 100) * circumference;
          const dashOffset = -offsetAccumulator;
          offsetAccumulator += dashLen;
          return (
            <circle
              key={seg.label}
              cx="52"
              cy="52"
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth="14"
              strokeDasharray={`${dashLen} ${circumference - dashLen}`}
              strokeDashoffset={dashOffset}
            />
          );
        })}
      </svg>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '18px',
            fontWeight: 700,
            color: '#0F172A',
            lineHeight: 1.05,
          }}
        >
          {total.toLocaleString()}
        </div>
        <div
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '9px',
            color: '#64748B',
            marginTop: '2px',
          }}
        >
          Total Leads
        </div>
      </div>
    </div>
  );
}

export default function PerformanceDashboardSection({
  metrics,
  ranges = [],
  onSelectRange,
  onViewDemoDashboard,
}) {
  const [activeSidebar, setActiveSidebar] = useState('dashboard');
  const [rangeMenuOpen, setRangeMenuOpen] = useState(false);

  if (!metrics) return null;

  const funnelBars = [
    {
      label: 'Leads',
      value: metrics.leads_generated,
      width: '100%',
      bg: 'linear-gradient(90deg, #CFE4FF 0%, #EBF4FF 100%)',
    },
    {
      label: 'Qualified',
      value: metrics.qualified_count,
      width: '82%',
      bg: 'linear-gradient(90deg, #BCEBFF 0%, #E2F6FF 100%)',
    },
    {
      label: 'Site Visit',
      value: metrics.site_visits,
      width: '66%',
      bg: 'linear-gradient(90deg, #CBEFD7 0%, #E7F9ED 100%)',
    },
    {
      label: 'Booking',
      value: metrics.bookings,
      width: '50%',
      bg: 'linear-gradient(90deg, #B8F2FF 0%, #E4FAFF 100%)',
    },
  ];

  const sourceLegend = [
    { label: 'Meta Ads', pct: metrics.meta_pct, color: '#0047FF' },
    { label: 'Google Ads', pct: metrics.google_pct, color: '#00A8FF' },
    { label: 'WhatsApp', pct: metrics.whatsapp_pct, color: '#00D4FF' },
    { label: 'Others', pct: metrics.others_pct, color: '#CBD5E1' },
  ];

  return (
    <section
      id="dashboard"
      aria-label="Track Performance in Real-Time"
      className="section-pad"
      style={{
        width: '100%',
        backgroundColor: '#FFFFFF',
        padding: '64px 24px 80px',
      }}
    >
      <div
        className="perf-outer-card"
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          borderRadius: '24px',
          border: '1px solid #DFECFA',
          background:
            'linear-gradient(120deg, #EDF6FF 0%, #F7FBFF 36%, #FFFFFF 100%)',
          boxShadow: '0 20px 55px rgba(0, 71, 255, 0.05)',
          padding: '32px',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 0.72fr) minmax(0, 1.38fr)',
          alignItems: 'center',
          gap: '28px',
        }}
      >
        {/* Left Copy & CTA */}
        <div style={{ padding: '12px 6px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: '#E0F0FF',
              border: '1px solid #BAE0FF',
              borderRadius: '999px',
              padding: '5px 13px',
              marginBottom: '18px',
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
              With Rimjhim.ai
            </span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(34px, 3.6vw, 44px)',
              fontWeight: 400,
              lineHeight: 1.09,
              letterSpacing: '-0.025em',
              color: '#111315',
              margin: '0 0 16px',
            }}
          >
            Track Performance
            <br />
            in Real-Time
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '14.5px',
              lineHeight: 1.6,
              color: '#525866',
              margin: '0 0 26px',
              maxWidth: '340px',
            }}
          >
            Get complete visibility into your marketing and sales performance with
            easy-to-understand dashboards and reports.
          </p>

          <button
            type="button"
            onClick={onViewDemoDashboard}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'linear-gradient(90deg, #0047FF 0%, #00B4FF 100%)',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '10px',
              padding: '13px 22px',
              fontFamily: 'var(--font-mono)',
              fontSize: '11.5px',
              fontWeight: 500,
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              boxShadow: '0 10px 24px rgba(0, 119, 255, 0.28)',
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.boxShadow = '0 14px 28px rgba(0, 168, 255, 0.36)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 10px 24px rgba(0, 119, 255, 0.28)';
            }}
          >
            <span>View Demo Dashboard</span>
            <ArrowRight size={15} strokeWidth={2.3} />
          </button>
        </div>

        {/* Right Embedded Live Dashboard Card */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '18px',
            border: '1px solid #EAECEF',
            boxShadow: '0 16px 42px rgba(15, 23, 42, 0.06)',
            overflow: 'hidden',
          }}
        >
          {/* Dashboard Top Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 18px',
              borderBottom: '1px solid #F1F5F9',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <RimjhimLogo size={22} />
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13.5px',
                  fontWeight: 700,
                  color: '#071430',
                }}
              >
                Rimjhim.ai
              </span>
            </div>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
              <Bell size={15} color="#64748B" />
              <span
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '999px',
                  backgroundColor: '#E0E7FF',
                  color: '#3730A3',
                  fontSize: '10px',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                RG
              </span>
            </div>
          </div>

          {/* Dashboard Body: Sidebar + Content */}
          <div
            className="perf-dash-body"
            style={{
              display: 'grid',
              gridTemplateColumns: '126px minmax(0, 1fr)',
            }}
          >
            {/* Left Sidebar */}
            <aside
              aria-label="Dashboard navigation"
              className="perf-sidebar"
              style={{
                borderRight: '1px solid #F1F5F9',
                padding: '12px 8px',
                display: 'flex',
                flexDirection: 'column',
                gap: '3px',
              }}
            >
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeSidebar === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSidebar(item.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      width: '100%',
                      padding: '7px 9px',
                      borderRadius: '7px',
                      border: 'none',
                      backgroundColor: isActive ? '#EBF4FF' : 'transparent',
                      color: isActive ? '#0057FF' : '#475569',
                      fontSize: '11px',
                      fontWeight: isActive ? 600 : 500,
                      textAlign: 'left',
                    }}
                  >
                    <Icon size={13} strokeWidth={2} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </aside>

            {/* Right Main Panel */}
            <div style={{ padding: '14px 16px 16px', backgroundColor: '#FCFCFE' }}>
              {/* Greeting + Range Selector */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '12px',
                  marginBottom: '12px',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '13.5px',
                      fontWeight: 700,
                      color: '#0F172A',
                      lineHeight: 1.25,
                    }}
                  >
                    Good Morning,
                    <br />
                    RealBuild Group 👋
                  </div>
                  <div style={{ fontSize: '10px', color: '#64748B', marginTop: '3px' }}>
                    Here&apos;s how your marketing is performing today.
                  </div>
                </div>

                {/* Date Range Dropdown */}
                <div style={{ position: 'relative' }}>
                  <button
                    type="button"
                    onClick={() => setRangeMenuOpen((prev) => !prev)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      borderRadius: '7px',
                      padding: '5px 10px',
                      fontSize: '11px',
                      fontWeight: 500,
                      color: '#334155',
                    }}
                  >
                    <span>{metrics.range_label}</span>
                    <ChevronDown size={12} />
                  </button>

                  {rangeMenuOpen && ranges.length > 0 && (
                    <div
                      style={{
                        position: 'absolute',
                        right: 0,
                        top: 'calc(100% + 4px)',
                        backgroundColor: '#FFFFFF',
                        border: '1px solid #E2E8F0',
                        borderRadius: '7px',
                        boxShadow: '0 8px 20px rgba(15, 23, 42, 0.1)',
                        padding: '4px',
                        minWidth: '120px',
                        zIndex: 10,
                      }}
                    >
                      {ranges.map((r) => (
                        <button
                          key={r.range_key}
                          type="button"
                          onClick={() => {
                            setRangeMenuOpen(false);
                            onSelectRange?.(r.range_key);
                          }}
                          style={{
                            width: '100%',
                            textAlign: 'left',
                            backgroundColor:
                              r.range_key === metrics.range_key ? '#EBF4FF' : 'transparent',
                            color: r.range_key === metrics.range_key ? '#0057FF' : '#334155',
                            border: 'none',
                            borderRadius: '5px',
                            padding: '6px 8px',
                            fontSize: '11px',
                            fontWeight: 500,
                          }}
                        >
                          {r.range_label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Contextual Banner when switching sidebar tabs */}
              {activeSidebar !== 'dashboard' && (
                <div
                  style={{
                    backgroundColor: '#EBF5FF',
                    border: '1px solid #BAE0FF',
                    borderRadius: '8px',
                    padding: '8px 12px',
                    marginBottom: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '11px',
                    color: '#071430',
                  }}
                >
                  <span>
                    <strong style={{ textTransform: 'capitalize' }}>{activeSidebar}</strong> view
                    — showing live {metrics.range_label.toLowerCase()} telemetry
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveSidebar('dashboard')}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: '#0057FF',
                      fontWeight: 600,
                      fontSize: '10.5px',
                    }}
                  >
                    Reset to Overview
                  </button>
                </div>
              )}

              {/* 4 KPI Stat Cards */}
              <div
                className="perf-kpi-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                  gap: '8px',
                  marginBottom: '12px',
                }}
              >
                {[
                  {
                    label: 'Leads Generated',
                    value: metrics.leads_generated.toLocaleString(),
                    delta: `↑ ${metrics.leads_delta.replace('+', '')}`,
                    bg: '#DCFCE7',
                    color: '#16A34A',
                  },
                  {
                    label: 'Site Visits',
                    value: metrics.site_visits.toLocaleString(),
                    delta: `↑ ${metrics.visits_delta.replace('+', '')}`,
                    bg: '#DCFCE7',
                    color: '#16A34A',
                  },
                  {
                    label: 'Bookings',
                    value: metrics.bookings.toLocaleString(),
                    delta: `↑ ${metrics.bookings_delta.replace('+', '')}`,
                    bg: '#E0F2FE',
                    color: '#0284C7',
                  },
                  {
                    label: 'Ad Spend',
                    value: metrics.ad_spend,
                    delta: `↓ ${metrics.spend_delta}`,
                    bg: '#FEE2E2',
                    color: '#DC2626',
                  },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #EEF1F6',
                      borderRadius: '10px',
                      padding: '9px 10px',
                    }}
                  >
                    <div style={{ fontSize: '9.5px', color: '#64748B', marginBottom: '4px' }}>
                      {kpi.label}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '4px',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '15px',
                          fontWeight: 700,
                          color: '#0F172A',
                          letterSpacing: '-0.02em',
                        }}
                      >
                        {kpi.value}
                      </span>
                      <span
                        style={{
                          backgroundColor: kpi.bg,
                          color: kpi.color,
                          borderRadius: '999px',
                          padding: '2px 5px',
                          fontSize: '8.5px',
                          fontWeight: 700,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {kpi.delta}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom 2 Charts Row: Sales Funnel + Lead Sources */}
              <div
                className="perf-charts-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1.08fr',
                  gap: '10px',
                }}
              >
                {/* Sales Funnel Tapered Bars */}
                <div
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #EEF1F6',
                    borderRadius: '10px',
                    padding: '12px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '11.5px',
                      fontWeight: 700,
                      color: '#0F172A',
                      marginBottom: '10px',
                    }}
                  >
                    Sales Funnel
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '7px',
                    }}
                  >
                    {funnelBars.map((bar) => (
                      <div
                        key={bar.label}
                        style={{
                          width: bar.width,
                          background: bar.bg,
                          borderRadius: '6px',
                          padding: '5px 10px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontSize: '10.5px',
                          fontWeight: 600,
                          color: '#1E293B',
                        }}
                      >
                        <span>{bar.label}</span>
                        <span>{bar.value.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lead Sources Donut Chart */}
                <div
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #EEF1F6',
                    borderRadius: '10px',
                    padding: '12px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '11.5px',
                      fontWeight: 700,
                      color: '#0F172A',
                      marginBottom: '10px',
                    }}
                  >
                    Lead Sources
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                    }}
                  >
                    <DonutChart
                      total={metrics.leads_generated}
                      metaPct={metrics.meta_pct}
                      googlePct={metrics.google_pct}
                      whatsappPct={metrics.whatsapp_pct}
                      othersPct={metrics.others_pct}
                    />

                    <div style={{ flex: 1, display: 'grid', gap: '7px' }}>
                      {sourceLegend.map((item) => (
                        <div
                          key={item.label}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            fontSize: '10.5px',
                            color: '#334155',
                          }}
                        >
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                            <span
                              style={{
                                width: '7px',
                                height: '7px',
                                borderRadius: '999px',
                                backgroundColor: item.color,
                              }}
                            />
                            <span>{item.label}</span>
                          </span>
                          <span style={{ fontWeight: 700, color: '#0F172A' }}>{item.pct}%</span>
                        </div>
                      ))}
                    </div>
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
