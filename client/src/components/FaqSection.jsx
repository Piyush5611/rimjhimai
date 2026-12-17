import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    q: '1. What is Rimjhim AI?',
    a: 'Rimjhim AI is your AI-powered marketing manager that helps you create, launch and manage Google Ads and Meta Ads campaigns directly through WhatsApp. From campaign creation to lead tracking and performance reports, everything is just a chat away.',
  },
  {
    q: '2. How does Rimjhim AI work?',
    a: 'Simply connect your Google Ads and Meta Ads accounts, then tell Rimjhim AI what you want to achieve through WhatsApp. It helps you create campaigns, set budgets, launch ads, monitor performance and manage your marketing through simple conversations.',
  },
  {
    q: '3. Can Rimjhim AI create and launch ad campaigns?',
    a: 'Yes! Just describe your business, advertising goals, target audience and budget. Rimjhim AI helps you set up Google Ads and Meta Ads campaigns and launch them without navigating complicated advertising dashboards.',
  },
  {
    q: '4. Can I manage my Google Ads and Meta Ads through WhatsApp?',
    a: 'Absolutely! You can use simple WhatsApp messages to check campaign performance, adjust budgets, manage campaigns, pause ads and get important advertising updates.',
  },
  {
    q: '5. Do I need digital marketing experience to use Rimjhim AI?',
    a: "Not at all! You don't need to be a marketing expert. Simply tell Rimjhim AI what you want to achieve, and your AI marketing assistant helps you with the advertising process step by step.",
  },
  {
    q: '6. Can Rimjhim AI track leads and campaign performance?',
    a: 'Yes! Track your leads, ad spend, clicks, conversions and campaign performance from your dashboard. You can also get performance updates and marketing reports through WhatsApp.',
  },
  {
    q: '7. Who can use Rimjhim AI?',
    a: 'Rimjhim AI is built for business owners, startups, e-commerce brands, marketing agencies and growing businesses that want to run ads and manage their marketing without the complexity of traditional advertising platforms.',
  },
  {
    q: '8. How do I get started with Rimjhim AI?',
    a: 'Getting started is easy! Sign up for Rimjhim AI, connect your advertising accounts and start chatting with your AI marketing assistant. Create your first campaign and take control of your marketing through WhatsApp.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="section-pad"
      style={{
        width: '100%',
        backgroundColor: '#FFFFFF',
        padding: '84px 24px 88px',
        borderTop: '1px solid #EEF2F7',
      }}
    >
      <div style={{ maxWidth: '860px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              backgroundColor: '#EFF6FF',
              border: '1px solid #BFDBFE',
              borderRadius: '999px',
              padding: '5px 14px',
              marginBottom: '16px',
            }}
          >
            <HelpCircle size={13} color="#0066FF" />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10.5px',
                fontWeight: 600,
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                color: '#0066FF',
              }}
            >
              FAQ
            </span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(32px, 3.8vw, 44px)',
              fontWeight: 400,
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
              color: '#111315',
              margin: '0 0 12px',
            }}
          >
            Frequently Asked Questions
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '15px',
              lineHeight: 1.6,
              color: '#475569',
              maxWidth: '560px',
              margin: '0 auto',
            }}
          >
            Everything you need to know about Rimjhim AI and how it makes marketing easier.
          </p>
        </div>

        {/* Accordion List */}
        <div style={{ display: 'grid', gap: '12px' }}>
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                style={{
                  border: isOpen ? '1px solid #BFDBFE' : '1px solid #E2E8F0',
                  borderRadius: '14px',
                  backgroundColor: isOpen ? '#F8FBFF' : '#FFFFFF',
                  boxShadow: isOpen ? '0 8px 24px rgba(0, 102, 255, 0.06)' : '0 1px 3px rgba(15, 23, 42, 0.02)',
                  transition: 'border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease',
                  overflow: 'hidden',
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    background: 'transparent',
                    border: 'none',
                    padding: '18px 22px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                    cursor: 'pointer',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '15.5px',
                      fontWeight: 600,
                      color: '#071430',
                      lineHeight: 1.4,
                    }}
                  >
                    {item.q}
                  </span>
                  <span
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '999px',
                      backgroundColor: isOpen ? '#0066FF' : '#F1F5F9',
                      color: isOpen ? '#FFFFFF' : '#475569',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'background-color 0.2s ease, color 0.2s ease',
                    }}
                  >
                    <ChevronDown
                      size={16}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div
                    style={{
                      padding: '0 22px 20px',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '14.5px',
                      lineHeight: 1.68,
                      color: '#475569',
                    }}
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
