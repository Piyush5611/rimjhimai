import React from 'react';
import { ArrowLeft, Shield, FileText } from 'lucide-react';

const PRIVACY_SECTIONS = [
  {
    title: '1. Information We Collect',
    body: 'When you interact with Rimjhim AI, request a demo, or connect your marketing channels (such as WhatsApp, Google Ads, Meta Ads, LinkedIn Ads, or CRM systems), we collect information you provide directly—including your name, phone number, email address, company name, and campaign preferences—as well as technical usage data required to operate and improve our services.',
  },
  {
    title: '2. How We Use Your Information',
    body: 'We use the collected information to deliver AI-powered ad creation, campaign management, lead tracking, and automated reporting through WhatsApp; respond to demo and support requests; maintain platform security; and improve our automation workflows.',
  },
  {
    title: '3. Third-Party Integrations & Data Sharing',
    body: 'Rimjhim AI integrates with third-party platforms (including Meta, Google, LinkedIn, WhatsApp Business API, and your chosen CRM) solely at your direction. We do not sell your personal data or customer lead lists to third parties. Data is shared only with authorized service providers necessary to run the platform or when required by law.',
  },
  {
    title: '4. Data Security & Retention',
    body: 'We implement industry-standard encryption in transit and at rest, access controls, and monitoring to protect your business and lead data. We retain your information only for as long as your account is active or as needed to fulfill the purposes outlined in this policy.',
  },
  {
    title: '5. Your Rights & Contact',
    body: 'You may request access to, correction of, or deletion of your personal data at any time by contacting our team at support@rimjhimai.kalaakchar.in.',
  },
];

const TERMS_SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: 'By accessing or using Rimjhim AI (rimjhimai.kalaakchar.in and app.rimjhimai.kalaakchar.in), you agree to be bound by these Terms & Conditions. If you are using the platform on behalf of a business, you represent that you have the authority to bind that entity.',
  },
  {
    title: '2. Services Provided',
    body: 'Rimjhim AI provides an AI-powered marketing automation platform that enables businesses to create, launch, and manage Google Ads, Meta Ads, and lead workflows via WhatsApp and web dashboards.',
  },
  {
    title: '3. Account & Acceptable Use',
    body: 'You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account. You agree not to use Rimjhim AI for spam, unlawful advertising, or any activity that violates Meta, Google, LinkedIn, or WhatsApp policies.',
  },
  {
    title: '4. Ad Spend & Third-Party Platforms',
    body: 'Advertising budgets and ad-network fees (such as Google Ads or Meta Ads) are billed directly by the respective ad platforms according to their terms. Rimjhim AI is not responsible for ad-account suspensions or policy decisions made by third-party networks.',
  },
  {
    title: '5. Limitation of Liability',
    body: 'To the maximum extent permitted by applicable law, Rimjhim AI is provided on an "as is" basis without warranties of any kind. We shall not be liable for any indirect, incidental, or consequential damages arising from your use of the service.',
  },
  {
    title: '6. Changes & Contact',
    body: 'We may update these Terms & Conditions from time to time. Continued use of the platform after changes constitutes acceptance. For questions, contact us at support@rimjhimai.kalaakchar.in.',
  },
];

export default function LegalPage({ type, onBack }) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';
  const subtitle = isPrivacy
    ? 'How Rimjhim AI collects, uses, and protects your business and marketing data.'
    : 'The rules and guidelines governing your use of the Rimjhim AI platform.';
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  return (
    <section
      style={{
        padding: '132px 24px 88px',
        backgroundColor: '#FFFFFF',
        minHeight: '72vh',
      }}
    >
      <div style={{ maxWidth: '820px', margin: '0 auto' }}>
        <button
          type="button"
          onClick={onBack}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: '#F8FAFC',
            border: '1px solid #E2E8F0',
            borderRadius: '8px',
            padding: '8px 14px',
            fontFamily: 'var(--font-mono)',
            fontSize: '11.5px',
            fontWeight: 500,
            color: '#071430',
            cursor: 'pointer',
            marginBottom: '28px',
          }}
        >
          <ArrowLeft size={14} />
          <span>BACK TO HOME</span>
        </button>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.08em',
            color: '#0066FF',
            textTransform: 'uppercase',
            marginBottom: '12px',
          }}
        >
          {isPrivacy ? <Shield size={14} /> : <FileText size={14} />}
          <span>RIMJHIM AI LEGAL</span>
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(32px, 4.5vw, 48px)',
            fontWeight: 400,
            lineHeight: 1.12,
            letterSpacing: '-0.02em',
            color: '#071430',
            margin: '0 0 14px',
          }}
        >
          {title}
        </h1>

        <p
          style={{
            fontSize: '15.5px',
            lineHeight: 1.6,
            color: '#475569',
            margin: '0 0 10px',
          }}
        >
          {subtitle}
        </p>

        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11.5px',
            color: '#94A3B8',
            paddingBottom: '28px',
            borderBottom: '1px solid #E2E8F0',
            marginBottom: '32px',
          }}
        >
          Last updated: December 2026
        </div>

        <div style={{ display: 'grid', gap: '28px' }}>
          {sections.map((sec) => (
            <div key={sec.title}>
              <h2
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#071430',
                  margin: '0 0 8px',
                }}
              >
                {sec.title}
              </h2>
              <p
                style={{
                  fontSize: '14.5px',
                  lineHeight: 1.72,
                  color: '#475569',
                  margin: 0,
                }}
              >
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
