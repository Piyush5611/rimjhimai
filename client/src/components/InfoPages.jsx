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
    slug: 'all',
    title: 'All Industries',
    desc: 'Explore industry-wise AI marketing, WhatsApp lead qualification, and automated campaign workflows.',
    metric: 'Industry-wise Use Cases',
    highlights: [
      'Meta & Google Ads launched via WhatsApp chat',
      '24/7 AI lead qualification & instant follow-ups',
      'Unified CRM, Google Sheet & ROI reporting',
    ],
    workflow: 'Connect your ad accounts → Chat with Rimjhim AI → Capture & convert leads automatically.',
  },
  {
    slug: 'education',
    title: 'Education',
    desc: 'Automate student enquiry handling, share course brochures, and book counseling calls 24/7 via WhatsApp AI.',
    metric: 'Edtech, Coaches, Institutes',
    highlights: [
      'Instant course fee & syllabus sharing on WhatsApp',
      'Automated demo class & counseling slot booking',
      'Lead source tracking across Meta & Google Ads',
    ],
    workflow: 'Student clicks ad → WhatsApp AI shares brochure & fee structure → Books counseling call.',
  },
  {
    slug: 'ecommerce',
    title: 'E-commerce',
    desc: 'Launch high-converting product ads, recover abandoned carts on WhatsApp, and track ROAS across every campaign.',
    metric: 'Brands & D2C',
    highlights: [
      'AI-generated product ad creatives & copy',
      'Automated WhatsApp cart recovery & COD confirmation',
      'Real-time ROAS & campaign spend monitoring',
    ],
    workflow: 'Launch catalog ads → Engage shoppers on WhatsApp → Recover carts & boost repeat orders.',
  },
  {
    slug: 'finance',
    title: 'Finance & Insurance',
    desc: 'Qualify loan, insurance, and investment leads automatically while keeping every customer interaction compliant.',
    metric: 'Fintech, Banking & more',
    highlights: [
      'Automated eligibility & document checklist collection',
      'Instant policy/loan comparison replies on WhatsApp',
      'Secure CRM sync & advisor routing',
    ],
    workflow: 'Capture enquiry → AI qualifies income & requirement → Routes verified lead to advisor.',
  },
  {
    slug: 'healthcare',
    title: 'Healthcare',
    desc: 'Run local awareness ads, answer patient FAQs automatically, and confirm clinic appointments in seconds.',
    metric: 'Appointment Booking, Hospitals',
    highlights: [
      '24/7 doctor availability & department routing',
      'Automated appointment reminders & rescheduling',
      'Local Google & Meta Ads for clinic footfall',
    ],
    workflow: 'Patient messages on WhatsApp → Selects doctor & slot → Receives instant confirmation.',
  },
  {
    slug: 'automobile',
    title: 'Automobile',
    desc: 'Capture showroom enquiries from Meta & Google Ads, share model specs, and book test drives instantly.',
    metric: 'Book Test Drive, Sell Faster',
    highlights: [
      'Instant on-road price & EMI breakdown on WhatsApp',
      'Automated test drive scheduling at nearest dealership',
      'Service reminder & insurance renewal follow-ups',
    ],
    workflow: 'Buyer clicks car ad → Gets variant pricing on WhatsApp → Books test drive slot.',
  },
  {
    slug: 'real-estate',
    title: 'Real Estate',
    desc: 'Capture property enquiries, qualify buyer budgets on WhatsApp, share floor plans, and book site visits 3X faster.',
    metric: 'Developers, Brokers, Coworking',
    highlights: [
      'Instant project brochure & floor plan PDF delivery',
      'Budget, BHK & location qualification on WhatsApp',
      'Automated site visit booking & sales team alerts',
    ],
    workflow: 'Lead submits ad form → WhatsApp AI shares brochure → Books confirmed site visit.',
  },
  {
    slug: 'it-services',
    title: 'IT Services & Internet',
    desc: 'Generate qualified B2B leads, showcase your software or agency services, and route demos straight to sales.',
    metric: 'Showcase your services',
    highlights: [
      'B2B lead capture from LinkedIn, Google & Meta Ads',
      'Automated requirement gathering & discovery call booking',
      'Slack & Zoho CRM instant deal notifications',
    ],
    workflow: 'Prospect enquires → AI collects project scope → Books discovery call on calendar.',
  },
  {
    slug: 'events',
    title: 'Events & Webinar',
    desc: 'Promote upcoming webinars and live events with AI ads and send automated WhatsApp reminders to boost attendance.',
    metric: 'Boost Attendance',
    highlights: [
      'One-click registration via WhatsApp & web forms',
      'Automated event countdown & join-link reminders',
      'Post-event feedback & offer follow-up sequences',
    ],
    workflow: 'Promote event ads → Instant WhatsApp ticket confirmation → Automated attendance reminders.',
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
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', company: '', message: '' });
  const [contactSent, setContactSent] = useState(false);
  const [billingCycle, setBillingCycle] = useState('yearly');
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [partnerModal, setPartnerModal] = useState(null);
  const [partnerForm, setPartnerForm] = useState({
    name: '',
    phone: '',
    email: '',
    org: '',
    extra: '',
    tierChoice: 'Agency Partner',
  });
  const [partnerSent, setPartnerSent] = useState(false);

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
      eyebrow: 'Contact Us',
      icon: Mail,
      title: 'Get in Touch with Our Team',
      subtitle:
        'Have questions about Rimjhim AI, custom integrations, or enterprise plans? We are here to help.',
    },
    about: {
      eyebrow: 'About Us',
      icon: Building2,
      title: 'Making AI Marketing Effortless for Every Business',
      subtitle:
        'Rimjhim AI empowers businesses to launch ads, qualify leads, and grow revenue through simple WhatsApp conversations.',
    },
    cookies: {
      eyebrow: 'Cookie Policy',
      icon: Layers,
      title: 'Cookie Policy',
      subtitle:
        'How Rimjhim AI uses essential cookies and local storage to keep your experience fast and secure.',
    },
  }[page];

  if (!meta) return null;
  const Icon = meta.icon;

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '80vh' }}>
      {/* Hero Header (hidden on Contact page since Contact has its own split hero) */}
      {page !== 'contact' && (
        <section
          style={{
            position: 'relative',
            overflow: 'hidden',
            padding: '56px 24px 48px',
            background: 'linear-gradient(180deg, #F4F8FF 0%, #FFFFFF 100%)',
            borderBottom: '1px solid #E2E8F0',
          }}
        >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(rgba(0, 87, 255, 0.10) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            maskImage: 'radial-gradient(ellipse at top center, black 20%, transparent 72%)',
            WebkitMaskImage: 'radial-gradient(ellipse at top center, black 20%, transparent 72%)',
            pointerEvents: 'none',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-120px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '620px',
            height: '280px',
            borderRadius: '999px',
            background:
              'radial-gradient(circle, rgba(0, 102, 255, 0.10) 0%, rgba(0, 212, 255, 0.08) 45%, rgba(255, 255, 255, 0) 75%)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ maxWidth: '1120px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(36px, 4.6vw, 54px)',
              fontWeight: 400,
              lineHeight: 1.08,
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
              lineHeight: 1.62,
              color: '#475569',
              maxWidth: '660px',
              margin: '0 auto',
            }}
          >
            {meta.subtitle}
          </p>
        </div>
      </section>
      )}

      {/* Page Body */}
      <section
        style={{
          padding: page === 'contact' ? '36px 24px 48px' : '48px 24px 48px',
          minHeight: page === 'contact' ? 'calc(100vh - 140px)' : undefined,
          display: page === 'contact' ? 'flex' : undefined,
          alignItems: page === 'contact' ? 'center' : undefined,
        }}
      >
        <div style={{ width: '100%', maxWidth: '1120px', margin: '0 auto', textAlign: 'center' }}>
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
            <div style={{ display: 'grid', gap: '32px' }}>
              {/* Interactive Industry Filter Tabs */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
                {INDUSTRIES_LIST.map((ind) => {
                  const active = selectedIndustry === ind.slug;
                  return (
                    <button
                      key={ind.slug}
                      type="button"
                      onClick={() => setSelectedIndustry(ind.slug)}
                      style={{
                        padding: '8px 16px',
                        borderRadius: '999px',
                        border: active ? '1px solid #0066FF' : '1px solid #E2E8F0',
                        backgroundColor: active ? '#071430' : '#FFFFFF',
                        color: active ? '#FFFFFF' : '#334155',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '13px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      {ind.title}
                    </button>
                  );
                })}
              </div>

              {/* Industry Cards */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                  gap: '24px',
                }}
              >
                {INDUSTRIES_LIST.filter(
                  (ind) => selectedIndustry === 'all' || ind.slug === selectedIndustry
                ).map((ind) => (
                  <article
                    key={ind.title}
                    style={{
                      border: '1px solid #E2E8F0',
                      borderRadius: '18px',
                      padding: '28px',
                      backgroundColor: '#FFFFFF',
                      boxShadow: '0 6px 22px rgba(15, 23, 42, 0.04)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '18px',
                      textAlign: 'left',
                    }}
                  >
                    <div>
                      <span
                        style={{
                          display: 'inline-block',
                          backgroundColor: '#EFF6FF',
                          color: '#0066FF',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '11.5px',
                          fontWeight: 600,
                          padding: '4px 12px',
                          borderRadius: '999px',
                          marginBottom: '12px',
                        }}
                      >
                        {ind.metric}
                      </span>
                      <h2 style={{ fontSize: '21px', fontWeight: 700, color: '#071430', margin: '0 0 10px' }}>
                        {ind.title}
                      </h2>
                      <p style={{ fontSize: '14px', lineHeight: 1.65, color: '#475569', margin: '0 0 16px' }}>
                        {ind.desc}
                      </p>

                      <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 16px', display: 'grid', gap: '8px' }}>
                        {ind.highlights.map((hl) => (
                          <li
                            key={hl}
                            style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '13.5px', color: '#1E293B' }}
                          >
                            <CheckCircle2 size={15} color="#0066FF" style={{ flexShrink: 0, marginTop: '2px' }} />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>

                      <div
                        style={{
                          backgroundColor: '#F8FAFC',
                          border: '1px solid #E2E8F0',
                          borderRadius: '10px',
                          padding: '10px 12px',
                          fontSize: '12.5px',
                          color: '#334155',
                          lineHeight: 1.5,
                        }}
                      >
                        <strong style={{ color: '#071430' }}>Workflow:</strong> {ind.workflow}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onBookDemo('book_a_demo')}
                      style={{
                        alignSelf: 'flex-start',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        backgroundColor: '#071430',
                        color: '#FFFFFF',
                        border: 'none',
                        borderRadius: '9px',
                        padding: '10px 16px',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '12.5px',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      <span>Book Industry Demo</span>
                      <ArrowRight size={14} />
                    </button>
                  </article>
                ))}
              </div>
            </div>
          )}

          {page === 'partner' && (
            <div style={{ display: 'grid', gap: '36px', textAlign: 'left' }}>
              {/* 3-Step Partner Journey Strip */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '16px',
                  backgroundColor: '#F8FAFC',
                  border: '1px solid #E2E8F0',
                  borderRadius: '16px',
                  padding: '20px 24px',
                }}
              >
                {[
                  { step: '01', title: 'Apply in 2 Minutes', desc: 'Share your agency or business profile.' },
                  { step: '02', title: 'Get Onboarded', desc: 'Access partner dashboard & sales kit.' },
                  { step: '03', title: 'Earn Recurring Revenue', desc: 'Grow clients & receive monthly payouts.' },
                ].map((s) => (
                  <div key={s.step} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        fontWeight: 700,
                        color: '#0066FF',
                        backgroundColor: '#EFF6FF',
                        border: '1px solid #DBEAFE',
                        borderRadius: '8px',
                        padding: '5px 9px',
                        flexShrink: 0,
                      }}
                    >
                      {s.step}
                    </span>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#071430', marginBottom: '2px' }}>
                        {s.title}
                      </div>
                      <div style={{ fontSize: '12.5px', color: '#64748B', lineHeight: 1.45 }}>{s.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Partner Tier Cards */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '24px',
                }}
              >
                {PARTNER_TIERS.map((tier, idx) => {
                  const badges = ['Up to 25% Recurring', 'Co-Marketing & API', '20% Referral Payout'];
                  return (
                    <article
                      key={tier.title}
                      style={{
                        border: idx === 0 ? '2px solid #0066FF' : '1px solid #E2E8F0',
                        borderRadius: '20px',
                        padding: '30px 26px',
                        background:
                          idx === 0 ? 'linear-gradient(180deg, #F4F9FF 0%, #FFFFFF 100%)' : '#FFFFFF',
                        boxShadow:
                          idx === 0
                            ? '0 18px 40px rgba(0, 102, 255, 0.10)'
                            : '0 6px 22px rgba(15, 23, 42, 0.04)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '22px',
                      }}
                    >
                      <div>
                        <span
                          style={{
                            display: 'inline-block',
                            backgroundColor: idx === 0 ? '#0066FF' : '#EFF6FF',
                            color: idx === 0 ? '#FFFFFF' : '#0066FF',
                            fontSize: '11px',
                            fontWeight: 600,
                            padding: '4px 12px',
                            borderRadius: '999px',
                            marginBottom: '14px',
                          }}
                        >
                          {badges[idx]}
                        </span>
                        <h2 style={{ fontSize: '21px', fontWeight: 700, color: '#071430', margin: '0 0 10px' }}>
                          {tier.title}
                        </h2>
                        <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#475569', margin: '0 0 18px' }}>
                          {tier.desc}
                        </p>
                        <div style={{ height: '1px', backgroundColor: '#E2E8F0', marginBottom: '16px' }} />
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '10px' }}>
                          {tier.perks.map((perk) => (
                            <li
                              key={perk}
                              style={{ display: 'flex', alignItems: 'flex-start', gap: '9px', fontSize: '13.5px', color: '#1E293B' }}
                            >
                              <CheckCircle2 size={15} color="#0066FF" style={{ flexShrink: 0, marginTop: '2px' }} />
                              <span>{perk}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setPartnerSent(false);
                          setPartnerModal(idx === 0 ? 'agency' : idx === 1 ? 'tech' : 'referral');
                        }}
                        style={{
                          width: '100%',
                          background: idx === 0 ? 'linear-gradient(90deg, #0057FF 0%, #0088FF 100%)' : '#071430',
                          color: '#FFFFFF',
                          border: 'none',
                          borderRadius: '10px',
                          padding: '12px 16px',
                          fontSize: '13px',
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        Apply for {tier.title} →
                      </button>
                    </article>
                  );
                })}
              </div>

              {/* Bottom Partner CTA Banner */}
              <div
                style={{
                  background: 'linear-gradient(135deg, #071430 0%, #0E2556 100%)',
                  color: '#FFFFFF',
                  borderRadius: '20px',
                  padding: '34px 32px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '20px',
                  boxShadow: '0 20px 44px rgba(7, 20, 48, 0.14)',
                }}
              >
                <div>
                  <h3 style={{ fontSize: '23px', fontWeight: 700, margin: '0 0 6px' }}>
                    Ready to partner with Rimjhim AI?
                  </h3>
                  <p style={{ fontSize: '14.5px', color: '#CBD5E1', margin: 0 }}>
                    Apply today and our partnership team will connect within 24 hours.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPartnerSent(false);
                    setPartnerModal('general');
                  }}
                  style={{
                    background: 'linear-gradient(90deg, #0057FF 0%, #0088FF 100%)',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '13px 24px',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13.5px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    boxShadow: '0 8px 22px rgba(0, 102, 255, 0.30)',
                  }}
                >
                  Apply as Partner →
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

              {/* Pricing Cards Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '22px',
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
                        position: 'relative',
                        border: plan.popular ? '2px solid #0066FF' : '1px solid #E2E8F0',
                        borderRadius: '20px',
                        padding: '32px 24px 26px',
                        background: plan.popular
                          ? 'linear-gradient(180deg, #F4F9FF 0%, #FFFFFF 100%)'
                          : '#FFFFFF',
                        boxShadow: plan.popular
                          ? '0 20px 44px rgba(0, 102, 255, 0.14)'
                          : '0 6px 22px rgba(15, 23, 42, 0.04)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '22px',
                        textAlign: 'left',
                      }}
                    >
                      {plan.popular && (
                        <span
                          style={{
                            position: 'absolute',
                            top: '-13px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            background: 'linear-gradient(90deg, #0057FF 0%, #00A3FF 100%)',
                            color: '#FFFFFF',
                            fontFamily: 'var(--font-sans)',
                            fontSize: '11px',
                            fontWeight: 600,
                            padding: '4px 14px',
                            borderRadius: '999px',
                            boxShadow: '0 6px 16px rgba(0, 102, 255, 0.28)',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          <Sparkles size={11} /> Most Popular
                        </span>
                      )}
                      <div>
                        <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#071430', margin: '0 0 8px' }}>
                          {plan.name}
                        </h2>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '5px', marginBottom: '10px' }}>
                          <span style={{ fontSize: '34px', fontWeight: 700, color: '#071430', letterSpacing: '-0.02em' }}>
                            {computedPrice}
                          </span>
                          {plan.monthly !== null && (
                            <span style={{ fontSize: '13px', color: '#64748B', fontWeight: 500 }}>/month</span>
                          )}
                        </div>
                        <p style={{ fontSize: '13px', lineHeight: 1.55, color: '#475569', margin: '0 0 18px' }}>
                          {plan.desc}
                        </p>
                        <div style={{ height: '1px', backgroundColor: '#E2E8F0', marginBottom: '18px' }} />
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '10px' }}>
                          {plan.features.map((feat) => (
                            <li
                              key={feat}
                              style={{ display: 'flex', alignItems: 'flex-start', gap: '9px', fontSize: '13px', color: '#1E293B', lineHeight: 1.45 }}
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
                          background: plan.popular
                            ? 'linear-gradient(90deg, #0057FF 0%, #0088FF 100%)'
                            : '#071430',
                          color: '#FFFFFF',
                          border: 'none',
                          borderRadius: '10px',
                          padding: '12px 16px',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '13px',
                          fontWeight: 600,
                          cursor: 'pointer',
                          boxShadow: plan.popular ? '0 8px 20px rgba(0, 102, 255, 0.24)' : 'none',
                        }}
                      >
                        {plan.monthly === null ? 'Contact Sales' : 'Start Free Trial →'}
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {page === 'about' && (
            <div style={{ display: 'grid', gap: '36px', maxWidth: '1040px', margin: '0 auto', textAlign: 'left' }}>
              {/* Top Stats / Founded in 2024 Strip */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '16px',
                }}
              >
                {[
                  { value: '2024', label: 'Founded in Noida, India' },
                  { value: '10,000+', label: 'Campaigns & Workflows Automated' },
                  { value: '24/7', label: 'WhatsApp-First AI Assistant' },
                  { value: '3X', label: 'Average Lead Conversion Lift' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    style={{
                      background: 'linear-gradient(180deg, #F4F9FF 0%, #FFFFFF 100%)',
                      border: '1px solid #DCE7F7',
                      borderRadius: '16px',
                      padding: '22px 20px',
                      boxShadow: '0 4px 16px rgba(7, 20, 48, 0.04)',
                    }}
                  >
                    <div style={{ fontSize: '28px', fontWeight: 700, color: '#0066FF', marginBottom: '4px' }}>
                      {stat.value}
                    </div>
                    <div style={{ fontSize: '13px', fontWeight: 500, color: '#475569' }}>{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Our Story (2024) & Mission */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '24px',
                }}
              >
                <div
                  style={{
                    border: '1px solid #E2E8F0',
                    borderRadius: '18px',
                    padding: '30px',
                    backgroundColor: '#FFFFFF',
                    boxShadow: '0 6px 22px rgba(15, 23, 42, 0.04)',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      backgroundColor: '#EFF6FF',
                      color: '#0066FF',
                      fontSize: '11px',
                      fontWeight: 600,
                      padding: '4px 12px',
                      borderRadius: '999px',
                      marginBottom: '12px',
                    }}
                  >
                    Our Story • Est. 2024
                  </span>
                  <h2 style={{ fontSize: '22px', fontWeight: 700, color: '#071430', margin: '0 0 10px' }}>
                    Why We Started Rimjhim AI
                  </h2>
                  <p style={{ fontSize: '14.5px', lineHeight: 1.72, color: '#475569', margin: 0 }}>
                    Founded in <strong>2024</strong> in Noida, India, Rimjhim AI was born out of a simple observation: business owners spend too much time struggling with complicated ad managers, scattered spreadsheets, and missed customer enquiries. We set out to replace complex dashboards with an intelligent AI marketing partner that works right inside WhatsApp.
                  </p>
                </div>

                <div
                  style={{
                    border: '1px solid #E2E8F0',
                    borderRadius: '18px',
                    padding: '30px',
                    backgroundColor: '#FFFFFF',
                    boxShadow: '0 6px 22px rgba(15, 23, 42, 0.04)',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      backgroundColor: '#EFF6FF',
                      color: '#0066FF',
                      fontSize: '11px',
                      fontWeight: 600,
                      padding: '4px 12px',
                      borderRadius: '999px',
                      marginBottom: '12px',
                    }}
                  >
                    Our Mission
                  </span>
                  <h2 style={{ fontSize: '22px', fontWeight: 700, color: '#071430', margin: '0 0 10px' }}>
                    One AI Platform for Every Business
                  </h2>
                  <p style={{ fontSize: '14.5px', lineHeight: 1.72, color: '#475569', margin: 0 }}>
                    Our mission is to empower real estate developers, e-commerce brands, agencies, and growing businesses across India and beyond to launch Google &amp; Meta Ads, qualify leads 24/7, and track real-time ROI — all through simple conversations without needing a large marketing team.
                  </p>
                </div>
              </div>

              {/* Core Values */}
              <div>
                <h2
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '30px',
                    fontWeight: 400,
                    color: '#071430',
                    margin: '0 0 18px',
                  }}
                >
                  What Drives Us
                </h2>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '18px',
                  }}
                >
                  {[
                    {
                      title: 'Simplicity First',
                      desc: 'No steep learning curves. Tell Rimjhim AI your goal and launch campaigns in minutes.',
                    },
                    {
                      title: 'WhatsApp-Native',
                      desc: 'Manage ads, receive daily reports, and qualify leads where your team already chats.',
                    },
                    {
                      title: 'Transparent ROI',
                      desc: 'Every rupee spent is tracked from ad click to lead conversion in real time.',
                    },
                    {
                      title: 'Built for Growth',
                      desc: 'Engineered to scale from your first campaign to 50,000+ monthly leads effortlessly.',
                    },
                  ].map((val) => (
                    <div
                      key={val.title}
                      style={{
                        backgroundColor: '#F8FAFC',
                        border: '1px solid #E2E8F0',
                        borderRadius: '14px',
                        padding: '22px',
                      }}
                    >
                      <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#071430', margin: '0 0 6px' }}>
                        {val.title}
                      </h3>
                      <p style={{ fontSize: '13.5px', lineHeight: 1.6, color: '#475569', margin: 0 }}>{val.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom CTA */}
              <div
                style={{
                  background: 'linear-gradient(135deg, #071430 0%, #0E2556 100%)',
                  color: '#FFFFFF',
                  borderRadius: '20px',
                  padding: '32px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '20px',
                }}
              >
                <div>
                  <h3 style={{ fontSize: '22px', fontWeight: 700, margin: '0 0 6px' }}>
                    Want to see Rimjhim AI in action?
                  </h3>
                  <p style={{ fontSize: '14px', color: '#CBD5E1', margin: 0 }}>
                    Start your 1-month free trial or connect with our team in Noida.
                  </p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  <a
                    href="https://app.rimjhimai.kalaakchar.in/register"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      background: 'linear-gradient(90deg, #0057FF 0%, #0088FF 100%)',
                      color: '#FFFFFF',
                      borderRadius: '10px',
                      padding: '12px 20px',
                      fontSize: '13px',
                      fontWeight: 600,
                      textDecoration: 'none',
                    }}
                  >
                    Start Free Trial →
                  </a>
                  <a
                    href="#/contact-us"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.10)',
                      color: '#FFFFFF',
                      border: '1px solid rgba(255, 255, 255, 0.28)',
                      borderRadius: '10px',
                      padding: '12px 20px',
                      fontSize: '13px',
                      fontWeight: 600,
                      textDecoration: 'none',
                    }}
                  >
                    Contact Us
                  </a>
                </div>
              </div>
            </div>
          )}

          {page === 'cookies' && (
            <div style={{ display: 'grid', gap: '20px', maxWidth: '820px', margin: '0 auto', textAlign: 'left' }}>
              <div style={{ border: '1px solid #E2E8F0', borderRadius: '16px', padding: '28px', backgroundColor: '#FFFFFF' }}>
                <h2 style={{ fontSize: '19px', fontWeight: 700, color: '#071430', margin: '0 0 8px' }}>
                  1. Essential Cookies
                </h2>
                <p style={{ fontSize: '14.5px', lineHeight: 1.7, color: '#475569', margin: 0 }}>
                  We use essential cookies and browser storage to remember your session preferences, keep navigation smooth, and ensure platform security.
                </p>
              </div>
              <div style={{ border: '1px solid #E2E8F0', borderRadius: '16px', padding: '28px', backgroundColor: '#FFFFFF' }}>
                <h2 style={{ fontSize: '19px', fontWeight: 700, color: '#071430', margin: '0 0 8px' }}>
                  2. Analytics & Performance
                </h2>
                <p style={{ fontSize: '14.5px', lineHeight: 1.7, color: '#475569', margin: 0 }}>
                  We may use anonymized analytics to understand page performance and improve your experience. You can clear or disable cookies anytime in your browser settings.
                </p>
              </div>
            </div>
          )}

          {page === 'contact' && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '48px',
                alignItems: 'center',
                maxWidth: '1040px',
                margin: '0 auto',
                textAlign: 'left',
              }}
            >
              {/* Left Clean Editorial Info Column */}
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    padding: '5px 12px',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#071430',
                    marginBottom: '18px',
                    boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)',
                  }}
                >
                  <Mail size={13} color="#0066FF" />
                  <span>Contact</span>
                </div>

                <h2
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(34px, 4vw, 46px)',
                    fontWeight: 400,
                    lineHeight: 1.08,
                    letterSpacing: '-0.025em',
                    color: '#071430',
                    margin: '0 0 14px',
                  }}
                >
                  How can we help <span style={{ color: '#0066FF' }}>you today?</span>
                </h2>

                <p
                  style={{
                    fontSize: '15px',
                    lineHeight: 1.6,
                    color: '#475569',
                    margin: '0 0 30px',
                    maxWidth: '420px',
                  }}
                >
                  Our dedicated customer support team is just a message or call away.
                </p>

                <div style={{ display: 'grid', gap: '14px' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      backgroundColor: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      borderRadius: '14px',
                      padding: '14px 16px',
                    }}
                  >
                    <span
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '11px',
                        backgroundColor: '#EFF6FF',
                        border: '1px solid #DBEAFE',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Mail size={18} color="#0066FF" />
                    </span>
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: 500, color: '#64748B' }}>Email</div>
                      <a
                        href="mailto:officialrimjhim.ai@gmail.com"
                        style={{ fontSize: '14.5px', fontWeight: 600, color: '#071430', textDecoration: 'none' }}
                      >
                        officialrimjhim.ai@gmail.com
                      </a>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      backgroundColor: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      borderRadius: '14px',
                      padding: '14px 16px',
                    }}
                  >
                    <span
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '11px',
                        backgroundColor: '#EFF6FF',
                        border: '1px solid #DBEAFE',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <MessageSquare size={18} color="#0066FF" />
                    </span>
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: 500, color: '#64748B' }}>WhatsApp Support</div>
                      <a
                        href="https://wa.me/917081499089"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ fontSize: '14.5px', fontWeight: 600, color: '#071430', textDecoration: 'none' }}
                      >
                        +91 70814 99089
                      </a>
                      <div style={{ fontSize: '12px', color: '#64748B', marginTop: '2px' }}>
                        Mon – Sat, 10:00 AM – 7:00 PM IST
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      backgroundColor: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      borderRadius: '14px',
                      padding: '14px 16px',
                    }}
                  >
                    <span
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '11px',
                        backgroundColor: '#EFF6FF',
                        border: '1px solid #DBEAFE',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <MapPin size={18} color="#0066FF" />
                    </span>
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: 500, color: '#64748B' }}>Location</div>
                      <div style={{ fontSize: '14.5px', fontWeight: 600, color: '#071430' }}>
                        No. 59, Riana Perito Building, Sector 136, Noida, Uttar Pradesh
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Elevated Form Card */}
              <div
                style={{
                  border: '1px solid #DCE7F7',
                  borderRadius: '22px',
                  padding: '34px',
                  backgroundColor: '#FFFFFF',
                  boxShadow: '0 24px 60px rgba(7, 20, 48, 0.08)',
                }}
              >
                <div style={{ marginBottom: '20px' }}>
                  <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#071430', margin: '0 0 4px' }}>
                    Send us a message
                  </h3>
                  <p style={{ fontSize: '13.5px', color: '#64748B', margin: 0 }}>
                    We typically respond within 2 business hours.
                  </p>
                </div>
                {contactSent ? (
                  <div style={{ textAlign: 'center', padding: '36px 0' }}>
                    <CheckCircle2 size={42} color="#16A34A" style={{ margin: '0 auto 14px' }} />
                    <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#071430', margin: '0 0 8px' }}>
                      Message Sent!
                    </h3>
                    <p style={{ fontSize: '14.5px', color: '#475569', margin: '0 0 22px', lineHeight: 1.6 }}>
                      Thank you for reaching out. Our team will get back to you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setContactSent(false);
                        setContactForm({ name: '', email: '', phone: '', company: '', message: '' });
                      }}
                      style={{
                        background: 'linear-gradient(90deg, #0057FF 0%, #0088FF 100%)',
                        color: '#FFFFFF',
                        border: 'none',
                        borderRadius: '10px',
                        padding: '11px 22px',
                        fontSize: '13px',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      try {
                        await fetch('/api/lead', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({
                            type: 'contact',
                            fullName: contactForm.name,
                            phoneNumber: contactForm.phone,
                            workEmail: contactForm.email,
                            company: contactForm.company,
                            requirements: contactForm.message,
                            sourceCta: 'contact_us_page',
                          }),
                        });
                      } catch {
                        // fallback to confirmation UI
                      }
                      setContactSent(true);
                    }}
                    style={{ display: 'grid', gap: '16px' }}
                  >
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: '#1E293B', marginBottom: '6px' }}>
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="Rahul Sharma"
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          style={{ width: '100%', padding: '10px 13px', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '13.5px', backgroundColor: '#FFFFFF' }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: '#1E293B', marginBottom: '6px' }}>
                          Email
                        </label>
                        <input
                          type="email"
                          placeholder="rahul@company.in"
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          style={{ width: '100%', padding: '10px 13px', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '13.5px', backgroundColor: '#FFFFFF' }}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: '#1E293B', marginBottom: '6px' }}>
                          Phone *
                        </label>
                        <input
                          required
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={contactForm.phone}
                          onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                          style={{ width: '100%', padding: '10px 13px', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '13.5px', backgroundColor: '#FFFFFF' }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: '#1E293B', marginBottom: '6px' }}>
                          Company
                        </label>
                        <input
                          type="text"
                          placeholder="Sharma Realty Pvt. Ltd."
                          value={contactForm.company}
                          onChange={(e) => setContactForm({ ...contactForm, company: e.target.value })}
                          style={{ width: '100%', padding: '10px 13px', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '13.5px', backgroundColor: '#FFFFFF' }}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: '#1E293B', marginBottom: '6px' }}>
                        Message *
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Enter a question, feedback, or how we can help..."
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        style={{ width: '100%', padding: '10px 13px', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '13.5px', backgroundColor: '#FFFFFF', resize: 'vertical' }}
                      />
                    </div>
                    <button
                      type="submit"
                      style={{
                        width: '100%',
                        background: 'linear-gradient(90deg, #0057FF 0%, #0088FF 100%)',
                        color: '#FFFFFF',
                        border: 'none',
                        borderRadius: '10px',
                        padding: '13px 20px',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '14px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        boxShadow: '0 8px 22px rgba(0, 102, 255, 0.25)',
                        marginTop: '4px',
                      }}
                    >
                      Send Message →
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Partner Application Popup Modal (4 tailored forms) */}
      {partnerModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setPartnerModal(null)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.42)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            zIndex: 110,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '460px',
              backgroundColor: '#FFFFFF',
              borderRadius: '20px',
              padding: '30px',
              boxShadow: '0 24px 60px rgba(7, 20, 48, 0.22)',
              border: '1px solid #E2E8F0',
              textAlign: 'left',
              position: 'relative',
            }}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setPartnerModal(null)}
              style={{
                position: 'absolute',
                top: '18px',
                right: '18px',
                width: '28px',
                height: '28px',
                borderRadius: '999px',
                border: 'none',
                backgroundColor: '#F1F5F9',
                color: '#475569',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              ✕
            </button>

            {partnerSent ? (
              <div style={{ textAlign: 'center', padding: '18px 0' }}>
                <CheckCircle2 size={40} color="#16A34A" style={{ margin: '0 auto 12px' }} />
                <h3 style={{ fontSize: '21px', fontWeight: 700, color: '#071430', margin: '0 0 8px' }}>
                  Application Received!
                </h3>
                <p style={{ fontSize: '14px', color: '#475569', margin: '0 0 20px' }}>
                  Thank you, <strong>{partnerForm.name}</strong>. Our partnership team will contact you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPartnerModal(null);
                    setPartnerForm({ name: '', phone: '', email: '', org: '', extra: '', tierChoice: 'Agency Partner' });
                  }}
                  style={{
                    background: 'linear-gradient(90deg, #0057FF 0%, #0088FF 100%)',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '10px 22px',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div style={{ fontSize: '11px', fontWeight: 600, color: '#0066FF', marginBottom: '6px' }}>
                  {partnerModal === 'agency'
                    ? 'Agency Partner Program'
                    : partnerModal === 'tech'
                    ? 'Technology & CRM Partner Program'
                    : partnerModal === 'referral'
                    ? 'Referral Partner Program'
                    : 'Rimjhim AI Partner Program'}
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', fontWeight: 400, color: '#071430', margin: '0 0 18px' }}>
                  {partnerModal === 'agency'
                    ? 'Apply as Agency Partner'
                    : partnerModal === 'tech'
                    ? 'Apply as Tech & CRM Partner'
                    : partnerModal === 'referral'
                    ? 'Join Referral Program'
                    : 'Become a Partner'}
                </h3>

                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      await fetch('/api/lead', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          type: 'partner',
                          fullName: partnerForm.name,
                          phoneNumber: partnerForm.phone,
                          workEmail: partnerForm.email,
                          company: partnerForm.org,
                          requirements: `${partnerModal === 'general' ? `Tier: ${partnerForm.tierChoice} | ` : ''}${partnerForm.extra}`,
                          sourceCta: `partner_${partnerModal}`,
                        }),
                      });
                    } catch {
                      // fallback to confirmation UI
                    }
                    setPartnerSent(true);
                  }}
                  style={{ display: 'grid', gap: '12px' }}
                >
                  <input
                    required
                    type="text"
                    placeholder="Full Name *"
                    value={partnerForm.name}
                    onChange={(e) => setPartnerForm({ ...partnerForm, name: e.target.value })}
                    style={{ padding: '10px 13px', borderRadius: '9px', border: '1px solid #CBD5E1', fontSize: '13.5px' }}
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Phone Number *"
                    value={partnerForm.phone}
                    onChange={(e) => setPartnerForm({ ...partnerForm, phone: e.target.value })}
                    style={{ padding: '10px 13px', borderRadius: '9px', border: '1px solid #CBD5E1', fontSize: '13.5px' }}
                  />
                  <input
                    required
                    type="email"
                    placeholder="Work Email *"
                    value={partnerForm.email}
                    onChange={(e) => setPartnerForm({ ...partnerForm, email: e.target.value })}
                    style={{ padding: '10px 13px', borderRadius: '9px', border: '1px solid #CBD5E1', fontSize: '13.5px' }}
                  />
                  <input
                    required
                    type="text"
                    placeholder={
                      partnerModal === 'agency'
                        ? 'Agency Name *'
                        : partnerModal === 'tech'
                        ? 'Company / SaaS Product Name *'
                        : partnerModal === 'referral'
                        ? 'Profession / Company *'
                        : 'Company / Agency Name *'
                    }
                    value={partnerForm.org}
                    onChange={(e) => setPartnerForm({ ...partnerForm, org: e.target.value })}
                    style={{ padding: '10px 13px', borderRadius: '9px', border: '1px solid #CBD5E1', fontSize: '13.5px' }}
                  />
                  {partnerModal === 'general' && (
                    <select
                      value={partnerForm.tierChoice}
                      onChange={(e) => setPartnerForm({ ...partnerForm, tierChoice: e.target.value })}
                      style={{ padding: '10px 13px', borderRadius: '9px', border: '1px solid #CBD5E1', fontSize: '13.5px', backgroundColor: '#FFFFFF' }}
                    >
                      <option value="Agency Partner">Agency Partner</option>
                      <option value="Technology & CRM Partner">Technology &amp; CRM Partner</option>
                      <option value="Referral Partner">Referral Partner</option>
                    </select>
                  )}
                  <textarea
                    rows={2}
                    placeholder={
                      partnerModal === 'agency'
                        ? 'Active clients count / Monthly ad spend...'
                        : partnerModal === 'tech'
                        ? 'Integration or API use case...'
                        : partnerModal === 'referral'
                        ? 'Expected monthly referrals...'
                        : 'Tell us how you would like to partner...'
                    }
                    value={partnerForm.extra}
                    onChange={(e) => setPartnerForm({ ...partnerForm, extra: e.target.value })}
                    style={{ padding: '10px 13px', borderRadius: '9px', border: '1px solid #CBD5E1', fontSize: '13.5px', resize: 'vertical' }}
                  />
                  <button
                    type="submit"
                    style={{
                      background: 'linear-gradient(90deg, #0057FF 0%, #0088FF 100%)',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '10px',
                      padding: '12px 18px',
                      fontSize: '13.5px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      marginTop: '4px',
                    }}
                  >
                    Submit Application →
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
