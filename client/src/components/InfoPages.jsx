import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Building2,
  Handshake,
  Layers,
  Mail,
  MapPin,
  MessageSquare,
  Sparkles,
  Tag,
} from 'lucide-react';

const SOLUTIONS_LIST = [
  {
    tag: 'ADS AUTOMATION',
    title: 'Performance Ads Hub',
    desc: 'Create, launch, and optimize Meta & Google Ads directly through WhatsApp conversations without complex ad managers.',
    points: ['AI Ad Copy & Creative Generation', 'Smart Budget & Bid Optimization', 'Live CPL & ROAS Tracking'],
  },
  {
    tag: 'CONVERSATIONAL AI',
    title: 'WhatsApp AI Hub',
    desc: 'Control your entire marketing workflow and engage every customer enquiry 24/7 with instant, human-like WhatsApp AI.',
    points: ['24/7 Instant Lead Qualification', 'Automated Brochure & Pricing Sharing', 'Site Visit & Demo Scheduling'],
  },
  {
    tag: 'CRM & PIPELINE',
    title: 'Lead Management Hub',
    desc: 'Capture, deduplicate, score, and route every inbound lead from Meta, Google, and your website into one unified pipeline.',
    points: ['Centralized Lead Tracking', 'Intent-Based Lead Scoring', 'Instant Sales Team Alerts'],
  },
  {
    tag: 'WORKFLOWS',
    title: 'Marketing Automation Hub',
    desc: 'Eliminate manual follow-ups with automated multi-step WhatsApp and email sequences triggered by lead actions.',
    points: ['Automated Drip Follow-ups', 'Zero Lead Leakage', 'CRM & Google Sheet Sync'],
  },
  {
    tag: 'INTELLIGENCE',
    title: 'Analytics & Reporting Hub',
    desc: 'Get real-time campaign performance, funnel drop-off insights, and automated daily/weekly reports right on WhatsApp.',
    points: ['Cross-Channel Attribution', 'Real-Time Funnel Visibility', 'Automated Executive Summaries'],
  },
  {
    tag: 'ECOSYSTEM',
    title: 'Integration Hub',
    desc: 'Connect Google Ads, Meta Ads, Zoho CRM, Google Sheets, Slack, and WhatsApp in minutes with zero engineering effort.',
    points: ['One-Click OAuth Connections', 'Bi-Directional Lead Sync', '99.9% Uptime Reliability'],
  },
];

const INDUSTRIES_LIST = [
  {
    title: 'All Industries',
    desc: 'Explore industry-wise AI marketing, WhatsApp lead qualification, and automated campaign workflows.',
    metric: 'Industry-wise Use Cases',
  },
  {
    title: 'Education',
    desc: 'Automate student enquiry handling, share course brochures, and book counseling calls 24/7 via WhatsApp AI.',
    metric: 'Edtech, Coaches, Institutes',
  },
  {
    title: 'E-commerce',
    desc: 'Launch high-converting product ads, recover abandoned carts on WhatsApp, and track ROAS across every campaign.',
    metric: 'Brands & D2C',
  },
  {
    title: 'Finance & Insurance',
    desc: 'Qualify loan, insurance, and investment leads automatically while keeping every customer interaction compliant.',
    metric: 'Fintech, Banking & more',
  },
  {
    title: 'Healthcare',
    desc: 'Run local awareness ads, answer patient FAQs automatically, and confirm clinic appointments in seconds.',
    metric: 'Appointment Booking, Hospitals',
  },
  {
    title: 'Automobile',
    desc: 'Capture showroom enquiries from Meta & Google Ads, share model specs, and book test drives instantly.',
    metric: 'Book Test Drive, Sell Faster',
  },
  {
    title: 'Real Estate',
    desc: 'Capture property enquiries, qualify buyer budgets on WhatsApp, share floor plans, and book site visits 3X faster.',
    metric: 'Developers, Brokers, Coworking',
  },
  {
    title: 'IT Services & Internet',
    desc: 'Generate qualified B2B leads, showcase your software or agency services, and route demos straight to sales.',
    metric: 'Showcase your services',
  },
  {
    title: 'Events & Webinar',
    desc: 'Promote upcoming webinars and live events with AI ads and send automated WhatsApp reminders to boost attendance.',
    metric: 'Boost Attendance',
  },
];

const PARTNER_TIERS = [
  {
    title: 'Agency Partner',
    desc: 'For digital marketing agencies managing ads and lead generation for multiple business clients.',
    perks: ['Dedicated multi-client workspace', 'Up to 25% recurring revenue share', 'Priority onboarding & WhatsApp support'],
  },
  {
    title: 'Technology & CRM Partner',
    desc: 'For CRM, ERP, and SaaS providers looking to embed AI ad & WhatsApp automation for their users.',
    perks: ['Co-branded integration & API access', 'Joint go-to-market campaigns', 'Dedicated solutions engineer'],
  },
  {
    title: 'Referral Partner',
    desc: 'For consultants, freelancers, and business advisors who recommend Rimjhim AI to their network.',
    perks: ['20% commission on every referral', 'Custom partner tracking link', 'Monthly automated payouts'],
  },
];

const PRICING_PLANS = [
  {
    name: 'Free',
    monthly: 0,
    desc: 'Try Rimjhim AI with essential tools to launch your first campaign and capture leads.',
    features: [
      '1 Ad Account Connection',
      'Basic WhatsApp AI Assistant',
      'Up to 100 Leads / month',
      'Google Sheet Lead Sync',
      'Email Support',
    ],
    popular: false,
  },
  {
    name: 'Starter',
    monthly: 2999,
    desc: 'For solo founders and small businesses starting with AI-powered ads & WhatsApp leads.',
    features: [
      'Meta & Google Ads Management',
      'WhatsApp AI Lead Assistant',
      'Up to 1,000 Leads / month',
      'Google Sheet & Gmail Sync',
      '1-Month Free Trial Included',
    ],
    popular: false,
  },
  {
    name: 'Growth',
    monthly: 6999,
    desc: 'For growing teams scaling campaigns, automated follow-ups, and CRM workflows.',
    features: [
      'Everything in Starter',
      'Unlimited Campaigns & AI Creatives',
      'Up to 10,000 Leads / month',
      'Zoho CRM, Slack & Webhook Sync',
      'Automated Daily WhatsApp Reports',
    ],
    popular: true,
  },
  {
    name: 'Scale',
    monthly: 14999,
    desc: 'For high-volume brands & agencies running multi-channel campaigns at scale.',
    features: [
      'Everything in Growth',
      'Up to 50,000 Leads / month',
      'Multi-Workspace & Team Roles',
      'AI Optimization & ROI Attribution',
      'Priority WhatsApp & Call Support',
    ],
    popular: false,
  },
  {
    name: 'Enterprise',
    monthly: null,
    desc: 'For large developers, agencies, and multi-branch teams needing custom SLAs.',
    features: [
      'Unlimited Leads & Team Seats',
      'Dedicated Account Manager',
      'Custom CRM & API Integrations',
      'Custom Onboarding & Training',
      '24/7 Priority SLA Support',
    ],
    popular: false,
  },
];

export default function InfoPages({ page, onBack, onBookDemo }) {
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [contactSent, setContactSent] = useState(false);
  const [billingCycle, setBillingCycle] = useState('yearly');

  const billingDiscount = billingCycle === 'yearly' ? 0.75 : billingCycle === 'quarterly' ? 0.85 : 1;

  const meta = {
    solutions: {
      eyebrow: 'SOLUTIONS',
      icon: Layers,
      title: 'AI Marketing Solutions Built for Scale',
      subtitle:
        'From launching Meta & Google Ads to qualifying leads on WhatsApp and tracking ROI — explore how Rimjhim AI powers your entire growth stack.',
    },
    industries: {
      eyebrow: 'INDUSTRIES',
      icon: Building2,
      title: 'Tailored for High-Growth Businesses',
      subtitle:
        'See how businesses across real estate, e-commerce, agencies, and local services use Rimjhim AI to convert more leads.',
    },
    partner: {
      eyebrow: 'BECOME A PARTNER',
      icon: Handshake,
      title: 'Grow Together with Rimjhim AI',
      subtitle:
        'Join our partner ecosystem to help businesses automate their marketing while earning recurring revenue.',
    },
    pricing: {
      eyebrow: 'PRICING',
      icon: Tag,
      title: 'Simple, Transparent Pricing',
      subtitle:
        'Start with a 1-month free trial. Upgrade anytime as your campaigns and lead volume grow.',
    },
    contact: {
      eyebrow: 'CONTACT US',
      icon: Mail,
      title: 'Get in Touch with Our Team',
      subtitle:
        'Have questions about Rimjhim AI, custom integrations, or enterprise plans? We are here to help.',
    },
  }[page];

  if (!meta) return null;
  const Icon = meta.icon;

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '80vh' }}>
      {/* Hero Header */}
      <section
        style={{
          padding: '124px 24px 52px',
          background: 'linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)',
          borderBottom: '1px solid #E2E8F0',
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
          <button
            type="button"
            onClick={onBack}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '8px',
              padding: '8px 14px',
              fontFamily: 'var(--font-mono)',
              fontSize: '11.5px',
              fontWeight: 500,
              color: '#071430',
              cursor: 'pointer',
              marginBottom: '24px',
            }}
          >
            <ArrowLeft size={14} />
            <span>BACK TO HOME</span>
          </button>

          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                backgroundColor: '#EFF6FF',
                border: '1px solid #BFDBFE',
                borderRadius: '999px',
                padding: '5px 12px',
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                color: '#0066FF',
                marginBottom: '14px',
              }}
            >
              <Icon size={13} />
              <span>{meta.eyebrow}</span>
            </div>
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(34px, 4.5vw, 52px)',
              fontWeight: 400,
              lineHeight: 1.1,
              letterSpacing: '-0.025em',
              color: '#071430',
              margin: '0 0 14px',
            }}
          >
            {meta.title}
          </h1>

          <p
            style={{
              fontSize: '16px',
              lineHeight: 1.6,
              color: '#475569',
              maxWidth: '680px',
              margin: 0,
            }}
          >
            {meta.subtitle}
          </p>
        </div>
      </section>

      {/* Page Body */}
      <section style={{ padding: '56px 24px 92px' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
          {page === 'solutions' && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '24px',
              }}
            >
              {SOLUTIONS_LIST.map((item) => (
                <article
                  key={item.title}
                  style={{
                    border: '1px solid #E2E8F0',
                    borderRadius: '16px',
                    padding: '28px',
                    backgroundColor: '#FFFFFF',
                    boxShadow: '0 4px 18px rgba(15, 23, 42, 0.03)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '18px',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10.5px',
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                        color: '#0066FF',
                        marginBottom: '8px',
                      }}
                    >
                      {item.tag}
                    </div>
                    <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#071430', margin: '0 0 10px' }}>
                      {item.title}
                    </h2>
                    <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#475569', margin: '0 0 16px' }}>
                      {item.desc}
                    </p>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '8px' }}>
                      {item.points.map((pt) => (
                        <li
                          key={pt}
                          style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', color: '#1E293B' }}
                        >
                          <CheckCircle2 size={15} color="#0066FF" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookDemo('book_a_demo')}
                    style={{
                      alignSelf: 'flex-start',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      backgroundColor: '#F8FAFC',
                      border: '1px solid #CBD5E1',
                      borderRadius: '8px',
                      padding: '8px 14px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      fontWeight: 600,
                      color: '#071430',
                      cursor: 'pointer',
                    }}
                  >
                    <span>EXPLORE SOLUTION</span>
                    <ArrowRight size={13} />
                  </button>
                </article>
              ))}
            </div>
          )}

          {page === 'industries' && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '24px',
              }}
            >
              {INDUSTRIES_LIST.map((ind) => (
                <article
                  key={ind.title}
                  style={{
                    border: '1px solid #E2E8F0',
                    borderRadius: '16px',
                    padding: '28px',
                    backgroundColor: '#FFFFFF',
                    boxShadow: '0 4px 18px rgba(15, 23, 42, 0.03)',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      backgroundColor: '#EFF6FF',
                      color: '#0066FF',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      fontWeight: 600,
                      padding: '4px 10px',
                      borderRadius: '999px',
                      marginBottom: '12px',
                    }}
                  >
                    {ind.metric}
                  </span>
                  <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#071430', margin: '0 0 10px' }}>
                    {ind.title}
                  </h2>
                  <p style={{ fontSize: '14px', lineHeight: 1.65, color: '#475569', margin: '0 0 18px' }}>
                    {ind.desc}
                  </p>
                  <button
                    type="button"
                    onClick={() => onBookDemo('book_a_demo')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: 'transparent',
                      border: 'none',
                      padding: 0,
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11.5px',
                      fontWeight: 600,
                      color: '#0066FF',
                      cursor: 'pointer',
                    }}
                  >
                    <span>BOOK INDUSTRY DEMO</span>
                    <ArrowRight size={13} />
                  </button>
                </article>
              ))}
            </div>
          )}

          {page === 'partner' && (
            <div style={{ display: 'grid', gap: '32px' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                  gap: '24px',
                }}
              >
                {PARTNER_TIERS.map((tier) => (
                  <article
                    key={tier.title}
                    style={{
                      border: '1px solid #E2E8F0',
                      borderRadius: '16px',
                      padding: '28px',
                      backgroundColor: '#FFFFFF',
                    }}
                  >
                    <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#071430', margin: '0 0 10px' }}>
                      {tier.title}
                    </h2>
                    <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#475569', margin: '0 0 16px' }}>
                      {tier.desc}
                    </p>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '8px' }}>
                      {tier.perks.map((perk) => (
                        <li
                          key={perk}
                          style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', color: '#1E293B' }}
                        >
                          <CheckCircle2 size={15} color="#0066FF" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <div
                style={{
                  backgroundColor: '#071430',
                  color: '#FFFFFF',
                  borderRadius: '18px',
                  padding: '32px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '20px',
                }}
              >
                <div>
                  <h3 style={{ fontSize: '22px', fontWeight: 600, margin: '0 0 6px' }}>
                    Ready to partner with Rimjhim AI?
                  </h3>
                  <p style={{ fontSize: '14px', color: '#CBD5E1', margin: 0 }}>
                    Apply today and our partnership team will connect within 24 hours.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onBookDemo('book_a_demo')}
                  style={{
                    backgroundColor: '#0066FF',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '12px 22px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  APPLY AS PARTNER →
                </button>
              </div>
            </div>
          )}

          {page === 'pricing' && (
            <div style={{ display: 'grid', gap: '34px' }}>
              {/* Billing Cycle Toggle */}
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <div
                  style={{
                    display: 'inline-flex',
                    flexWrap: 'wrap',
                    backgroundColor: '#F1F5F9',
                    border: '1px solid #E2E8F0',
                    borderRadius: '12px',
                    padding: '5px',
                    gap: '4px',
                  }}
                >
                  {[
                    { key: 'monthly', label: 'Monthly' },
                    { key: 'quarterly', label: 'Quarterly (Save 15%)' },
                    { key: 'yearly', label: 'Yearly (Save 25%)' },
                  ].map((opt) => {
                    const active = billingCycle === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setBillingCycle(opt.key)}
                        style={{
                          padding: '9px 16px',
                          borderRadius: '8px',
                          border: 'none',
                          backgroundColor: active ? '#071430' : 'transparent',
                          color: active ? '#FFFFFF' : '#475569',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '13px',
                          fontWeight: 600,
                          cursor: 'pointer',
                          transition: 'all 0.18s ease',
                        }}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4-Column Pricing Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(245px, 1fr))',
                  gap: '20px',
                  alignItems: 'stretch',
                }}
              >
                {PRICING_PLANS.map((plan) => {
                  const computedPrice =
                    plan.monthly !== null
                      ? `₹${Math.round(plan.monthly * billingDiscount).toLocaleString('en-IN')}`
                      : 'Custom';
                  return (
                    <article
                      key={plan.name}
                      style={{
                        border: plan.popular ? '2px solid #0066FF' : '1px solid #E2E8F0',
                        borderRadius: '18px',
                        padding: '28px 24px',
                        backgroundColor: plan.popular ? '#F8FBFF' : '#FFFFFF',
                        boxShadow: plan.popular
                          ? '0 16px 38px rgba(0, 102, 255, 0.12)'
                          : '0 4px 18px rgba(15, 23, 42, 0.03)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '22px',
                      }}
                    >
                      <div>
                        <div style={{ minHeight: '28px', marginBottom: '6px' }}>
                          {plan.popular && (
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '5px',
                                backgroundColor: '#0066FF',
                                color: '#FFFFFF',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '10px',
                                fontWeight: 600,
                                padding: '4px 10px',
                                borderRadius: '999px',
                              }}
                            >
                              <Sparkles size={11} /> MOST POPULAR
                            </span>
                          )}
                        </div>
                        <h2 style={{ fontSize: '21px', fontWeight: 700, color: '#071430', margin: '0 0 8px' }}>
                          {plan.name}
                        </h2>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '10px' }}>
                          <span style={{ fontSize: '32px', fontWeight: 700, color: '#071430' }}>
                            {computedPrice}
                          </span>
                          {plan.monthly !== null && (
                            <span style={{ fontSize: '13px', color: '#64748B' }}>/month</span>
                          )}
                        </div>
                        <p style={{ fontSize: '13px', lineHeight: 1.55, color: '#475569', margin: '0 0 18px' }}>
                          {plan.desc}
                        </p>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '10px' }}>
                          {plan.features.map((feat) => (
                            <li
                              key={feat}
                              style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '13px', color: '#1E293B' }}
                            >
                              <CheckCircle2 size={15} color="#0066FF" style={{ flexShrink: 0, marginTop: '2px' }} />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          if (plan.monthly === null) {
                            onBookDemo('book_a_demo');
                          } else {
                            window.open('https://app.rimjhimai.kalaakchar.in/register', '_blank', 'noopener,noreferrer');
                          }
                        }}
                        style={{
                          width: '100%',
                          backgroundColor: plan.popular ? '#0066FF' : '#071430',
                          color: '#FFFFFF',
                          border: 'none',
                          borderRadius: '10px',
                          padding: '12px 16px',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '11.5px',
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        {plan.monthly === null ? 'CONTACT SALES' : 'START FREE TRIAL →'}
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {page === 'contact' && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '32px',
                alignItems: 'start',
              }}
            >
              <div
                style={{
                  backgroundColor: '#F8FAFC',
                  border: '1px solid #E2E8F0',
                  borderRadius: '16px',
                  padding: '28px',
                  display: 'grid',
                  gap: '20px',
                }}
              >
                <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#071430', margin: 0 }}>
                  Contact Information
                </h2>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <Mail size={18} color="#0066FF" style={{ marginTop: '2px' }} />
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#071430' }}>Email</div>
                    <a
                      href="mailto:support@rimjhimai.kalaakchar.in"
                      style={{ fontSize: '14px', color: '#475569', textDecoration: 'none' }}
                    >
                      support@rimjhimai.kalaakchar.in
                    </a>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <MessageSquare size={18} color="#0066FF" style={{ marginTop: '2px' }} />
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#071430' }}>WhatsApp Support</div>
                    <div style={{ fontSize: '14px', color: '#475569' }}>Mon – Sat, 10:00 AM – 7:00 PM IST</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <MapPin size={18} color="#0066FF" style={{ marginTop: '2px' }} />
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#071430' }}>Office</div>
                    <div style={{ fontSize: '14px', color: '#475569' }}>India</div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  border: '1px solid #E2E8F0',
                  borderRadius: '16px',
                  padding: '28px',
                  backgroundColor: '#FFFFFF',
                }}
              >
                {contactSent ? (
                  <div style={{ textAlign: 'center', padding: '24px 0' }}>
                    <CheckCircle2 size={36} color="#16A34A" style={{ margin: '0 auto 12px' }} />
                    <h3 style={{ fontSize: '20px', fontWeight: 600, color: '#071430', margin: '0 0 8px' }}>
                      Message Sent!
                    </h3>
                    <p style={{ fontSize: '14px', color: '#475569', margin: '0 0 18px' }}>
                      Thank you for reaching out. Our team will get back to you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setContactSent(false);
                        setContactForm({ name: '', email: '', phone: '', message: '' });
                      }}
                      style={{
                        backgroundColor: '#071430',
                        color: '#FFFFFF',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '10px 18px',
                        fontSize: '12.5px',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setContactSent(true);
                    }}
                    style={{ display: 'grid', gap: '14px' }}
                  >
                    <input
                      required
                      type="text"
                      placeholder="Your Name *"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      style={{ padding: '11px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px' }}
                    />
                    <input
                      required
                      type="tel"
                      placeholder="Phone Number *"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      style={{ padding: '11px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px' }}
                    />
                    <input
                      type="email"
                      placeholder="Email Address (Optional)"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      style={{ padding: '11px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px' }}
                    />
                    <textarea
                      required
                      rows={3}
                      placeholder="How can we help you? *"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      style={{ padding: '11px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px', resize: 'vertical' }}
                    />
                    <button
                      type="submit"
                      style={{
                        backgroundColor: '#071430',
                        color: '#FFFFFF',
                        border: 'none',
                        borderRadius: '10px',
                        padding: '12px 20px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      SEND MESSAGE →
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
