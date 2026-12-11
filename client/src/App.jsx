import React, { useState, useEffect } from 'react';
import LegalPage from './components/LegalPage';
import NotFoundPage from './components/NotFoundPage';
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
  { slug: 'google-ads', name: 'Google Ads', category: 'Paid Search', status: 'healthy', latency_ms: 82 },
  { slug: 'meta-ads', name: 'Meta Ads', category: 'Social Ads', status: 'healthy', latency_ms: 94 },
  { slug: 'linkedin-ads', name: 'LinkedIn Ads', category: 'B2B Ads', status: 'intercepted', latency_ms: 142 },
  { slug: 'whatsapp', name: 'WhatsApp', category: 'Messaging', status: 'healthy', latency_ms: 54 },
  { slug: 'website', name: 'Website', category: 'Web Forms', status: 'healthy', latency_ms: 48 },
  { slug: 'google-analytics', name: 'Google Analytics', category: 'Analytics', status: 'healthy', latency_ms: 112 },
  { slug: 'google-sheet', name: 'Google Sheet', category: 'Spreadsheets', status: 'intercepted', latency_ms: 168 },
  { slug: 'gmail', name: 'Gmail', category: 'Email', status: 'healthy', latency_ms: 76 },
  { slug: 'crm-systems', name: 'CRM Systems', category: 'CRM', status: 'intercepted', latency_ms: 185 },
];

const DEFAULT_BOTTLENECKS = [
  {
    id: 1,
    connector_slug: 'linkedin-ads',
    label: 'Timeout',
    severity: 'warning',
    description: 'Upstream ad-network webhook exceeded SLA; Rimjhim.ai auto-retried via queued edge worker.',
    mitigated: true,
  },
  {
    id: 2,
    connector_slug: 'google-sheet',
    label: 'Broken API',
    severity: 'error',
    description: 'Unannounced column drift in lead sheet normalized automatically into unified schema.',
    mitigated: true,
  },
  {
    id: 3,
    connector_slug: 'crm-systems',
    label: 'Auth Failure',
    severity: 'warning',
    description: 'Expired OAuth2 refresh token rotated transparently without dropping in-flight leads.',
    mitigated: true,
  },
  {
    id: 4,
    connector_slug: 'meta-ads',
    label: 'Sync Failed',
    severity: 'error',
    description: 'Lead-form burst rate-limit hit during campaign launch; concurrency smoothed automatically.',
    mitigated: true,
  },
];

const DEFAULT_DESTINATIONS = [
  {
    slug: 'marketing-automation',
    label: 'Marketing Automation',
    description: 'End-to-end campaign triggers and multi-channel workflows orchestrated by AI.',
    active_streams: 18,
    throughput_rpm: 8420,
  },
  {
    slug: 'create-launch-campaigns',
    label: 'Create & Launch Campaigns',
    description: 'Generate ad creatives, set targeting, and launch Google & Meta ads in minutes.',
    active_streams: 14,
    throughput_rpm: 5190,
  },
  {
    slug: 'lead-generation-management',
    label: 'Lead Generation & Management',
    description: 'Capture, deduplicate, and score every inbound lead across ads and web.',
    active_streams: 22,
    throughput_rpm: 12600,
  },
  {
    slug: 'automated-follow-ups',
    label: 'Automated Follow-ups',
    description: 'Instant personalized follow-up sequences via WhatsApp and email.',
    active_streams: 16,
    throughput_rpm: 9340,
  },
  {
    slug: 'automated-analytics-reporting',
    label: 'Automated Analytics & Reporting',
    description: 'Real-time ROI, CPL, and conversion attribution delivered automatically.',
    active_streams: 12,
    throughput_rpm: 6780,
  },
  {
    slug: 'ai-marketing-assistant',
    label: 'AI Marketing Assistant',
    description: 'Conversational AI copilot to manage campaigns and insights from WhatsApp.',
    active_streams: 15,
    throughput_rpm: 7450,
  },
  {
    slug: 'whatsapp-automation',
    label: 'WhatsApp Automation',
    description: '24/7 AI chat that qualifies buyers, sends brochures, and books site visits.',
    active_streams: 24,
    throughput_rpm: 14200,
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
  {
    slug: 'ai-copywriting-creatives',
    badge_title: 'AI Copy & Creatives',
    bullet_one: 'High-Converting Ad Hooks',
    bullet_two: 'Brand-Consistent Visuals',
    details: 'Generate scroll-stopping ad copy, headlines, and creative variations tailored to your audience.',
  },
  {
    slug: 'lead-scoring-routing',
    badge_title: 'Lead Scoring & Routing',
    bullet_one: 'Intent-Based Lead Ranking',
    bullet_two: 'Instant Sales Team Alerts',
    details: 'Automatically score incoming leads by budget and intent, then route them to the right rep.',
  },
  {
    slug: 'automated-follow-ups',
    badge_title: 'Automated Follow-Ups',
    bullet_one: 'Multi-Step Drip Sequences',
    bullet_two: 'Zero Lead Leakage',
    details: 'Keep every prospect warm with timely WhatsApp and email follow-ups triggered by user actions.',
  },
  {
    slug: 'roi-analytics-hub',
    badge_title: 'ROI & Analytics Hub',
    bullet_one: 'Cross-Channel Attribution',
    bullet_two: 'Real-Time CPL & ROAS',
    details: 'Unified performance dashboard showing exact cost per lead, conversion rates, and campaign ROI.',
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
  const resolveRoute = () => {
    const path = window.location.pathname;
    if (path !== '/' && path !== '/index.html') {
      return 'not-found';
    }
    const h = window.location.hash;
    if (h === '#/privacy-policy') return 'privacy';
    if (h === '#/terms-and-conditions') return 'terms';
    if (h === '' || h === '#' || h === '#top') return 'home';
    return 'not-found';
  };

  const [route, setRoute] = useState(resolveRoute);

  useEffect(() => {
    const onHashChange = () => {
      const next = resolveRoute();
      setRoute(next);
      if (next === 'privacy' || next === 'terms' || next === 'not-found') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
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
        {route === 'not-found' ? (
          <NotFoundPage
            onGoHome={() => {
              window.history.replaceState(null, '', '/');
              setRoute('home');
            }}
          />
        ) : route === 'privacy' || route === 'terms' ? (
          <LegalPage
            type={route}
            onBack={() => {
              window.location.hash = '';
            }}
          />
        ) : (
          <>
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

        <BrandGrowthSection
          cards={brandGrowthCards}
          onSelectCard={(card) => handleSelectNode({ type: 'brandGrowth', data: card })}
        />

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
          </>
        )}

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
