import React, { useState, useEffect } from 'react';
import LegalPage from './components/LegalPage';
import NotFoundPage from './components/NotFoundPage';
import InfoPages from './components/InfoPages';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import IntegrationDiagram from './components/IntegrationDiagram';
import TrustedBusinesses from './components/TrustedBusinesses';
import BrandGrowthSection from './components/BrandGrowthSection';
import SalesFunnelSection from './components/SalesFunnelSection';
import PerformanceDashboardSection from './components/PerformanceDashboardSection';
import ManagementShowcaseSection from './components/ManagementShowcaseSection';
import PlatformInActionSection from './components/PlatformInActionSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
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
    slug: 'performance-ads-hub',
    badge_title: 'Performance Ads Hub',
    bullet_one: 'Meta & Google Ads',
    bullet_two: 'AI Campaign Creation',
    details: 'Run smarter advertising campaigns across platforms.',
  },
  {
    slug: 'whatsapp-ai-hub',
    badge_title: 'WhatsApp AI Hub',
    bullet_one: 'AI Chat Assistant',
    bullet_two: 'WhatsApp Commands',
    details: 'Control your marketing through simple conversations.',
  },
  {
    slug: 'lead-management-hub',
    badge_title: 'Lead Management Hub',
    bullet_one: 'Centralized Lead Tracking',
    bullet_two: 'Lead Source Management',
    details: 'Capture, organize and manage customer enquiries.',
  },
  {
    slug: 'marketing-automation-hub',
    badge_title: 'Marketing Automation Hub',
    bullet_one: 'Automated Follow-ups',
    bullet_two: 'Smart Workflows',
    details: 'Simplify repetitive marketing activities.',
  },
  {
    slug: 'analytics-reporting-hub',
    badge_title: 'Analytics & Reporting Hub',
    bullet_one: 'Real-Time Performance Insights',
    bullet_two: 'Automated Reports',
    details: "Understand what's working across your campaigns.",
  },
  {
    slug: 'budget-management-hub',
    badge_title: 'Budget Management Hub',
    bullet_one: 'Daily Ad Budget Tracking',
    bullet_two: 'Campaign Spend Monitoring',
    details: 'Keep your advertising expenditure under control.',
  },
  {
    slug: 'ai-optimization-hub',
    badge_title: 'AI Optimization Hub',
    bullet_one: 'Performance Recommendations',
    bullet_two: 'Campaign Improvement Insights',
    details: 'Make more informed decisions with AI insights.',
  },
  {
    slug: 'integration-hub',
    badge_title: 'Integration Hub',
    bullet_one: 'Meta & Google Connections',
    bullet_two: 'Connected Business Tools',
    details: 'Connect your essential marketing platforms.',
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
    author_role: 'Business Owner, MyHome Interiors',
    badge: 'Easy Ad Management',
    quote:
      '"Earlier, managing our Google and Meta Ads meant switching between different dashboards. With Rimjhim AI, things feel much more organized and time-saving."',
    avatar_key: 'amit',
  },
  {
    slug: 'sneha-agarwal',
    author_name: 'Sneha Agarwal',
    author_role: 'Startup Founder, FitLife Studio',
    badge: 'WhatsApp AI',
    quote:
      '"What I really like about Rimjhim AI is how simple the WhatsApp experience feels. I can just send a message and get updates about my campaigns instantly."',
    avatar_key: 'sneha',
  },
  {
    slug: 'rohit-bansal',
    author_name: 'Rohit Bansal',
    author_role: 'Sales Manager, UrbanNest Realty',
    badge: 'Lead Management',
    quote:
      '"Keeping track of customer enquiries used to be difficult for our team. Now our leads are organized in one place, and following up is much easier."',
    avatar_key: 'rohit',
  },
  {
    slug: 'vikash-sharma',
    author_name: 'Vikash Sharma',
    author_role: 'Small Business Owner, FoodieHub',
    badge: 'Saves Time',
    quote:
      '"As a business owner, I have a lot to look after. Rimjhim AI makes it easy to stay updated on advertising activities without constantly checking multiple dashboards."',
    avatar_key: 'amit',
  },
  {
    slug: 'priya-mehta',
    author_name: 'Priya Mehta',
    author_role: 'Digital Marketing Manager, StyleCart',
    badge: 'Campaign Insights',
    quote:
      '"I appreciate being able to understand how our ads are performing. Having campaign information, spending and lead updates together gives us a clearer picture."',
    avatar_key: 'sneha',
  },
  {
    slug: 'karan-verma',
    author_name: 'Karan Verma',
    author_role: 'Business Owner, Verma Enterprises',
    badge: 'Beginner Friendly',
    quote:
      '"I don\'t have a deep background in digital marketing, so ad platforms can sometimes feel confusing. Rimjhim AI makes it easier with its simple interface and chat support."',
    avatar_key: 'rohit',
  },
  {
    slug: 'rahul-singhania',
    author_name: 'Rahul Singhania',
    author_role: 'E-commerce Founder, ShopKart',
    badge: 'Google & Meta Ads',
    quote:
      '"We use both Google Ads and Meta Ads for our business. Having a platform that brings them together is genuinely useful. It keeps our campaigns more organized."',
    avatar_key: 'amit',
  },
  {
    slug: 'neha-desai',
    author_name: 'Neha Desai',
    author_role: 'Sales Head, Dream Realty',
    badge: 'Customer Communication',
    quote:
      '"Customer enquiries are an important part of our business. The WhatsApp-first experience makes it easier to stay connected with customers and keep track of interactions."',
    avatar_key: 'sneha',
  },
  {
    slug: 'arjun-malhotra',
    author_name: 'Arjun Malhotra',
    author_role: 'Agency Owner, GrowthBridge Digital',
    badge: 'Organized Workflow',
    quote:
      '"Before, our marketing information was spread across different tools. Rimjhim AI brings important campaign and lead info into one place. It has made our workflow much more organized."',
    avatar_key: 'rohit',
  },
  {
    slug: 'meenal-gupta',
    author_name: 'Meenal Gupta',
    author_role: 'Marketing Consultant, BrandElevate',
    badge: 'Quick Updates',
    quote:
      '"I like the idea of getting marketing updates through WhatsApp. It\'s much more convenient to check important campaign information through a simple conversation."',
    avatar_key: 'sneha',
  },
  {
    slug: 'saurabh-tiwari',
    author_name: 'Saurabh Tiwari',
    author_role: 'Operations Manager, NexGen Infra',
    badge: 'Team Coordination',
    quote:
      '"Managing campaigns and keeping everyone updated can take a lot of effort. Rimjhim AI gives our team a more organized way to stay on the same page."',
    avatar_key: 'amit',
  },
  {
    slug: 'deepak-yadav',
    author_name: 'Deepak Yadav',
    author_role: 'Company Director, Yadav & Co.',
    badge: 'All in One Platform',
    quote:
      '"What stands out about Rimjhim AI is the idea of bringing advertising, leads and customer conversations together. Instead of managing everything separately, we get a more connected and simpler way to work."',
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
    if (h === '#/solutions') return 'solutions';
    if (h === '#/industries') return 'industries';
    if (h === '#/become-partner') return 'partner';
    if (h === '#/pricing') return 'pricing';
    if (h === '#/contact-us') return 'contact';
    if (h === '#/about-us') return 'about';
    if (h === '#/cookie-policy') return 'cookies';
    if (h === '' || h === '#' || h === '#top') return 'home';
    return 'not-found';
  };

  const [route, setRoute] = useState(resolveRoute);

  useEffect(() => {
    const onHashChange = () => {
      const next = resolveRoute();
      setRoute(next);
      if (next !== 'home') {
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
        ) : ['solutions', 'industries', 'partner', 'pricing', 'contact', 'about', 'cookies'].includes(route) ? (
          <InfoPages
            page={route}
            onBack={() => {
              window.location.hash = '';
            }}
            onBookDemo={(source) => setDemoModal({ open: true, sourceCta: source })}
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
          onBookDemo={() => setDemoModal({ open: true, sourceCta: 'book_a_demo' })}
          onStartFree={() => setDemoModal({ open: true, sourceCta: 'request_a_demo' })}
        />

        <RevealSection>
          <SalesFunnelSection
            stages={funnelStages}
            onBuildFunnel={() => setDemoModal({ open: true, sourceCta: 'request_a_demo' })}
            onSelectStage={(stage) => handleSelectNode({ type: 'funnel', data: stage })}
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
          <PlatformInActionSection
            leads={leads}
            totalLeadCount={totalLeadCount}
            onBookSiteVisit={() => setDemoModal({ open: true, sourceCta: 'book_a_demo' })}
            onCycleLead={handleCycleLead}
          />
        </RevealSection>

        <RevealSection>
          <ManagementShowcaseSection
            onExplore={() => setDemoModal({ open: true, sourceCta: 'request_a_demo' })}
          />
        </RevealSection>

        <RevealSection>
          <TestimonialsSection testimonials={testimonials} />
        </RevealSection>

        <RevealSection>
          <FaqSection />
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
