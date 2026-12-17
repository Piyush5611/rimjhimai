import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function PurpleQuoteMark() {
  return (
    <svg width="24" height="18" viewBox="0 0 24 18" fill="none" aria-hidden="true">
      <path
        d="M5.6 17.5C2.5 17.5 0.5 15.2 0.5 12C0.5 7.4 3.6 3.1 8.8 0.5L10.3 2.9C7.3 4.6 5.7 6.8 5.4 9.1C6.1 8.9 6.8 8.9 7.4 9.1C9.5 9.6 10.8 11.4 10.8 13.5C10.8 15.8 8.7 17.5 5.6 17.5ZM18.4 17.5C15.3 17.5 13.3 15.2 13.3 12C13.3 7.4 16.4 3.1 21.6 0.5L23.1 2.9C20.1 4.6 18.5 6.8 18.2 9.1C18.9 8.9 19.6 8.9 20.2 9.1C22.3 9.6 23.6 11.4 23.6 13.5C23.6 15.8 21.5 17.5 18.4 17.5Z"
        fill="#0066FF"
      />
    </svg>
  );
}

function AuthorPortrait({ avatarKey, name }) {
  if (avatarKey === 'sneha') {
    return (
      <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-label={name}>
        <circle cx="21" cy="21" r="21" fill="#E0E7FF" />
        {/* Hair */}
        <path
          d="M11 22C11 13.5 15.2 9 21 9C26.8 9 31 13.5 31 22V32H11V22Z"
          fill="#1E1B4B"
        />
        {/* Shoulders / blazer */}
        <path
          d="M8.5 39C9.8 33.2 14.6 30 21 30C27.4 30 32.2 33.2 33.5 39H8.5Z"
          fill="#312E81"
        />
        <path d="M18 30L21 35L24 30H18Z" fill="#FFFFFF" />
        {/* Neck & Face */}
        <rect x="18.2" y="25" width="5.6" height="6" rx="2.5" fill="#F1C29B" />
        <ellipse cx="21" cy="19.5" rx="6.2" ry="7.4" fill="#F4C7A1" />
        {/* Hair bangs */}
        <path d="M14.5 18C15.8 13.5 26.2 13.5 27.5 18C25.2 15.5 16.8 15.5 14.5 18Z" fill="#1E1B4B" />
        <circle cx="18.6" cy="19.5" r="0.9" fill="#1E293B" />
        <circle cx="23.4" cy="19.5" r="0.9" fill="#1E293B" />
        <path d="M19 22.8C20.2 23.8 21.8 23.8 23 22.8" stroke="#9A3412" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    );
  }

  const jacket = avatarKey === 'rohit' ? '#334155' : '#1E3A8A';
  const skin = avatarKey === 'rohit' ? '#EAB68B' : '#F2C199';
  const bg = avatarKey === 'rohit' ? '#DBEAFE' : '#EDE9FE';

  return (
    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-label={name}>
      <circle cx="21" cy="21" r="21" fill={bg} />
      {/* Shoulders / Suit */}
      <path
        d="M8 39C9.5 33 14.5 29.8 21 29.8C27.5 29.8 32.5 33 34 39H8Z"
        fill={jacket}
      />
      <path d="M17.5 30L21 36L24.5 30H17.5Z" fill="#FFFFFF" />
      {/* Neck & Head */}
      <rect x="18.2" y="25" width="5.6" height="6" rx="2.4" fill={skin} />
      <ellipse cx="21" cy="19" rx="6.3" ry="7.4" fill={skin} />
      {/* Short hair */}
      <path
        d="M14.5 17.5C14.5 12.6 17.3 10.5 21 10.5C24.7 10.5 27.5 12.6 27.5 17.5C26 14.8 16 14.8 14.5 17.5Z"
        fill="#1E293B"
      />
      <circle cx="18.6" cy="19.2" r="0.9" fill="#0F172A" />
      <circle cx="23.4" cy="19.2" r="0.9" fill="#0F172A" />
      <path d="M19 22.6C20.2 23.6 21.8 23.6 23 22.6" stroke="#7C2D12" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

const OUTCOME_BADGES = ['3X Site Visits', 'Instant Replies', 'Lower CPL'];

export default function TestimonialsSection({ testimonials = [] }) {
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const pausedRef = useRef(false);
  const [isStepping, setIsStepping] = useState(false);

  const cardStep = 384; // 360px card + 24px gap
  const singleSetWidth = testimonials.length * cardStep;

  useEffect(() => {
    if (!singleSetWidth) return;
    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      if (!pausedRef.current && trackRef.current) {
        offsetRef.current -= 38 * dt;
        if (offsetRef.current <= -singleSetWidth) {
          offsetRef.current += singleSetWidth;
        }
        trackRef.current.style.transform = `translateX(${offsetRef.current}px)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [singleSetWidth]);

  if (!testimonials.length) return null;

  const handleSlide = (dir) => {
    if (!singleSetWidth || !trackRef.current) return;
    setIsStepping(true);
    let next = offsetRef.current + dir * cardStep;
    if (next > 0) next -= singleSetWidth;
    if (next <= -singleSetWidth) next += singleSetWidth;
    offsetRef.current = next;
    trackRef.current.style.transform = `translateX(${next}px)`;
    setTimeout(() => setIsStepping(false), 380);
  };

  const loopItems = [...testimonials, ...testimonials, ...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      aria-label="Loved by Real Estate Professionals"
      className="section-pad"
      style={{
        width: '100%',
        background: 'linear-gradient(180deg, #F8FBFF 0%, #F1F6FC 100%)',
        padding: '84px 24px 88px',
        borderTop: '1px solid #E8F0FA',
      }}
    >
      <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '38px' }}>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(34px, 3.8vw, 44px)',
              fontWeight: 400,
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
              color: '#111315',
              margin: '0 0 10px',
            }}
          >
            Loved by Businesses. Built for Growth.
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '14.5px',
              lineHeight: 1.55,
              color: '#475569',
              margin: 0,
            }}
          >
            See how businesses are using Rimjhim AI to simplify advertising, connect with customers and grow their business.

          </p>
        </div>

        {/* Infinite Right-to-Left Auto-Scrolling Feedback Marquee */}
        <div
          className="testimonials-marquee-wrap"
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
          style={{
            width: '100%',
            overflow: 'hidden',
            maskImage:
              'linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)',
            padding: '8px 0 12px',
          }}
        >
          <div
            ref={trackRef}
            style={{
              display: 'flex',
              alignItems: 'stretch',
              gap: '24px',
              width: 'max-content',
              transition: isStepping ? 'transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
            }}
          >
            {loopItems.map((item, idx) => {
              const origIdx = idx % testimonials.length;
              return (
                <article
                  key={`${item.slug}-${idx}`}
                  style={{
                    width: '360px',
                    flexShrink: 0,
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #EAEAF2',
                    borderRadius: '14px',
                    padding: '24px 24px 22px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '22px',
                    boxShadow: '0 6px 24px rgba(15, 23, 42, 0.035)',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '14px',
                      }}
                    >
                      <PurpleQuoteMark />
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <span
                          style={{
                            fontSize: '11px',
                            letterSpacing: '1px',
                            color: '#F59E0B',
                          }}
                          aria-label="5 out of 5 stars"
                        >
                          ★★★★★
                        </span>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '10px',
                            fontWeight: 600,
                            color: '#0057FF',
                            backgroundColor: '#EBF5FF',
                            border: '1px solid #C7E3FF',
                            borderRadius: '999px',
                            padding: '2px 8px',
                          }}
                        >
                          {item.badge || OUTCOME_BADGES[origIdx % OUTCOME_BADGES.length]}
                        </span>
                      </div>
                    </div>
                    <p
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '14px',
                        lineHeight: 1.62,
                        color: '#334155',
                        margin: 0,
                      }}
                    >
                      {item.quote}
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '999px',
                        overflow: 'hidden',
                        flexShrink: 0,
                        border: '1px solid #E2E8F0',
                      }}
                    >
                      <AuthorPortrait avatarKey={item.avatar_key} name={item.author_name} />
                    </div>
                    <div style={{ lineHeight: 1.3 }}>
                      <div
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '13.5px',
                          fontWeight: 700,
                          color: '#0F172A',
                        }}
                      >
                        {item.author_name}
                      </div>
                      <div
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '12px',
                          color: '#64748B',
                        }}
                      >
                        {item.author_role}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Centered Left / Right Navigation Buttons */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            marginTop: '24px',
          }}
        >
          <button
            type="button"
            aria-label="Previous feedback"
            onClick={() => handleSlide(1)}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '999px',
              backgroundColor: '#FFFFFF',
              border: '1px solid #DCE5F2',
              color: '#071430',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.06)',
              transition: 'background-color 0.15s ease, border-color 0.15s ease',
            }}
          >
            <ChevronLeft size={18} />
          </button>

          <button
            type="button"
            aria-label="Next feedback"
            onClick={() => handleSlide(-1)}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '999px',
              backgroundColor: '#FFFFFF',
              border: '1px solid #DCE5F2',
              color: '#071430',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.06)',
              transition: 'background-color 0.15s ease, border-color 0.15s ease',
            }}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes testimonials-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .testimonials-marquee-track {
          animation: testimonials-scroll 32s linear infinite;
        }
        .testimonials-marquee-wrap:hover .testimonials-marquee-track {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
