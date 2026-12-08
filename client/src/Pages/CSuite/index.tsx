import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import {
  Box,
  ShieldCheck,
  BarChart3,
  Atom,
  CircleX,
  Infinity as InfinityIcon,
  Clock,
  Store,
  AlertTriangle,
  Hourglass,
  Lock,
} from 'lucide-react';
import Container from '../../Components/UI/Container';
import Button from '../../Components/UI/Button/Button';
import { ASSETS_URL } from '../../Common/constants';
import type { RootState } from '../../Redux/Store';
import { useDocumentMetadata } from '../../utils/useDocumentMetadata';
import { ROUTES_METADATA } from '../../Common/routesMetadata';
import './CSuite.css';
import { logAnalyticsEvent } from '../../GoogeAnalytics';

type LeaderTab = {
  id: string;
  label: string;
  theme: string; // 'cro' | 'ceo' | 'cmo' | 'cfo' | 'cio'
  header: string;
  challenge: React.ReactNode[];
  solution: React.ReactNode[];
  image: string;
};

type BenefitItem = {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
};

const csuiteBenefits: BenefitItem[] = [
  {
    id: 'sales-cycle',
    icon: <Box size={22} strokeWidth={1.8} />,
    title: 'Shorter Sales Cycle',
    description: 'Decisions reached in shared sessions, not serial handoffs',
  },
  {
    id: 'spec-retention',
    icon: <ShieldCheck size={22} strokeWidth={1.8} />,
    title: 'Higher Spec Retention',
    description: 'Conviction built early keeps your fixture in the order',
  },
  {
    id: 'cost-to-sell',
    icon: <BarChart3 size={22} strokeWidth={1.8} />,
    title: 'Lower Cost to Sell',
    description: 'Less spend on showrooms, samples & travel',
  },
  {
    id: 'differentiation',
    icon: <Atom size={22} strokeWidth={1.8} />,
    title: 'Differentiation Beyond Price',
    description: "An experience competitors can't put in a PDF",
  },
  {
    id: 'fewer-returns',
    icon: <CircleX size={22} strokeWidth={1.8} />,
    title: 'Fewer Returns',
    description: 'Buyers see the lit result before they commit',
  },
  {
    id: 'future-proof',
    icon: <InfinityIcon size={22} strokeWidth={1.8} />,
    title: 'Future-Proof 3D',
    description: 'Standards-based assets across web, native & AR',
  },
];

const businessProblemCards: BenefitItem[] = [
  {
    id: 'spec-substitution',
    icon: <AlertTriangle size={20} strokeWidth={1.8} />,
    title: 'Specs Get Substituted',
    description:
      'At bid stage, an unproven lighting design makes it easier for competitors to replace your specified product.',
  },
  {
    id: 'mockup-cost',
    icon: <Store size={20} strokeWidth={1.8} />,
    title: 'Costly Mock-ups & Samples',
    description:
      'Physical mock-ups, sample kits, showrooms and travel add cost to every project.',
  },
  {
    id: 'slow-approvals',
    icon: <Clock size={20} strokeWidth={1.8} />,
    title: 'Slow Approvals',
    description:
      'Designers, owners, contractors and reps review too late or not at all — putting the spec and margin at risk.',
  },
];

type CauseEffectItem = {
  id: string;
  icon: React.ReactNode;
  costCenter: string;
  headline: string;
  logic: string;
};

const causeEffectRows: CauseEffectItem[] = [
  {
    id: 'bid-prep',
    icon: <Clock size={16} strokeWidth={2} />,
    costCenter: 'Bid Preparation Time',
    headline: 'Catalog3D + Design',
    logic: 'Drag-and-drop full catalog with true fidelity means specs are assembled once, reused, not rebuilt per bid',
  },
  {
    id: 'sample-cost',
    icon: <Store size={16} strokeWidth={2} />,
    costCenter: 'Sample & Showroom Cost',
    headline: 'Space + Photometry',
    logic: 'CAD-grade digital twins with AGi32/Radiance lighting calculations replace physical sample walkthroughs',
  },
  {
    id: 'rework',
    icon: <AlertTriangle size={16} strokeWidth={2} />,
    costCenter: 'Rework from Mis-Specification',
    headline: 'Collaborate3D',
    logic: 'Multi-stakeholder, real-time sessions mean designer/client/builder align on the same model before anything is ordered',
  },
  {
    id: 'approval-delay',
    icon: <Hourglass size={16} strokeWidth={2} />,
    costCenter: 'Approval Delay',
    headline: 'Approvals',
    logic: 'Photoreal renders + documented sign-off compress the review loop into one shared workflow instead of serial handoffs',
  },
];

type CapabilityStep = {
  step: string;
  color: string;
  title: string;
  tagline: string;
  items: string[];
};

const spacesCapabilities: CapabilityStep[] = [
  {
    step: '01',
    color: '#ea580c',
    title: 'Space',
    tagline: '“Accurate Spaces, Built Right”',
    items: [
      'CAD-grade accuracy',
      'Residential, Commercial & more',
      'From CAD/BIM/IFC formats',
      'No CAD required: Reconstructed from pictures (AI)',
    ],
  },
  {
    step: '02',
    color: '#d97706',
    title: 'Catalog3D',
    tagline: '“Realistic Products You Can Trust”',
    items: [
      'True 3D digital twins',
      'Shape, size, material fidelity',
      'Watts, Lumens, Candelas',
      'Full IES profiles & CCT support',
    ],
  },
  {
    step: '03',
    color: '#65a30d',
    title: 'Design',
    tagline: '“Design Beautiful Lighting With Ease”',
    items: [
      'Drag & drop from full catalog',
      'Move, Rotate & Scale features',
      'Intensity & color control',
      'Real-time shadows & reflections',
      'Cove, accent & task lighting',
    ],
  },
  {
    step: '04',
    color: '#16a34a',
    title: 'Collaborate3D',
    tagline: '“Collaborate Better, Decide Smarter”',
    items: [
      'Multi-stakeholder workspace',
      'Real-time & async sessions',
      'Designer, client & builder alignment',
      'Faster trade-off consensus',
    ],
  },
  {
    step: '05',
    color: '#0d9488',
    title: 'Photometry',
    tagline: '“Precision Performance”',
    items: [
      'AGi32 & Radiance calculations',
      'Lux heat maps & isolines',
      'Standards & regulatory checks',
      'Exportable PDF report generation',
    ],
  },
  {
    step: '06',
    color: '#0f766e',
    title: 'Approvals',
    tagline: '“Faster Approvals, Greater Confidence”',
    items: [
      'Photoreal images & video',
      'Interactive photorealistic walkthroughs',
      'Fully documented client sign-off',
    ],
  },
];

const leaderTabs: LeaderTab[] = [
  {
    id: 'cro',
    label: 'CRO',
    theme: 'cro',
    header: 'Accelerate Revenue & Protect Every Deal',
    challenge: [
      <>
        <strong>Slow Sales Cycles</strong> — Design revisions & stakeholder handoffs delay closure.
      </>,
      <>
        <strong>Low Win Confidence</strong> — 2D proposals make value hard to prove.
      </>,
      <>
        <strong>Deal Risk</strong> — Uncertainty drives discounts and competitor wins.
      </>,
    ],
    solution: [
      <>
        <strong>Sell in 3D</strong> — Turn CAD spaces + luminaires into compelling proposals.
      </>,
      <>
        <strong>Prove the Value</strong> — Combine visual design with AGi32/photometric validation.
      </>,
      <>
        <strong>Close Faster</strong> — Align stakeholders, accelerate approvals & convert pipeline.
      </>,
    ],
    image: ASSETS_URL.CSUITE_NEW_CRO,
  },
  {
    id: 'ceo',
    label: 'CEO',
    theme: 'ceo',
    header: 'Drive Premium Growth & Defend Margins',
    challenge: [
      <>
        <strong>Pricing Pressure</strong> — Product parity erodes margins.
      </>,
      <>
        <strong>Brand Commoditization</strong> — Static content weakens differentiation.
      </>,
      <>
        <strong>Scale Friction</strong> — Disconnected workflows slow growth.
      </>,
    ],
    solution: [
      <>
        <strong>Premium by Experience</strong> — Transform CAD + luminaires into immersive 3D.
      </>,
      <>
        <strong>Differentiate with Proof</strong> — Showcase design + performance with AGi32.
      </>,
      <>
        <strong>Scale Faster</strong> — One connected path from design to approval.
      </>,
    ],
    image: ASSETS_URL.CSUITE_NEW_CEO,
  },
  {
    id: 'cmo',
    label: 'CMO',
    theme: 'cmo',
    header: 'Elevate Brand Storytelling & Engagement',
    challenge: [
      <>
        <strong>Static Marketing</strong> — Catalogs don't create strong engagement.
      </>,
      <>
        <strong>Low Differentiation</strong> — Specs don't tell a compelling brand story.
      </>,
      <>
        <strong>Visualization Gap</strong> — Complex lighting is hard to communicate.
      </>,
    ],
    solution: [
      <>
        <strong>Immersive 3D Campaigns</strong> — Turn CAD spaces & luminaires into experiences.
      </>,
      <>
        <strong>Stronger Product Story</strong> — Showcase design + aesthetics + performance.
      </>,
      <>
        <strong>Proof-Driven Content</strong> — Blend 3D visuals with photometric/AGi32 data.
      </>,
    ],
    image: ASSETS_URL.CSUITE_NEW_CMO,
  },
  {
    id: 'cfo',
    label: 'CFO',
    theme: 'cfo',
    header: 'Reduce Costs & Maximize ROI',
    challenge: [
      <>
        <strong>High Overhead</strong> — Physical showrooms & samples increase CapEx.
      </>,
      <>
        <strong>Margin Leakage</strong> — Rework & project inefficiencies erode margins.
      </>,
      <>
        <strong>Slow Cash Conversion</strong> — Delayed approvals push out revenue.
      </>,
    ],
    solution: [
      <>
        <strong>Lower CapEx</strong> — Shift physical experiences to scalable 3D.
      </>,
      <>
        <strong>Protect Margins</strong> — Validate designs before costly execution.
      </>,
      <>
        <strong>Improve Cash Velocity</strong> — Accelerate approvals & revenue realization.
      </>,
    ],
    image: ASSETS_URL.CSUITE_NEW_CFO,
  },
  {
    id: 'cio',
    label: 'CIO',
    theme: 'cio',
    header: 'Build a Future-Ready Digital Foundation',
    challenge: [
      <>
        <strong>Data Silos</strong> — CAD/BIM/IFC imports and luminaire data live across disconnected tools.
      </>,
      <>
        <strong>Format & Tool Complexity</strong> — IES, AGi32 & Radiance workflows create integration friction.
      </>,
      <>
        <strong>Scaling Across Platforms</strong> — Multiple tools and environments complicate deployment.
      </>,
    ],
    solution: [
      <>
        <strong>Unified 3D Workflow</strong> — Import CAD/BIM/IFC and build accurate 3D spaces.
      </>,
      <>
        <strong>Connected Lighting Data</strong> — Integrate luminaire catalogs, IES profiles, CCT, AGi32 & Radiance.
      </>,
      <>
        <strong>Enterprise-Ready Scale</strong> — One workflow across Web, Windows, iOS, Android & AR.
      </>,
    ],
    image: ASSETS_URL.CSUITE_NEW_CIO,
  },
];


const CSuite = () => {
  useDocumentMetadata(ROUTES_METADATA['/c-suite']);

  const dark = useSelector((state: RootState) => state.themeSlice.dark);
  // const isMobile = useSelector((state: RootState) => state.mobileSlice.isMobile);
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const activeTab = leaderTabs[activeTabIdx];

  // Preload all tab images to prevent flicker
  useEffect(() => {
    const imagesToPreload = [
      ...leaderTabs.map((t) => t.image),
      ASSETS_URL.CSUITE_NEW_WHY_MATTERS,
      ASSETS_URL.CSUITE_NEW_WHY_MATTERS_MOBILE,
      ASSETS_URL.CSUITE_NEW_SEVEN_CAPABILITIES,
      ASSETS_URL.CSUITE_NEW_SEVEN_CAPABILITIES_MOBILE,
      ASSETS_URL.CSUITE_NEW_WORKFLOW,
      ASSETS_URL.CSUITE_NEW_WORKFLOW_MOBILE,
    ];
    const loadedImgs = imagesToPreload.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });
    return () => {
      loadedImgs.forEach((img) => {
        img.src = '';
      });
    };
  }, []);

  return (
    <main className={`csuite ${dark ? 'csuite--dark' : 'csuite--light'}`}>
      <Container>
        <section className="csuite-tabs-section">
          <h1 className="csuite-section-title text-center">
            What Spaces365 means for your role
          </h1>
          <div className="csuite-tabs-container">
            <div
              className="csuite-sidebar"
              role="tablist"
              aria-orientation="vertical"
            >
              {leaderTabs.map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeTabIdx}
                  className={`csuite-sidebar-btn ${idx === activeTabIdx ? 'is-active' : ''}`}
                  onClick={() => {
                    logAnalyticsEvent('button_click', {
                      button_name: `csuite_tab_${tab.id.toLowerCase()}`,
                      button_type: 'engagement_control',
                      page_path: window.location.pathname,
                    });
                    setActiveTabIdx(idx);
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="csuite-card-wrapper">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  className={`csuite-leader-card csuite-leader-card--${activeTab.theme}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <h3 className="csuite-card-header">{activeTab.header}</h3>
                  <div className="csuite-card-content">
                    <div className="csuite-card-details">
                      <div className="csuite-detail-group">
                        <h4 className="csuite-detail-label">Challenge</h4>
                        <ul className="csuite-detail-list">
                          {activeTab.challenge.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="csuite-detail-group">
                        <h4 className="csuite-detail-label">Solution</h4>
                        <ul className="csuite-detail-list">
                          {activeTab.solution.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="csuite-card-image-container">
                      <img
                        src={activeTab.image}
                        alt={`${activeTab.label} Visualisation`}
                        className="csuite-card-image"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Crawler & AI Accessible Role Fallback for all 5 C-Suite roles */}
            <div className="seo-crawler-fallback" aria-hidden="true">
              <h3>Spaces365 by Executive Role</h3>
              {leaderTabs.map((tab) => (
                <article key={tab.id}>
                  <h4>{tab.label}: {tab.header}</h4>
                  <div>
                    <h5>Challenge</h5>
                    <ul>
                      {tab.challenge.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                    <h5>Solution</h5>
                    <ul>
                      {tab.solution.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Container>

      {/* Business problem */}
      <section className="csuite-business-problem-section">
        <Container>
          <header className="csuite-business-problem-header">
            <span className="csuite-business-problem-badge">
              <span aria-hidden="true" /> THE BUSINESS PROBLEM
            </span>
            <h2 className="csuite-business-problem-title">
              Every Lost Spec Is Lost Margin.
            </h2>
            <p className="csuite-business-problem-subtitle">
              Lighting is still sold through 2D PDFs, sample kits and long approval loops.
              <br />
              Each one costs money — and gives the competitor a chance to swap you out.
            </p>
          </header>

          <div className="csuite-business-problem-grid">
            {businessProblemCards.map((item, index) => (
              <article key={item.id} className="csuite-business-problem-card">
                <span className="csuite-business-problem-number">
                  0{index + 1}
                </span>
                <div className="csuite-business-problem-icon" aria-hidden="true">
                  {item.icon}
                </div>
                <h3 className="csuite-business-problem-card-title">{item.title}</h3>
                <p className="csuite-business-problem-card-description">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Why It Matters to the C-Suite Section */}
      <section className="csuite-why-matters-section">
        <Container>
          <div className="csuite-why-matters-header">
            <h2 className="csuite-why-matters-title text-center">
              Why It Matters to the C-Suite
            </h2>
            <p className="csuite-why-matters-subtitle text-center">
              Transform customer experiences into predictable growth, accelerated pipelines, and
              distinct market authority.
            </p>
          </div>

          <div className="csuite-benefits-grid">
            {csuiteBenefits.map((item) => (
              <div key={item.id} className="csuite-benefit-card">
                <div className="csuite-benefit-icon-badge">
                  {item.icon}
                </div>
                <h3 className="csuite-benefit-title">{item.title}</h3>
                <p className="csuite-benefit-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* How Spaces365 Is Designed to Address Each (Cause & Effect) Section */}
      <section className="csuite-cause-effect-section">
        <Container>
          <div className="csuite-cause-effect-header text-center">
            <span className="csuite-cause-effect-badge">CAUSE &amp; EFFECT</span>
            <h2 className="csuite-cause-effect-title">
              How Spaces365 Is Designed to Address Each
            </h2>
            <p className="csuite-cause-effect-subtitle">
              A direct, cause-and-effect map — not a stats claim.
            </p>
          </div>

          <div className="csuite-cause-effect-table-wrapper">
            <div className="csuite-cause-effect-table">
              <div className="csuite-cause-effect-table-head">
                <div className="csuite-cause-effect-col-head cost-center-head">
                  COST CENTER
                </div>
                <div className="csuite-cause-effect-col-head logic-head">
                  SPACES365 CAPABILITY &amp; LOGIC
                </div>
              </div>
              <div className="csuite-cause-effect-table-body">
                {causeEffectRows.map((row) => (
                  <div key={row.id} className="csuite-cause-effect-row">
                    <div className="csuite-cause-effect-col cost-center-col">
                      <div className="csuite-cause-effect-icon-badge">
                        {row.icon}
                      </div>
                      <span className="csuite-cause-effect-cost-name">{row.costCenter}</span>
                    </div>
                    <div className="csuite-cause-effect-col logic-col">
                      <h4 className="csuite-cause-effect-headline">{row.headline}</h4>
                      <p className="csuite-cause-effect-logic-text">{row.logic}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="csuite-cause-effect-footer">
              <div className="csuite-cause-effect-footer-item">
                <ShieldCheck size={16} strokeWidth={2} className="csuite-cause-effect-footer-icon" />
                <span>Enterprise-Grade CAD Compliance</span>
              </div>
              <span className="csuite-cause-effect-footer-divider">|</span>
              <div className="csuite-cause-effect-footer-item">
                <Lock size={16} strokeWidth={2} className="csuite-cause-effect-footer-icon" />
                <span>Real-time Revision Tracking Verified</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Spaces365 - One Platform. Six Powerful Capabilities Section */}
      <section className="csuite-capabilities-section">
        <Container>
          <div className="csuite-capabilities-header">
            <h2 className="csuite-capabilities-title text-center">
              Spaces365 — One Platform. Six Powerful Capabilities.
            </h2>
            <p className="csuite-capabilities-subtitle text-center">
              One connected workflow. Every stakeholder, every step.
            </p>
          </div>

          <div className="csuite-capabilities-outer-box">
            <div className="csuite-capabilities-grid">
              {spacesCapabilities.map((cap) => (
                <div key={cap.step} className="csuite-capability-col-wrapper">
                  <div className="csuite-capability-step-header">
                    <span
                      className="csuite-capability-step-badge"
                      style={{
                        borderColor: cap.color,
                        color: cap.color,
                      }}
                    >
                      {cap.step}
                    </span>
                  </div>
                  <div className="csuite-capability-card">
                    <h3 className="csuite-capability-title">{cap.title}</h3>
                    <p
                      className="csuite-capability-tagline"
                      style={{ color: cap.color }}
                    >
                      {cap.tagline}
                    </p>
                    <ul className="csuite-capability-list">
                      {cap.items.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Container>
        <section
          className="csuite-cta"
          style={{ backgroundImage: `url(${ASSETS_URL.CSUITE_CTA})` }}
        >
          <div className="csuite-cta__overlay" />
          <div className="csuite-cta__content">
            <h2 className="csuite-cta__title">
              See your own luminaires in a lit space.
            </h2>
            <Button
              type="button"
              varient="primary"
              url="/book-demo"
              className="csuite-cta__btn"
            >
              Book a 45-min briefing
            </Button>
          </div>
        </section>
      </Container>
    </main>
  );
};

export default CSuite;
