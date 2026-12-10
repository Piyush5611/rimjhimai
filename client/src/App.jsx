import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import IntegrationDiagram from './components/IntegrationDiagram';
import TrustedBusinesses from './components/TrustedBusinesses';
import BrandGrowthSection from './components/BrandGrowthSection';
import SalesFunnelSection from './components/SalesFunnelSection';
import TryOutSamplesSection from './components/TryOutSamplesSection';
import PerformanceDashboardSection from './components/PerformanceDashboardSection';
import ManagementShowcaseSection from './components/ManagementShowcaseSection';
import PlatformInActionSection from './components/PlatformInActionSection';
import TestimonialsSection from './components/TestimonialsSection';
import TrialFooterSection from './components/TrialFooterSection';
import RevealSection from './components/RevealSection';
import DemoModal from './components/DemoModal';
import InspectorDrawer from './components/InspectorDrawer';

const DEFAULT_CONNECTORS = [
  { slug: 'oracle', name: 'Oracle Fusion', category: 'ERP', status: 'intercepted', latency_ms: 412 },
  { slug: 'workday', name: 'Workday HCM', category: 'HR & Finance', status: 'intercepted', latency_ms: 348 },
  { slug: 'netsuite', name: 'NetSuite', category: 'ERP', status: 'intercepted', latency_ms: 289 },
  { slug: 'box', name: 'Cloud Storage API', category: 'Documents', status: 'healthy', latency_ms: 94 },
  { slug: 'jira', name: 'Atlassian Jira', category: 'Engineering', status: 'healthy', latency_ms: 118 },
  { slug: 'salesforce', name: 'Salesforce CRM', category: 'CRM', status: 'intercepted', latency_ms: 365 },
  { slug: 'slack', name: 'Slack Events', category: 'Automation', status: 'healthy', latency_ms: 68 },
];

const DEFAULT_BOTTLENECKS = [
  {
    id: 1,
    connector_slug: 'oracle',
    label: 'Timeout',
    severity: 'warning',
    description: 'Upstream ERP SOAP/REST endpoint exceeded 30s SLA; Refold auto-retried via queued edge worker.',
    mitigated: true,
  },
  {
    id: 2,
    connector_slug: 'netsuite',
    label: 'Broken API',
    severity: 'error',
    description: 'Unannounced schema drift on line_items payload normalized automatically into unified schema.',
    mitigated: true,
  },
  {
    id: 3,
    connector_slug: 'workday',
    label: 'Auth Failure',
    severity: 'warning',
    description: 'Expired OAuth2 refresh token rotated transparently without dropping in-flight webhooks.',
    mitigated: true,
  },
  {
    id: 4,
    connector_slug: 'salesforce',
    label: 'Sync Failed',
    severity: 'error',
    description: 'API burst rate-limit hit during bulk backfill; Refold smoothed concurrency and replayed delta.',
    mitigated: true,
  },
];

const DEFAULT_DESTINATIONS = [
  {
    slug: 'crm-systems',
    label: 'CRM Systems',
    description: 'Bidirectional customer, lead, and pipeline sync with unified object models.',
    active_streams: 14,
    throughput_rpm: 6840,
  },
  {
    slug: 'erp-suites',
    label: 'ERP Suites',
    description: 'Normalized invoices, purchase orders, and ledger records with zero schema drift.',
    active_streams: 9,
    throughput_rpm: 3120,
  },
  {
    slug: 'data-platforms-warehouses',
    label: 'Data Platforms & Warehouses',
    description: 'Low-latency CDC pipelines streaming structured events straight to analytics stores.',
    active_streams: 22,
    throughput_rpm: 18400,
  },
  {
    slug: 'automation-tools',
    label: 'Automation Tools',
    description: 'Event-driven triggers, webhook fan-out, and deterministic workflow orchestration.',
    active_streams: 17,
    throughput_rpm: 9510,
  },
  {
    slug: 'custom-apps',
    label: 'Custom Apps',
    description: 'Type-safe SDKs and real-time REST/GraphQL endpoints embedded in your product.',
    active_streams: 11,
    throughput_rpm: 5290,
  },
];

const DEFAULT_TRUSTED_BUSINESSES = [
  { slug: 'realbuild', name: 'RealBuild', subtitle: 'Developers', is_featured: true },
  { slug: 'shreekunj', name: 'ShreeKunj', subtitle: 'Realty', is_featured: false },
  { slug: 'urbannest', name: 'UrbanNest', subtitle: 'Properties', is_featured: false },
  { slug: 'skyline', name: 'Skyline', subtitle: 'Developers', is_featured: false },
  { slug: 'vardhan', name: 'Vardhan', subtitle: 'Group', is_featured: false },
];

const DEFAULT_BRAND_GROWTH = [
  {
    slug: 'social-media-marketing',
    badge_title: 'Social Media Marketing',
    bullet_one: 'AI Content Calendar',
    bullet_two: 'Multi-Channel Publishing',
    details: 'Full-funnel social content planning, scheduling, and brand consistency across digital touchpoints.',
  },
  {
    slug: 'performance-ads-ai',
    badge_title: 'Performance Ads AI',
    bullet_one: 'Meta & Google Ad Builder',
    bullet_two: 'Smart Budget Optimization',
    details: 'Automated ad creative generation and bid optimization tuned for lower cost-per-lead.',
  },
  {
    slug: 'whatsapp-crm-sync',
    badge_title: 'WhatsApp & CRM Sync',
    bullet_one: 'Instant Lead Qualification',
    bullet_two: 'Automated Brochure Delivery',
    details: '24/7 WhatsApp AI assistant that answers buyer questions and books site visits directly.',
  },
  {
    slug: 'brand-reputation',
    badge_title: 'Brand Reputation',
    bullet_one: 'Review & Sentiment Tracking',
    bullet_two: 'Local SEO & Listings',
    details: 'Real-time brand sentiment tracking and local visibility across property portals and maps.',
  },
];

const DEFAULT_FUNNEL_STAGES = [
  {
    slug: 'awareness',
    title: 'Awareness',
    subtitle: '(Reach More People)',
    conversion_rate: '100% Top of Funnel',
    details: 'AI-targeted ad distribution and SEO capture bring high-intent visitors into your pipeline.',
    accent_color: '#2563EB',
  },
  {
    slug: 'interest',
    title: 'Interest',
    subtitle: '(Engage Your Audience)',
    conversion_rate: '64% Engaged',
    details: 'Personalized conversational AI and dynamic landing experiences qualify visitor intent.',
    accent_color: '#22C55E',
  },
  {
    slug: 'conversion',
    title: 'Conversion',
    subtitle: '(Turn Leads into Customers)',
    conversion_rate: '28% Converted',
    details: 'Automated lead scoring, instant follow-ups, and CRM sync convert warm leads faster.',
    accent_color: '#F59E0B',
  },
  {
    slug: 'retention',
    title: 'Retention',
    subtitle: '(Grow for Longer)',
    conversion_rate: '91% Retained',
    details: 'Lifecycle triggers and predictive churn insights turn one-time buyers into loyal advocates.',
    accent_color: '#7C3AED',
  },
];

const DEFAULT_LEADS = [
  { id: 1, full_name: 'Rahul Sharma', status: 'New', time_label: 'Just now', initials: 'RS', avatar_bg: '#FDE68A' },
  { id: 2, full_name: 'Priya Mehta', status: 'Interested', time_label: '10 min ago', initials: 'PM', avatar_bg: '#DDD6FE' },
  { id: 3, full_name: 'Arjun Verma', status: 'Site Visit', time_label: '1 hr ago', initials: 'AV', avatar_bg: '#BAE6FD' },
  { id: 4, full_name: 'Neha Singh', status: 'Follow-up', time_label: '2 hr ago', initials: 'NS', avatar_bg: '#FECDD3' },
];

const DASHBOARD_METRICS_BY_RANGE = {
  '7d': {
    range_key: '7d',
    range_label: 'Last 7 Days',
    leads_generated: 428,
    leads_delta: '+32%',
    site_visits: 76,
    visits_delta: '+41%',
    bookings: 12,
    bookings_delta: '+60%',
    ad_spend: '₹42,500',
    spend_delta: '-8%',
    qualified_count: 210,
    meta_pct: 52,
    google_pct: 28,
    whatsapp_pct: 12,
    others_pct: 8,
  },
  '30d': {
    range_key: '30d',
    range_label: 'Last 30 Days',
    leads_generated: 1640,
    leads_delta: '+44%',
    site_visits: 294,
    visits_delta: '+52%',
    bookings: 49,
    bookings_delta: '+68%',
    ad_spend: '₹1,58,000',
    spend_delta: '-11%',
    qualified_count: 845,
    meta_pct: 49,
    google_pct: 30,
    whatsapp_pct: 14,
    others_pct: 7,
  },
  '90d': {
    range_key: '90d',
    range_label: 'Last 90 Days',
    leads_generated: 4820,
    leads_delta: '+58%',
    site_visits: 860,
    visits_delta: '+64%',
    bookings: 142,
    bookings_delta: '+74%',
    ad_spend: '₹4,45,000',
    spend_delta: '-14%',
    qualified_count: 2510,
    meta_pct: 50,
    google_pct: 27,
    whatsapp_pct: 16,
    others_pct: 7,
  },
};

const DEFAULT_DASHBOARD_METRICS = DASHBOARD_METRICS_BY_RANGE['7d'];

const DEFAULT_DASHBOARD_RANGES = [
  { range_key: '7d', range_label: 'Last 7 Days' },
  { range_key: '30d', range_label: 'Last 30 Days' },
  { range_key: '90d', range_label: 'Last 90 Days' },
];

const DEFAULT_TESTIMONIALS = [
  {
    slug: 'amit-kulkarni',
    author_name: 'Amit Kulkarni',
    author_role: 'Director, RealBuild Developers',
    quote:
      '"Rimjhim.ai has completely changed the way we generate and manage leads. Our site visits increased by 3X in just 1 month."',
    avatar_key: 'amit',
  },
  {
    slug: 'sneha-agarwal',
    author_name: 'Sneha Agarwal',
    author_role: 'Sales Head, Skyline Group',
    quote:
      '"The WhatsApp AI assistant is a game-changer. It answers queries instantly, shares project details, and books site visits effortlessly."',
    avatar_key: 'sneha',
  },
  {
    slug: 'rohit-bansal',
    author_name: 'Rohit Bansal',
    author_role: 'Founder, UrbanNest Properties',
    quote:
      '"We\'re getting better quality leads at a lower cost, and the sales funnel gives us complete visibility from lead to booking."',
    avatar_key: 'rohit',
  },
];

const DEFAULT_SAMPLES = [
  {
    slug: 'ai-site-visit-scheduler',
    eyebrow: 'WHATSAPP AUTOMATION | LEAD BOT',
    title: 'AI Site Visit Scheduler',
    description:
      'Curious how Rimjhim.ai books visits automatically? Explore our conversational scheduler that qualifies 2 & 3 BHK inquiries, shares floor plans, and syncs slots straight to your CRM.',
  },
  {
    slug: 'real-estate-ad-generator',
    eyebrow: 'META & GOOGLE ADS | CREATIVE AI',
    title: 'Real Estate Ad Generator',
    description:
      'This sample demonstrates how Rimjhim.ai turns property specs into high-converting Meta and Google ad creatives with automated audience targeting and real-time CPL tracking.',
  },
];

export default function App() {
  const [connectors, setConnectors] = useState(DEFAULT_CONNECTORS);
  const [bottlenecks, setBottlenecks] = useState(DEFAULT_BOTTLENECKS);
  const [destinations, setDestinations] = useState(DEFAULT_DESTINATIONS);
  const [trustedBusinesses, setTrustedBusinesses] = useState(DEFAULT_TRUSTED_BUSINESSES);
  const [brandGrowthCards, setBrandGrowthCards] = useState(DEFAULT_BRAND_GROWTH);
  const [funnelStages, setFunnelStages] = useState(DEFAULT_FUNNEL_STAGES);
  const [leads, setLeads] = useState(DEFAULT_LEADS);
  const [totalLeadCount, setTotalLeadCount] = useState(428);
  const [dashboardMetrics, setDashboardMetrics] = useState(DEFAULT_DASHBOARD_METRICS);
  const [dashboardRanges, setDashboardRanges] = useState(DEFAULT_DASHBOARD_RANGES);
  const [testimonials, setTestimonials] = useState(DEFAULT_TESTIMONIALS);
  const [samples, setSamples] = useState(DEFAULT_SAMPLES);
  const [health, setHealth] = useState(null);
  const [recentDemos, setRecentDemos] = useState([]);

  const [demoModal, setDemoModal] = useState({ open: false, sourceCta: 'request_a_demo' });
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [selectedNode, setSelectedNode] = useState(null);

  const handleSelectNode = (node) => {
    setSelectedNode(node);
    setInspectorOpen(true);
  };

  const handleToggleBottleneck = (id) => {
    setBottlenecks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, mitigated: !b.mitigated } : b))
    );
  };

  const handleSelectDashboardRange = (rangeKey) => {
    const next = DASHBOARD_METRICS_BY_RANGE[rangeKey];
    if (next) setDashboardMetrics(next);
  };

  const handleCycleLead = (id) => {
    const order = ['New', 'Interested', 'Site Visit', 'Follow-up'];
    setLeads((prev) =>
      prev.map((l) =>
        l.id === id
          ? { ...l, status: order[(order.indexOf(l.status) + 1) % order.length] }
          : l
      )
    );
  };

  const handleDemoSubmitted = (newDemo) => {
    if (newDemo) {
      setRecentDemos((prev) => [newDemo, ...prev]);
    }
  };

  return (
    <div id="top" style={{ minHeight: '100vh', backgroundColor: '#FFFFFF' }}>
      <Navbar
        onBookDemo={(source) => setDemoModal({ open: true, sourceCta: source })}
        onToggleInspector={() => setInspectorOpen((prev) => !prev)}
      />

      <main style={{ paddingTop: '74px' }}>
        <HeroSection
          onRequestDemo={(source) => setDemoModal({ open: true, sourceCta: source })}
        />

        <IntegrationDiagram
          connectors={connectors}
          bottlenecks={bottlenecks}
          destinations={destinations}
          selectedNode={selectedNode}
          onSelectNode={handleSelectNode}
          onToggleBottleneck={handleToggleBottleneck}
        />

        <TrustedBusinesses businesses={trustedBusinesses} />

        <RevealSection>
          <BrandGrowthSection
            cards={brandGrowthCards}
            onSelectCard={(card) => handleSelectNode({ type: 'brandGrowth', data: card })}
          />
        </RevealSection>

        <RevealSection>
          <SalesFunnelSection
            stages={funnelStages}
            onBuildFunnel={() => setDemoModal({ open: true, sourceCta: 'request_a_demo' })}
            onSelectStage={(stage) => handleSelectNode({ type: 'funnel', data: stage })}
          />
        </RevealSection>

        <RevealSection>
          <TryOutSamplesSection
            samples={samples}
            onSelectSample={(sample) => handleSelectNode({ type: 'sample', data: sample })}
            onSeeAllSamples={() => handleSelectNode({ type: 'sample', data: samples[0] })}
          />
        </RevealSection>

        <RevealSection>
          <PerformanceDashboardSection
            metrics={dashboardMetrics}
            ranges={dashboardRanges}
            onSelectRange={handleSelectDashboardRange}
            onViewDemoDashboard={() => setDemoModal({ open: true, sourceCta: 'request_a_demo' })}
          />
        </RevealSection>

        <RevealSection>
          <ManagementShowcaseSection
            onExplore={() => setDemoModal({ open: true, sourceCta: 'request_a_demo' })}
          />
        </RevealSection>

        <RevealSection>
          <PlatformInActionSection
            leads={leads}
            totalLeadCount={totalLeadCount}
            onBookSiteVisit={() => setDemoModal({ open: true, sourceCta: 'book_a_demo' })}
            onCycleLead={handleCycleLead}
          />
        </RevealSection>

        <RevealSection>
          <TestimonialsSection testimonials={testimonials} />
        </RevealSection>

        <RevealSection>
          <TrialFooterSection
            onStartTrial={() => setDemoModal({ open: true, sourceCta: 'request_a_demo' })}
            onBookDemo={() => setDemoModal({ open: true, sourceCta: 'book_a_demo' })}
          />
        </RevealSection>
      </main>

      <DemoModal
        isOpen={demoModal.open}
        sourceCta={demoModal.sourceCta}
        onClose={() => setDemoModal((prev) => ({ ...prev, open: false }))}
        onSubmitted={handleDemoSubmitted}
      />

      <InspectorDrawer
        isOpen={inspectorOpen}
        onClose={() => setInspectorOpen(false)}
        selectedNode={selectedNode}
        health={health}
        bottlenecks={bottlenecks}
        recentDemos={recentDemos}
        onToggleBottleneck={handleToggleBottleneck}
      />
    </div>
  );
}
