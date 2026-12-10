import React from 'react';

export function RimjhimLogo({ size = 24, variant = 'color' }) {
  if (variant === 'white') {
    return (
      <img
        src="/rimjhim-icon-white.png"
        alt="Rimjhim.ai icon"
        width={size}
        height={size}
        style={{
          width: `${size}px`,
          height: `${size}px`,
          objectFit: 'contain',
          mixBlendMode: 'screen',
          display: 'block',
          flexShrink: 0,
        }}
      />
    );
  }

  return (
    <img
      src="/rimjhim-icon.png"
      alt="Rimjhim.ai icon"
      width={size}
      height={size}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        objectFit: 'contain',
        display: 'block',
        flexShrink: 0,
      }}
    />
  );
}

export function RefoldMark({ size = 20, variant = 'color' }) {
  return <RimjhimLogo size={size} variant={variant} />;
}

export function EyebrowChipIcon() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
      <rect x="0.5" y="1" width="9" height="8" rx="1.5" fill="#0057FF" />
      <rect x="10.5" y="3" width="3" height="4" rx="0.8" fill="#00D4FF" />
    </svg>
  );
}

export function ConnectorLogo({ slug }) {
  switch (slug) {
    case 'google-ads':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-label="Google Ads">
          <path d="M10.2 3.2L2.8 16.4C2 17.8 3 19.5 4.6 19.5C5.5 19.5 6.3 19 6.7 18.2L14 5L10.2 3.2Z" fill="#FBBC04" />
          <path d="M13.8 3.2L21.2 16.4C22 17.8 21 19.5 19.4 19.5C18.5 19.5 17.7 19 17.3 18.2L10 5L13.8 3.2Z" fill="#4285F4" />
          <circle cx="5.2" cy="17.2" r="2.6" fill="#34A853" />
        </svg>
      );

    case 'meta-ads':
      return (
        <svg width="26" height="18" viewBox="0 0 28 19" fill="none" aria-label="Meta Ads">
          <path
            d="M7.2 4.5C4.3 4.5 2.2 6.8 2.2 9.5C2.2 12.2 4.3 14.5 7.2 14.5C9.8 14.5 11.6 12.2 14 9.5C16.4 6.8 18.2 4.5 20.8 4.5C23.7 4.5 25.8 6.8 25.8 9.5C25.8 12.2 23.7 14.5 20.8 14.5C18.2 14.5 16.4 12.2 14 9.5C11.6 6.8 9.8 4.5 7.2 4.5Z"
            stroke="#0081FB"
            strokeWidth="2.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'linkedin-ads':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-label="LinkedIn Ads">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
          <rect x="6.2" y="10" width="2.4" height="7.5" fill="#FFFFFF" />
          <circle cx="7.4" cy="7.2" r="1.4" fill="#FFFFFF" />
          <path
            d="M11.2 10H13.5V11.1C13.9 10.4 14.8 9.8 16 9.8C17.9 9.8 18.8 11 18.8 13.1V17.5H16.4V13.6C16.4 12.5 16 11.9 15 11.9C14.1 11.9 13.6 12.6 13.6 13.6V17.5H11.2V10Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'whatsapp':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-label="WhatsApp">
          <circle cx="12" cy="12" r="10" fill="#25D366" />
          <path
            d="M16.4 14C16.1 13.8 14.9 13.2 14.7 13.1C14.4 13 14.3 13 14.1 13.2C13.9 13.5 13.5 14 13.4 14.2C13.2 14.3 13.1 14.4 12.8 14.2C12.5 14.1 11.7 13.8 10.7 12.9C9.9 12.2 9.4 11.4 9.3 11.1C9.1 10.8 9.3 10.7 9.4 10.5C9.5 10.4 9.7 10.2 9.8 10.1C9.9 9.9 9.9 9.8 10 9.6C10.1 9.5 10.1 9.3 10 9.1C9.9 9 9.4 7.7 9.2 7.2C9 6.7 8.8 6.8 8.6 6.8H8.1C7.9 6.8 7.7 6.9 7.4 7.2C7.2 7.4 6.6 8 6.6 9.2C6.6 10.4 7.5 11.6 7.6 11.8C7.7 11.9 9.4 14.5 11.9 15.5C12.5 15.8 13 15.9 13.3 16C13.9 16.2 14.5 16.2 14.9 16.1C15.4 16 16.4 15.5 16.6 14.9C16.8 14.3 16.8 13.8 16.7 13.7C16.6 13.7 16.5 14 16.4 14Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'website':
      return (
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none" aria-label="Website">
          <circle cx="12" cy="12" r="9.5" stroke="#0066FF" strokeWidth="2" />
          <ellipse cx="12" cy="12" rx="4.2" ry="9.5" stroke="#00A8FF" strokeWidth="1.7" />
          <line x1="2.8" y1="9" x2="21.2" y2="9" stroke="#0066FF" strokeWidth="1.6" />
          <line x1="2.8" y1="15" x2="21.2" y2="15" stroke="#0066FF" strokeWidth="1.6" />
        </svg>
      );

    case 'google-analytics':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-label="Google Analytics">
          <rect x="16" y="4" width="4.2" height="16" rx="2.1" fill="#F9AB00" />
          <rect x="10" y="10" width="4.2" height="10" rx="2.1" fill="#E37400" />
          <circle cx="6.1" cy="17.9" r="2.2" fill="#E37400" />
        </svg>
      );

    case 'google-sheet':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-label="Google Sheet">
          <rect x="4" y="3" width="16" height="18" rx="2.5" fill="#0F9D58" />
          <rect x="7" y="8" width="10" height="9" rx="1" fill="#FFFFFF" />
          <line x1="7" y1="11.5" x2="17" y2="11.5" stroke="#0F9D58" strokeWidth="1.3" />
          <line x1="7" y1="14.5" x2="17" y2="14.5" stroke="#0F9D58" strokeWidth="1.3" />
          <line x1="11.5" y1="8" x2="11.5" y2="17" stroke="#0F9D58" strokeWidth="1.3" />
        </svg>
      );

    case 'gmail':
      return (
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none" aria-label="Gmail">
          <path d="M3 7.5V17.5C3 18.3 3.7 19 4.5 19H6.5V10.8L12 14.8L17.5 10.8V19H19.5C20.3 19 21 18.3 21 17.5V7.5L12 14L3 7.5Z" fill="#EA4335" />
          <path d="M3 7.5C3 6.2 4.5 5.5 5.5 6.3L12 11.2L18.5 6.3C19.5 5.5 21 6.2 21 7.5L17.5 10.8L12 14.8L6.5 10.8L3 7.5Z" fill="#FBBC05" />
        </svg>
      );

    case 'crm-systems':
    default:
      return (
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none" aria-label="CRM Systems">
          <circle cx="12" cy="8" r="3.2" fill="#0057FF" />
          <path d="M6.5 18.5C6.5 15.5 8.9 13.5 12 13.5C15.1 13.5 17.5 15.5 17.5 18.5" stroke="#00A8FF" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="5.5" cy="11" r="2" fill="#00D4FF" />
          <circle cx="18.5" cy="11" r="2" fill="#00D4FF" />
        </svg>
      );
  }
}
