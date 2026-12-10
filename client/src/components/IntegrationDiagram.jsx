import React, { useState } from 'react';
import { AlertTriangle, Clock, ShieldAlert } from 'lucide-react';
import { ConnectorLogo, RimjhimLogo } from './BrandLogos';

const CONNECTOR_COORDS = {
  'google-ads': { x: 132, y: 44, wireEndY: 192 },
  'meta-ads': { x: 254, y: 84, wireEndY: 199 },
  'linkedin-ads': { x: 158, y: 128, wireEndY: 205 },
  whatsapp: { x: 88, y: 172, wireEndY: 211 },
  website: { x: 222, y: 215, wireEndY: 217 },
  'google-analytics': { x: 120, y: 258, wireEndY: 223 },
  'google-sheet': { x: 244, y: 302, wireEndY: 229 },
  gmail: { x: 142, y: 346, wireEndY: 235 },
  'crm-systems': { x: 232, y: 388, wireEndY: 241 },
};

const BOTTLENECK_COORDS = {
  Timeout: { x: 312, y: 60 },
  'Broken API': { x: 332, y: 148 },
  'Auth Failure': { x: 416, y: 222 },
  'Sync Failed': { x: 318, y: 330 },
};

const DESTINATION_COORDS = [
  { slug: 'marketing-automation', startY: 192, endX: 856, endY: 44, cyanHighlight: true, delayClass: '' },
  { slug: 'create-launch-campaigns', startY: 201, endX: 856, endY: 102, cyanHighlight: true, delayClass: 'flow-stream-cyan-delay-1' },
  { slug: 'lead-generation-management', startY: 210, endX: 856, endY: 160, cyanHighlight: true, delayClass: 'flow-stream-cyan-delay-2' },
  { slug: 'automated-follow-ups', startY: 218, endX: 856, endY: 218, cyanHighlight: true, delayClass: 'flow-stream-cyan-delay-3' },
  { slug: 'automated-analytics-reporting', startY: 226, endX: 856, endY: 276, cyanHighlight: true, delayClass: 'flow-stream-cyan-delay-1' },
  { slug: 'ai-marketing-assistant', startY: 235, endX: 856, endY: 334, cyanHighlight: true, delayClass: 'flow-stream-cyan-delay-2' },
  { slug: 'whatsapp-automation', startY: 244, endX: 856, endY: 392, cyanHighlight: true, delayClass: 'flow-stream-cyan-delay-3' },
];

function buildIncomingPath(slug) {
  const pt = CONNECTOR_COORDS[slug];
  if (!pt) return '';
  const startX = pt.x + 24;
  const startY = pt.y;
  const endX = 530;
  const endY = pt.wireEndY;
  const c1x = startX + (endX - startX) * 0.52;
  const c2x = startX + (endX - startX) * 0.48;
  return `M ${startX} ${startY} C ${c1x} ${startY}, ${c2x} ${endY}, ${endX} ${endY}`;
}

function buildOutgoingPath(dest) {
  const startX = 630;
  const startY = dest.startY;
  const endX = dest.endX;
  const endY = dest.endY;
  const c1x = startX + (endX - startX) * 0.48;
  const c2x = startX + (endX - startX) * 0.48;
  return `M ${startX} ${startY} C ${c1x} ${startY}, ${c2x} ${endY}, ${endX} ${endY}`;
}

function renderBottleneckIcon(label, mitigated) {
  const color = mitigated ? '#D97706' : '#DC2626';
  const bg = mitigated ? '#FEF3C7' : '#FEE2E2';
  const border = mitigated ? '#FCD34D' : '#FCA5A5';

  if (label === 'Timeout') {
    return (
      <span
        style={{
          width: '18px',
          height: '18px',
          borderRadius: '999px',
          backgroundColor: bg,
          border: `1px solid ${border}`,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color,
        }}
      >
        <Clock size={10} strokeWidth={2.4} />
      </span>
    );
  }
  if (label === 'Auth Failure') {
    return (
      <span
        style={{
          width: '18px',
          height: '18px',
          borderRadius: '999px',
          backgroundColor: bg,
          border: `1px solid ${border}`,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color,
        }}
      >
        <ShieldAlert size={10} strokeWidth={2.4} />
      </span>
    );
  }
  return (
    <span
      style={{
        width: '18px',
        height: '18px',
        borderRadius: '999px',
        backgroundColor: bg,
        border: `1px solid ${border}`,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        color,
      }}
    >
      <AlertTriangle size={10} strokeWidth={2.4} />
    </span>
  );
}

export default function IntegrationDiagram({
  connectors,
  bottlenecks,
  destinations,
  selectedNode,
  onSelectNode,
  onToggleBottleneck,
}) {
  const [hoveredSlug, setHoveredSlug] = useState(null);

  return (
    <section
      aria-label="Refold AI Integration Flow Architecture"
      style={{
        maxWidth: '1220px',
        margin: '12px auto 0',
        padding: '0 20px 56px',
      }}
    >
      {/* Desktop & Wide Tablet Interactive SVG Flow */}
      <div
        className="diagram-desktop"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '1160px',
          margin: '0 auto',
          aspectRatio: '1160 / 430',
          minHeight: '340px',
          userSelect: 'none',
        }}
      >
        {/* Subtle ambient center halo behind the orb */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '50%',
            top: '50.7%',
            transform: 'translate(-50%, -50%)',
            width: '260px',
            height: '260px',
            borderRadius: '999px',
            background:
              'radial-gradient(circle, rgba(59,130,246,0.16) 0%, rgba(59,130,246,0.05) 45%, rgba(255,255,255,0) 72%)',
            pointerEvents: 'none',
          }}
        />

        {/* SVG Flow Curves Layer */}
        <svg
          viewBox="0 0 1160 430"
          preserveAspectRatio="xMidYMid meet"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            overflow: 'visible',
          }}
        >
          {/* Incoming Left Connector Wires */}
          {connectors.map((connector) => {
            const pathD = buildIncomingPath(connector.slug);
            const isActive =
              hoveredSlug === connector.slug ||
              (selectedNode?.type === 'connector' && selectedNode.data?.slug === connector.slug);

            return (
              <g key={connector.slug}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={isActive ? '#3B82F6' : '#DCE0E6'}
                  strokeWidth={isActive ? 2 : 1.35}
                  style={{ transition: 'stroke 0.2s ease, stroke-width 0.2s ease' }}
                />
                {isActive && (
                  <path
                    d={pathD}
                    fill="none"
                    stroke="#18B6E6"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    className="flow-stream-cyan"
                  />
                )}
              </g>
            );
          })}

          {/* Subtle warning triangles near center convergence (matching image) */}
          <g transform="translate(468, 192)" opacity="0.88">
            <polygon points="6,0 12,10 0,10" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.2" />
            <rect x="5.4" y="3.5" width="1.2" height="3.2" fill="#EF4444" />
            <circle cx="6" cy="8.2" r="0.7" fill="#EF4444" />
          </g>
          <g transform="translate(490, 203)" opacity="0.82">
            <polygon points="5,0 10,9 0,9" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.1" />
            <rect x="4.5" y="3" width="1" height="2.8" fill="#D97706" />
            <circle cx="5" cy="7.2" r="0.65" fill="#D97706" />
          </g>

          {/* Outgoing Clean Stream Wires */}
          {DESTINATION_COORDS.map((dest) => {
            const pathD = buildOutgoingPath(dest);
            const isSelected =
              hoveredSlug === dest.slug ||
              (selectedNode?.type === 'destination' && selectedNode.data?.slug === dest.slug);

            return (
              <g key={dest.slug}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={isSelected ? '#18B6E6' : '#DCE0E6'}
                  strokeWidth={isSelected ? 2.2 : 1.45}
                  style={{ transition: 'stroke 0.2s ease, stroke-width 0.2s ease' }}
                />
                {/* Cyan clean data stream pulses */}
                <path
                  d={pathD}
                  fill="none"
                  stroke="#18B6E6"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  className={`flow-stream-cyan ${dest.delayClass}`}
                />
              </g>
            );
          })}
        </svg>

        {/* Left Source Connector Badges */}
        {connectors.map((connector, idx) => {
          const coord = CONNECTOR_COORDS[connector.slug];
          if (!coord) return null;
          const isSelected =
            selectedNode?.type === 'connector' && selectedNode.data?.slug === connector.slug;

          return (
            <button
              key={connector.slug}
              type="button"
              title={`${connector.name} (${connector.category}) — Click to inspect`}
              onMouseEnter={() => setHoveredSlug(connector.slug)}
              onMouseLeave={() => setHoveredSlug(null)}
              onClick={() => onSelectNode({ type: 'connector', data: connector })}
              className="connector-node"
              style={{
                position: 'absolute',
                left: `${(coord.x / 1160) * 100}%`,
                top: `${(coord.y / 430) * 100}%`,
                animationDelay: `${idx * 0.45}s`,
                width: '48px',
                height: '48px',
                borderRadius: '999px',
                backgroundColor: '#FFFFFF',
                border: isSelected ? '2px solid #1A66FF' : '1px solid #E8EBEF',
                boxShadow: isSelected
                  ? '0 8px 22px rgba(26, 102, 255, 0.22)'
                  : '0 6px 16px rgba(15, 23, 42, 0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0,
                transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
              }}
            >
              <ConnectorLogo slug={connector.slug} />
            </button>
          );
        })}

        {/* Bottleneck Pills on Left Wires */}
        {bottlenecks.map((item) => {
          const pos = BOTTLENECK_COORDS[item.label];
          if (!pos) return null;
          const isSelected =
            selectedNode?.type === 'bottleneck' && selectedNode.data?.id === item.id;

          return (
            <button
              key={item.id}
              type="button"
              title={`${item.label}: ${item.description}`}
              onClick={() => {
                onSelectNode({ type: 'bottleneck', data: item });
                onToggleBottleneck?.(item.id);
              }}
              style={{
                position: 'absolute',
                left: `${(pos.x / 1160) * 100}%`,
                top: `${(pos.y / 430) * 100}%`,
                transform: 'translate(-50%, -50%)',
                backgroundColor: 'rgba(255, 255, 255, 0.94)',
                border: isSelected ? '1px solid #1A66FF' : '1px solid rgba(229, 231, 235, 0.9)',
                borderRadius: '999px',
                padding: '3px 9px 3px 4px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 2px 8px rgba(15, 23, 42, 0.05)',
                fontSize: '11px',
                fontWeight: 500,
                color: '#4B5563',
                whiteSpace: 'nowrap',
                zIndex: 4,
              }}
            >
              {renderBottleneckIcon(item.label, item.mitigated)}
              <span>{item.label}</span>
            </button>
          );
        })}

        {/* Central Glowing Rimjhim.ai Core Orb */}
        <button
          type="button"
          title="Rimjhim.ai Unified Core — Click to open live observability"
          onClick={() => onSelectNode({ type: 'core', data: null })}
          className="core-orb"
          style={{
            position: 'absolute',
            left: '50%',
            top: '50.7%',
            transform: 'translate(-50%, -50%)',
            width: '104px',
            height: '104px',
            borderRadius: '999px',
            border: '2px solid rgba(103, 232, 249, 0.65)',
            background:
              'radial-gradient(circle at 28% 24%, #00D4FF 0%, #0077FF 48%, #0038FF 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 6,
            padding: 0,
          }}
        >
          <RimjhimLogo variant="white" size={68} />
        </button>

        {/* Right Cyan-Aqua Destination Category Pills */}
        {DESTINATION_COORDS.map((coord) => {
          const dest = destinations.find((d) => d.slug === coord.slug);
          if (!dest) return null;
          const isSelected =
            selectedNode?.type === 'destination' && selectedNode.data?.slug === dest.slug;

          return (
            <button
              key={dest.slug}
              type="button"
              onMouseEnter={() => setHoveredSlug(dest.slug)}
              onMouseLeave={() => setHoveredSlug(null)}
              onClick={() => onSelectNode({ type: 'destination', data: dest })}
              style={{
                position: 'absolute',
                left: `${(coord.endX / 1160) * 100}%`,
                top: `${(coord.endY / 430) * 100}%`,
                transform: 'translateY(-50%)',
                background: 'linear-gradient(90deg, #B8F2FF 0%, #8AE8FF 100%)',
                border: isSelected ? '1.5px solid #0047FF' : '1px solid #38BDF8',
                borderRadius: '4px',
                padding: '6px 14px',
                fontFamily: 'var(--font-sans)',
                fontSize: '12.5px',
                fontWeight: 600,
                color: '#061B3A',
                whiteSpace: 'nowrap',
                boxShadow: isSelected
                  ? '0 6px 18px rgba(0, 180, 255, 0.35)'
                  : '0 2px 8px rgba(0, 102, 255, 0.08)',
                transition: 'transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease',
                zIndex: 5,
              }}
              onMouseDown={(e) => {
                e.currentTarget.style.transform = 'translateY(-50%) scale(0.98)';
              }}
              onMouseUp={(e) => {
                e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
              }}
            >
              {dest.label}
            </button>
          );
        })}
      </div>

      {/* Subtle interactive discovery hint on desktop */}
      <div
        className="diagram-desktop"
        style={{
          textAlign: 'center',
          marginTop: '6px',
        }}
      >
        <span
          style={{
            display: 'inline-block',
            fontFamily: 'var(--font-mono)',
            fontSize: '10.5px',
            letterSpacing: '0.07em',
            color: '#64748B',
            backgroundColor: '#F8FAFC',
            border: '1px solid #E2E8F0',
            borderRadius: '999px',
            padding: '4px 12px',
          }}
        >
          CLICK ANY NODE OR PILL TO INSPECT TELEMETRY
        </span>
      </div>

      {/* Tablet & Mobile Premium Vertical Flow Card */}
      <div
        className="diagram-mobile"
        style={{
          maxWidth: '580px',
          margin: '18px auto 0',
          background: 'linear-gradient(180deg, #F7FBFF 0%, #FFFFFF 52%, #F3F9FF 100%)',
          border: '1px solid #DCE8F8',
          borderRadius: '22px',
          padding: '24px 18px 26px',
          boxShadow: '0 18px 46px rgba(0, 71, 255, 0.06)',
        }}
      >
        <div
          style={{
            textAlign: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            fontWeight: 600,
            letterSpacing: '0.1em',
            color: '#64748B',
            marginBottom: '14px',
          }}
        >
          UPSTREAM INTEGRATIONS
        </div>

        {/* Source Connectors */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '10px',
            marginBottom: '16px',
          }}
        >
          {connectors.map((connector) => (
            <button
              key={connector.slug}
              type="button"
              onClick={() => onSelectNode({ type: 'connector', data: connector })}
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '999px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                boxShadow: '0 6px 14px rgba(15, 23, 42, 0.06)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0,
              }}
              aria-label={connector.name}
            >
              <ConnectorLogo slug={connector.slug} />
            </button>
          ))}
        </div>

        {/* Intercepted Bottlenecks */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '8px',
            marginBottom: '12px',
          }}
        >
          {bottlenecks.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectNode({ type: 'bottleneck', data: item });
                onToggleBottleneck?.(item.id);
              }}
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '999px',
                padding: '4px 11px 4px 6px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '11px',
                fontWeight: 500,
                color: '#475569',
                boxShadow: '0 2px 8px rgba(15, 23, 42, 0.04)',
              }}
            >
              {renderBottleneckIcon(item.label, item.mitigated)}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Animated Vertical Wire Top */}
        <div
          aria-hidden="true"
          style={{
            position: 'relative',
            width: '2px',
            height: '30px',
            margin: '0 auto',
            background: 'linear-gradient(180deg, #CBD5E1 0%, #0077FF 100%)',
          }}
        >
          <span
            className="mobile-flow-dot"
            style={{
              position: 'absolute',
              left: '-2px',
              top: 0,
              width: '6px',
              height: '6px',
              borderRadius: '999px',
              backgroundColor: '#00D4FF',
              boxShadow: '0 0 8px #00D4FF',
            }}
          />
        </div>

        {/* Central Glowing Core Orb */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '6px 0' }}>
          <button
            type="button"
            onClick={() => onSelectNode({ type: 'core', data: null })}
            className="core-orb"
            aria-label="Rimjhim.ai Unified Core"
            style={{
              width: '92px',
              height: '92px',
              borderRadius: '999px',
              border: '2px solid rgba(103, 232, 249, 0.72)',
              background:
                'radial-gradient(circle at 28% 24%, #00D4FF 0%, #0077FF 48%, #0038FF 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 0,
            }}
          >
            <RimjhimLogo variant="white" size={58} />
          </button>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '9.5px',
              fontWeight: 600,
              letterSpacing: '0.1em',
              color: '#0057FF',
              marginTop: '10px',
            }}
          >
            RIMJHIM.AI UNIFIED CORE
          </span>
        </div>

        {/* Animated Vertical Wire Bottom */}
        <div
          aria-hidden="true"
          style={{
            position: 'relative',
            width: '2px',
            height: '28px',
            margin: '4px auto 12px',
            background: 'linear-gradient(180deg, #00A8FF 0%, #00D4FF 100%)',
          }}
        >
          <span
            className="mobile-flow-dot"
            style={{
              position: 'absolute',
              left: '-2px',
              top: 0,
              width: '6px',
              height: '6px',
              borderRadius: '999px',
              backgroundColor: '#00D4FF',
              boxShadow: '0 0 8px #00D4FF',
              animationDelay: '0.6s',
            }}
          />
        </div>

        <div
          style={{
            textAlign: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            fontWeight: 600,
            letterSpacing: '0.1em',
            color: '#64748B',
            marginBottom: '12px',
          }}
        >
          NORMALIZED OUTPUTS
        </div>

        {/* Cyan Destination Tags */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          {destinations.map((dest) => (
            <button
              key={dest.slug}
              type="button"
              onClick={() => onSelectNode({ type: 'destination', data: dest })}
              style={{
                background: 'linear-gradient(90deg, #B8F2FF 0%, #8AE8FF 100%)',
                border: '1px solid #38BDF8',
                borderRadius: '5px',
                padding: '7px 13px',
                fontFamily: 'var(--font-sans)',
                fontSize: '12px',
                fontWeight: 600,
                color: '#061B3A',
                boxShadow: '0 4px 12px rgba(0, 180, 255, 0.14)',
              }}
            >
              {dest.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
