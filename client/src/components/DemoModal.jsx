import React, { useEffect, useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

export default function DemoModal({ isOpen, sourceCta, onClose, onSubmitted }) {
  const [form, setForm] = useState({
    fullName: '',
    phoneNumber: '',
    workEmail: '',
    company: '',
    requirements: '',
  });
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const frame = requestAnimationFrame(() => setEntered(true));
      return () => cancelAnimationFrame(frame);
    }
    setEntered(false);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.fullName.trim() || !form.phoneNumber.trim() || !form.company.trim()) {
      setError('Name, phone number, and company / business name are required.');
      return;
    }

    const demoRecord = {
      id: Date.now(),
      full_name: form.fullName.trim(),
      phone_number: form.phoneNumber.trim(),
      work_email: form.workEmail.trim(),
      company: form.company.trim(),
      requirements: form.requirements.trim(),
      source_cta: sourceCta,
    };

    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'demo',
          fullName: demoRecord.full_name,
          phoneNumber: demoRecord.phone_number,
          workEmail: demoRecord.work_email,
          company: demoRecord.company,
          requirements: demoRecord.requirements,
          sourceCta,
        }),
      });
    } catch {
      // Fallback gracefully if mail server is unreachable
    }
    setResult({ demo: demoRecord });
    onSubmitted?.(demoRecord);
  };

  const resetAndClose = () => {
    setEntered(false);
    setTimeout(() => {
      setResult(null);
      setError('');
      onClose();
    }, 220);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Rimjhim.ai Request Form"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.36)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        zIndex: 100,
        opacity: entered ? 1 : 0,
        transition: 'opacity 0.22s ease',
      }}
      onClick={resetAndClose}
    >
      {/* Stacked Card Wrapper */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '450px',
          opacity: entered ? 1 : 0,
          transform: entered ? 'scale(1) translateY(0)' : 'scale(0.94) translateY(14px)',
          transition:
            'opacity 0.24s cubic-bezier(0.22, 1, 0.36, 1), transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Tilted Back Card (matching reference) */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '24px',
            backgroundColor: 'rgba(255, 255, 255, 0.72)',
            boxShadow: '0 20px 50px rgba(15, 23, 42, 0.12)',
            transform: 'rotate(-3.2deg)',
            zIndex: 0,
          }}
        />

        {/* Foreground White Card */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            backgroundColor: '#FFFFFF',
            borderRadius: '24px',
            boxShadow: '0 24px 64px rgba(15, 23, 42, 0.18)',
            padding: '34px 32px 30px',
          }}
        >
          {/* Circular Close Button */}
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              border: 'none',
              backgroundColor: '#B8BDC4',
              borderRadius: '999px',
              width: '26px',
              height: '26px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
            }}
          >
            <X size={14} strokeWidth={2.5} />
          </button>

          {result ? (
            <div style={{ textAlign: 'center', padding: '18px 8px' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  margin: '0 auto 14px',
                  borderRadius: '999px',
                  backgroundColor: '#E9FCCB',
                  color: '#166534',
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
                  color: '#111315',
                }}
              >
                Request Received
              </h2>
              <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: 1.55, margin: '0 0 22px' }}>
                Thanks, <strong>{result.demo.full_name}</strong>. Our team will reach out to{' '}
                <strong>{result.demo.company}</strong> shortly.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                style={{
                  background: 'linear-gradient(90deg, #0057FF 0%, #0088FF 100%)',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '11px 28px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13.5px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  boxShadow: '0 8px 20px rgba(0, 102, 255, 0.25)',
                }}
              >
                Done
              </button>
            </div>
          ) : (
            <>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10.5px',
                  fontWeight: 600,
                  letterSpacing: '0.09em',
                  color: '#64748B',
                  marginBottom: '8px',
                  textTransform: 'uppercase',
                }}
              >
                {sourceCta === 'book_a_demo' ? 'Book a Demo' : 'Get Started'}
              </div>

              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '28px',
                  fontWeight: 400,
                  lineHeight: 1.15,
                  margin: '0 0 20px',
                  color: '#111315',
                }}
              >
                Book Your Free Demo
              </h2>

              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '16px' }}>
                <div
                  className="demo-form-row"
                  style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}
                >
                  <label style={labelStyle}>
                    <span>Name *</span>
                    <input
                      id="demo-full-name"
                      name="fullName"
                      required
                      type="text"
                      placeholder="Rahul Sharma"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      style={inputStyle}
                    />
                  </label>

                  <label style={labelStyle}>
                    <span>Phone *</span>
                    <input
                      id="demo-phone-number"
                      name="phoneNumber"
                      required
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phoneNumber}
                      onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
                      style={inputStyle}
                    />
                  </label>
                </div>

                <label style={labelStyle}>
                  <span>Email (Optional)</span>
                  <input
                    id="demo-work-email"
                    name="workEmail"
                    type="email"
                    placeholder="rahul@sharmabuilders.in"
                    value={form.workEmail}
                    onChange={(e) => setForm({ ...form, workEmail: e.target.value })}
                    style={inputStyle}
                  />
                </label>

                <label style={labelStyle}>
                  <span>Company / Business Name *</span>
                  <input
                    id="demo-company"
                    name="company"
                    required
                    type="text"
                    placeholder="Sharma Realty Pvt. Ltd."
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    style={inputStyle}
                  />
                </label>

                <label style={labelStyle}>
                  <span>Requirements (Optional)</span>
                  <textarea
                    id="demo-requirements"
                    name="requirements"
                    rows={2}
                    placeholder="Share your goals or ad channels..."
                    value={form.requirements}
                    onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                </label>

                {error && (
                  <div
                    style={{
                      fontSize: '12px',
                      color: '#B91C1C',
                      backgroundColor: '#FEF2F2',
                      border: '1px solid #FECACA',
                      borderRadius: '8px',
                      padding: '8px 10px',
                    }}
                  >
                    {error}
                  </div>
                )}

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: '14px',
                    marginTop: '8px',
                  }}
                >
                  <button
                    type="button"
                    onClick={resetAndClose}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      padding: '8px 10px',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13.5px',
                      fontWeight: 500,
                      color: '#334155',
                    }}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    style={{
                      background: 'linear-gradient(90deg, #0057FF 0%, #0088FF 100%)',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '12px',
                      padding: '11px 28px',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13.5px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      boxShadow: '0 8px 20px rgba(0, 102, 255, 0.25)',
                    }}
                  >
                    Submit
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const labelStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '7px',
  fontSize: '12.5px',
  fontWeight: 500,
  color: '#374151',
};

const inputStyle = {
  width: '100%',
  padding: '12px 14px',
  borderRadius: '10px',
  border: '1px solid #E2E8F0',
  backgroundColor: '#F8FAFC',
  fontSize: '13.5px',
  fontFamily: 'var(--font-sans)',
  color: '#111827',
  outline: 'none',
};
