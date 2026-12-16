import { useState, useEffect, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import { FileText, Sparkles, Sun } from 'lucide-react';
import Container from '../../Components/UI/Container';
import { ASSETS_URL } from '../../Common/constants';
import type { RootState } from '../../Redux/Store';
import { useDocumentMetadata } from '../../utils/useDocumentMetadata';
import { ROUTES_METADATA } from '../../Common/routesMetadata';
import './Spaces365.css';
import { logAnalyticsEvent } from '../../GoogeAnalytics';

type IntroSlide = {
  id: string;
  number: string;
  title: string;
  features: { title: string; description: string }[];
  benefits: { title: string; description: string }[];
  media: { src: string; label?: string; type: 'image' | 'video' }[];
};

type OnboardingStep = {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  body: ReactNode;
  image: string;
};

/*
type ReferenceLink = {
  label: string;
  url: string;
  icon?: string;
};
*/

const sidebarLinks = [
  { label: 'Introduction', target: 'introduction' },
  { label: 'Reconstruction', target: 'reconstruction' },
  { label: 'Business case', target: 'business-case' },
  { label: 'Onboarding', target: 'onboarding' },
  { label: 'Impact', target: 'impact' },
  { label: 'Architecture', target: 'architecture' },
];

const introSlides: IntroSlide[] = [
  {
    id: 'spaces',
    number: '01',
    title: 'Spaces',
    features: [
      {
        title: 'No CAD required: Reconstructed with AI',
        description: 'Photos become CAD-grade digital twins, no modeling skills needed.',
      },
      {
        title: 'Universal CAD import',
        description: 'Native support for BIM, IFC, and existing CAD across residential, commercial & beyond.',
      },
    ],
    benefits: [
      {
        title: 'Weeks to hours on project setup',
        description: "compress timelines your competitors can't match.",
      },
      {
        title: 'Zero technical barriers',
        description: 'any team member ships accurate 3D spaces, no specialist hires.',
      },
    ],
    media: [{ src: ASSETS_URL.SPACES365_INTRO_1, type: 'image' }],
  },
  {
    id: 'catalog-3d',
    number: '02',
    title: 'Catalog3D',
    features: [
      {
        title: 'True physical twins',
        description: 'Exact shape, size, material, and finish, down to the finish coat.',
      },
      {
        title: 'Live photometric data',
        description: 'Watts, lumens, CCT, and IES profiles baked into every SKU.',
      },
    ],
    benefits: [
      {
        title: 'Zero learning curve',
        description: 'Distributors and installers are productive on day one.',
      },
      {
        title: 'Faster specification cycles',
        description: 'Interactive 3D replaces static PDFs, cutting sample-request delays.',
      },
    ],
    media: [{ src: ASSETS_URL.SPACES365_INTRO_2, type: 'image' }],
  },
  {
    id: 'design',
    number: '03',
    title: 'Design',
    features: [
      {
        title: 'Scalable luminaire catalog',
        description: 'Millions of SKUs, drag-and-drop into any space in seconds.',
      },
      {
        title: 'Photoreal rendering',
        description: 'True reflections, shadows & ambient occlusion across cove, accent, and task lighting.',
      },
    ],
    benefits: [
      {
        title: 'CAD-free proposals in minutes',
        description: 'True-to-scale visuals without a design team bottleneck.',
      },
      {
        title: 'Win more bids',
        description: 'Immersive 3D beats flat 2D specs in every client meeting.',
      },
    ],
    media: [{ src: ASSETS_URL.SPACES365_DESIGN_IMG, type: 'image' }],
  },
  {
    id: 'collaborate-3d',
    number: '04',
    title: 'Collaborate3D',
    features: [
      {
        title: 'Multi-stakeholder workspace',
        description: 'Designers, analysts, builders & clients, live, in one environment.',
      },
      {
        title: 'Real-time + async sync',
        description: 'Annotations and markups update instantly across every screen.',
      },
    ],
    benefits: [
      {
        title: 'Faster approvals',
        description: 'Kill the email chains; decisions compress from weeks to days.',
      },
      {
        title: 'Higher win rates',
        description: 'Live proof-of-concept demos build client trust before contracts sign.',
      },
    ],
    media: [{ src: ASSETS_URL.SPACES365_COLLABORATE_IMG, type: 'image' }],
  },
  {
    id: 'photometry',
    number: '05',
    title: 'Photometry',
    features: [
      {
        title: 'Two-way AGi32 & Radiance integration',
        description: 'Import/export CAD and photometric reports natively, no file gymnastics.',
      },
      {
        title: 'Built-in compliance engine',
        description: 'Automated lux heat maps, isolines & standards checks, calculated on-platform.',
      },
    ],
    benefits: [
      {
        title: 'Verified accuracy on every project',
        description: 'Bids backed by hard data, not estimates.',
      },
      {
        title: 'Faster sign-off',
        description: 'Auto-generated compliance PDFs shrink approval cycles.',
      },
    ],
    media: [{ src: ASSETS_URL.SPACES365_PHOTOMETRY_IMG, type: 'image' }],
  },
  {
    id: 'approvals',
    number: '06',
    title: 'Approvals',
    features: [
      {
        title: 'Photorealistic images & video',
        description: 'Clients see exactly how the finished space will look and feel.',
      },
      {
        title: 'Interactive photorealistic walkthrough',
        description: 'Ultra-realistic captures of real spaces with true-to-life light behavior.',
      },
    ],
    benefits: [
      {
        title: 'Win more bids',
        description: '"Before & after" previews remove doubt before construction starts.',
      },
      {
        title: 'Faster client sign-off',
        description: 'Instant visual clarity means faster deployment, zero physical shoot cost.',
      },
    ],
    media: [{ src: ASSETS_URL.SPACES365_APPROVALS_IMG, type: 'image' }],
  },
];

const onboardingSteps: OnboardingStep[] = [
  {
    id: 'discover',
    number: '01',
    title: 'DISCOVER',
    subtitle: 'Align digital strategy with business goals',
    body: (
      <p>
        We start by understanding your{' '}
        <strong>product portfolio, customer journeys, sales process, and digital priorities</strong>
        —so the transformation is built around the outcomes that matter to your business.
      </p>
    ),
    image: ASSETS_URL.SPACES365_ONBOARD_1,
  },
  {
    id: 'prepare',
    number: '02',
    title: 'PREPARE',
    subtitle: 'Turn product data into a scalable digital foundation',
    body: (
      <p>
        We bring product information,{' '}
        <strong>specifications, imagery, finishes, and configurations</strong> into a structured
        foundation designed to support digital twins, sales, marketing, specification, and commerce.
      </p>
    ),
    image: ASSETS_URL.SPACES365_ONBOARD_2,
  },
  {
    id: 'prove',
    number: '03',
    title: 'PROVE',
    subtitle: 'See the digital experience before you scale',
    body: (
      <p>
        A working{' '}
        <strong>Digital Twin brings your products into realistic environments</strong>, allowing
        leadership and commercial teams to experience the future customer journey before broader
        deployment.
      </p>
    ),
    image: ASSETS_URL.SPACES365_ONBOARD_3,
  },
  {
    id: 'validate',
    number: '04',
    title: 'VALIDATE',
    subtitle: 'Turn digital proof into commercial confidence',
    body: (
      <p>
        We put the experience into{' '}
        <strong>real sales, design, and specification scenarios</strong>—testing how digital can
        support customer decisions, shorten evaluation cycles, and strengthen the path from product
        discovery to purchase.
      </p>
    ),
    image: ASSETS_URL.SPACES365_ONBOARD_4,
  },
  {
    id: 'adopt',
    number: '05',
    title: 'ADOPT',
    subtitle: 'Equip teams to turn digital capability into daily advantage',
    body: (
      <p>
        We enable{' '}
        <strong>
          sales, marketing, design, specification, and IT teams with role-based workflows,
          playbooks
        </strong>
        , and support—so the platform becomes part of how your organization works, sells, and serves
        customers.
      </p>
    ),
    image: ASSETS_URL.SPACES365_ONBOARD_5,
  },
  {
    id: 'scale',
    number: '06',
    title: 'SCALE',
    subtitle: 'Connect the experience to the business',
    body: (
      <p>
        Once the business case is proven,{' '}
        <strong>
          Spaces365 connects the digital experience to the systems and workflows that run your
          organization
        </strong>
        —supporting production readiness, integration, QA, and continuous optimization.
      </p>
    ),
    image: ASSETS_URL.SPACES365_ONBOARD_6,
  },
];

type ImpactCategory = {
  id: string;
  title: string;
  description: string;
  points: string[];
  image: string;
};

/** "Business case in 60 seconds" cards. meter = share of the bar filled (0-100). */
const businessCaseCards = [
  {
    value: 'Pre-RFP',
    unit: '',
    title: 'Win more projects',
    description: 'Buyers see your light in their own space before they decide.',
    meter: 100,
    meterLabel: 'Shown before the RFP closes',
  },
  {
    value: '2',
    unit: 'days, not 28',
    title: 'Close faster',
    description: 'One shared 3D view replaces email loops and sample shipping.',
    meter: 7,
    meterLabel: '2 days compared with 28',
  },
  {
    value: '~0',
    unit: 'cost per unit',
    title: 'Spend less',
    description: 'No physical samples, trial poles or mock-ups to make and ship.',
    meter: 3,
    meterLabel: 'Near-zero cost per unit',
  },
  {
    value: 'Pre-install',
    unit: '',
    title: 'Reduce risk',
    description: 'Glare, light spill and compliance are checked before installation.',
    meter: 100,
    meterLabel: 'Checked before installation',
  },
];

const impactCategories: ImpactCategory[] = [
  {
    id: 'residential',
    title: 'Residential',
    description:
      'Elevated residential ambient layouts. High-fidelity glass transparency, accurate color temperature, and true task light modeling.',
    points: ['Buyers see it at home', 'Fewer returns', 'Easier upsell to premium'],
    image: ASSETS_URL.SPACES365_IMPACT_RESIDENTIAL,
  },
  {
    id: 'commercial',
    title: 'Commercial',
    description:
      'Continuous linear slot runs, standard office troffers, and functional high-bay arrays, complete with robust Revit profiles.',
    points: ['Win the spec', 'Fewer change orders', 'Faster sign-off'],
    image: ASSETS_URL.SPACES365_IMPACT_COMMERCIAL,
  },
  {
    id: 'hospitality',
    title: 'Hospitality',
    description:
      'Ornate chandeliers, custom wall sconces, and layered architectural spotlighting, tuned for moody luxury dining ambiances.',
    points: ['Mood approved before install', 'One shared room for designers', 'Fewer site visits'],
    image: ASSETS_URL.SPACES365_IMPACT_HOSPITALITY,
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    description:
      'Ultra-precise photometric representations matching strict clinical glare limits, clean room assemblies, and hospital standards.',
    points: ['Glare compliance proven', 'Fewer site revisits', 'Audit-ready records'],
    image: ASSETS_URL.SPACES365_IMPACT_HEALTHCARE,
  },
];

type ComparisonRow = {
  metric: string;
  physical: string;
  digital: string;
};

const comparisonRows: ComparisonRow[] = [
  {
    metric: 'Mockup Approval',
    physical: '3 - 4 Weeks delay',
    digital: '2 - 3 Days instant',
  },
  {
    metric: 'Unit Production Cost',
    physical: 'Recurring raw material costs',
    digital: 'Near-zero marginal cost',
  },
  {
    metric: 'Design Iterations',
    physical: 'Days (re-manufacture)',
    digital: 'Minutes (re-render)',
  },
  {
    metric: 'RFP Responsiveness',
    physical: 'Highly limited by logistics',
    digital: 'Same-day response',
  },
  {
    metric: 'Street test installation',
    physical: 'On-site mock-ups and trial poles',
    digital: 'Virtual, on the buyer’s real street',
  },
  {
    metric: 'Council and utility approval',
    physical: 'Email chains, different versions',
    digital: 'One shared room, one version of the truth',
  },
];

type ArchitectureItem = {
  id: string;
  title: string;
  pdf: string;
  pdfMobile?: string;
};

const architectureTabs = [
  { id: 'web', label: 'Web', disabled: false },
  { id: 'native', label: 'Native', disabled: true },
  { id: 'ar', label: 'AR', disabled: true },
];

const architectureWebItems: ArchitectureItem[] = [
  {
    id: 'spaces365-webapp-architecture',
    title: 'WebApp architecture',
    pdf: 'https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/resource_page/innovations/webapp-arch.pdf',
    pdfMobile:
      'https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/resource_page/innovations/webapp-arch_mobile.pdf',
  },
  {
    id: 'spaces365-core',
    title: 'Core',
    pdf: 'https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/resource_page/innovations/core.pdf',
    pdfMobile:
      'https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/resource_page/innovations/core_mobile.pdf',
  },
  {
    id: 'spaces365-catalog3d',
    title: 'Catalog3D',
    pdf: 'https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/resource_page/innovations/catalog3d.pdf',
    pdfMobile:
      'https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/resource_page/innovations/catalog3d_mobile.pdf',
  },
  {
    id: 'spaces365-collaboration3d',
    title: 'Collaboration3D',
    pdf: 'https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/resource_page/innovations/collaboration3d.pdf',
    pdfMobile:
      'https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/resource_page/innovations/collaboration3d_mobile.pdf',
  },
  // {
  //   id: 'spaces365-personalization3d',
  //   title: 'Personalization3D',
  //   pdf: 'https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/resource_page/innovations/personalization3d.pdf',
  //   pdfMobile:
  //     'https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/resource_page/innovations/personalization3d_mobile.pdf',
  // },
  {
    id: 'spaces365-hdrender-architecture',
    title: 'HDRender architecture',
    pdf: 'https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/resource_page/innovations/hdrender.pdf',
    pdfMobile:
      'https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/resource_page/innovations/hdrender_mobile.pdf',
  },
];

type SidebarProps = {
  active: string;
  onNavigate: (target: string) => void;
  open: boolean;
  onClose: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
};

const Sidebar = ({ active, onNavigate, open, onClose, isCollapsed, onToggleCollapse }: SidebarProps) => (
  <aside className={`spaces365-sidebar ${open ? 'is-open' : ''} ${isCollapsed ? 'is-collapsed' : ''}`}>
    <div className="spaces365-sidebar__card">
      <button
        type="button"
        className="spaces365-sidebar__close"
        onClick={onClose}
        aria-label="Close menu"
      >
        ×
      </button>
      <button
        type="button"
        className="spaces365-sidebar__toggle-desktop"
        onClick={onToggleCollapse}
        aria-label="Collapse menu"
      >
        ‹
      </button>
      <h2 className="spaces365-sidebar__title">Space365</h2>
      <ul className="spaces365-sidebar__list">
        {sidebarLinks.map((link) => (
          <li
            key={link.target}
            className={`spaces365-sidebar__item ${active === link.target ? 'is-active' : ''}`}
            onClick={() => onNavigate(link.target)}
            onKeyDown={(e) => e.key === 'Enter' && onNavigate(link.target)}
            role="button"
            tabIndex={0}
          >
            {link.label}
          </li>
        ))}
      </ul>
    </div>
  </aside>
);

const Spaces365 = () => {
  useDocumentMetadata(ROUTES_METADATA['/spaces365-platform']);

  const dark = useSelector((state: RootState) => state.themeSlice.dark);
  const isMobile = useSelector((state: RootState) => state.mobileSlice.isMobile);
  const [activeIndex, setActiveIndex] = useState(0);
  // const [referencesOpen, setReferencesOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('introduction');
  const [activeArchTab, setActiveArchTab] = useState('web');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const slide = introSlides[activeIndex];
  const total = introSlides.length;

  const goTo = (index: number) => {
    if (index < 0 || index >= total) return;
    logAnalyticsEvent('button_click', {
      button_name: `spaces365_platform_tab_${index}`,
      button_type: 'engagement_control',
      page_path: window.location.pathname,
    });
    setActiveIndex(index);
  };

  const scrollToSection = (target: string) => {
    logAnalyticsEvent('button_click', {
      button_name: `spaces365_scroll_to_${target}`,
      button_type: 'navigation',
      page_path: window.location.pathname,
    });
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setSidebarOpen(false);
  };

  useEffect(() => {
    const sections = sidebarLinks
      .map((link) => document.getElementById(link.target))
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
    <main className={`spaces365 ${dark ? 'spaces365--dark' : 'spaces365--light'}`}>
      <Container>
        <button
          type="button"
          className="spaces365-sidebar-fab"
          onClick={() => {
            logAnalyticsEvent('button_click', {
              button_name: 'spaces365_sidebar_mobile_toggle',
              button_type: 'utility',
              page_path: window.location.pathname,
            });
            setSidebarOpen((open) => !open);
          }}
          aria-label="Open Space365 menu"
          aria-expanded={sidebarOpen}
        >
          <img
            src={ASSETS_URL.SPACES365_TOC_ICON}
            alt="Section index"
          />
        </button>

        {sidebarOpen && (
          <div
            className="spaces365-sidebar-backdrop"
            onClick={() => setSidebarOpen(false)}
            role="presentation"
          />
        )}

        <div className={`spaces365-body ${isSidebarCollapsed ? 'is-sidebar-collapsed' : ''}`}>
          <div className="spaces365-sidebar-wrapper">
            <Sidebar
              active={activeSection}
              onNavigate={scrollToSection}
              open={sidebarOpen}
              onClose={() => {
                logAnalyticsEvent('button_click', {
                  button_name: 'spaces365_sidebar_close',
                  button_type: 'utility',
                  page_path: window.location.pathname,
                });
                setSidebarOpen(false);
              }}
              isCollapsed={isSidebarCollapsed}
              onToggleCollapse={() => {
                logAnalyticsEvent('button_click', {
                  button_name: 'spaces365_sidebar_collapse',
                  button_type: 'utility',
                  page_path: window.location.pathname,
                });
                setIsSidebarCollapsed(true);
              }}
            />

            {isSidebarCollapsed && (
              <button
                type="button"
                className="spaces365-sidebar__expand-desktop"
                onClick={() => {
                  logAnalyticsEvent('button_click', {
                    button_name: 'spaces365_sidebar_expand',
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

          <div className="spaces365-content">
            {/* Introduction */}
            <section
              id="introduction"
              className="spaces365-section"
            >
              <header className="spaces365-hero">
                <h1 className="spaces365-hero__title">
                  Spaces365: Win the spec. Get approval in days, not weeks.
                </h1>
                <p className="spaces365-hero__subtitle">
                  Win competitive lighting deals in B2B, B2C and B2G, and carry each one from first spec 
to final approval : <b>Street & outdoor lighting, commercial & residential.</b>
                </p>
                {/* <img
                  className="spaces365-hero__badge"
                  src={ASSETS_URL.IMAGE_3D_COMMERCE}
                  alt="3DCommerce"
                /> */}
              </header>

              <div className="spaces365-intro-panel">
                <div
                  className="spaces365-chain"
                  role="group"
                  aria-label="Capabilities tabs"
                >
                  {introSlides.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`spaces365-chain-btn ${idx === activeIndex ? 'is-active' : ''}`}
                      onClick={() => goTo(idx)}
                    >
                      <span className="spaces365-chain-n">{idx + 1}</span>
                      {item.title}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={slide.id}
                    className="spaces365-cap-card"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.25 }}
                  >
                    <figure className="spaces365-cap-media">
                      {slide.media.map((media) => (
                        <div
                          key={media.label ?? media.src}
                          className="spaces365-cap-media__frame"
                        >
                          <img
                            src={media.src}
                            alt={slide.title}
                          />
                          {media.type === 'video' && (
                            <span
                              className="spaces365-media__play"
                              aria-hidden="true"
                            >
                              ▶
                            </span>
                          )}
                          {media.label && <figcaption>{media.label}</figcaption>}
                        </div>
                      ))}
                    </figure>

                    <div className="spaces365-cap-body">
                      <h3 className="spaces365-cap-title">
                        {activeIndex + 1}. {slide.title}
                      </h3>

                      <div className="spaces365-cap-group">
                        <div className="spaces365-cap-group-label">Features</div>
                        <ul className="spaces365-cap-list">
                          {slide.features.map((item) => (
                            <li key={item.title}>
                              <strong>{item.title} —</strong> {item.description}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="spaces365-cap-biz">
                        <h4>Benefits</h4>
                        <ul className="spaces365-cap-list">
                          {slide.benefits.map((item) => (
                            <li key={item.title}>
                              <strong>{item.title} —</strong> {item.description}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="spaces365-stepper">
                        <button
                          type="button"
                          className="spaces365-btn"
                          disabled={activeIndex === 0}
                          onClick={() => goTo(activeIndex - 1)}
                        >
                          Previous
                        </button>
                        <button
                          type="button"
                          className="spaces365-btn spaces365-btn--primary"
                          disabled={activeIndex === introSlides.length - 1}
                          onClick={() => goTo(activeIndex + 1)}
                        >
                          {activeIndex < introSlides.length - 1
                            ? `Next: ${introSlides[activeIndex + 1].title}`
                            : 'Completed'}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </section>

            {/* Reconstruction */}
            <section
              id="reconstruction"
              className="spaces365-section spaces365-reconstruction"
            >
              <header className="spaces365-reconstruction__header">
                <h2 className="spaces365-reconstruction__title">
                  Your product catalog, reconstructed in 3D
                </h2>
                <p className="spaces365-reconstruction__subtitle">
                  We bridge the gap between high-end industrial design and modern engineering,
                  <br />
                  converting complex CAD layouts into highly responsive virtual catalog twins.
                </p>
              </header>

              <motion.div
                className="spaces365-reconstruction__cards"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4 }}
              >
                <div className="spaces365-reconstruction__card">
                  <div className="spaces365-reconstruction__card-icon">
                    <Sparkles size={22} />
                  </div>
                  <h3 className="spaces365-reconstruction__card-title">AI 3D reconstruction</h3>
                  <p className="spaces365-reconstruction__card-desc">
                    Transform simple photos, line drawings, or product specs into volumetric, photorealistic lighting assets automatically.
                  </p>
                </div>

                <div className="spaces365-reconstruction__card">
                  <div className="spaces365-reconstruction__card-icon">
                    <FileText size={22} />
                  </div>
                  <h3 className="spaces365-reconstruction__card-title">Universal CAD import</h3>
                  <p className="spaces365-reconstruction__card-desc">
                    Native BIM (IFC) Import — Direct import of IFC files, including native Revit exports. No conversion, no plugins.
                  </p>
                </div>

                <div className="spaces365-reconstruction__card">
                  <div className="spaces365-reconstruction__card-icon">
                    <Sun size={22} />
                  </div>
                  <h3 className="spaces365-reconstruction__card-title">Instant photometric output</h3>
                  <p className="spaces365-reconstruction__card-desc">
                    Embed native IES photometric files directly into models, accurately visualizing real lux distribution and lux output.
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="spaces365-reconstruction__showcase"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45 }}
              >
                <div className="spaces365-reconstruction__preview">
                  <img
                    src={ASSETS_URL.SPACES365_RECONSTRUCTION_IMG}
                    alt="Your Product Catalog, Reconstructed in 3D"
                    className="spaces365-reconstruction__preview-img"
                  />
                </div>

                <div className="spaces365-reconstruction__details">
                  <div className="spaces365-reconstruction__feature">
                    <span className="spaces365-reconstruction__badge">Weeks to Hours</span>
                    <h3 className="spaces365-reconstruction__feature-title">
                      Rapid digital asset production
                    </h3>
                    <p className="spaces365-reconstruction__feature-desc">
                      No more waiting for factory tooling or overseas shipping loops. Submit files and receive high-fidelity, photometrically accurate digital twins within 48 hours to secure specifications.
                    </p>
                  </div>

                  <div className="spaces365-reconstruction__feature">
                    <span className="spaces365-reconstruction__badge">Zero Technical Barriers</span>
                    <h3 className="spaces365-reconstruction__feature-title">
                      Embed anywhere. Share instantly.
                    </h3>
                    <p className="spaces365-reconstruction__feature-desc">
                      Specifiers and reps access your entire catalog via browser. Immersive 3D visualization works on mobile, tablet, and desktop without installing heavy proprietary visualization software.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="spaces365-reconstruction__interop"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4 }}
              >
                <span className="spaces365-reconstruction__interop-label">
                  NATIVE ARCHITECTURAL INTEROPERABILITY:
                </span>
                <div className="spaces365-reconstruction__interop-items">
                  <div className="spaces365-reconstruction__interop-item">
                    <span className="spaces365-reconstruction__interop-dot" aria-hidden="true" />
                    <span>Autodesk Revit Compatible</span>
                  </div>
                  <div className="spaces365-reconstruction__interop-item">
                    <span className="spaces365-reconstruction__interop-dot" aria-hidden="true" />
                    <span>AGi32 Photometrics</span>
                  </div>
                  <div className="spaces365-reconstruction__interop-item">
                    <span className="spaces365-reconstruction__interop-dot" aria-hidden="true" />
                    <span>BIM Object Ready</span>
                  </div>
                </div>
              </motion.div>
            </section>

            {/* Business case */}
            <section
              id="business-case"
              className="spaces365-section spaces365-business-case"
            >
              <div className="s365-bc">
                <header className="s365-bc__header">
                  <h2 className="s365-bc__title">
                    The business case in 60 seconds
                    <span className="s365-bc__badge">New</span>
                  </h2>
                  <p className="s365-bc__subtitle">
                    Be the manufacturer whose luminaires buyers can see, test and approve first.
                  </p>
                </header>

                <div className="s365-bc__grid">
                  {businessCaseCards.map((card) => (
                    <article key={card.title} className="s365-bc__card">
                      <p className="s365-bc__stat">
                        <span className="s365-bc__value">{card.value}</span>
                        {card.unit && <span className="s365-bc__unit">{card.unit}</span>}
                      </p>
                      <h3 className="s365-bc__card-title">{card.title}</h3>
                      <p className="s365-bc__card-desc">{card.description}</p>
                      <div
                        className="s365-bc__meter"
                        role="img"
                        aria-label={card.meterLabel}
                      >
                        <span className="s365-bc__meter-fill" style={{ width: `${card.meter}%` }} />
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* Onboarding */}
            <section
              id="onboarding"
              className="spaces365-section"
            >
              <div className="spaces365-onboarding">
                <header className="spaces365-onboarding__header">
                  <h2 className="spaces365-onboarding__title">
                    Onboarding Spaces365 for lighting companies
                  </h2>
                  <span className="spaces365-pill">Luminaires - 3D Digital Twin</span>
                </header>

                <ol className="spaces365-timeline">
                  {onboardingSteps.map((step) => (
                    <li
                      key={step.id}
                      className="spaces365-timeline__item"
                    >
                      <span
                        className="spaces365-timeline__dot"
                        aria-hidden="true"
                      />
                      <motion.div
                        className="spaces365-timeline__row"
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.45 }}
                      >
                        <div className="spaces365-timeline__text">
                          <h3>
                            <span className="spaces365-timeline__num">{step.number}.</span> {step.title}
                          </h3>
                          {step.subtitle && (
                            <p className="spaces365-timeline__subtitle">{step.subtitle}</p>
                          )}
                          {step.body}
                        </div>
                        <div className="spaces365-timeline__media">
                          <img
                            src={step.image}
                            alt={step.title}
                          />
                        </div>
                      </motion.div>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* Impact */}
            <section
              id="impact"
              className="spaces365-section spaces365-impact"
            >
              <header className="spaces365-impact__header">
                <span className="spaces365-impact__eyebrow">
                  BROAD TECHNICAL VERSATILITY
                </span>
                <h2 className="spaces365-impact__title">
                  Built for every lighting category
                </h2>
                <p className="spaces365-impact__subtitle">
                  Whether navigating complex clinical lux bounds or modeling high-end hotel ambient
                  parameters, Spaces365 renders perfect photometrics.
                </p>
              </header>

              <motion.div
                className="spaces365-impact__banner"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45 }}
              >
                <img
                  src={ASSETS_URL.SPACES365_IMPACT_STREET_BANNER}
                  alt="Street & Outdoor Lighting"
                  className="spaces365-impact__banner-bg"
                />

                <div className="spaces365-impact__banner-inner">
                  <div className="spaces365-impact__banner-left">
                    <span className="spaces365-impact__banner-pill" data-segment="street">
                      Street &amp; outdoor
                    </span>
                    <h3 className="spaces365-impact__banner-title">
                      Street &amp; outdoor lighting
                    </h3>
                    <p className="spaces365-impact__banner-tagline">
                      Every street. Every outdoor space. Lit. Approved.
                    </p>
                    <p className="spaces365-impact__banner-desc">
                      Show cities, utilities and DOTs your exact luminaire, lit on their own street
                      or outdoor site, before the RFP closes.
                    </p>
                  </div>

                  <div className="spaces365-impact__banner-highlights">
                    <div className="spaces365-impact__banner-highlight">
                      <h4 className="spaces365-impact__banner-highlight-title">
                        Fewer objections
                      </h4>
                      <p className="spaces365-impact__banner-highlight-desc">
                        Check glare and light spill before install
                      </p>
                    </div>

                    <div className="spaces365-impact__banner-highlight">
                      <h4 className="spaces365-impact__banner-highlight-title">
                        Faster approvals
                      </h4>
                      <p className="spaces365-impact__banner-highlight-desc">
                        Council and utility sign-off in days
                      </p>
                    </div>

                    <div className="spaces365-impact__banner-highlight">
                      <h4 className="spaces365-impact__banner-highlight-title">
                        Value before install
                      </h4>
                      <p className="spaces365-impact__banner-highlight-desc">
                        Show coverage and uniformity before purchase
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <div className="spaces365-impact__cards">
                {impactCategories.map((cat, index) => (
                  <motion.div
                    key={cat.id}
                    className="spaces365-impact__card"
                    data-segment={cat.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                  >
                    <div className="spaces365-impact__card-media">
                      <img
                        src={cat.image}
                        alt={`${cat.title} Lighting`}
                        className="spaces365-impact__card-img"
                      />
                    </div>
                    <div className="spaces365-impact__card-body">
                      <h3 className="spaces365-impact__card-title">{cat.title}</h3>
                      <p className="spaces365-impact__card-desc">{cat.description}</p>
                      <ul className="spaces365-impact__card-points">
                        {cat.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Efficiency / Bottom Line */}
            <section
              id="efficiency"
              className="spaces365-section spaces365-efficiency"
            >
              <header className="spaces365-efficiency__header">
                <span className="spaces365-efficiency__eyebrow">
                  UNMATCHED OPERATIONAL EFFICIENCY
                </span>
                <h2 className="spaces365-efficiency__title">
                  What Spaces365 changes for your bottom line
                </h2>
                <p className="spaces365-efficiency__subtitle">
                  Compare the high friction, slow physical sample lifecycle against instant digital
                  specification deployments.
                </p>
              </header>

              <motion.div
                className="spaces365-efficiency__grid"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45 }}
              >
                {/* Comparison Table Card */}
                <div className="spaces365-efficiency__table-card">
                  <div className="spaces365-efficiency__table-header">
                    <span className="spaces365-efficiency__col-metric">METRIC</span>
                    <span className="spaces365-efficiency__col-physical">PHYSICAL SAMPLES</span>
                    <span className="spaces365-efficiency__col-digital">SPACES365 TWINS</span>
                  </div>
                  <div className="spaces365-efficiency__table-body">
                    {comparisonRows.map((row) => (
                      <div
                        key={row.metric}
                        className="spaces365-efficiency__table-row"
                      >
                        <span className="spaces365-efficiency__cell-metric">{row.metric}</span>
                        <span className="spaces365-efficiency__cell-physical">{row.physical}</span>
                        <span className="spaces365-efficiency__cell-digital">{row.digital}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Specification Cycle Time Card */}
                <div className="spaces365-efficiency__cycle-card">
                  <div className="spaces365-efficiency__cycle-head">
                    <span className="spaces365-efficiency__cycle-badge">
                      SPECIFICATION CYCLE TIME
                    </span>
                    <h3 className="spaces365-efficiency__cycle-title">Sample-to-approval delay</h3>
                  </div>

                  <div className="spaces365-efficiency__cycle-bars">
                    <div className="spaces365-efficiency__bar-group">
                      <div className="spaces365-efficiency__bar-labels">
                        <span className="spaces365-efficiency__bar-name">Legacy Physical Box</span>
                        <span className="spaces365-efficiency__bar-val spaces365-efficiency__bar-val--legacy">
                          28 Days
                        </span>
                      </div>
                      <div className="spaces365-efficiency__bar-track">
                        <div
                          className="spaces365-efficiency__bar-fill spaces365-efficiency__bar-fill--legacy"
                          style={{ width: '92%' }}
                        />
                      </div>
                    </div>

                    <div className="spaces365-efficiency__bar-group">
                      <div className="spaces365-efficiency__bar-labels">
                        <span className="spaces365-efficiency__bar-name">
                          Spaces365 Digital Twin
                        </span>
                        <span className="spaces365-efficiency__bar-val spaces365-efficiency__bar-val--digital">
                          2 Days
                        </span>
                      </div>
                      <div className="spaces365-efficiency__bar-track">
                        <div
                          className="spaces365-efficiency__bar-fill spaces365-efficiency__bar-fill--digital"
                          style={{ width: '8%' }}
                        />
                      </div>
                    </div>
                  </div>

                  <p className="spaces365-efficiency__footnote">
                    * Based on comparative client data from top tier architectural luminaire specifications.
                  </p>
                </div>
              </motion.div>
            </section>

            {/* Architecture */}
            <section
              id="architecture"
              className="spaces365-section"
            >
              <h2 className="spaces365-arch__title">Spaces365- Architecture</h2>

              <div className="spaces365-arch-panel">
                <div className="spaces365-arch__tabs">
                  {architectureTabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      className={`spaces365-arch__tab ${activeArchTab === tab.id ? 'is-active' : ''
                        } ${tab.disabled ? 'is-disabled' : ''}`}
                      onClick={() => {
                        if (!tab.disabled) {
                          logAnalyticsEvent('button_click', {
                            button_name: `spaces365_arch_tab_${tab.id}`,
                            button_type: 'engagement_control',
                            page_path: window.location.pathname,
                          });
                          setActiveArchTab(tab.id);
                        }
                      }}
                      disabled={tab.disabled}
                      aria-disabled={tab.disabled}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <ul className="spaces365-arch__list">
                  {architectureWebItems.map((item) => (
                    <li
                      key={item.id}
                      className="spaces365-arch__item"
                    >
                      <span className="spaces365-arch__name">{item.title}</span>
                      <a
                        className="spaces365-arch__link"
                        href={isMobile ? item.pdfMobile ?? item.pdf : item.pdf}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Read more <span aria-hidden="true">→</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </div>
      </Container>
    </main>
  );
};

export default Spaces365;
