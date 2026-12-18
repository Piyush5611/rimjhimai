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

const OFFICIAL_CONNECTOR_LOGOS = {
  'google-ads': { src: 'https://www.gstatic.com/images/branding/product/1x/ads_48dp.png', alt: 'Google Ads' },
  'meta-ads': { src: 'https://cdn.simpleicons.org/meta/0081FB', alt: 'Meta Ads' },
  'linkedin-ads': {
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg',
    alt: 'LinkedIn Ads',
  },
  whatsapp: { src: 'https://cdn.simpleicons.org/whatsapp/25D366', alt: 'WhatsApp' },
  website: { src: 'https://cdn.simpleicons.org/googlechrome/4285F4', alt: 'Website' },
  'google-analytics': { src: 'https://cdn.simpleicons.org/googleanalytics/E37400', alt: 'Google Analytics' },
  'google-sheet': {
    src: 'https://www.gstatic.com/images/branding/product/1x/sheets_2020q4_48dp.png',
    alt: 'Google Sheet',
  },
  gmail: { src: 'https://cdn.simpleicons.org/gmail/EA4335', alt: 'Gmail' },
  'crm-systems': { src: 'https://cdn.simpleicons.org/zoho/E42527', alt: 'CRM Systems' },
};

export function ConnectorLogo({ slug }) {
  const logo = OFFICIAL_CONNECTOR_LOGOS[slug];
  if (logo) {
    return (
      <img
        src={logo.src}
        alt={logo.alt}
        width={24}
        height={24}
        style={{ display: 'block', objectFit: 'contain' }}
      />
    );
  }
  return <RefoldMark size={20} />;
}
