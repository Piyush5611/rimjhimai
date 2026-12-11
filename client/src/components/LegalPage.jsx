import React from 'react';
import { ArrowLeft, Shield, FileText, Mail, Calendar, CheckCircle2 } from 'lucide-react';

const PRIVACY_SECTIONS = [
  {
    id: 'information-we-collect',
    title: '1. Information We Collect',
    summary: 'Details you share with us and data needed to run your campaigns.',
    paragraphs: [
      'When you interact with Rimjhim AI, request a demo, start a free trial, or connect your marketing channels (such as WhatsApp, Google Ads, Meta Ads, LinkedIn Ads, Google Analytics, Google Sheets, Gmail, or CRM systems), we collect information you provide directly—including your name, phone number, email address, company name, and campaign preferences.',
      'We also collect technical and operational telemetry required to keep the platform fast, reliable, and secure, such as API sync status, webhook latency, and error logs.',
    ],
    bullets: [
      'Contact & Business Details: Name, phone number, email, company/business name, and requirements.',
      'Connected Channel Data: Ad account IDs, campaign metrics, lead form submissions, and WhatsApp workflow triggers authorized by you.',
      'Usage & Device Data: Browser type, IP address, and interaction logs used solely for security and performance.',
    ],
  },
  {
    id: 'how-we-use',
    title: '2. How We Use Your Information',
    summary: 'Powering your AI marketing automation, lead tracking, and reporting.',
    paragraphs: [
      'We use your information strictly to deliver, maintain, and improve Rimjhim AI services—including creating and launching Google & Meta Ads through WhatsApp, capturing and routing leads, and generating automated performance reports.',
    ],
    bullets: [
      'Execute AI-driven campaign creation, optimization, and lead follow-ups on your behalf.',
      'Respond to demo requests, onboarding inquiries, and customer support tickets.',
      'Monitor platform health, prevent fraud or abuse, and comply with legal obligations.',
    ],
  },
  {
    id: 'third-party-integrations',
    title: '3. Third-Party Integrations & Data Sharing',
    summary: 'Your data is never sold; integrations run strictly under your authorization.',
    paragraphs: [
      'Rimjhim AI connects with third-party platforms (including Meta, Google, LinkedIn, WhatsApp Business API, and your CRM) only when you explicitly authorize those connections. We do not sell, rent, or trade your personal data or customer lead lists to third parties.',
      'Data may be processed by trusted infrastructure and cloud hosting providers under strict confidentiality and data-protection agreements, or disclosed if required by applicable law.',
    ],
  },
  {
    id: 'data-security',
    title: '4. Data Security & Retention',
    summary: 'Encryption in transit and at rest, with strict access controls.',
    paragraphs: [
      'We use industry-standard TLS encryption in transit, encrypted storage at rest, and role-based access controls to protect your business and lead data. We retain your information only for as long as your account is active or as necessary to fulfill the purposes described in this policy.',
    ],
  },
  {
    id: 'your-rights',
    title: '5. Your Rights & Contact',
    summary: 'Access, update, or delete your data anytime.',
    paragraphs: [
      'You have the right to request access to, correction of, or deletion of your personal data at any time. You may also disconnect third-party ad accounts or revoke API permissions from your dashboard.',
      'For any privacy-related questions or requests, please reach out to us at support@rimjhimai.kalaakchar.in.',
    ],
  },
];

const TERMS_SECTIONS = [
  {
    id: 'acceptance',
    title: '1. Acceptance of Terms',
    summary: 'Agreement to these terms when using Rimjhim AI.',
    paragraphs: [
      'By accessing or using Rimjhim AI (rimjhimai.kalaakchar.in and app.rimjhimai.kalaakchar.in), you agree to be bound by these Terms & Conditions. If you are using the platform on behalf of a company or organization, you represent that you have the authority to bind that entity.',
    ],
  },
  {
    id: 'services-provided',
    title: '2. Services Provided',
    summary: 'AI-powered ad management, lead workflows, and WhatsApp automation.',
    paragraphs: [
      'Rimjhim AI provides an AI-powered marketing automation platform that enables businesses to create, launch, and manage Google Ads, Meta Ads, lead generation workflows, and automated reporting through WhatsApp and web dashboards.',
    ],
    bullets: [
      'AI campaign creation and multi-channel ad orchestration.',
      'Automated lead capture, deduplication, and follow-up sequences.',
      'Real-time analytics, ROI tracking, and CRM/spreadsheet syncing.',
    ],
  },
  {
    id: 'acceptable-use',
    title: '3. Account & Acceptable Use',
    summary: 'Responsible use and compliance with ad-network policies.',
    paragraphs: [
      'You are responsible for maintaining the confidentiality of your account credentials and for all activities occurring under your account. You agree not to misuse the platform or violate any applicable laws.',
    ],
    bullets: [
      'No unauthorized scraping, reverse engineering, or disruption of platform infrastructure.',
      'Full compliance with Meta, Google, LinkedIn, and WhatsApp Business messaging & advertising policies.',
      'No transmission of spam, misleading ads, or unlawful content.',
    ],
  },
  {
    id: 'ad-spend',
    title: '4. Ad Spend & Third-Party Platforms',
    summary: 'Ad budgets are billed directly by Google, Meta, or LinkedIn.',
    paragraphs: [
      'Advertising budgets and media spend on Google Ads, Meta Ads, or LinkedIn Ads are billed directly by those respective platforms under their own terms of service. Rimjhim AI is not responsible for ad-account reviews, suspensions, or policy decisions made by third-party ad networks.',
    ],
  },
  {
    id: 'liability',
    title: '5. Limitation of Liability',
    summary: 'Service availability and liability boundaries.',
    paragraphs: [
      'To the maximum extent permitted by applicable law, Rimjhim AI is provided on an "as is" and "as available" basis without warranties of any kind. We shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the platform.',
    ],
  },
  {
    id: 'changes-contact',
    title: '6. Updates & Contact',
    summary: 'How we communicate changes and how to reach us.',
    paragraphs: [
      'We may update these Terms & Conditions from time to time to reflect product improvements or legal requirements. Continued use of the platform after updates constitutes acceptance of the revised terms. For questions, contact support@rimjhimai.kalaakchar.in.',
    ],
  },
];

export default function LegalPage({ type, onBack }) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';
  const subtitle = isPrivacy
    ? 'How Rimjhim AI collects, uses, and protects your business, campaign, and lead data.'
    : 'The rules, responsibilities, and guidelines governing your use of the Rimjhim AI platform.';
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '80vh' }}>
      {/* Top Hero Header */}
      <section
        style={{
          padding: '124px 24px 48px',
          background: 'linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)',
          borderBottom: '1px solid #E2E8F0',
        }}
      >
        <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              marginBottom: '28px',
            }}
          >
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
                boxShadow: '0 1px 2px rgba(15, 23, 42, 0.04)',
              }}
            >
              <ArrowLeft size={14} />
              <span>BACK TO HOME</span>
            </button>

            {/* Quick Switcher */}
            <div
              style={{
                display: 'inline-flex',
                backgroundColor: '#F1F5F9',
                padding: '4px',
                borderRadius: '10px',
                border: '1px solid #E2E8F0',
              }}
            >
              <a
                href="#/privacy-policy"
                style={{
                  padding: '6px 14px',
                  borderRadius: '7px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  textDecoration: 'none',
                  backgroundColor: isPrivacy ? '#FFFFFF' : 'transparent',
                  color: isPrivacy ? '#071430' : '#64748B',
                  boxShadow: isPrivacy ? '0 1px 3px rgba(15, 23, 42, 0.08)' : 'none',
                }}
              >
                Privacy Policy
              </a>
              <a
                href="#/terms-and-conditions"
                style={{
                  padding: '6px 14px',
                  borderRadius: '7px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  textDecoration: 'none',
                  backgroundColor: !isPrivacy ? '#FFFFFF' : 'transparent',
                  color: !isPrivacy ? '#071430' : '#64748B',
                  boxShadow: !isPrivacy ? '0 1px 3px rgba(15, 23, 42, 0.08)' : 'none',
                }}
              >
                Terms &amp; Conditions
              </a>
            </div>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#EFF6FF',
              border: '1px solid #BFDBFE',
              borderRadius: '999px',
              padding: '5px 12px',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.08em',
              color: '#0066FF',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            {isPrivacy ? <Shield size={13} /> : <FileText size={13} />}
            <span>RIMJHIM AI LEGAL</span>
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(34px, 4.5vw, 52px)',
              fontWeight: 400,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: '#071430',
              margin: '0 0 14px',
            }}
          >
            {title}
          </h1>

          <p
            style={{
              fontSize: '16px',
              lineHeight: 1.6,
              color: '#475569',
              maxWidth: '680px',
              margin: '0 0 22px',
            }}
          >
            {subtitle}
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '20px',
              fontFamily: 'var(--font-mono)',
              fontSize: '11.5px',
              color: '#64748B',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Calendar size={13} color="#0066FF" />
              Last updated: December 2026
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Mail size={13} color="#0066FF" />
              support@rimjhimai.kalaakchar.in
            </span>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky TOC */}
      <section style={{ padding: '48px 24px 88px' }}>
        <div
          className="legal-grid"
          style={{
            maxWidth: '1080px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'minmax(220px, 260px) minmax(0, 1fr)',
            gap: '48px',
            alignItems: 'start',
          }}
        >
          {/* Left Sticky Sidebar */}
          <aside
            className="legal-sidebar"
            style={{
              position: 'sticky',
              top: '104px',
              display: 'grid',
              gap: '20px',
            }}
          >
            <div
              style={{
                backgroundColor: '#F8FAFC',
                border: '1px solid #E2E8F0',
                borderRadius: '14px',
                padding: '18px',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10.5px',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  color: '#64748B',
                  textTransform: 'uppercase',
                  marginBottom: '12px',
                }}
              >
                On this page
              </div>
              <nav style={{ display: 'grid', gap: '6px' }}>
                {sections.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    style={{
                      textAlign: 'left',
                      background: 'transparent',
                      border: 'none',
                      padding: '6px 8px',
                      borderRadius: '6px',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13px',
                      fontWeight: 500,
                      color: '#334155',
                      cursor: 'pointer',
                      transition: 'background-color 0.15s ease, color 0.15s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#EFF6FF';
                      e.currentTarget.style.color = '#0066FF';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = '#334155';
                    }}
                  >
                    {sec.title}
                  </button>
                ))}
              </nav>
            </div>

            <div
              style={{
                backgroundColor: '#071430',
                color: '#FFFFFF',
                borderRadius: '14px',
                padding: '18px',
              }}
            >
              <div style={{ fontSize: '13.5px', fontWeight: 600, marginBottom: '6px' }}>
                Questions about {isPrivacy ? 'privacy' : 'our terms'}?
              </div>
              <p style={{ fontSize: '12.5px', color: '#CBD5E1', lineHeight: 1.5, margin: '0 0 12px' }}>
                Our team is happy to clarify any part of our legal documentation.
              </p>
              <a
                href="mailto:support@rimjhimai.kalaakchar.in"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: '#60A5FA',
                  textDecoration: 'none',
                }}
              >
                <Mail size={12} />
                <span>support@rimjhimai.kalaakchar.in</span>
              </a>
            </div>
          </aside>

          {/* Right Sections */}
          <div style={{ display: 'grid', gap: '24px' }}>
            {sections.map((sec) => (
              <article
                key={sec.id}
                id={sec.id}
                style={{
                  scrollMarginTop: '104px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '16px',
                  padding: '28px',
                  boxShadow: '0 1px 3px rgba(15, 23, 42, 0.03)',
                }}
              >
                <h2
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '19px',
                    fontWeight: 600,
                    color: '#071430',
                    margin: '0 0 6px',
                  }}
                >
                  {sec.title}
                </h2>
                <div
                  style={{
                    fontSize: '13px',
                    color: '#0066FF',
                    fontWeight: 500,
                    marginBottom: '14px',
                  }}
                >
                  {sec.summary}
                </div>

                <div style={{ display: 'grid', gap: '12px' }}>
                  {sec.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      style={{
                        fontSize: '14.5px',
                        lineHeight: 1.72,
                        color: '#475569',
                        margin: 0,
                      }}
                    >
                      {p}
                    </p>
                  ))}
                </div>

                {sec.bullets && (
                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: '16px 0 0',
                      display: 'grid',
                      gap: '10px',
                    }}
                  >
                    {sec.bullets.map((item, idx) => (
                      <li
                        key={idx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '10px',
                          fontSize: '14px',
                          lineHeight: 1.6,
                          color: '#334155',
                          backgroundColor: '#F8FAFC',
                          padding: '10px 12px',
                          borderRadius: '10px',
                          border: '1px solid #F1F5F9',
                        }}
                      >
                        <CheckCircle2
                          size={16}
                          color="#0066FF"
                          style={{ flexShrink: 0, marginTop: '3px' }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 860px) {
          .legal-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
          .legal-sidebar {
            position: static !important;
          }
        }
      `}</style>
    </div>
  );
}
