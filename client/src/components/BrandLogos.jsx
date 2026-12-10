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
    case 'oracle':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-label="Oracle">
          <rect
            x="3"
            y="7.5"
            width="18"
            height="9"
            rx="4.5"
            stroke="#EA1B22"
            strokeWidth="2.6"
          />
        </svg>
      );

    case 'workday':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-label="Workday">
          <path
            d="M5.5 8.2C7.6 5.4 16.4 5.4 18.5 8.2"
            stroke="#F59E0B"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M5.2 10.5L7.6 17.8L10.3 11.8L13.1 17.8L15.6 10.5"
            stroke="#0875E1"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(1.5, 0)"
          />
        </svg>
      );

    case 'netsuite':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-label="NetSuite">
          <rect x="4" y="4" width="6.5" height="6.5" rx="1" fill="#1E3A5F" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1" fill="#1E3A5F" />
          <path d="M10.5 4H14L19.5 13.5H13.5L10.5 8.5V4Z" fill="#0F766E" />
          <path d="M4.5 10.5H10.5L13.5 15.5V20H10L4.5 10.5Z" fill="#3B82F6" />
        </svg>
      );

    case 'box':
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-label="Cloud Storage">
          <circle cx="14" cy="14" r="12" fill="#38BDF8" />
          <path
            d="M9.5 16.2C8.4 16.2 7.5 15.3 7.5 14.2C7.5 13.2 8.25 12.35 9.2 12.22C9.65 10.65 11.08 9.5 12.8 9.5C14.85 9.5 16.5 11.15 16.5 13.2C16.5 13.33 16.49 13.45 16.47 13.58C17.6 13.72 18.5 14.68 18.5 15.85C18.5 17.12 17.47 18.15 16.2 18.15H9.5"
            fill="white"
          />
        </svg>
      );

    case 'jira':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-label="Jira">
          <path
            d="M12.2 3.5L19.5 10.8C20 11.3 20 12.1 19.5 12.6L14.2 17.9L8.9 12.6L12.2 9.3V3.5Z"
            fill="#2684FF"
          />
          <path
            d="M8.9 12.6L14.2 17.9L10.9 21.2C10.4 21.7 9.6 21.7 9.1 21.2L4.5 16.6C4 16.1 4 15.3 4.5 14.8L8.9 12.6Z"
            fill="#0052CC"
          />
        </svg>
      );

    case 'salesforce':
      return (
        <svg width="26" height="22" viewBox="0 0 32 24" fill="none" aria-label="Salesforce">
          <path
            d="M13.2 5.2C14.4 3.9 16.1 3.1 18 3.1C21.3 3.1 24 5.5 24.4 8.7C26.9 9.2 28.8 11.4 28.8 14.1C28.8 17.1 26.4 19.5 23.4 19.5H8.8C5.6 19.5 3 16.9 3 13.7C3 10.8 5.2 8.4 8 8C8.8 5.9 10.9 4.5 13.2 5.2Z"
            fill="#00A1E0"
          />
        </svg>
      );

    case 'slack':
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-label="Slack">
          <rect x="10" y="3" width="2.8" height="7" rx="1.4" fill="#36C5F0" />
          <rect x="14" y="10" width="7" height="2.8" rx="1.4" fill="#2EB67D" />
          <rect x="11.2" y="14" width="2.8" height="7" rx="1.4" fill="#ECB22E" />
          <rect x="3" y="11.2" width="7" height="2.8" rx="1.4" fill="#E01E5A" />
          <circle cx="8.2" cy="8.2" r="1.4" fill="#E01E5A" />
          <circle cx="15.8" cy="8.2" r="1.4" fill="#36C5F0" />
          <circle cx="15.8" cy="15.8" r="1.4" fill="#2EB67D" />
          <circle cx="8.2" cy="15.8" r="1.4" fill="#ECB22E" />
        </svg>
      );
  }
}
