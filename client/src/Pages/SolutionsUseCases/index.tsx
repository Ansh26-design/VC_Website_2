import { useEffect, useState, type CSSProperties, type ReactElement } from 'react';
import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import {
  ZoomIn,
  QueryStats,
  NoteAltOutlined,
  CurrencyExchangeOutlined,
  BuildOutlined,
  CheckCircleOutlined,
  RedeemOutlined,
} from '@mui/icons-material';
import { Zap, ShieldCheck, TrendingUp, CheckCircle2, PackageCheck } from 'lucide-react';
import Container from '../../Components/UI/Container';
import Button from '../../Components/UI/Button/Button';
import { ASSETS_URL } from '../../Common/constants';
import type { RootState } from '../../Redux/Store';
import { useDocumentMetadata } from '../../utils/useDocumentMetadata';
import { ROUTES_METADATA } from '../../Common/routesMetadata';
import './SolutionsUseCases.css';
import { logAnalyticsEvent } from '../../GoogeAnalytics';

type Detail = {
  description: string;
  benefits: string[];
  features: string[];
  image: string;
};

type Tab = Detail & {
  tabLabel: string;
  title: string;
};

type SimpleSolution = {
  kind: 'simple';
  id: string;
  navLabel: string;
  heading: string;
  title: string;
} & Detail;

type TabbedSolution = {
  kind: 'tabbed';
  id: string;
  navLabel: string;
  heading?: string;
  tabs: Tab[];
};

type Solution = SimpleSolution | TabbedSolution;

type WorkflowStep = {
  id: string;
  title: string;
  description: string;
  position: 'top' | 'bottom';
  desktopLeft: string;
  desktopTop: string;
  icon: ReactElement;
};

const navItems = [
  { id: 'usecases', label: 'Use Cases' },
  { id: 'street', label: 'Street & Outdoor' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'residential', label: 'Residential' },
  { id: 'workflow', label: 'Retrofit Workflow' },
  { id: 'design-types', label: 'Design Types' },
  { id: 'artifacts', label: 'Artifacts' },
  { id: 'luminaires', label: 'Luminaires' },
];

const heroBullets = [
  { title: 'Less uncertainty', text: 'Simulate photoreal lighting in real-time.' },
  { title: 'Less waste', text: 'Replace expensive physical mockups and returns.' },
  { title: 'Higher deal value', text: 'Enable seamless premium luminaire upselling.' },
];

const businessCaseCards = [
  {
    number: '01',
    title: 'Win more specs',
    description: 'Buyers see your luminaires lit in their own space before they decide.',
    metric: 'See it lit',
    metricLabel: "IN THE BUYER'S SPACE",
    icon: <TrendingUp size={18} />,
  },
  {
    number: '02',
    title: 'Close faster',
    description: 'Approval in 2 days instead of 28.',
    metric: '28 → 2',
    metricLabel: 'APPROVAL DAYS',
    icon: <Zap size={18} />,
  },
  {
    number: '03',
    title: 'Spend less',
    description: 'No physical samples or mock-ups.',
    metric: 'Zero',
    metricLabel: 'PHYSICAL SAMPLES',
    icon: <PackageCheck size={18} />,
  },
  {
    number: '04',
    title: 'Reduce risk',
    description: 'Glare and compliance checked before installation.',
    metric: 'Before install',
    metricLabel: 'GLARE & COMPLIANCE CHECKED',
    icon: <ShieldCheck size={18} />,
  },
];

type RevenueImpactCard = {
  number: string;
  badgeTheme: 'amber' | 'orange' | 'green' | 'teal' | 'indigo' | 'purple';
  title: string;
  description: string;
};

const revenueImpactCards: RevenueImpactCard[] = [
  {
    number: '01',
    badgeTheme: 'amber',
    title: 'Win bids before the RFP closes',
    description:
      'Give architects and specifiers interactive 3D fixtures and photometric data at the point of decision — not after.',
  },
  {
    number: '02',
    badgeTheme: 'orange',
    title: 'Cut approvals from weeks to days',
    description:
      'Real-time rendering and AGi32/Revit-compliant photometrics let stakeholders approve inside the tool.',
  },
  {
    number: '03',
    badgeTheme: 'green',
    title: 'Let buyers try before they buy',
    description:
      'AR/3D placement reduces purchase hesitation and post-sale returns across e-commerce and showroom channels.',
  },
  {
    number: '04',
    badgeTheme: 'teal',
    title: 'Fewer returns, less waste',
    description:
      'When buyers see true scale, CCT, and fit before purchase, mismatched-expectation returns drop.',
  },
  {
    number: '05',
    badgeTheme: 'indigo',
    title: 'Arm every rep with a digital showroom',
    description:
      'Reps present the full catalog in 3D from a laptop or tablet — no samples, no shipping delays.',
  },
  {
    number: '06',
    badgeTheme: 'purple',
    title: 'Photometrically accurate, every time',
    description:
      "Native AGi32 and Revit compliance means what's rendered is what gets built.",
  },
];

const retrofitWorkflowSteps: WorkflowStep[] = [
  {
    id: 'audit',
    title: 'Audit',
    description: 'Evaluate existing lighting, identify issues, and measure improvement opportunities.',
    position: 'top',
    desktopLeft: '13%',
    desktopTop: '13%',
    icon: <ZoomIn />,
  },
  {
    id: 'analysis',
    title: 'Analysis',
    description: 'Review energy usage, fixture performance, and project requirements carefully.',
    position: 'bottom',
    desktopLeft: '25%',
    desktopTop: '56%',
    icon: <QueryStats />,
  },
  {
    id: 'design',
    title: 'Design',
    description: 'Create an efficient retrofit plan balancing cost, quality, and style.',
    position: 'top',
    desktopLeft: '38%',
    desktopTop: '10%',
    icon: <NoteAltOutlined />,
  },
  {
    id: 'roi',
    title: 'ROI',
    description: 'Estimate savings, payback period, incentives, and long-term benefits.',
    position: 'bottom',
    desktopLeft: '48%',
    desktopTop: '42%',
    icon: <CurrencyExchangeOutlined />,
  },
  {
    id: 'installation',
    title: 'Installation',
    description: 'Replace fixtures, wire systems, and complete setup with precision.',
    position: 'bottom',
    desktopLeft: '62%',
    desktopTop: '57%',
    icon: <BuildOutlined />,
  },
  {
    id: 'verification',
    title: 'Verification',
    description: 'Test performance, confirm compliance, and validate lighting quality.',
    position: 'top',
    desktopLeft: '75%',
    desktopTop: '10%',
    icon: <CheckCircleOutlined />,
  },
  {
    id: 'rebate',
    title: 'Rebate',
    description: 'Submit documentation, secure incentives, and finalize project savings.',
    position: 'bottom',
    desktopLeft: '87.5%',
    desktopTop: '56%',
    icon: <RedeemOutlined />,
  },
];

const solutions: Solution[] = [
  {
    kind: 'tabbed',
    id: 'commercial',
    navLabel: 'Commercial',
    tabs: [
      {
        tabLabel: 'Commercial new build',
        title: 'Commercial new build',
        description:
          'Suppliers win large commercial builds using immersive 3D simulations. Architects visualize fixtures, furniture, and paint instantly. This secures stakeholder buy-in before any orders.',
        benefits: [
          'Closes enterprise deals faster.',
          'Increases AOV via premium upsells.',
          'Eliminates costly post-order returns.',
        ],
        features: [
          'Instant AI 3D twins.',
          'Interactive drag-and-drop catalog.',
          'Real-time IES/CCT simulation.',
          'Multi-user 3D collaboration.',
        ],
        image: ASSETS_URL.SOLUTIONS_COMMERCIAL_NEW,
      },
      {
        tabLabel: 'Commercial renovation',
        title: 'Commercial renovation',
        description:
          'Spaces365 AI builds precise 3D digital twins from standard photos. This is critical for renovations lacking CAD data. It visualizes lighting and flooring performance instantly.',
        benefits: [
          'Wins un-competed CAD-less bids.',
          'Cuts physical mock-up OpEx.',
          'Secures larger upfront commitments.',
        ],
        features: [
          'No CAD required: Reconstructed from pictures (AI)',
          'High-fidelity material matching.',
          'Full lighting simulation capabilities.',
        ],
        image: ASSETS_URL.SOLUTIONS_COMMERCIAL_RENO,
      },
    ],
  },
  {
    kind: 'tabbed',
    id: 'residential',
    navLabel: 'Residential',
    tabs: [
      {
        tabLabel: 'Residential new build',
        title: 'Residential new build',
        description:
          'Developers showcase realistic room-by-room 3D simulations. Homebuyers experience future lighting, furniture, and flooring firsthand. This visual proof drives premium upgrades.',
        benefits: [
          'Drives premium package upgrades.',
          'Maximizes per-plot margins.',
          'Wins volume developer bids.',
        ],
        features: [
          'Interactive 3D digital catalog.',
          'Drag-and-drop layout mapping.',
          'iOS AR show-home overlay.',
        ],
        image: ASSETS_URL.SOLUTIONS_RESIDENTIAL_NEW,
      },
      {
        tabLabel: 'Residential renovation',
        title: 'Residential renovation',
        description:
          'Designers and clients upload room photos to generate instant 3D twins. They visualize new lighting in their actual space. This enables confident approvals from anywhere.',
        benefits: [
          'Boosts showroom and specifier conversions.',
          'Slashes post-install rework and returns.',
          'Enables remote inside sales.',
        ],
        features: [
          'Instant mobile photo-to-3D.',
          'Interactive spatial trial mapping.',
          'iOS AR real-room verification.',
        ],
        image: ASSETS_URL.SOLUTIONS_RESIDENTIAL_RENO,
      },
    ],
  },
];

/** Maps a use case to its CCT pastel: Street & Outdoor, Commercial or Residential. */
const segmentFor = (id: string): string | undefined => {
  if (id === 'street' || id === 'exterior') return 'street';
  if (id === 'residential') return 'residential';
  if (['commercial', 'hospitals', 'hospitality', 'industrial', 'stage'].includes(id)) return 'commercial';
  return undefined;
};

const useCaseGridItems = [
  {
    id: 'street',
    label: 'Street & outdoor lighting',
    image: 'https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/SolutionsPageAssets/useCases/img_6.webp',
    span: 1,
  },
  {
    id: 'commercial',
    label: 'Commercial',
    image: 'https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/SolutionsPageAssets/useCases/img_4.webp',
    span: 1,
  },
  {
    id: 'residential',
    label: 'Residential',
    image: 'https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/SolutionsPageAssets/useCases/img_1.webp',
    span: 1,
  },
  {
    id: 'exterior',
    label: 'Exterior',
    image: 'https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/SolutionsPageAssets/useCases/img_2.webp',
    span: 2,
  },
  {
    id: 'hospitals',
    label: 'Hospital',
    image: 'https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/SolutionsPageAssets/useCases/img_3.webp',
    span: 1,
  },
  {
    id: 'hospitality',
    label: 'Hotel',
    image: 'https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/SolutionsPageAssets/useCases/img_5.webp',
    span: 1,
  },
  {
    id: 'industrial',
    label: 'Warehouse',
    image: 'https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/SolutionsPageAssets/useCases/img_7.webp',
    span: 1,
  },
  {
    id: 'stage',
    label: 'Stage',
    image: 'https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/SolutionsPageAssets/useCases/img_8.webp',
    span: 1,
  },
];

const designTypesGridItems = [
  {
    label: 'Cove Lighting',
    image: 'https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/SolutionsPageAssets/designTypes/img_1.webp',
  },
  {
    label: 'Accent Lights',
    image: 'https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/SolutionsPageAssets/designTypes/img_2.webp',
  },
  {
    label: 'Task Lights',
    image: 'https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/SolutionsPageAssets/designTypes/img_3.webp',
  },
];

const artifactsGridItems = [
  {
    label: 'Shadows',
    image: 'https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/SolutionsPageAssets/artifactsVisualization/img_1.webp',
  },
  {
    label: 'Reflections',
    image: 'https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/SolutionsPageAssets/artifactsVisualization/img_2.webp',
  },
  {
    label: 'Glow',
    image: 'https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/SolutionsPageAssets/artifactsVisualization/img_3.webp',
  },
];

const luminairesGridItems = [
  {
    label: 'Chandeliers',
    image: 'https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/SolutionsPageAssets/luminairiesGallery/img_1.webp',
  },
  {
    label: 'Pendants',
    image: 'https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/SolutionsPageAssets/luminairiesGallery/img_2.webp',
  },
  {
    label: 'Sconces',
    image: 'https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/SolutionsPageAssets/luminairiesGallery/img_3.webp',
  },
];

type SidebarProps = {
  active: string;
  onNavigate: (id: string) => void;
  open: boolean;
  onClose: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
};


const Sidebar = ({ active, onNavigate, open, onClose, isCollapsed, onToggleCollapse }: SidebarProps) => (
  <aside className={`solutions-use-cases-sidebar ${open ? 'is-open' : ''} ${isCollapsed ? 'is-collapsed' : ''}`}>
    <div className="solutions-use-cases-sidebar__card">
      <button
        type="button"
        className="solutions-use-cases-sidebar__close"
        onClick={onClose}
        aria-label="Close menu"
      >
        ×
      </button>
      <button
        type="button"
        className="solutions-use-cases-sidebar__toggle-desktop"
        onClick={onToggleCollapse}
        aria-label="Collapse menu"
      >
        ‹
      </button>
      {/* <h2 className="solutions-use-cases-sidebar__title">Use cases</h2> */}
      <ul className="solutions-use-cases-sidebar__list">
        {navItems.map((item) => (
          <li
            key={item.id}
            className={`solutions-use-cases-sidebar__item ${active === item.id ? 'is-active' : ''}`}
            data-segment={segmentFor(item.id)}
            onClick={() => onNavigate(item.id)}
            onKeyDown={(e) => e.key === 'Enter' && onNavigate(item.id)}
            role="button"
            tabIndex={0}
          >
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  </aside>
);

const DetailBody = ({ detail }: { detail: Detail }) => (
  <div className="solutions-use-cases-detail">
    <div className="solutions-use-cases-detail__text">
      <p className="solutions-use-cases-detail__description">{detail.description}</p>

      <p className="solutions-use-cases-detail__label">What you gain:</p>
      <ul className="solutions-use-cases-detail__list">
        {detail.benefits.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <p className="solutions-use-cases-detail__label">Spaces365 features:</p>
      <ul className="solutions-use-cases-detail__list">
        {detail.features.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
    <div className="solutions-use-cases-detail__media">
      <img
        src={detail.image}
        alt=""
        loading="lazy"
      />
    </div>
  </div>
);

const TabbedSection = ({ solution }: { solution: TabbedSolution }) => {
  const [activeTab, setActiveTab] = useState(0);
  const tab = solution.tabs[activeTab];

  return (
    <div className="solutions-use-cases-tabbed">
      <div className="solutions-use-cases-tabs">
        {solution.tabs.map((item, index) => (
          <button
            key={item.tabLabel}
            type="button"
            className={`solutions-use-cases-tab ${index === activeTab ? 'is-active' : ''}`}
            onClick={() => {
              logAnalyticsEvent('button_click', {
                button_name: `solution_tab_${item.tabLabel.toLowerCase().replace(/\s+/g, '_')}`,
                button_type: 'engagement_control',
                page_path: window.location.pathname,
              });
              setActiveTab(index);
            }}
          >
            {item.tabLabel}
          </button>
        ))}
      </div>

      <motion.div
        key={tab.tabLabel}
        className="solutions-use-cases-card-wrapper"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="solutions-use-cases-card">
          <h3 className="solutions-use-cases-card__title">{tab.title}</h3>
          <DetailBody detail={tab} />
        </div>
      </motion.div>
    </div>
  );
};

const SimpleSection = ({ solution }: { solution: SimpleSolution }) => (
  <motion.div
    className="solutions-use-cases-card-wrapper"
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.45 }}
  >
    <div className="solutions-use-cases-card">
      <h2 className="solutions-use-cases-card__heading">{solution.heading}</h2>
      <h3 className="solutions-use-cases-card__title">{solution.title}</h3>
      <DetailBody detail={solution} />
    </div>
  </motion.div>
);

const RetrofitWorkflowSection = () => (
  <motion.section
    id="workflow"
    className="retrofit-workflow"
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.45 }}
  >
    <div className="retrofit-workflow__header">
      <h2 className="retrofit-workflow__title">Retrofit workflow</h2>
      <span className="retrofit-workflow__underline" aria-hidden="true" />
    </div>

    <div className="retrofit-workflow__canvas">
      <svg
        className="retrofit-workflow__path"
        viewBox="0 0 936 420"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 292 C70 280 74 215 130 215 C186 215 180 300 240 300 C300 300 302 136 360 136 C418 136 410 212 468 212 C526 212 525 306 582 306 C639 306 640 168 700 168 C760 168 762 300 820 300 C878 300 878 138 936 138"
          pathLength="100"
        />
      </svg>

      {retrofitWorkflowSteps.map((step) => (
        <article
          key={step.id}
          className={`retrofit-workflow__step retrofit-workflow__step--${step.position}`}
          style={
            {
              '--workflow-left': step.desktopLeft,
              '--workflow-top': step.desktopTop,
            } as CSSProperties
          }
        >
          {step.position === 'top' ? (
            <>
              <div className="retrofit-workflow__copy">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              <div className="retrofit-workflow__icon">{step.icon}</div>
            </>
          ) : (
            <>
              <div className="retrofit-workflow__icon">{step.icon}</div>
              <div className="retrofit-workflow__copy">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </>
          )}
        </article>
      ))}
    </div>
  </motion.section>
);

const SolutionsUseCases = () => {
  useDocumentMetadata(ROUTES_METADATA['/solutions-use-cases']);

  const dark = useSelector((state: RootState) => state.themeSlice.dark);
  const [activeSection, setActiveSection] = useState(navItems[0].id);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const scrollToSection = (id: string) => {
    logAnalyticsEvent('button_click', {
      button_name: `solutions_scroll_to_${id}`,
      button_type: 'navigation',
      page_path: window.location.pathname,
    });
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setSidebarOpen(false);
  };

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <main className={`solutions-use-cases ${dark ? 'solutions-use-cases--dark' : 'solutions-use-cases--light'}`}>
      <Container>
        <button
          type="button"
          className="solutions-use-cases-sidebar-fab"
          onClick={() => {
            logAnalyticsEvent('button_click', {
              button_name: 'solutions_sidebar_mobile_toggle',
              button_type: 'utility',
              page_path: window.location.pathname,
            });
            setSidebarOpen((open) => !open);
          }}
          aria-label="Open Solutions-Use Cases menu"
          aria-expanded={sidebarOpen}
        >
          <img
            src={ASSETS_URL.SPACES365_TOC_ICON}
            alt="Solutions index"
          />
        </button>

        {sidebarOpen && (
          <div
            className="solutions-use-cases-sidebar-backdrop"
            onClick={() => setSidebarOpen(false)}
            role="presentation"
          />
        )}

        <div className={`solutions-use-cases-body ${isSidebarCollapsed ? 'is-sidebar-collapsed' : ''}`}>
          <div className="solutions-use-cases-sidebar-wrapper">
            <Sidebar
              active={activeSection}
              onNavigate={scrollToSection}
              open={sidebarOpen}
              onClose={() => {
                logAnalyticsEvent('button_click', {
                  button_name: 'solutions_sidebar_close',
                  button_type: 'utility',
                  page_path: window.location.pathname,
                });
                setSidebarOpen(false);
              }}
              isCollapsed={isSidebarCollapsed}
              onToggleCollapse={() => {
                logAnalyticsEvent('button_click', {
                  button_name: 'solutions_sidebar_collapse',
                  button_type: 'utility',
                  page_path: window.location.pathname,
                });
                setIsSidebarCollapsed(true);
              }}
            />

            {isSidebarCollapsed && (
              <button
                type="button"
                className="solutions-use-cases-sidebar__expand-desktop"
                onClick={() => {
                  logAnalyticsEvent('button_click', {
                    button_name: 'solutions_sidebar_expand',
                    button_type: 'utility',
                    page_path: window.location.pathname,
                  });
                  setIsSidebarCollapsed(false);
                }}
                aria-label="Expand sidebar"
              >
                ›
              </button>
            )}
          </div>

          <div className="solutions-use-cases-content">
            <section className="solutions-use-cases-hero">
              <div className="solutions-use-cases-hero__text">
                <h1 className="solutions-use-cases-hero__title">
                  Win more bids. <br />
                  Cut returns. <br />
                  Protect every margin point.
                </h1>
                <ul className="solutions-use-cases-hero__bullets">
                  {heroBullets.map((bullet) => (
                    <li key={bullet.title}>
                      <strong>{bullet.title}:</strong> {bullet.text}
                    </li>
                  ))}
                </ul>
                <Button
                  type="button"
                  varient="primary"
                  url="/book-demo"
                  className="solutions-use-cases-hero__cta"
                >
                  Book a 45-min briefing
                </Button>
              </div>
              <div className="solutions-use-cases-hero__media">
                <img
                  src={ASSETS_URL.SOLUTIONS_HEADER}
                  alt="Spaces365 3D commerce platform for lighting"
                />
              </div>
            </section>

            {/* Business case */}
            <motion.section
              className="solutions-business-case-section"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
            >
              <header className="solutions-business-case-header">
                <span className="solutions-business-case-eyebrow">
                  <span aria-hidden="true">◷</span> FOR LIGHTING LEADERS
                </span>
                <h2 className="solutions-business-case-title">
                  The business case in <span>30 seconds</span>
                </h2>
                <p className="solutions-business-case-subtitle">
                  What Spaces365 changes for your revenue, cost and risk.
                </p>
              </header>

              <div className="solutions-business-case-grid">
                {businessCaseCards.map((card) => (
                  <article key={card.number} className="solutions-business-case-card">
                    <span className="solutions-business-case-card-number">{card.number}</span>
                    <span className="solutions-business-case-card-icon" aria-hidden="true">
                      {card.icon}
                    </span>
                    <h3 className="solutions-business-case-card-title">{card.title}</h3>
                    <p className="solutions-business-case-card-description">
                      {card.description}
                    </p>
                    <div className="solutions-business-case-card-metric">
                      <strong>{card.metric}</strong>
                      <span>{card.metricLabel}</span>
                    </div>
                  </article>
                ))}
              </div>
            </motion.section>

            {/* Showcase Section */}
            <motion.section
              className="solutions-showcase-section"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
            >
              <div className="solutions-showcase-card">
                <h2 className="solutions-showcase-title">
                  Turn every spec sheet into a closed deal — faster.
                </h2>
                <p className="solutions-showcase-subtitle">
                  Spaces365 replaces static catalogs and slow approval cycles with interactive{' '}
                  <strong>3D digital twins</strong> — so your team{' '}
                  <strong>wins more bids, cuts quote-to-approval time</strong>, and sells lighting the
                  way buyers actually decide: visually.
                </p>
                <div className="solutions-showcase-media">
                  <img
                    src="/three-step-3d-product-workflow.png"
                    alt="Three-step 3D product workflow: upload product data, build digital twins, and sell with interactive 3D."
                    loading="lazy"
                  />
                </div>
              </div>
            </motion.section>

            {/* Built around what actually moves revenue Section */}
            <motion.section
              className="solutions-revenue-section"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
            >
              <h2 className="solutions-revenue-title">
                Built around what actually moves revenue.
              </h2>

              <div className="solutions-revenue-grid">
                {revenueImpactCards.map((card) => (
                  <div
                    key={card.number}
                    className={`solutions-revenue-card solutions-revenue-card--${card.badgeTheme}`}
                  >
                    <span className="solutions-revenue-card__badge">{card.number}</span>
                    <h3 className="solutions-revenue-card__title">{card.title}</h3>
                    <p className="solutions-revenue-card__description">{card.description}</p>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Why It Matters / Spec Sheet to Closed Deal Section */}
            <motion.section
              className="solutions-why-matters-section"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
            >
              <header className="solutions-why-matters-header">
                <span className="solutions-why-matters-badge">WHY IT MATTERS</span>
                <h2 className="solutions-why-matters-title">
                  Every spec sheet becomes a closed deal, faster.
                </h2>
                <p className="solutions-why-matters-subtitle">
                  Spaces365 replaces static catalogs and slow approval cycles with interactive 3D
                  digital twins. Your reps win bids before the RFP closes, buyers configure fixtures
                  themselves, and specification-to-installation match is exact — because what buyers
                  see is what gets built.
                </p>
              </header>

              <div className="solutions-why-matters-grid">
                {/* Card 1: Faster bids */}
                <div className="solutions-why-matters-card">
                  <div className="solutions-why-matters-card__head">
                    <div className="solutions-why-matters-card__icon">
                      <Zap size={20} />
                    </div>
                    <span className="solutions-why-matters-card__metric">METRIC: 10X SPEED</span>
                  </div>

                  <div className="solutions-why-matters-preview solutions-why-matters-preview--timeline">
                    <div className="solutions-why-matters-preview__head">
                      <span className="solutions-why-matters-preview__title">RFP Timeline</span>
                      <span className="solutions-why-matters-preview__badge">Saved 8 Days</span>
                    </div>
                    <div className="solutions-why-matters-timeline__row">
                      <span className="solutions-why-matters-timeline__label">Legacy</span>
                      <div className="solutions-why-matters-timeline__bar solutions-why-matters-timeline__bar--legacy">
                        <span>14 Days Approval Cycle</span>
                      </div>
                    </div>
                    <div className="solutions-why-matters-timeline__row">
                      <span className="solutions-why-matters-timeline__label solutions-why-matters-timeline__label--active">
                        Spaces365
                      </span>
                      <div className="solutions-why-matters-timeline__bar solutions-why-matters-timeline__bar--digital">
                        <div className="solutions-why-matters-timeline__bar-fill" />
                      </div>
                    </div>
                  </div>

                  <div className="solutions-why-matters-card__body">
                    <h3 className="solutions-why-matters-card__title">Faster bids</h3>
                    <p className="solutions-why-matters-card__desc">
                      Interactive twins let buyers decide at the point of contact, not weeks later.
                    </p>
                  </div>
                </div>

                {/* Card 2: Fewer returns */}
                <div className="solutions-why-matters-card">
                  <div className="solutions-why-matters-card__head">
                    <div className="solutions-why-matters-card__icon">
                      <ShieldCheck size={20} />
                    </div>
                    <span className="solutions-why-matters-card__metric">METRIC: 99.9% MATCH</span>
                  </div>

                  <div className="solutions-why-matters-preview solutions-why-matters-preview--match">
                    <div className="solutions-why-matters-match__diagram" aria-hidden="true">
                      <svg
                        width="48"
                        height="48"
                        viewBox="0 0 48 48"
                        fill="none"
                      >
                        <rect
                          x="7"
                          y="11"
                          width="24"
                          height="24"
                          rx="4"
                          transform="rotate(-15 7 11)"
                          stroke="#5B6475"
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                        />
                        <rect
                          x="14"
                          y="10"
                          width="24"
                          height="24"
                          rx="4"
                          transform="rotate(12 14 10)"
                          stroke="#14213D"
                          strokeWidth="1.8"
                        />
                        <circle
                          cx="27"
                          cy="23"
                          r="2.2"
                          fill="#14213D"
                        />
                      </svg>
                    </div>
                    <div className="solutions-why-matters-match__content">
                      <div className="solutions-why-matters-match__status">
                        <CheckCircle2
                          size={16}
                          className="solutions-why-matters-match__check"
                        />
                        <span>Photometric Match</span>
                      </div>
                      <p className="solutions-why-matters-match__desc">
                        1:1 Physical spec tolerance calculated automatically
                      </p>
                    </div>
                  </div>

                  <div className="solutions-why-matters-card__body">
                    <h3 className="solutions-why-matters-card__title">Fewer returns</h3>
                    <p className="solutions-why-matters-card__desc">
                      Photometrically accurate renders eliminate mismatched expectations.
                    </p>
                  </div>
                </div>

                {/* Card 3: Higher AOV */}
                <div className="solutions-why-matters-card">
                  <div className="solutions-why-matters-card__head">
                    <div className="solutions-why-matters-card__icon">
                      <TrendingUp size={20} />
                    </div>
                    <span className="solutions-why-matters-card__metric">METRIC: +38% SIZE</span>
                  </div>

                  <div className="solutions-why-matters-preview solutions-why-matters-preview--upsell">
                    <div className="solutions-why-matters-preview__head">
                      <span className="solutions-why-matters-preview__title">Upsell Analytics</span>
                      <span className="solutions-why-matters-upsell__rate">+38% Avg Order</span>
                    </div>
                    <div className="solutions-why-matters-upsell__item solutions-why-matters-upsell__item--base">
                      <div className="solutions-why-matters-upsell__item-name">
                        <span className="solutions-why-matters-upsell__swatch solutions-why-matters-upsell__swatch--base" />
                        <span>Base Luminaire</span>
                      </div>
                      <span className="solutions-why-matters-upsell__price">$450</span>
                    </div>
                    <div className="solutions-why-matters-upsell__item solutions-why-matters-upsell__item--highlight">
                      <div className="solutions-why-matters-upsell__item-name">
                        <span className="solutions-why-matters-upsell__swatch solutions-why-matters-upsell__swatch--highlight" />
                        <span>Smart Control Module</span>
                      </div>
                      <span className="solutions-why-matters-upsell__price-highlight">+$180</span>
                    </div>
                  </div>

                  <div className="solutions-why-matters-card__body">
                    <h3 className="solutions-why-matters-card__title">Higher AOV</h3>
                    <p className="solutions-why-matters-card__desc">
                      Full catalog exploration, from laptop to showroom floor.
                    </p>
                  </div>
                </div>
              </div>
            </motion.section>

            <section id='usecases' className="solutions-use-cases-grid-section">
              <div className="retrofit-workflow__header">
                <h2 className="retrofit-workflow__title">Use cases</h2>
                <span className="retrofit-workflow__underline" aria-hidden="true" />
              </div>
              <div className="use-cases-grid">
                {useCaseGridItems.map((item) => (
                  <motion.div
                    key={item.id}
                    className={`use-case-card use-case-card--span-${item.span}`}
                    onClick={() => scrollToSection(item.id)}
                    whileHover="hover"
                    initial="initial"
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="use-case-card__image-wrapper">
                      <motion.img
                        src={item.image}
                        alt={item.label}
                        className="use-case-card__image"
                        variants={{
                          initial: { scale: 1 },
                          hover: { scale: 1.05 }
                        }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                      />
                      <div className="use-case-card__overlay" />
                    </div>

                    <span className="use-case-card__pill" data-segment={segmentFor(item.id)}>
                      {item.label}
                    </span>

                    <div
                      className="use-case-card__button"
                      aria-hidden="true"
                    >
                      <svg
                        className="use-case-card__chevron"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="7 13 12 18 17 13" />
                        <polyline points="7 6 12 11 17 6" />
                      </svg>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Street & Outdoor Lighting Section */}
            <section id="street" className="solutions-use-cases-section solutions-street-section">
              <motion.div
                className="solutions-street-card"
                data-segment="street"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45 }}
              >
                <div className="solutions-street-card__grid">
                  <div className="solutions-street-card__content">
                    <h2 className="solutions-street-card__title">
                      Street &amp; outdoor lighting
                    </h2>
                    <p className="solutions-street-card__tagline">
                      Every street. Every outdoor space. Lit. Approved.
                    </p>
                    <p className="solutions-street-card__description">
                      Show cities, utilities and DOTs your exact luminaire, lit on their own street,
                      <br />
                      before the RFP closes.
                    </p>

                    <p className="solutions-street-card__label">What you gain:</p>
                    <div className="solutions-street-card__gains">
                      <div className="solutions-street-card__gain-item">
                        <h3 className="solutions-street-card__gain-title">Fewer objections</h3>
                        <p className="solutions-street-card__gain-desc">
                          Check glare and light spill before install
                        </p>
                      </div>

                      <div className="solutions-street-card__gain-item">
                        <h3 className="solutions-street-card__gain-title">Faster approvals</h3>
                        <p className="solutions-street-card__gain-desc">
                          Council and utility sign-off in days
                        </p>
                      </div>

                      <div className="solutions-street-card__gain-item">
                        <h3 className="solutions-street-card__gain-title">Value before install</h3>
                        <p className="solutions-street-card__gain-desc">
                          Show coverage and uniformity before purchase
                        </p>
                      </div>
                    </div>

                    <p className="solutions-street-card__label">Spaces365 features:</p>
                    <ul className="solutions-street-card__features">
                      <li>Upload road CAD or IFC, or rebuild the street from photos</li>
                      <li>Drag-and-drop pole height, spacing, arm and tilt</li>
                      <li>Illuminance heat map with GO / NO-GO checks</li>
                      <li>Day and night images, video and interactive walkthrough</li>
                      <li>One shared room for engineer, utility, DOT, consultant and rep</li>
                      <li>Approval pack with images, video and photometric results</li>
                    </ul>
                  </div>

                  <div className="solutions-street-card__media">
                    <img
                      src={ASSETS_URL.SOLUTIONS_STREET}
                      alt="Street & Outdoor Lighting"
                      className="solutions-street-card__img"
                      loading="lazy"
                    />
                  </div>
                </div>
              </motion.div>
            </section>

            {solutions.map((solution) => (
              <section
                key={solution.id}
                id={solution.id}
                className="solutions-use-cases-section"
                data-segment={segmentFor(solution.id)}
              >
                {solution.kind === 'tabbed' ? (
                  <TabbedSection solution={solution} />
                ) : (
                  <SimpleSection solution={solution} />
                )}
              </section>
            ))}

            <RetrofitWorkflowSection />


            <section id="design-types" className="solutions-design-types-section">
              <div className="retrofit-workflow__header">
                <h2 className="retrofit-workflow__title">Design types</h2>
                <span className="retrofit-workflow__underline" aria-hidden="true" />
              </div>

              <div className="design-types-grid">
                {designTypesGridItems.map((item, index) => (
                  <motion.div
                    key={index}
                    className="design-type-card"
                    whileHover="hover"
                    initial="initial"
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="design-type-card__image-wrapper">
                      <motion.img
                        src={item.image}
                        alt={item.label}
                        className="design-type-card__image"
                        variants={{
                          initial: { scale: 1 },
                          hover: { scale: 1.05 }
                        }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                      />
                      <div className="design-type-card__overlay" />
                    </div>

                    <span className="design-type-card__pill">{item.label}</span>
                  </motion.div>
                ))}
              </div>
              <p className="design-types-footer">and so much more...</p>
            </section>

            <section id="artifacts" className="solutions-artifacts-section">
              <div className="retrofit-workflow__header">
                <h2 className="retrofit-workflow__title">Artifacts visualization</h2>
                <span className="retrofit-workflow__underline" aria-hidden="true" />
              </div>

              <div className="artifacts-grid">
                {artifactsGridItems.map((item, index) => (
                  <motion.div
                    key={index}
                    className="artifact-card"
                    whileHover="hover"
                    initial="initial"
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="artifact-card__image-wrapper">
                      <motion.img
                        src={item.image}
                        alt={item.label}
                        className="artifact-card__image"
                        variants={{
                          initial: { scale: 1 },
                          hover: { scale: 1.05 }
                        }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                      />
                      <div className="artifact-card__overlay" />
                    </div>

                    <span className="artifact-card__pill">{item.label}</span>
                  </motion.div>
                ))}
              </div>
              <p className="artifacts-footer">and so much more...</p>
            </section>

            <section id="luminaires" className="solutions-luminaires-section">
              <div className="retrofit-workflow__header">
                <h2 className="retrofit-workflow__title">Luminaires gallery</h2>
                <span className="retrofit-workflow__underline" aria-hidden="true" />
              </div>

              <div className="luminaires-grid">
                {luminairesGridItems.map((item, index) => (
                  <motion.div
                    key={index}
                    className="luminaire-card"
                    whileHover="hover"
                    initial="initial"
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="luminaire-card__image-wrapper">
                      <motion.img
                        src={item.image}
                        alt={item.label}
                        className="luminaire-card__image"
                        variants={{
                          initial: { scale: 1 },
                          hover: { scale: 1.05 }
                        }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                      />
                      <div className="luminaire-card__overlay" />
                    </div>

                    <span className="luminaire-card__pill">{item.label}</span>
                  </motion.div>
                ))}
              </div>
              <p className="luminaires-footer">and so much more...</p>
            </section>


            <section
              className="solutions-use-cases-cta"
              style={{ backgroundImage: `url(${ASSETS_URL.SOLUTIONS_FOOTER})` }}
            >
              <div className="solutions-use-cases-cta__overlay" />
              <div className="solutions-use-cases-cta__content">
                <h2 className="solutions-use-cases-cta__title">
                  Tell us which situation costs you the most.
                </h2>
                <Button
                  type="button"
                  varient="primary"
                  url="/book-demo"
                  className="solutions-use-cases-cta__btn"
                >
                  Book a 45-min briefing
                </Button>
              </div>
            </section>
          </div>
        </div>
      </Container>
    </main>
  );
};

export default SolutionsUseCases;
