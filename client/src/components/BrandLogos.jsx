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
          <line x1="12" y1="5.2" x2="5.5" y2="17.2" stroke="#FBBC04" strokeWidth="5.4" strokeLinecap="round" />
          <line x1="12" y1="5.2" x2="18.5" y2="17.2" stroke="#4285F4" strokeWidth="5.4" strokeLinecap="round" />
          <circle cx="5.5" cy="17.2" r="2.8" fill="#34A853" />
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
        <svg width="22" height="24" viewBox="0 0 24 26" fill="none" aria-label="Google Sheet">
          <path d="M5 2C3.9 2 3 2.9 3 4V22C3 23.1 3.9 24 5 24H19C20.1 24 21 23.1 21 22V8L15 2H5Z" fill="#0F9D58" />
          <path d="M15 2V8H21L15 2Z" fill="#87CEAC" />
          <path d="M15 8L21 14V8H15Z" fill="#0B8043" opacity="0.35" />
          <rect x="6.5" y="11" width="11" height="8.5" rx="0.8" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
          <line x1="6.5" y1="15.2" x2="17.5" y2="15.2" stroke="#FFFFFF" strokeWidth="1.3" />
          <line x1="11.2" y1="11" x2="11.2" y2="19.5" stroke="#FFFFFF" strokeWidth="1.3" />
        </svg>
      );

    case 'gmail':
      return (
        <svg width="24" height="20" viewBox="0 0 24 18" fill="none" aria-label="Gmail">
          <path d="M1.5 4.2V15.5C1.5 16.3 2.2 17 3 17H6V8.6L1.5 4.2Z" fill="#4285F4" />
          <path d="M22.5 4.2V15.5C22.5 16.3 21.8 17 21 17H18V8.6L22.5 4.2Z" fill="#34A853" />
          <path d="M18 8.6V3L12 7.5L6 3V8.6L12 13.1L18 8.6Z" fill="#EA4335" />
          <path d="M18 3V8.6L22.5 4.2C22.5 2.4 20.5 1.3 19 2.3L18 3Z" fill="#FBBC04" />
          <path d="M6 3V8.6L1.5 4.2C1.5 2.4 3.5 1.3 5 2.3L6 3Z" fill="#C5221F" />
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
