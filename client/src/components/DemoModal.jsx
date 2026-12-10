import React, { useState } from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';

export default function DemoModal({ isOpen, sourceCta, onClose, onSubmitted }) {
  const [form, setForm] = useState({
    fullName: '',
    workEmail: '',
    company: '',
    teamSize: '11-50',
    targetIntegrations: 'Salesforce, NetSuite, Workday',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!form.fullName.trim() || !form.workEmail.trim() || !form.company.trim()) {
      setError('Full name, work email, and company are required.');
      return;
    }

    const demoRecord = {
      id: Date.now(),
      full_name: form.fullName.trim(),
      work_email: form.workEmail.trim(),
      company: form.company.trim(),
      team_size: form.teamSize,
      target_integrations: form.targetIntegrations,
      notes: form.notes,
      source_cta: sourceCta,
    };

    setResult({ demo: demoRecord });
    onSubmitted?.(demoRecord);
  };

  const resetAndClose = () => {
    setResult(null);
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book a Rimjhim.ai Demo"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(17, 24, 39, 0.45)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        zIndex: 100,
      }}
      onClick={resetAndClose}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '480px',
          backgroundColor: '#FFFFFF',
          borderRadius: '10px',
          border: '1px solid #E5E7EB',
          boxShadow: '0 24px 64px rgba(15, 23, 42, 0.18)',
          padding: '28px',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
            border: 'none',
            background: '#F3F4F6',
            borderRadius: '6px',
            width: '30px',
            height: '30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#4B5563',
          }}
        >
          <X size={16} />
        </button>

        {result ? (
          <div style={{ textAlign: 'center', padding: '16px 8px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                margin: '0 auto 14px',
                borderRadius: '999px',
                backgroundColor: '#ECFCCB',
                color: '#3F6212',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <CheckCircle2 size={26} />
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '28px',
                fontWeight: 400,
                margin: '0 0 8px',
              }}
            >
              Demo Request Confirmed
            </h2>
            <p style={{ fontSize: '14px', color: '#4B5563', lineHeight: 1.55, margin: '0 0 18px' }}>
              Thanks, <strong>{result.demo.full_name}</strong>. Your request for{' '}
              <strong>{result.demo.company}</strong> has been received. Our team will reach out
              shortly.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              style={{
                backgroundColor: '#141619',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '4px',
                padding: '10px 22px',
                fontFamily: 'var(--font-mono)',
                fontSize: '11.5px',
                letterSpacing: '0.08em',
              }}
            >
              DONE
            </button>
          </div>
        ) : (
          <>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                letterSpacing: '0.08em',
                color: '#0057FF',
                marginBottom: '6px',
              }}
            >
              {sourceCta === 'book_a_demo' ? 'BOOK A DEMO' : 'REQUEST A DEMO'}
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '29px',
                fontWeight: 400,
                margin: '0 0 6px',
                color: '#111315',
              }}
            >
              Ship integrations without the queue
            </h2>
            <p style={{ fontSize: '13.5px', color: '#6B7280', margin: '0 0 20px', lineHeight: 1.5 }}>
              Tell us which ERP, CRM, or automation connectors your team needs to launch.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '12px' }}>
              <label style={labelStyle}>
                <span>Full Name *</span>
                <input
                  id="demo-full-name"
                  name="fullName"
                  required
                  type="text"
                  placeholder="Alex Rivera"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  style={inputStyle}
                />
              </label>

              <div className="demo-form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <label style={labelStyle}>
                  <span>Work Email *</span>
                  <input
                    id="demo-work-email"
                    name="workEmail"
                    required
                    type="email"
                    placeholder="alex@company.com"
                    value={form.workEmail}
                    onChange={(e) => setForm({ ...form, workEmail: e.target.value })}
                    style={inputStyle}
                  />
                </label>

                <label style={labelStyle}>
                  <span>Company *</span>
                  <input
                    id="demo-company"
                    name="company"
                    required
                    type="text"
                    placeholder="Acme Corp"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    style={inputStyle}
                  />
                </label>
              </div>

              <div className="demo-form-row" style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '12px' }}>
                <label style={labelStyle}>
                  <span>Team Size</span>
                  <select
                    id="demo-team-size"
                    name="teamSize"
                    value={form.teamSize}
                    onChange={(e) => setForm({ ...form, teamSize: e.target.value })}
                    style={inputStyle}
                  >
                    <option value="1-10">1-10</option>
                    <option value="11-50">11-50</option>
                    <option value="51-250">51-250</option>
                    <option value="250+">250+</option>
                  </select>
                </label>

                <label style={labelStyle}>
                  <span>Target Systems</span>
                  <input
                    id="demo-target-integrations"
                    name="targetIntegrations"
                    type="text"
                    value={form.targetIntegrations}
                    onChange={(e) => setForm({ ...form, targetIntegrations: e.target.value })}
                    style={inputStyle}
                  />
                </label>
              </div>

              <label style={labelStyle}>
                <span>Notes</span>
                <textarea
                  id="demo-notes"
                  name="notes"
                  rows={2}
                  placeholder="Any bottlenecks with auth, rate limits, or schema sync?"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </label>

              {error && (
                <div
                  style={{
                    fontSize: '12.5px',
                    color: '#B91C1C',
                    backgroundColor: '#FEF2F2',
                    border: '1px solid #FECACA',
                    borderRadius: '6px',
                    padding: '8px 10px',
                  }}
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                style={{
                  marginTop: '4px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  background: 'linear-gradient(90deg, #071430 0%, #0047FF 100%)',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '12px 18px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11.5px',
                  letterSpacing: '0.08em',
                  opacity: submitting ? 0.7 : 1,
                }}
              >
                <span>{submitting ? 'SAVING TO MYSQL...' : 'SUBMIT REQUEST'}</span>
                <ArrowRight size={14} />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

const labelStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '5px',
  fontSize: '12px',
  fontWeight: 500,
  color: '#374151',
};

const inputStyle = {
  width: '100%',
  padding: '9px 11px',
  borderRadius: '5px',
  border: '1px solid #D1D5DB',
  fontSize: '13.5px',
  fontFamily: 'var(--font-sans)',
  color: '#111827',
  outline: 'none',
};
